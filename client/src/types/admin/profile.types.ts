import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { UserWithTheme } from "../shared/user.types";
import type { AddressForm } from "@/schemas/patient/address.schema";
import type { ICity, ICountry, IState } from "country-state-city";

export interface AdminAddressState {
  addressLine: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
}

export interface ThemePalette {
  pageBg: string;
  cardBg: string;
  subCardBg: string;
  heading: string;
  muted: string;
  divider: string;
  input: string;
  disabledInput: string;
  label: string;
  primaryTint: string;
  primaryBorder: string;
  buttonText: string;
  primaryCssVar: React.CSSProperties;
}

export interface AdminIdentityCardProps {
  admin: UserWithTheme;
  isDark: boolean;
  primaryColor: string;
  palette: ThemePalette;
}

export interface AdminAccountInfoCardProps {
  admin: UserWithTheme;
  primaryColor: string;
  palette: ThemePalette;
}

export interface AdminUserDetailsCardProps {
  admin: UserWithTheme;
  isDark: boolean;
  primaryColor: string;
  palette: ThemePalette;
  onUpdateAdmin: (partial: Partial<UserWithTheme>) => void;
}

export interface AdminAddressCardProps {
  ownerId: string;
  initialAddress: AdminAddressState;
  isDark: boolean;
  primaryColor: string;
  palette: ThemePalette;
  onAddressSaved: (nextAddress: AdminAddressState) => void;
}

export interface AdminAddressFormProps {
  register: UseFormRegister<AddressForm>;
  errors: FieldErrors<AddressForm>;
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  countries: ICountry[];
  states: IState[];
  cities: ICity[];
  country: string;
  state: string;
  palette: ThemePalette;
}
