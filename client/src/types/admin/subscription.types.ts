import type { SubscriptionFormValues } from "@/schemas/admin/subscription.schema";
import type { ColorPalette } from "./color-palette.types";
import type { ColorPaletteFormData } from "@/schemas/admin/admin.schema";
import type { EntityStatus, PaginatedData } from "../shared/common.types";

export type BillingCycle = "MONTHLY" | "QUARTERLY" | "YEARLY" | "LIFETIME";

export type SubscriptionTab = "PLANS" | "PALETTES";

export interface SubscriptionFeature {
  id: string;
  name: string;
  isIncluded: boolean;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  price: number;
  currency: string;
  billingCycle: BillingCycle;
  status: EntityStatus;
  isPopular?: boolean;
  badgeText?: string;
  features: SubscriptionFeature[];
  activeSubscribersCount: number;
  colorTheme?: "emerald" | "blue" | "purple" | "amber";
  paletteIds: string[];
  createdAt?: string;
  updatedAt?: string;
}

export type EditSubscriptionPlan = Omit<SubscriptionPlan, "id">;

export type BaseSubscriptionData = Omit<
  SubscriptionPlan,
  "createdAt" | "updatedAt"
>;

export interface SubscriptionStats {
  totalPlans: number;
  activePlans: number;
  totalSubscribers: number;
  estimatedMonthlyRevenue: number;
}

export type UpdateSubscriptionStatusData = {
  id: string;
  status: EntityStatus;
};

export interface SubscriptionManagementResponse {
  all: PaginatedData<SubscriptionPlan>;
  active: PaginatedData<SubscriptionPlan>;
  inactive: PaginatedData<SubscriptionPlan>;
  stats?: SubscriptionStats;
}

export type GetAllSubscriptionPlansQueryParams = {
  search?: string | undefined;
  limit?: number | undefined;
  allPage?: number | undefined;
  activePage?: number | undefined;
  inactivePage?: number | undefined;
};

export interface SubscriptionPaletteSelectorProps {
  value: string[];
  onChange: (paletteIds: string[]) => void;
  palettes: ColorPalette[];
  isDark: boolean;
  error?: string;
}

export interface SubscriptionCardProps {
  plan: SubscriptionPlan;
  onEdit: (plan: SubscriptionPlan) => void;
  onToggleStatus: (plan: SubscriptionPlan) => void;
  isDark: boolean;
}

export interface SubscriptionHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: "ALL" | EntityStatus;
  onStatusFilterChange: (status: "ALL" | EntityStatus) => void;
  onOpenCreateModal: () => void;
  counts: {
    all: number;
    active: number;
    inactive: number;
  };
  isDark: boolean;
}

export interface SubscriptionFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: SubscriptionFormValues) => void;
  initialData?: SubscriptionPlan | null;
  palettes?: ColorPalette[];
  isSubmitting?: boolean;
  isDark: boolean;
}

export interface SubscriptionStatusModalProps {
  plan: SubscriptionPlan;
  onConfirm: () => void;
  onClose: () => void;
  isUpdating?: boolean;
  isDark: boolean;
}

export interface SubscriptionStatsProps {
  stats: SubscriptionStats;
  isDark: boolean;
}

export interface SubscriptionFeatureItemProps {
  feature: SubscriptionFeature;
  isDark: boolean;
}