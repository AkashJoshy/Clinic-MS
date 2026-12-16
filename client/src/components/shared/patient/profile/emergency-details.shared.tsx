import { getContrastTextColor } from "@/helpers/color-palette.helper";
import { RELATIONS } from "@/constants/form-fields.constants";
import { normalizeRelation } from "@/helpers/profile.helper";
import type { EmergencyDetailsForm } from "@/schemas/patient/patient.schema";
import { EmergencyDetailsSchema } from "@/schemas/patient/personal-details.schema";
import { useAuthStore } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { Info, Pencil, Phone, ShieldAlert, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import type { EmergencyDetailsProps } from "@/types/patient/profile/profile.types";

const EmergencyDetails: React.FC<EmergencyDetailsProps> = ({
  displayClasses,
  inputClasses,
  labelClasses,
  handleChange,
  handleSave,
  emergencyContact,
  originalEmergencyContact,
  setEmergencyContact,
  setOriginalEmergencyContact,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const { primaryColor } = useAuthStore((state) => state.platform);

  const {
    register,
    reset,
    setValue,
    watch,
    formState: { errors },
    handleSubmit,
  } = useForm<EmergencyDetailsForm>({
    resolver: zodResolver(EmergencyDetailsSchema),
    mode: "onChange",
  });

  useEffect(() => {
    const emergencyDetails = {
      id: emergencyContact.id,
      name: emergencyContact.name.trim(),
      phone: emergencyContact.phone,
      relationship: normalizeRelation(emergencyContact.relationship),
    };

    setValue("id", emergencyContact.id);
    reset(emergencyDetails);
  }, [emergencyContact]);

  const handleCancel = () => {
    reset();
    setEmergencyContact(originalEmergencyContact);
    setIsEditing(false);
  };

  const errorText = "text-xs text-red-600 mt-1";

  const UPDATED_RELATIONS = RELATIONS.filter((r) => r !== "");

  const primaryTint = {
    backgroundColor: `color-mix(in srgb, ${primaryColor} 12%, transparent)`,
    color: primaryColor,
  };

  const primaryButtonStyle = {
    backgroundColor: primaryColor,
    color: getContrastTextColor(primaryColor),
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/60 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <ShieldAlert className="h-5 w-5" style={{ color: primaryColor }} />
            Emergency Details
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Primary contact for urgent medical situations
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
        onSubmit={handleSubmit(
          (data) => {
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
          },
          (error) => {
            console.log(watch());
          },
        )}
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
                    {...register("name")}
                  />
                </div>

                {errors.name && (
                  <p className={errorText}>{errors.name.message}</p>
                )}
              </>
            ) : (
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {emergencyContact.name || "Not set"}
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
                    className={`${inputClasses} rounded-xl pl-10`}
                    {...register("phone")}
                  />
                </div>

                {errors.phone && (
                  <p className={errorText}>{errors.phone.message}</p>
                )}
              </>
            ) : (
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {emergencyContact.phone || "Not set"}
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
              Relation
            </label>
            {isEditing ? (
              <select
                {...register("relationship")}
                className={`${inputClasses} rounded-xl`}
              >
                <option value="">Select Relation</option>
                {UPDATED_RELATIONS.map((r) => {
                  return (
                    <option value={r} key={r}>
                      {r[0] + r.toLowerCase().slice(1)}
                    </option>
                  );
                })}
              </select>
            ) : (
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {emergencyContact.relationship
                  ? normalizeRelation(emergencyContact.relationship)
                  : "Not set"}
              </p>
            )}
            {errors.relationship && (
              <p className={errorText}>{errors.relationship.message}</p>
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
  );
};

export default EmergencyDetails;
