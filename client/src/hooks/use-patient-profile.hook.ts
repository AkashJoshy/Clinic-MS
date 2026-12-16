import { emptyProfile } from "@/constants/patient.constant";
import type { PersonalDetailsForm } from "@/schemas/patient/patient.schema";
import { personalDetailsSchema } from "@/schemas/patient/personal-details.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMedicalConditions } from "./use-medical-conditions.hook";
import { useForm } from "react-hook-form";
import type { UsePatientProfileReturn } from "@/types/patient/profile/profile.types";

export const usePatientProfile = (): UsePatientProfileReturn => {
  const {
    handleSubmit,
    register,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<PersonalDetailsForm>({
    resolver: zodResolver(personalDetailsSchema),
    defaultValues: emptyProfile,
    mode: "onChange",
  });

  const watchedAllergies = watch("allergies") || [];
  const watchedChronicConditions = watch("chronicConditions") || [];

  const {
    allergyInput,
    allergies,
    addAllergy,
    addChronic,
    removeAllergy,
    removeChronic,
    chronicConditions,
    chronicInput,
    setAllergyInput,
    setChronicInput,
  } = useMedicalConditions<PersonalDetailsForm>({
    setValue,
    allergies: watchedAllergies,
    chronicConditions: watchedChronicConditions,
  });

  return {
    handleSubmit,
    register,
    watch,
    setValue,
    reset,
    errors,
    allergyInput,
    setAllergyInput,
    chronicInput,
    setChronicInput,
    allergies,
    chronicConditions,
    addAllergy,
    removeAllergy,
    addChronic,
    removeChronic,
  };
};
