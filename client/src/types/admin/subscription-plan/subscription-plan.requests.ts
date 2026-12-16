import type { EntityStatus } from "@/types/shared/common/common.types";
import type {
  BaseSubscriptionData,
  SubscriptionPlan,
} from "./subscription-plan.types";

export interface CreateSubscriptionPlanPayload extends BaseSubscriptionData {}

export type GetSubscriptionPlansQueryParams = {
  search?: string | undefined;
  limit?: number | undefined;
  allPage?: number | undefined;
  activePage?: number | undefined;
  inactivePage?: number | undefined;
};

export type EditSubscriptionPlanPayload = Pick<SubscriptionPlan, "id"> &
  Partial<Omit<SubscriptionPlan, "id">>;

export interface UpdateSubscriptionPlanStatusPayload {
  id: string;
  status: EntityStatus;
}
