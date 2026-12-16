import { useState, useMemo, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  cancelSubscription,
  fetchSubscriptionHistory,
  fetchSubscriptionOverview,
  getSubscriptionUpgardeOptions,
} from "@/services/doctor";
import type { BillingCycle } from "@/types/admin/subscription-plan/subscription-plan.types";
import { getWalletBalance } from "@/services/shared";
import type { RouteRoleProps } from "@/types/auth/auth.types";
import { useAuthStore } from "@/store";
import { useMutate } from "./use-mutate.hook";
import type { BaseApiResponse } from "@/types/shared/common/common.types";
import type {
  AvailablePlanOption,
  DoctorSubscription,
  HistoryItemStatus,
  SubscriptionChangeOption,
  SubscriptionHistory,
  SubscriptionHistoryPaginatedResponse,
} from "@/types/doctor/subscription/doctor-subscription.types";
import type { WalletBalance } from "@/types/shared/wallet/wallet.types";
import type { GetSubscriptionHistoryQueryParams } from "@/types/doctor/subscription/doctor-subscription.requests";

const HISTORY_ITEMS_PER_PAGE = 5;
const HISTORY_SEARCH_DEBOUNCE_MS = 400;

export function useDoctorSubscription(roleOverride: RouteRoleProps) {
  const [subscription, setSubscription] = useState<DoctorSubscription | null>(
    null,
  );
  const [walletBalance, setWalletBalance] = useState<WalletBalance | null>(
    null,
  );
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("MONTHLY");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | HistoryItemStatus>(
    "ALL",
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedInvoice, setSelectedInvoice] =
    useState<SubscriptionHistory | null>(null);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [upgradeTargetPlan, setUpgradeTargetPlan] =
    useState<AvailablePlanOption | null>(null);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  const [isPaymentMethodModalOpen, setIsPaymentMethodModalOpen] =
    useState(false);

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState<
    "WALLET" | "ONLINE" | null
  >(null);

  const [upgradeOptions, setUpgradeOptions] = useState<
    SubscriptionChangeOption[]
  >([]);

  const user = useAuthStore((state) => state.users[roleOverride]);

  const doctor = useAuthStore((state) => state.doctor);

  const doctorId = doctor?.doctor?.id;

  const {
    data: overviewResponse,
    isPending: isOverviewPending,
    isFetching: isOverviewFetching,
    isError: isOverviewError,
  } = useQuery({
    queryKey: ["current_subscription_plan"],
    queryFn: fetchSubscriptionOverview,
  });

  const availablePlans = overviewResponse?.data?.availablePlans ?? [];

  const currentSubscription = overviewResponse?.data?.current ?? null;

  useEffect(() => {
    if (!overviewResponse?.data) return;

    setSubscription(currentSubscription);
  }, [overviewResponse, currentSubscription]);

  const { isPending: isCancelPending, mutate } = useMutate(cancelSubscription, {
    onSuccess() {
      setSubscription((prev) => {
        if (!prev) return prev;

        return {
          ...prev,
          status: "CANCELLED",
          autoRenew: false,
        };
      });

      setIsCancelModalOpen(false);

      toast("Subscription set to cancel at end of current period.", {
        icon: "ℹ️",
        duration: 4000,
      });
    },
  });

  useEffect(() => {
    if (!user?.id) return;

    const fetchBalance = async () => {
      try {
        const res = await getWalletBalance({
          id: user.id!,
          ownerRole: roleOverride,
        });

        if (res.data) {
          setWalletBalance(res.data);
        }
      } catch (error: any) {
        toast.error(error.message);
      }
    };

    fetchBalance();
  }, [user?.id, roleOverride]);

  useEffect(() => {
    if (!doctorId) return;

    const fetchUpgradeOptions = async () => {
      try {
        const data = await getSubscriptionUpgardeOptions(doctorId);

        setUpgradeOptions(data.data.options ?? []);
      } catch (error: any) {
        toast.error(error.message);
      }
    };

    fetchUpgradeOptions();
  }, [doctorId]);

  const selectedUpgradeOption = useMemo(() => {
    if (!upgradeTargetPlan) return null;

    return (
      upgradeOptions.find((option) => option.planId === upgradeTargetPlan.id) ??
      null
    );
  }, [upgradeOptions, upgradeTargetPlan]);

  const creditAmount = selectedUpgradeOption?.unusedSubscriptionCredit ?? 0;

  const payableAmount = selectedUpgradeOption?.payableAmount ?? 0;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, HISTORY_SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const historyQueryParams = useMemo<GetSubscriptionHistoryQueryParams>(
    () => ({
      page: currentPage,
      limit: HISTORY_ITEMS_PER_PAGE,
      search: debouncedSearch || undefined,
      status: statusFilter,
    }),
    [currentPage, debouncedSearch, statusFilter],
  );

  const {
    data: historyResponse,
    isLoading: isHistoryLoading,
    refetch: refetchHistory,
  } = useQuery<BaseApiResponse<SubscriptionHistoryPaginatedResponse>>({
    queryKey: ["doctor-subscription-history", historyQueryParams],
    queryFn: () => fetchSubscriptionHistory(historyQueryParams),
    placeholderData: (previousData) => previousData,
  });

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleStatusFilterChange = (status: "ALL" | HistoryItemStatus) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setDebouncedSearch("");
    setStatusFilter("ALL");
    setCurrentPage(1);
  };

  const handleOpenInvoiceModal = (invoice: SubscriptionHistory) => {
    setSelectedInvoice(invoice);
    setIsInvoiceModalOpen(true);
  };

  const handleCloseInvoiceModal = () => {
    setIsInvoiceModalOpen(false);
    setSelectedInvoice(null);
  };

  const handleDownloadInvoice = (invoice: SubscriptionHistory) => {
    toast.success(`Downloading invoice ${invoice.planName}...`, {
      icon: "📄",
    });
  };

  const handleOpenUpgradeModal = (plan?: AvailablePlanOption) => {
    const target =
      plan ??
      availablePlans.find((p) => p.tier === "ENTERPRISE") ??
      availablePlans[0];

    if (!target) {
      toast.error("No subscription plans are currently available.");
      return;
    }

    setUpgradeTargetPlan(target);
    setIsUpgradeModalOpen(true);
  };

  const handleCloseUpgradeModal = () => {
    setIsUpgradeModalOpen(false);
    setUpgradeTargetPlan(null);
  };

  const handleToggleAutoRenew = () => {
    const nextState = !subscription?.autoRenew;

    if (subscription) {
      setSubscription((prev) => {
        if (!prev) return prev;

        return {
          ...prev,
          autoRenew: nextState,
        };
      });
    }

    if (nextState) {
      toast.success(
        "Auto-renewal enabled. Your subscription will renew seamlessly.",
      );
    } else {
      toast(
        "Auto-renewal disabled. Your access remains active until the billing period ends.",
        {
          icon: "⚠️",
        },
      );
    }
  };

  const currentPlanName = useMemo(() => {
    return (
      availablePlans.find((p) => p.id === subscription?.planId)?.name ??
      "Current subscription"
    );
  }, [availablePlans, subscription]);

  const handleConfirmUpgrade = (
    targetPlan: AvailablePlanOption,
    chosenCycle: BillingCycle,
  ) => {
    setIsPaymentModalOpen(true);

    const newPrice =
      chosenCycle === "YEARLY"
        ? targetPlan.yearlyPrice
        : targetPlan.monthlyPrice;

    setSubscription((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        planId: targetPlan.id,
        planName: targetPlan.name,
        tier: targetPlan.tier,
        price: newPrice,
        billingCycle: chosenCycle,
        status: "ACTIVE",
        daysRemaining: chosenCycle === "YEARLY" ? 365 : 30,
        usage: {
          ...prev.usage,
          consultations: {
            ...prev.usage.consultations,
            total: targetPlan.tier === "ENTERPRISE" ? 1000 : 250,
          },
          staffAccounts: {
            ...prev.usage.staffAccounts,
            total: targetPlan.tier === "ENTERPRISE" ? 50 : 5,
          },
        },
      };
    });

    setIsUpgradeModalOpen(false);

    toast.success(`Successfully switched to ${targetPlan.name}!`);
  };

  const handleCancelSubscription = (reason?: string) => {
    if (!doctorId || !subscription?.planId) {
      toast.error("Unable to cancel the current subscription.");
      return;
    }

    mutate({
      doctorId,
      planId: subscription.planId,
      cancellationMessage: "sfsdfsdsdds",
      cancellationReason: reason!,
    });
  };

  const handleUpdatePaymentMethod = (
    brand: string,
    last4: string,
    expiry: string,
  ) => {
    setSubscription((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        paymentMethod: { brand, last4, expiry },
      };
    });

    setIsPaymentMethodModalOpen(false);

    toast.success("Payment method updated successfully!");
  };

  console.log(`Data from the subscription overView Query`);
  console.log();

  return {
    subscription,
    plans: availablePlans,
    currentPlanName,
    isOverviewPending: isOverviewPending || isOverviewFetching,
    isOverviewError,
    history: historyResponse?.data?.data ?? [],
    totalHistoryCount: historyResponse?.data?.total ?? 0,
    totalPages: historyResponse?.data?.totalPages ?? 1,
    currentPage,
    isHistoryLoading,
    refetchHistory,
    handlePageChange,
    searchQuery,
    setSearchQuery: handleSearchChange,
    statusFilter,
    setStatusFilter: handleStatusFilterChange,
    handleResetFilters,
    setSubscription,
    billingCycle,
    setBillingCycle,
    selectedInvoice,
    isInvoiceModalOpen,
    handleOpenInvoiceModal,
    handleCloseInvoiceModal,
    handleDownloadInvoice,
    upgradeTargetPlan,
    isUpgradeModalOpen,
    handleOpenUpgradeModal,
    handleCloseUpgradeModal,
    handleConfirmUpgrade,
    selectedUpgradeOption,
    creditAmount,
    payableAmount,
    isCancelModalOpen,
    setIsCancelModalOpen,
    handleCancelSubscription,
    isCancelPending,
    isPaymentMethodModalOpen,
    setIsPaymentMethodModalOpen,
    handleUpdatePaymentMethod,
    isPaymentModalOpen,
    isProcessing,
    setIsProcessing,
    isWalletModalOpen,
    setIsWalletModalOpen,
    walletBalance,
    paymentMethod,
    setPaymentMethod,
    handleToggleAutoRenew,
  };
}
