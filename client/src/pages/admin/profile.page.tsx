import React, { useEffect, useMemo, useState } from "react";
import { UserRound } from "lucide-react";

import AdminAccountInfoCard from "@/components/shared/admin/profile/admin-account-info.shared";
import AdminAddressCard from "@/components/shared/admin/profile/admin-address-details.shared";
import AdminIdentityCard from "@/components/shared/admin/profile/admin-identity-card.shared";
import {
  emptyAdminAddress,
  getAdminProfileTheme,
} from "@/components/shared/admin/profile/admin-profile.shared";
import AdminUserDetailsCard from "@/components/shared/admin/profile/admin-user-details.shared";
import AdminPageHeader from "@/components/shared/page-header.shared";
import { ROLE_VALUES } from "@/constants/role.constants";
import { useAuthStore } from "@/store";
import type { UserWithTheme } from "@/types/shared/user.types";
import type { AdminAddressState } from "@/types/admin/profile.types";

const AdminProfilePage: React.FC = () => {
  const admin = useAuthStore((state) => state.users.admin);
  const updateUser = useAuthStore((state) => state.updateUser);
  const { primaryColor } = useAuthStore((state) => state.platform);

  const isDark = admin?.theme === "DARK";

  const initialAddressFromStore = useMemo<AdminAddressState>(() => {
    const maybeAddress = (
      admin as (UserWithTheme & { address?: Partial<AdminAddressState> }) | null
    )?.address;
    if (!maybeAddress) return emptyAdminAddress;

    return {
      addressLine: maybeAddress.addressLine ?? "",
      country: maybeAddress.country ?? "",
      state: maybeAddress.state ?? "",
      city: maybeAddress.city ?? "",
      pincode: maybeAddress.pincode ?? "",
    };
  }, [admin]);

  const [address, setAddress] = useState<AdminAddressState>(
    initialAddressFromStore,
  );

  useEffect(() => {
    setAddress(initialAddressFromStore);
  }, [initialAddressFromStore]);

  const palette = useMemo(
    () => getAdminProfileTheme(isDark, primaryColor),
    [isDark, primaryColor],
  );

  const handleUpdateAdminOnly = (partial: Partial<UserWithTheme>) => {
    const cleanedPartial: Partial<UserWithTheme> = {};
    if (partial.fullName !== undefined)
      cleanedPartial.fullName = partial.fullName;
    if (partial.phone !== undefined) cleanedPartial.phone = partial.phone;
    if (partial.updatedAt !== undefined)
      cleanedPartial.updatedAt = partial.updatedAt;

    updateUser(cleanedPartial, ROLE_VALUES.lower.ADMIN);
  };

  if (!admin) {
    return (
      <div
        className={`relative min-h-full space-y-6 border p-6 shadow-2xs lg:p-8 ${palette.pageBg}`}
      >
        <AdminPageHeader
          icon={UserRound}
          title="My Profile"
          description="Manage your administrator account details and address"
          isDark={isDark}
        />
        <div className={`rounded-2xl p-8 text-center ${palette.cardBg}`}>
          <p className={`text-sm font-medium ${palette.muted}`}>
            Administrator profile data is not available in the current session.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative min-h-full space-y-6 border p-4 shadow-2xs transition-colors sm:p-6 lg:p-8 ${palette.pageBg}`}
    >
      <AdminPageHeader
        icon={UserRound}
        title="My Profile"
        description="Manage your administrator user details and correspondence address"
        isDark={isDark}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-1">
          <AdminIdentityCard
            admin={admin}
            isDark={isDark}
            primaryColor={primaryColor}
            palette={palette}
          />
          <AdminAccountInfoCard
            admin={admin}
            primaryColor={primaryColor}
            palette={palette}
          />
        </div>

        <div className="space-y-6 lg:col-span-2">
          <AdminUserDetailsCard
            admin={admin}
            isDark={isDark}
            primaryColor={primaryColor}
            palette={palette}
            onUpdateAdmin={handleUpdateAdminOnly}
          />
          <AdminAddressCard
            ownerId={admin.id ?? ""}
            initialAddress={address}
            isDark={isDark}
            primaryColor={primaryColor}
            palette={palette}
            onAddressSaved={setAddress}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminProfilePage;
