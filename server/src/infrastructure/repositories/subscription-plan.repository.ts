import { BaseRepository } from "./base/base.repository.ts";
import type { ISubscriptionPlanPersistence } from "../models/subscription/subscription-plan.types.ts";
import { SubscriptionPlanModel } from "../models/subscription/subscription-plan.model.ts";
import type { ISubscriptionPlanRepository } from "../../domain/repositories/i-subscription-plan.repository.ts";
import { SubscriptionPlan } from "../../domain/entities/subscription-plan.entity.ts";
import type { BillingCycle } from "../../domain/types/subscription-plan.types.ts";
import { SubscriptionPlanPersistenceMapper } from "../mappers/subscription-plan.persistence-mapper.ts";

export class SubscriptionPlanRepository
  extends BaseRepository<SubscriptionPlan, ISubscriptionPlanPersistence>
  implements ISubscriptionPlanRepository
{
  constructor() {
    super(SubscriptionPlanModel);
  }

  async findAllActive(): Promise<SubscriptionPlan[]> {
    const subscriptionPlans = await SubscriptionPlanModel.find({
      status: "ACTIVE",
    });

    return subscriptionPlans.map((plan) => this.toDomain(plan));
  }

  async existsByNameAndBillingCycle(
    name: string,
    billingCycle: BillingCycle,
    excludePlanId?: string,
  ): Promise<boolean> {
    const escapedName = name.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const exists = await SubscriptionPlanModel.exists({
      name: {
        $regex: `^${escapedName}$`,
        $options: "i",
      },
      billingCycle,
    });

    if (excludePlanId) {
      return exists?._id.toString() == excludePlanId ? false : true;
    }

    return exists !== null;
  }

  protected toDomain(doc: ISubscriptionPlanPersistence) {
    return SubscriptionPlanPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(
    entity: SubscriptionPlan,
  ): Partial<ISubscriptionPlanPersistence> {
    return SubscriptionPlanPersistenceMapper.toPersistence(entity);
  }
}
