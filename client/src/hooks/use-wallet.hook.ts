import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store";
import { INITIAL_STATS } from "@/components/shared/wallet/mock-data";
import type {
  Wallet,
  WalletStats,
  WalletTransaction,
  WalletTransactionsPaginatedResponse,
  WalletTransactionStatus,
  WalletTransactionType,
} from "@/types/shared/wallet/wallet.types";
import type { BaseApiResponse } from "@/types/shared/common/common.types";
import { fetchWallet, fetchWalletTransactions } from "@/services/shared";
import type { GetWalletTransactionsParams } from "@/types/shared/wallet/wallet.requests";

const TRANSACTIONS_PER_PAGE = 10;
const SEARCH_DEBOUNCE_MS = 400;

const useWallet = (roleOverride: "doctor" | "patient" | "admin") => {
  const location = useLocation();

  const isDoctorRoute =
    roleOverride === "doctor" || location.pathname.startsWith("/doctor");

  const users = useAuthStore((state) => state.users);

  const userId = users[roleOverride]?.id;

  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);

  const [stats, setStats] = useState<WalletStats>(INITIAL_STATS);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<WalletTransactionType | "ALL">(
    "ALL",
  );
  const [statusFilter, setStatusFilter] = useState<
    WalletTransactionStatus | "ALL"
  >("ALL");

  const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [isStatementsOpen, setIsStatementsOpen] = useState(false);
  const [isPaymentMethodsOpen, setIsPaymentMethodsOpen] = useState(false);

  const [selectedTxn, setSelectedTxn] = useState<WalletTransaction | null>(
    null,
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const loadWallet = useCallback(async () => {
    if (!userId) return;

    const data = await fetchWallet({
      id: userId,
      ownerRole: roleOverride,
    });

    if (data.data) {
      setWallet(data.data.wallet);
    }
  }, [userId, roleOverride]);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      try {
        if (!userId) return;

        const data = await fetchWallet({
          id: userId,
          ownerRole: roleOverride,
        });

        if (cancelled) return;

        if (data.data) {
          setWallet(data.data.wallet);
        }
      } catch (error: unknown) {
        if (cancelled) return;

        const message =
          error instanceof Error ? error.message : "Failed to load wallet";

        toast.error(message);
      }
    };

    void fetchData();

    return () => {
      cancelled = true;
    };
  }, [userId, roleOverride]);

  const transactionQueryParams = useMemo<GetWalletTransactionsParams | null>(
    () =>
      userId
        ? {
            id: userId,
            ownerRole: roleOverride,
            page: currentPage,
            limit: TRANSACTIONS_PER_PAGE,
            type: typeFilter,
            status: statusFilter,
            search: debouncedSearch || undefined,
          }
        : null,
    [
      userId,
      roleOverride,
      currentPage,
      typeFilter,
      statusFilter,
      debouncedSearch,
    ],
  );

  const {
    data: transactionsResponse,
    isLoading: isTransactionsLoading,
    refetch: refetchTransactions,
  } = useQuery<BaseApiResponse<WalletTransactionsPaginatedResponse>>({
    queryKey: ["wallet-transactions", transactionQueryParams],
    queryFn: () => fetchWalletTransactions(transactionQueryParams!),
    enabled: Boolean(transactionQueryParams),
    placeholderData: (previousData) => previousData,
  });

  useEffect(() => {
    if (transactionsResponse?.data?.data) {
      setTransactions(transactionsResponse.data.data);
    }
  }, [transactionsResponse]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  }, []);

  const handleTypeFilterChange = useCallback(
    (type: WalletTransactionType | "ALL") => {
      setTypeFilter(type);
      setCurrentPage(1);
    },
    [],
  );

  const handleStatusFilterChange = useCallback(
    (status: WalletTransactionStatus | "ALL") => {
      setStatusFilter(status);
      setCurrentPage(1);
    },
    [],
  );

  const walletHolder = isDoctorRoute
    ? users?.doctor?.fullName
      ? `Dr. ${users.doctor.fullName}`
      : "Doctor Wallet"
    : users[roleOverride]?.fullName || "Patient Wallet";

  const handleSuccessDeposit = useCallback(
    (newTxn: WalletTransaction, amount: number) => {
      setTransactions((prev) => [newTxn, ...prev]);

      setStats((prev) => ({
        ...prev,
        totalBalance: prev.totalBalance + amount,
        availableBalance: prev.availableBalance + amount,
        totalEarnings: prev.totalEarnings + amount,
      }));

      void refetchTransactions();
    },
    [refetchTransactions],
  );

  const handleSuccessWithdraw = useCallback(
    (newTxn: WalletTransaction, amount: number) => {
      setTransactions((prev) => [newTxn, ...prev]);

      setStats((prev) => ({
        ...prev,
        totalBalance: Math.max(0, prev.totalBalance - amount),
        availableBalance: Math.max(0, prev.availableBalance - amount),
        totalSpent: prev.totalSpent + amount,
      }));

      void refetchTransactions();
    },
    [refetchTransactions],
  );

  const handleBalanceUpdate = useCallback(
    (newBalance: string, walletTransaction: WalletTransaction) => {
      setWallet((current) => {
        if (!current) return null;

        return {
          ...current,
          balance: Number(newBalance),
        };
      });

      setTransactions((previousTransactions) => [
        walletTransaction,
        ...previousTransactions,
      ]);

      void refetchTransactions();
    },
    [refetchTransactions],
  );

  const handleDownloadReceipt = useCallback((txn: WalletTransaction) => {
    toast.success(`Receipt for ${txn.referenceId} downloaded successfully!`, {
      icon: "🧾",
    });
  }, []);

  const handleScrollToTransactions = useCallback(() => {
    document
      .getElementById("wallet-activity-section")
      ?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return {
    wallet,
    setWallet,
    transactions,
    setTransactions,
    totalTransactions: transactionsResponse?.data?.total ?? transactions.length,
    currentPage,
    totalPages: transactionsResponse?.data?.totalPages ?? 1,
    isTransactionsLoading,
    refetchTransactions,
    handlePageChange,
    searchQuery,
    setSearchQuery: handleSearchChange,
    typeFilter,
    setTypeFilter: handleTypeFilterChange,
    statusFilter,
    setStatusFilter: handleStatusFilterChange,
    stats,
    setStats,
    walletHolder,
    isDoctorRoute,
    loadWallet,
    handleSuccessDeposit,
    handleSuccessWithdraw,
    handleBalanceUpdate,
    handleDownloadReceipt,
    handleScrollToTransactions,
    isAddMoneyOpen,
    setIsAddMoneyOpen,
    isWithdrawOpen,
    setIsWithdrawOpen,
    isStatementsOpen,
    setIsStatementsOpen,
    isPaymentMethodsOpen,
    setIsPaymentMethodsOpen,
    selectedTxn,
    setSelectedTxn,
  };
};

export default useWallet;
