import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
} from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import {
  fetchDoctorReapplication,
  UpdateDoctorReapplication,
} from "@/services/doctor.service";
import { useMutate } from "@/hooks/use-mutate.hook";
import { useLocationOptions } from "@/hooks/use-location-options.hook";

import { DOCTOR_STEP1_INPUTS, DOCTOR_STEP2_INPUTS } from "@/data/doctor.data";
import { doctorReapplicationSchema } from "@/schemas/doctor/register.schema";

import type {
  DoctorReapplicationSchemaFormData,
  DoctorRegisterStep3FormData,
} from "@/schemas/doctor/doctor.schema";
import type { GetReapplicationDetails } from "@/types/doctor/reapplication.types";

export type ReapplicationStatus = "idle" | "submitting" | "submitted" | "error";

export function useDoctorReapplication(token: string | null) {
  const [doctorReapplicationDetails, setDoctorReapplicationDetails] =
    useState<GetReapplicationDetails | null>(null);

  const [status, setStatus] = useState<ReapplicationStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { handleStateChange, cities } = useLocationOptions();

  const getDoctorReapplicationDetails = useCallback(async (value: string) => {
    try {
      const response = await fetchDoctorReapplication(value);

      if (response.data) {
        setDoctorReapplicationDetails(response.data);
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Unable to load your reapplication details. The link may be invalid or expired.",
      );
      toast.error("Error while fetching the data");
    }
  }, []);

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setErrorMessage(
        "Missing or invalid reapplication link. Please check your email for the correct link.",
      );
      return;
    }

    void getDoctorReapplicationDetails(token);
  }, [token, getDoctorReapplicationDetails]);

  // Load clinic location options
  useEffect(() => {
    const address = doctorReapplicationDetails?.clinicAddress;

    if (address?.country && address?.state) {
      handleStateChange(address.country, address.state);
    }
  }, [doctorReapplicationDetails, handleStateChange]);

  // Form resolver
  const resolver: Resolver<DoctorReapplicationSchemaFormData> = async (
    values,
    context,
    options,
  ) => {
    const fieldsToReupload = doctorReapplicationDetails?.fieldsToReupload ?? [];

    if (fieldsToReupload.length === 0) {
      return { values, errors: {} };
    }

    const result = await zodResolver(doctorReapplicationSchema)(
      values,
      context,
      options,
    );

    const relevantErrors = Object.fromEntries(
      Object.entries(result.errors).filter(([field]) =>
        fieldsToReupload.includes(field as (typeof fieldsToReupload)[number]),
      ),
    );

    return {
      values,
      errors: relevantErrors,
    };
  };

  const {
    register,
    control,
    setValue,
    formState: { errors },
    handleSubmit,
    watch,
  } = useForm<DoctorReapplicationSchemaFormData>({
    mode: "onSubmit",
    resolver,
    defaultValues: {
      gender: "",
      doctorProfilePicture: null,
      clinicRegistrationDoc: null,
      establishmentLicenceDoc: null,
      medicalLicenceDoc: null,
      doctorRegistrationDoc: null,
    },
  });

  // Update submission
  const { mutate, isPending } = useMutate(UpdateDoctorReapplication, {
    onSuccess: () => {
      setStatus("submitted");
    },
  });

  const onSubmit = (data: DoctorReapplicationSchemaFormData) => {
    if (!doctorReapplicationDetails || !token) return;

    setErrorMessage(null);

    const formData = new FormData();

    doctorReapplicationDetails.fieldsToReupload.forEach((field) => {
      const value = data[field];

      if (value instanceof File) {
        formData.append(field, value);
      } else if (value instanceof FileList && value.length > 0) {
        formData.append(field, value[0]);
      } else {
        formData.append(field, String(value ?? ""));
      }
    });

    mutate({ formData, token });
  };

  // Update file inputs
  const handleFileChange =
    (field: keyof DoctorRegisterStep3FormData) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0] ?? null;

      setValue(field, file as never, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      });
    };

  // Watch uploaded files
  const doctorProfilePicture = watch("doctorProfilePicture") as File;
  const clinicRegistrationDoc = watch("clinicRegistrationDoc") as File;
  const establishmentLicenceDoc = watch("establishmentLicenceDoc") as File;
  const medicalLicenceDoc = watch("medicalLicenceDoc") as File;
  const doctorRegistrationDoc = watch("doctorRegistrationDoc") as File;

  // Updated input configurations
  const updatedStep2Inputs = useMemo(
    () =>
      DOCTOR_STEP2_INPUTS.map((field) => {
        const placeholders: Record<string, string> = {
          city: "Enter clinic city",
          registrationNumber:
            "Enter clinic registration number, eg: MH-2023-00123",
          country: "Enter clinic country",
          state: "Enter clinic state",
          pincode: "Enter clinic pincode",
          addressLine: "Enter clinic address line",
        };

        const updatedField = placeholders[field.name]
          ? { ...field, placeHolder: placeholders[field.name] }
          : field;

        if (field.name === "city") {
          return {
            ...updatedField,
            options: cities.map((city) => city.name),
          };
        }

        return updatedField;
      }),
    [cities],
  );

  const updatedInputFields = useMemo(
    () =>
      [...DOCTOR_STEP1_INPUTS, ...updatedStep2Inputs].filter((input) =>
        doctorReapplicationDetails?.fieldsToReupload?.includes(input.name),
      ),
    [doctorReapplicationDetails, updatedStep2Inputs],
  );

  const fileFieldConfigs: Array<{
    name: keyof DoctorRegisterStep3FormData;
    label: string;
    description: string;
    accept?: string;
    value?: File;
  }> = [
    {
      name: "doctorProfilePicture",
      label: "Doctor profile picture",
      description: "A recent, clear photo of yourself.",
      accept: "image/png,image/jpeg,image/jpg",
      value: doctorProfilePicture,
    },
    {
      name: "clinicRegistrationDoc",
      label: "Clinic registration document",
      description: "The official clinic registration certificate.",
      accept: ".pdf,image/png,image/jpeg",
      value: clinicRegistrationDoc,
    },
    {
      name: "establishmentLicenceDoc",
      label: "Establishment licence document",
      description: "The clinic's establishment licence.",
      accept: ".pdf,image/png,image/jpeg",
      value: establishmentLicenceDoc,
    },
    {
      name: "medicalLicenceDoc",
      label: "Medical licence document",
      description: "Your current medical licence.",
      accept: ".pdf,image/png,image/jpeg",
      value: medicalLicenceDoc,
    },
    {
      name: "doctorRegistrationDoc",
      label: "Doctor registration document",
      description: "Your doctor registration certificate.",
      accept: ".pdf,image/png,image/jpeg",
      value: doctorRegistrationDoc,
    },
  ];

  const visibleFileFields = useMemo(
    () =>
      fileFieldConfigs.filter((field) =>
        doctorReapplicationDetails?.fieldsToReupload?.includes(field.name),
      ),
    [
      doctorReapplicationDetails,
      doctorProfilePicture,
      clinicRegistrationDoc,
      establishmentLicenceDoc,
      medicalLicenceDoc,
      doctorRegistrationDoc,
    ],
  );

  const totalToUpdate = updatedInputFields.length + visibleFileFields.length;

  return {
    doctorReapplicationDetails,
    status,
    errorMessage,
    cities,
    register,
    control,
    setValue,
    errors,
    handleSubmit,
    onSubmit,
    isPending,
    handleFileChange,
    updatedInputFields,
    visibleFileFields,
    totalToUpdate,
  };
}
