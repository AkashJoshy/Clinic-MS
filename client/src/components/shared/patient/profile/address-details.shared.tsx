import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building2,
  Globe,
  Hash,
  Home,
  Info,
  MapPin,
  Navigation,
  Pencil,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  addressSchema,
  type AddressForm,
} from "@/schemas/patient/address.schema";
import { emptyAddress } from "@/constants/patient.constant";
import { useLocationOptions } from "@/hooks/use-location-options.hook";
import { useAuthStore } from "@/store";
import { getContrastTextColor } from "@/helpers/color-palette.helper";
import type { AddressDetailsProps } from "@/types/patient/profile/profile.types";

const AddressDetails: React.FC<AddressDetailsProps> = ({
  address,
  handleSave,
  disabledInputClasses,
  inputClasses,
  labelClasses,
  handleChange,
  originalAddress,
  setAddress,
  setOriginalAddress,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const { primaryColor } = useAuthStore((state) => state.platform);

  const { countries, states, handleCountryChange, handleStateChange, cities } =
    useLocationOptions();

  const {
    handleSubmit,
    register,
    watch,
    reset,
    formState: { errors },
  } = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
    defaultValues: emptyAddress,
    mode: "onChange",
  });

  const country = watch("country");
  const state = watch("state");

  useEffect(() => {
    reset(address);
    setAddress(address);
    setOriginalAddress(address);
  }, [address]);

  const handleCancel = () => {
    reset(address);
    setIsEditing(false);
  };

  useEffect(() => {
    handleCountryChange(country);
  }, [country, countries]);

  useEffect(() => {
    handleStateChange(country, state);
  }, [country, state, countries]);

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
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/60 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <MapPin className="h-5 w-5" style={{ color: primaryColor }} />
            Address Details
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Your residential and correspondence location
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
        {isEditing ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <div className="md:col-span-2">
              <label className={labelClasses}>Address Line</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Home className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  {...register("addressLine")}
                  type="text"
                  className={`${inputClasses} pl-10`}
                  placeholder="House no, street, locality"
                />
              </div>
              {errors.addressLine && (
                <p className={errorText}>{errors.addressLine.message}</p>
              )}
            </div>

            <div>
              <label className={labelClasses}>Country</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Globe className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  {...register("country")}
                  className={`${inputClasses} pl-10 appearance-none`}
                >
                  <option value="">Select Country</option>
                  {countries.map((c) => (
                    <option key={c.isoCode} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              {errors.country && (
                <p className={errorText}>{errors.country.message}</p>
              )}
            </div>

            <div>
              <label className={labelClasses}>State</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  {...register("state")}
                  disabled={!country}
                  className={`${
                    !country ? disabledInputClasses : inputClasses
                  } pl-10 appearance-none`}
                >
                  <option value="">Select State</option>
                  {states.map((s) => (
                    <option key={s.isoCode} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              {!country ? (
                <p className="text-xs text-gray-400 mt-1">
                  Select a country first
                </p>
              ) : (
                errors.state && (
                  <p className={errorText}>{errors.state.message}</p>
                )
              )}
            </div>

            <div>
              <label className={labelClasses}>City</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Building2 className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  {...register("city")}
                  disabled={!state}
                  className={`${
                    !state ? disabledInputClasses : inputClasses
                  } pl-10 appearance-none`}
                >
                  <option value="">Select City</option>
                  {cities.map((c, idx) => (
                    <option key={`${c.name}-${idx}`} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              {!state ? (
                <p className="text-xs text-gray-400 mt-1">
                  Select a state first
                </p>
              ) : (
                errors.city && (
                  <p className={errorText}>{errors.city.message}</p>
                )
              )}
            </div>

            <div>
              <label className={labelClasses}>Pincode</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Hash className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  {...register("pincode")}
                  type="text"
                  className={`${inputClasses} pl-10`}
                  placeholder="Postal / ZIP code"
                />
              </div>
              {errors.pincode && (
                <p className={errorText}>{errors.pincode.message}</p>
              )}
            </div>
          </div>
        ) : (
          <>
            {address.addressLine ||
            address.city ||
            address.state ||
            address.country ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Home className="h-3.5 w-3.5" />
                    Address Line
                  </span>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {address.addressLine || "—"}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Globe className="h-3.5 w-3.5" />
                      Country
                    </span>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {address.country || "—"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <MapPin className="h-3.5 w-3.5" />
                      State
                    </span>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {address.state || "—"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Building2 className="h-3.5 w-3.5" />
                      City
                    </span>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {address.city || "—"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Hash className="h-3.5 w-3.5" />
                      Pincode
                    </span>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {address.pincode || "—"}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 px-6 py-8 text-center">
                <div
                  className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl"
                  style={primaryTint}
                >
                  <Navigation className="h-5 w-5" />
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  No address added yet
                </p>
                <p className="mt-1 max-w-sm text-xs text-slate-500">
                  Add your residential address so your patient profile is
                  complete.
                </p>
              </div>
            )}
          </>
        )}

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
              className="w-full cursor-pointer rounded-xl px-5 py-2.5 text-xs font-semibold shadow-sm transition-opacity hover:opacity-90 sm:w-auto"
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

export default AddressDetails;
