import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building2,
  Check,
  Globe,
  Hash,
  Home,
  Loader2,
  MapPin,
  Navigation,
  Pencil,
  X,
} from "lucide-react";

import { useLocationOptions } from "@/hooks/use-location-options.hook";
import { useMutate } from "@/hooks/use-mutate.hook";
import {
  addressSchema,
  type AddressForm,
} from "@/schemas/patient/address.schema";
import AdminAddressForm from "./admin-address-form.shared";
import { showNoChangesToast } from "./admin-profile.shared";
import type { AdminAddressCardProps } from "@/types/admin/profile.types";
import { updateAdminAddress } from "@/services/admin.service";

const addressDisplayFields = [
  { key: "country", label: "Country", icon: Globe },
  { key: "state", label: "State", icon: MapPin },
  { key: "city", label: "City", icon: Building2 },
  { key: "pincode", label: "Pincode", icon: Hash },
] as const;

const AdminAddressCard: React.FC<AdminAddressCardProps> = ({
  ownerId,
  initialAddress,
  isDark,
  primaryColor,
  palette,
  onAddressSaved,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const { countries, states, cities, handleCountryChange, handleStateChange } =
    useLocationOptions();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      ownerId,
      ...initialAddress,
    },
    mode: "onChange",
  });

  const country = watch("country");
  const state = watch("state");

  useEffect(() => {
    reset({ ownerId, ...initialAddress });
  }, [ownerId, initialAddress, reset]);

  useEffect(() => {
    if (country) handleCountryChange(country);
  }, [country, countries, handleCountryChange]);

  useEffect(() => {
    if (country && state) handleStateChange(country, state);
  }, [country, state, countries, handleStateChange]);

  const { mutate, isPending } = useMutate(updateAdminAddress, {
    onSuccess: (response) => {
      const saved = response?.data;

      onAddressSaved({
        addressLine: saved?.addressLine ?? watch("addressLine").trim(),
        country: saved?.country ?? watch("country"),
        state: saved?.state ?? watch("state"),
        city: saved?.city ?? watch("city"),
        pincode: saved?.pincode ?? watch("pincode").trim(),
      });

      setIsEditing(false);
    },
  });

  const hasAddress = Boolean(
    initialAddress.addressLine ||
    initialAddress.city ||
    initialAddress.state ||
    initialAddress.country ||
    initialAddress.pincode,
  );

  const startEdit = () => {
    reset({ ownerId, ...initialAddress });
    setIsEditing(true);
  };

  const cancelEdit = () => {
    reset({ ownerId, ...initialAddress });
    setIsEditing(false);
  };

  const onSubmit = handleSubmit((data) => {
    const trimmedLine = data.addressLine.trim();
    const trimmedPincode = data.pincode.trim();

    if (
      trimmedLine === initialAddress.addressLine &&
      data.country === initialAddress.country &&
      data.state === initialAddress.state &&
      data.city === initialAddress.city &&
      trimmedPincode === initialAddress.pincode
    ) {
      showNoChangesToast();
      setIsEditing(false);
      return;
    }

    mutate({
      ownerId,
      addressLine: trimmedLine,
      country: data.country,
      state: data.state,
      city: data.city,
      pincode: trimmedPincode,
    });
  });

  return (
    <div
      className={`w-full min-w-0 rounded-2xl p-4 sm:p-5 lg:p-6 ${palette.cardBg}`}
      style={palette.primaryCssVar}
    >
      <div
        className={`mb-5 flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-center sm:justify-between ${palette.divider}`}
      >
        <div className="min-w-0">
          <h3
            className={`flex items-center gap-2 text-sm font-semibold sm:text-base ${palette.heading}`}
          >
            <MapPin
              className="h-4.5 w-4.5 shrink-0"
              style={{ color: primaryColor }}
            />
            Address Details
          </h3>

          <p className={`mt-0.5 text-xs ${palette.muted}`}>
            Keep your administrative correspondence address up to date
          </p>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={startEdit}
            className={`flex w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:w-auto ${
              isDark ? "hover:bg-white/5" : "hover:bg-slate-100"
            }`}
            style={{
              backgroundColor: palette.primaryTint,
              color: primaryColor,
            }}
          >
            <Pencil size={13} />
            {hasAddress ? "Edit Address" : "Add Address"}
          </button>
        ) : (
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:flex-nowrap">
            <button
              type="button"
              onClick={cancelEdit}
              disabled={isPending}
              className={`flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-medium transition-colors disabled:cursor-not-allowed sm:flex-none ${
                isDark
                  ? "text-[#8b9ab0] hover:bg-white/5 hover:text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <X size={13} />
              Cancel
            </button>

            <button
              type="submit"
              form="admin-address-form"
              disabled={isPending}
              className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all disabled:cursor-not-allowed sm:flex-none"
              style={{
                backgroundColor: isPending ? palette.primaryTint : primaryColor,
                color: isPending ? primaryColor : palette.buttonText,
                opacity: isPending ? 0.7 : 1,
              }}
            >
              {isPending ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <Check size={13} />
              )}
              {isPending ? "Saving..." : "Save Address"}
            </button>
          </div>
        )}
      </div>

      {!isEditing ? (
        hasAddress ? (
          <div className="min-w-0 space-y-3 sm:space-y-4">
            <div
              className={`min-w-0 rounded-xl p-3 sm:p-4 ${palette.subCardBg}`}
            >
              <span
                className={`flex items-center gap-1.5 text-xs font-medium ${palette.muted}`}
              >
                <Home className="h-3.5 w-3.5 shrink-0" />
                Address Line
              </span>

              <p
                className={`mt-1 break-words text-sm font-semibold ${palette.heading}`}
              >
                {initialAddress.addressLine || "—"}
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {addressDisplayFields.map(({ key, label, icon: Icon }) => (
                <div
                  key={key}
                  className={`min-w-0 rounded-xl p-3 sm:p-4 ${palette.subCardBg}`}
                >
                  <span
                    className={`flex items-center gap-1.5 text-xs font-medium ${palette.muted}`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    {label}
                  </span>

                  <p
                    className={`mt-1 break-words text-sm font-semibold ${palette.heading}`}
                  >
                    {initialAddress[key] || "—"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            className={`flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-7 text-center sm:px-6 sm:py-8 ${palette.divider}`}
          >
            <div
              className="mb-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: palette.primaryTint,
                color: primaryColor,
              }}
            >
              <Navigation className="h-5 w-5" />
            </div>

            <p className={`text-sm font-semibold ${palette.heading}`}>
              No address added yet
            </p>

            <p className={`mt-1 max-w-sm text-xs ${palette.muted}`}>
              Add your location and correspondence details so your admin profile
              is complete.
            </p>
          </div>
        )
      ) : (
        <div className="min-w-0">
          <AdminAddressForm
            register={register}
            errors={errors}
            onSubmit={onSubmit}
            countries={countries}
            states={states}
            cities={cities}
            country={country}
            state={state}
            palette={palette}
          />
        </div>
      )}
    </div>
  );
};

export default AdminAddressCard;
