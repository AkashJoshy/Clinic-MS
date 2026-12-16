import React, { useEffect, useRef, useState } from "react";
import { Camera, Eye, UserRound, X } from "lucide-react";
import { useAuthStore } from "@/store";
import {
  updateAddressProfile,
  updateEmergencyContact,
  updatePatientProfile,
  updatePatientProfilePicture,
} from "@/services/patient";
import { useMutate } from "@/hooks/use-mutate.hook";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updatePersonalProfilePictureSchema } from "@/schemas/patient/personal-details.schema";
import type { UpdatePersonalProfilePictureForm } from "@/schemas/patient/patient.schema";
import PersonalDetails from "@/components/shared/patient/profile/personal-details.shared";
import AddressDetails from "@/components/shared/patient/profile/address-details.shared";
import {
  emptyAddress,
  emptyEmergency,
  emptyProfile,
} from "@/constants/patient.constant";
import PatientInfo from "@/components/shared/patient/profile/patient-info.shared";
import EmergencyDetails from "@/components/shared/patient/profile/emergency-details.shared";
import {
  disabledInputClasses,
  displayClasses,
  inputClasses,
  labelClasses,
} from "@/data/shared.data";
import type { RouteRoleProps } from "@/types/auth/auth.types";
import { getContrastTextColor } from "@/helpers/color-palette.helper";
import PatientPageHeader from "@/components/shared/page-header.shared";
import type {
  EmergencyContactDetails,
  PatientProfile,
  PersonalProfile,
  ProfileEmergency,
} from "@/types/patient/profile/profile.types";
import type { ProfileAddressPayload } from "@/types/shared/common";

const toDateInputValue = (value?: string) => {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  return d.toISOString().split("T")[0];
};

const MyProfilePage: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<PersonalProfile>(emptyProfile);
  const [address, setAddress] = useState<ProfileAddressPayload>(emptyAddress);
  const [emergencyContact, setEmergencyContact] =
    useState<ProfileEmergency>(emptyEmergency);
  const [originalProfile, setOriginalProfile] =
    useState<PersonalProfile>(emptyProfile);
  const [originalAddress, setOriginalAddress] =
    useState<ProfileAddressPayload>(emptyAddress);
  const [originalEmergencyContact, setOriginalEmergencyContact] =
    useState<ProfileEmergency>(emptyEmergency);

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { patient: user } = useAuthStore((state) => state.users);
  const updateUser = useAuthStore((state) => state.updateUser);
  const activePatient = useAuthStore((store) => store.activePatient);
  const updateActivePatient = useAuthStore(
    (store) => store.updateActivePatient,
  );
  const patients = useAuthStore((store) => store.patients);
  const updatePatients = useAuthStore((store) => store.updatePatients);
  const { primaryColor } = useAuthStore((state) => state.platform);

  const { mutateAsync } = useMutate(updatePatientProfile, {
    onSuccess: () => {
      if (activePatient?.patient?.relation === "Self") {
        updateUser(
          {
            fullName: profile.displayName,
          },
          user?.role as RouteRoleProps,
        );
      }

      const updatedPatient: PatientProfile = {
        patient: {
          ...activePatient!.patient,
          displayName: profile.displayName,
          dateOfBirth: profile.dateOfBirth,
          gender: profile.gender,
          medicalInformation: {
            bloodGroup: profile.bloodGroup,
            allergies: profile.allergies,
            chronicConditions: profile.chronicConditions,
          },
        },
        address: activePatient?.address ?? null,
      };

      updateActivePatient(updatedPatient);
      updatePatients(updatedPatient);
    },
  });

  const { mutateAsync: addressMutate } = useMutate(updateAddressProfile, {
    onSuccess: () => {
      const updatedAddress = {
        patient: activePatient?.patient!,
        address: {
          id: activePatient?.address?.id ?? "",
          ownerId: activePatient?.patient?.id ?? "",
          addressLine: address.addressLine,
          country: address.country,
          state: address.state,
          city: address.city,
          pincode: address.pincode,
        },
      };

      updateActivePatient(updatedAddress);
      updatePatients(updatedAddress);
    },
  });

  const {
    mutateAsync: profilePictureMutate,
    isPending: profilePictureIsPending,
  } = useMutate(updatePatientProfilePicture, {
    onSuccess: (data) => {
      if (data.data) {
        const updatedPatientInfo: PatientProfile = {
          patient: {
            ...activePatient?.patient!,
            imageUrl: {
              url: data.data?.pictureUrl,
            },
          },
          address: activePatient?.address ?? null,
        };

        updateActivePatient(updatedPatientInfo);
        updatePatients(updatedPatientInfo);
      }
    },
  });

  const { mutateAsync: emergencyMutate } = useMutate(updateEmergencyContact, {
    onSuccess(data) {
      if (data.data) {
        const updatedPatientInfo: PatientProfile = {
          patient: {
            ...activePatient?.patient!,
            emergencyContact: {
              name: data.data?.name,
              phone: data.data?.phone,
              relationship: data.data?.relationship,
            },
          },
          address: activePatient?.address ?? null,
        };

        updateActivePatient(updatedPatientInfo);
        updatePatients(updatedPatientInfo);
      }
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<UpdatePersonalProfilePictureForm>({
    resolver: zodResolver(updatePersonalProfilePictureSchema),
    mode: "onChange",
  });

  useEffect(() => {
    const prof: PersonalProfile = {
      id: activePatient?.patient?.id ?? "",
      displayName: activePatient?.patient.displayName ?? "",
      email: user?.email ?? "",
      phone: user?.phone ?? "",
      dateOfBirth: toDateInputValue(activePatient?.patient?.dateOfBirth),
      gender: activePatient?.patient?.gender ?? "PREFER NOT TO SAY",
      bloodGroup: activePatient?.patient?.medicalInformation?.bloodGroup ?? "",
      allergies: activePatient?.patient?.medicalInformation?.allergies ?? [],
      chronicConditions:
        activePatient?.patient?.medicalInformation?.chronicConditions ?? [],
    };

    const addr: ProfileAddressPayload = {
      ownerId: activePatient?.patient?.id ?? "",
      addressLine: activePatient?.address?.addressLine ?? "",
      country: activePatient?.address?.country ?? "",
      state: activePatient?.address?.state ?? "",
      city: activePatient?.address?.city ?? "",
      pincode: activePatient?.address?.pincode ?? "",
    };

    const emergencyContact: EmergencyContactDetails = {
      id: activePatient?.patient?.id ?? "",
      name: activePatient?.patient?.emergencyContact?.name ?? "",
      phone: activePatient?.patient?.emergencyContact?.phone ?? "",
      relationship: activePatient?.patient?.emergencyContact?.relationship!,
    };

    setProfile(prof);
    setAddress(addr);
    setEmergencyContact(emergencyContact);
    setOriginalProfile(prof);
    setOriginalAddress(addr);
    setOriginalEmergencyContact(emergencyContact);
  }, [activePatient, user]);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (data: UpdatePersonalProfilePictureForm) => {
    if (!activePatient?.patient?.id) return;

    const formData = new FormData();

    formData.append("patientId", activePatient.patient?.id);
    formData.append("profilePicture", data.profilePicture);

    await profilePictureMutate(formData);

    toast.success("Profile picture updated");
  };

  const handleProfileSave = (prof: PersonalProfile): boolean => {
    if (JSON.stringify(prof) === JSON.stringify(originalProfile)) {
      return false;
    }
    const patient = patients.find((p) => p.patient?.id === profile.id);
    if (!patient) return false;
    setOriginalProfile(prof);
    setProfile(prof);
    mutateAsync(prof);
    return true;
  };

  const handleAddressSave = (addr: ProfileAddressPayload): boolean => {
    if (JSON.stringify(addr) === JSON.stringify(originalAddress)) {
      return false;
    }

    setOriginalAddress(addr);
    setAddress(addr);
    addressMutate(addr);
    return true;
  };

  const handleEmergencySave = (details: EmergencyContactDetails): boolean => {
    const isDetailesMatched =
      details.id === originalEmergencyContact.id &&
      details.name.trim() === originalEmergencyContact.name.trim() &&
      details.phone === originalEmergencyContact.phone &&
      details.relationship.toLowerCase() ===
        originalEmergencyContact.relationship.toLowerCase();

    if (isDetailesMatched) {
      return false;
    }

    details.name = details.name.trim();

    setOriginalEmergencyContact(details);
    setEmergencyContact(details);
    const payload = {
      ...details,
      name: details.name.trim(),
      relationship: details.relationship,
    };

    emergencyMutate(payload);
    return true;
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setValue("profilePicture", file, {
      shouldValidate: true,
    });

    const valid = await trigger("profilePicture");
    if (!valid) return;

    const formData = new FormData();
    formData.append("patientId", activePatient?.patient?.id!);
    formData.append("profilePicture", file);

    await profilePictureMutate(formData);
  };

  const avatarSrc =
    avatarPreview ||
    activePatient?.patient?.imageUrl?.url ||
    "/" + import.meta.env.VITE_DEFAULT_USER_PROFILE_IMAGE;

  const inputClass = inputClasses(isEditing);

  return (
    <div className="min-h-full">
      <div className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs sm:p-6 lg:p-8">
        <PatientPageHeader
          icon={UserRound}
          title="My Profile"
          description="Manage your personal information, emergency contact, and address details."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-1">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg shadow-slate-200/60"
            >
              <input
                type="file"
                accept="image/*"
                className="hidden"
                {...register("profilePicture")}
                ref={(el) => {
                  register("profilePicture").ref(el);
                  fileInputRef.current = el;
                }}
                onChange={handleFileChange}
              />

              <div
                className="relative h-24 w-full"
                style={{
                  background: `linear-gradient(135deg, ${primaryColor} 0%, color-mix(in srgb, ${primaryColor} 65%, #0f172a) 100%)`,
                }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_60%)]" />
              </div>

              <div className="flex flex-col items-center px-6 pb-6 text-center">
                <div className="relative -mt-14 mb-4">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setIsAvatarModalOpen(true)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setIsAvatarModalOpen(true);
                      }
                    }}
                    className="group relative h-28 w-28 cursor-pointer overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-lg ring-1 ring-slate-200/80"
                    aria-label="View profile photo"
                  >
                    <img
                      src={avatarSrc}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Eye className="h-7 w-7 text-white" />
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={profilePictureIsPending}
                    onClick={handleAvatarClick}
                    aria-label="Change profile photo"
                    className="absolute right-1 bottom-0 cursor-pointer rounded-full border-2 border-white p-2 shadow-md transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <Camera
                      className="h-3.5 w-3.5"
                      style={{ color: getContrastTextColor(primaryColor) }}
                    />
                  </button>
                </div>

                {errors?.profilePicture?.message && (
                  <p className="mb-2 text-xs font-medium text-red-600">
                    {String(errors.profilePicture.message)}
                  </p>
                )}

                <h2 className="text-xl font-bold tracking-tight text-slate-900">
                  {activePatient?.patient?.displayName || "Patient"}
                </h2>

                <span
                  className="mt-1.5 inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold uppercase tracking-wide"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${primaryColor} 12%, transparent)`,
                    color: primaryColor,
                  }}
                >
                  Patient
                </span>

                <button
                  type="button"
                  disabled={profilePictureIsPending}
                  onClick={handleAvatarClick}
                  className={`mt-5 w-full cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold transition-opacity duration-200 hover:opacity-90 ${
                    profilePictureIsPending
                      ? "cursor-not-allowed opacity-50"
                      : ""
                  }`}
                  style={{
                    backgroundColor: `color-mix(in srgb, ${primaryColor} 12%, transparent)`,
                    color: primaryColor,
                  }}
                >
                  {!profilePictureIsPending ? "Change Photo" : "Changing..."}
                </button>
              </div>
            </form>

            <PatientInfo />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <PersonalDetails
              handleSave={handleProfileSave}
              handleChange={handleChange}
              displayClasses={displayClasses}
              inputClasses={inputClass}
              labelClasses={labelClasses}
              patientProfile={profile}
              setProfile={setProfile}
              originalProfile={originalProfile}
              setOriginalProfile={setOriginalProfile}
            />

            <EmergencyDetails
              handleChange={handleChange}
              handleSave={handleEmergencySave}
              displayClasses={displayClasses}
              inputClasses={inputClass}
              labelClasses={labelClasses}
              emergencyContact={emergencyContact}
              setEmergencyContact={setEmergencyContact}
              originalEmergencyContact={originalEmergencyContact}
              setOriginalEmergencyContact={setOriginalEmergencyContact}
            />

            <AddressDetails
              address={address}
              handleSave={handleAddressSave}
              disabledInputClasses={disabledInputClasses}
              inputClasses={inputClass}
              labelClasses={labelClasses}
              handleChange={handleChange}
              originalAddress={originalAddress}
              setAddress={setAddress}
              setOriginalAddress={setOriginalAddress}
            />
          </div>
        </div>
      </div>

      {isAvatarModalOpen && avatarSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Profile photo preview"
          onClick={() => setIsAvatarModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setIsAvatarModalOpen(false)}
              className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-black/60 p-1.5 text-white transition-colors hover:bg-black/80"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={avatarSrc}
              alt={activePatient?.patient?.displayName || "Profile"}
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MyProfilePage;
