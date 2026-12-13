import { Types } from "mongoose";
import { SubscriptionPlan } from "../../domain/entities/subscription-plan.entity.ts";
import type { ISubscriptionPlanPersistence } from "../models/subscription/subscription-plan.types.ts";

export class SubscriptionPlanPersistenceMapper {
  static toDomain(doc: ISubscriptionPlanPersistence): SubscriptionPlan {
    return SubscriptionPlan.create({
      id: doc._id.toString(),
      name: doc.name,
      tagline: doc.tagline,
      description: doc.description,
      price: doc.price,
      currency: doc.currency,
      billingCycle: doc.billingCycle,
      colorTheme: doc.colorTheme,
      badgeText: doc.badgeText,
      isPopular: doc.isPopular,
      status: doc.status,
      features: doc.features.map((feature) => ({
        id: feature.id,
        name: feature.name,
        isIncluded: feature.isIncluded,
      })),
      activeSubscribersCount: doc.activeSubscribersCount,
      paletteIds: doc.paletteIds.map((paletteId) => paletteId.toString()),
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(
    entity: SubscriptionPlan,
  ): Partial<ISubscriptionPlanPersistence> {
    return {
      ...(entity.id && { _id: new Types.ObjectId(entity.id) }),
      name: entity.name,
      tagline: entity.tagline,
      description: entity.description,
      price: entity.price,
      currency: entity.currency,
      billingCycle: entity.billingCycle,
      colorTheme: entity.colorTheme,
      badgeText: entity.badgeText,
      isPopular: entity.isPopular,
      status: entity.status,
      features: entity.features.map((feature) => ({
        id: feature.id,
        name: feature.name,
        isIncluded: feature.isIncluded,
      })),
      activeSubscribersCount: entity.activeSubscribersCount,
      paletteIds: entity.paletteIds.map(
        (paletteId) => new Types.ObjectId(paletteId),
      ),
      ...(entity.createdAt && { createdAt: entity.createdAt ?? null }),
      ...(entity.updatedAt && { updatedAt: entity.updatedAt ?? null }),
    };
  }
}
