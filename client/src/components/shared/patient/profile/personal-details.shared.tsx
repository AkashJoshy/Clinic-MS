import { getContrastTextColor } from "@/helpers/color-palette.helper";
import { formatDateDisplay, normalizeGender } from "@/helpers/profile.helper";
import { usePatientProfile } from "@/hooks/use-patient-profile.hook";
import { useAuthStore } from "@/store";
import { Info, Lock, Mail, Pencil, Phone, User, UserRound } from "lucide-react";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PersonalDetailsSkeleton from "../../skeletons/personal-details.skeleton";
import type { PersonalDetailsProps } from "@/types/patient/profile/profile.types";

const PersonalDetails: React.FC<PersonalDetailsProps> = ({
  handleSave,
  displayClasses,
  labelClasses,
  inputClasses,
  patientProfile,
  originalProfile,
  setProfile,
  setOriginalProfile,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const { patient: user } = useAuthStore((state) => state.users);
  const { primaryColor } = useAuthStore((state) => state.platform);

  if (!user || !patientProfile) {
    return <PersonalDetailsSkeleton />;
  }

  const {
    addAllergy,
    addChronic,
    allergies,
    allergyInput,
    chronicConditions,
    chronicInput,
    errors,
    handleSubmit,
    register,
    removeAllergy,
    removeChronic,
    reset,
    setAllergyInput,
    setChronicInput,
  } = usePatientProfile();

  const handleCancel = () => {
    reset();
    setProfile(originalProfile);
    setIsEditing(false);
  };

  useEffect(() => {
    reset(patientProfile);
    setProfile(patientProfile);
    setOriginalProfile(patientProfile);
  }, [patientProfile]);

  const errorText = "text-xs text-red-600 mt-1";

  const primaryTint = {
    backgroundColor: `color-mix(in srgb, ${primaryColor} 12%, transparent)`,
    color: primaryColor,
  };

  const primaryButtonStyle = {
    backgroundColor: primaryColor,
    color: getContrastTextColor(primaryColor),
  };

  return (
    <>
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/60 md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              <UserRound className="h-5 w-5" style={{ color: primaryColor }} />
              Personal Details
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Manage your personal and medical profile information
            </p>
          </div>
          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
              style={primaryTint}
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>
          )}
        </div>

        <form
          onSubmit={handleSubmit((data) => {
            try {
              const saved = handleSave(data);

              if (!saved) {
                toast.custom(
                  () => (
                    <div className="flex items-center gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 shadow-lg">
                      <Info className="h-5 w-5 text-blue-600" />
                      <p className="text-sm font-medium text-blue-800">
                        No changes were made.
                      </p>
                    </div>
                  ),
                  {
                    position: "bottom-right",
                  },
                );
              }
            } catch (e: any) {
              toast.error("Failed to update profile. Please try again.");
            } finally {
              setIsEditing(false);
            }
          })}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div
              className={
                isEditing
                  ? "md:col-span-2"
                  : "rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 md:col-span-2"
              }
            >
              <label
                className={
                  isEditing
                    ? labelClasses
                    : "block text-xs font-medium text-slate-500"
                }
              >
                Full Name
              </label>

              {isEditing ? (
                <>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <User className="h-4.5 w-4.5 text-slate-400" />
                    </div>

                    <input
                      type="text"
                      className={`${inputClasses} rounded-xl pl-10`}
                      placeholder="Enter your full name"
                      {...register("displayName")}
                    />
                  </div>

                  {errors.displayName && (
                    <p className={errorText}>{errors.displayName.message}</p>
                  )}
                </>
              ) : (
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {patientProfile.displayName || "Not set"}
                </p>
              )}
            </div>

            <div
              className={
                isEditing
                  ? ""
                  : "rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"
              }
            >
              <div className="flex items-center justify-between gap-2">
                <label
                  className={
                    isEditing
                      ? labelClasses
                      : "block text-xs font-medium text-slate-500"
                  }
                >
                  Email Address
                </label>
                {!isEditing && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                    <Lock className="h-3 w-3" />
                    Read-only
                  </span>
                )}
              </div>

              {isEditing ? (
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Mail className="h-4.5 w-4.5 text-slate-400" />
                  </div>

                  <input
                    type="email"
                    disabled
                    value={patientProfile.email}
                    className={`${inputClasses} cursor-not-allowed rounded-xl pl-10`}
                  />
                </div>
              ) : (
                <p className="mt-1 truncate text-sm font-semibold text-slate-900">
                  {patientProfile.email || "Not set"}
                </p>
              )}
            </div>

            <div
              className={
                isEditing
                  ? ""
                  : "rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"
              }
            >
              <label
                className={
                  isEditing
                    ? labelClasses
                    : "block text-xs font-medium text-slate-500"
                }
              >
                Phone Number
              </label>

              {isEditing ? (
                <>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <Phone className="h-4.5 w-4.5 text-slate-400" />
                    </div>

                    <input
                      type="tel"
                      disabled={patientProfile.phone !== ""}
                      value={patientProfile.phone}
                      className={`${inputClasses} cursor-not-allowed rounded-xl pl-10`}
                    />
                  </div>

                  {errors.phone && (
                    <p className={errorText}>{errors.phone.message}</p>
                  )}
                </>
              ) : (
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {patientProfile.phone || "Not set"}
                </p>
              )}
            </div>

            <div
              className={
                isEditing
                  ? ""
                  : "rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"
              }
            >
              <label
                className={
                  isEditing
                    ? labelClasses
                    : "block text-xs font-medium text-slate-500"
                }
              >
                Date of Birth
              </label>
              {isEditing ? (
                <input
                  {...register("dateOfBirth")}
                  type="date"
                  max={new Date().toISOString().split("T")[0]}
                  className={`${inputClasses} rounded-xl`}
                />
              ) : (
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {formatDateDisplay(patientProfile.dateOfBirth)}
                </p>
              )}
              {errors.dateOfBirth && (
                <p className={errorText}>{errors.dateOfBirth.message}</p>
              )}
            </div>

            <div
              className={
                isEditing
                  ? ""
                  : "rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"
              }
            >
              <label
                className={
                  isEditing
                    ? labelClasses
                    : "block text-xs font-medium text-slate-500"
                }
              >
                Gender
              </label>
              {isEditing ? (
                <select
                  {...register("gender")}
                  className={`${inputClasses} rounded-xl`}
                >
                  <option value="">Select Gender</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHERS">Others</option>
                  <option value="PREFER NOT TO SAY">Prefer not to say</option>
                </select>
              ) : (
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {normalizeGender(patientProfile.gender) ?? "Not set"}
                </p>
              )}
              {errors.gender && (
                <p className={errorText}>{errors.gender.message}</p>
              )}
            </div>

            <div
              className={
                isEditing
                  ? ""
                  : "rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 md:col-span-2"
              }
            >
              <label
                className={
                  isEditing
                    ? labelClasses
                    : "block text-xs font-medium text-slate-500"
                }
              >
                Blood Group
              </label>
              {isEditing ? (
                <select
                  {...register("bloodGroup")}
                  className={`${inputClasses} rounded-xl`}
                >
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              ) : (
                <div className="mt-1.5">
                  {patientProfile.bloodGroup ? (
                    <span
                      className="inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold"
                      style={primaryTint}
                    >
                      {patientProfile.bloodGroup}
                    </span>
                  ) : (
                    <p className="text-sm font-semibold text-slate-900">
                      Not set
                    </p>
                  )}
                </div>
              )}
              {errors.bloodGroup && (
                <p className={errorText}>{errors.bloodGroup.message}</p>
              )}
            </div>

            <div
              className={
                isEditing
                  ? "md:col-span-2"
                  : "rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 md:col-span-2"
              }
            >
              <label
                className={
                  isEditing
                    ? labelClasses
                    : "block text-xs font-medium text-slate-500"
                }
              >
                Allergies
              </label>
              {isEditing ? (
                <>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={allergyInput}
                      onChange={(e) => setAllergyInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addAllergy();
                        }
                      }}
                      placeholder="Type an allergy and press Enter"
                      className={`${inputClasses} rounded-xl`}
                    />
                    <button
                      type="button"
                      onClick={addAllergy}
                      className="cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                      style={primaryButtonStyle}
                    >
                      Add
                    </button>
                  </div>
                  {allergies.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2.5">
                      {allergies.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-800 dark:text-primary-300"
                        >
                          {item}
                          <button
                            type="button"
                            onClick={() => removeAllergy(item)}
                            className="flex h-4 w-4 items-center justify-center rounded-full text-primary-700 transition-colors hover:bg-primary/15 dark:text-primary-300 dark:hover:bg-primary/20"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="mt-1.5">
                  {patientProfile.allergies?.length ? (
                    <div className="flex flex-wrap gap-2">
                      {patientProfile.allergies.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm font-semibold text-slate-900">
                      Not set
                    </p>
                  )}
                </div>
              )}
              {errors.allergies && (
                <p className={errorText}>
                  {errors.allergies.message as string}
                </p>
              )}
            </div>

            <div
              className={
                isEditing
                  ? "md:col-span-2"
                  : "rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 md:col-span-2"
              }
            >
              <label
                className={
                  isEditing
                    ? labelClasses
                    : "block text-xs font-medium text-slate-500"
                }
              >
                Chronic Conditions
              </label>
              {isEditing ? (
                <>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chronicInput}
                      onChange={(e) => setChronicInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addChronic();
                        }
                      }}
                      placeholder="Type a condition and press Enter"
                      className={`${inputClasses} rounded-xl`}
                    />
                    <button
                      type="button"
                      onClick={addChronic}
                      className="cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                      style={primaryButtonStyle}
                    >
                      Add
                    </button>
                  </div>
                  {chronicConditions.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2.5">
                      {chronicConditions.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-800"
                        >
                          {item}
                          <button
                            type="button"
                            onClick={() => removeChronic(item)}
                            className="flex h-4 w-4 items-center justify-center rounded-full text-primary-700 transition-colors hover:bg-primary-100"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="mt-1.5">
                  {patientProfile.chronicConditions?.length ? (
                    <div className="flex flex-wrap gap-2">
                      {patientProfile.chronicConditions.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm font-semibold text-slate-900">
                      Not set
                    </p>
                  )}
                </div>
              )}
              {errors.chronicConditions && (
                <p className={errorText}>
                  {errors.chronicConditions.message as string}
                </p>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="mt-8 flex flex-col justify-end gap-3 border-t border-slate-200 pt-6 sm:flex-row">
              <button
                type="button"
                onClick={handleCancel}
                className="w-full cursor-pointer rounded-xl border border-slate-300 px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-200 sm:w-auto"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl px-5 py-2.5 text-xs font-semibold shadow-sm transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 sm:w-auto"
                style={primaryButtonStyle}
              >
                Save Changes
              </button>
            </div>
          )}
        </form>
      </div>
    </>
  );
};

export default PersonalDetails;
