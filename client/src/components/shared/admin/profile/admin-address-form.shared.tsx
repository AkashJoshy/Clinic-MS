import type { AdminAddressFormProps } from "@/types/admin/profile.types";
import React from "react";

const AdminAddressForm: React.FC<AdminAddressFormProps> = ({
  register,
  errors,
  onSubmit,
  countries,
  states,
  cities,
  country,
  state,
  palette,
}) => {
  return (
    <form
      id="admin-address-form"
      onSubmit={onSubmit}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      <input type="hidden" {...register("ownerId")} />

      <div className="sm:col-span-2">
        <label htmlFor="admin-addressLine" className={palette.label}>
          Address Line
        </label>
        <input
          id="admin-addressLine"
          type="text"
          placeholder="Street, building, floor, or suite"
          {...register("addressLine")}
          className={palette.input}
        />
        {errors.addressLine && (
          <p className="mt-1 text-xs text-red-500">
            {errors.addressLine.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="admin-country" className={palette.label}>
          Country
        </label>
        <select
          id="admin-country"
          {...register("country")}
          className={palette.input}
        >
          <option value="">Select Country</option>
          {countries.map((item) => (
            <option key={item.isoCode} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
        {errors.country && (
          <p className="mt-1 text-xs text-red-500">{errors.country.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="admin-state" className={palette.label}>
          State
        </label>
        <select
          id="admin-state"
          {...register("state")}
          disabled={!country}
          className={country ? palette.input : palette.disabledInput}
        >
          <option value="">Select State</option>
          {states.map((item) => (
            <option key={item.isoCode} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
        {errors.state && (
          <p className="mt-1 text-xs text-red-500">{errors.state.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="admin-city" className={palette.label}>
          City
        </label>
        <select
          id="admin-city"
          {...register("city")}
          disabled={!state}
          className={state ? palette.input : palette.disabledInput}
        >
          <option value="">Select City</option>
          {cities.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
        {errors.city && (
          <p className="mt-1 text-xs text-red-500">{errors.city.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="admin-pincode" className={palette.label}>
          Pincode
        </label>
        <input
          id="admin-pincode"
          type="text"
          placeholder="6-digit pincode"
          {...register("pincode")}
          className={palette.input}
        />
        {errors.pincode && (
          <p className="mt-1 text-xs text-red-500">{errors.pincode.message}</p>
        )}
      </div>
    </form>
  );
};

export default AdminAddressForm;
