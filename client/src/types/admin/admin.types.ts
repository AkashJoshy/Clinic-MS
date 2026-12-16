import type { LucideIcon } from "lucide-react";
import type {
  ApprovalStatus,
  FileUpdateMethods,
} from "../shared/common/common.types";

export type AllApprovalsProps = {
  icon?: React.ElementType;
  name: string;
  isDark: boolean;
};

export type SelectedDocument = {
  id: string;
  name: string;
  action: FileUpdateMethods;
  status: ApprovalStatus;
};

export type NotFoundProps = {
  name: string;
  description: string;
  toNavigate: string;
};

export interface PendingApprovalProps {
  name: string;
  isDark: boolean;
}

export interface PageHeaderProps {
  icon: LucideIcon;
  title: string;
  description: string;
  isDark: boolean;
}

export interface DocumentPreviewModalProps {
  previewImage: string | null;
  onClose: () => void;
  isDark: boolean;
}

export type BaseStatsResponse = {
  total: number;
  active: number;
  inactive: number;
};

export interface DocumentVerificationModalProps {
  documentName: string;
  action: "VERIFY" | "REJECT";
  service: () => void;
  onClose: () => void;
  isLoading?: boolean;
  isDark: boolean;
}
