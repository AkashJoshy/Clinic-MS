import { Types } from "mongoose";

import { DoctorSubscriptionHistory } from "../../domain/entities/doctor-subscription-history.entity.ts";
import type { IDoctorSubscriptionHistory } from "../models/doctor-subscription-history/doctor-subscription-history.types.ts";

export class DoctorSubscriptionHistoryPersistenceMapper {
  static toDomain(
    doc: IDoctorSubscriptionHistory,
  ): DoctorSubscriptionHistory {
    return DoctorSubscriptionHistory.create({
      id: doc._id.toString(),
      doctorId: doc.doctorId.toString(),
      subscriptionId: doc.subscriptionId.toString(),
      planId: doc.planId.toString(),
      planName: doc.planName,
      action: doc.action,
      status: doc.status,
      billingCycle: doc.billingCycle,
      price: doc.price,
      currency: doc.currency,
      features: (doc.features ?? []).map((feature) => ({
        id: feature.id,
        name: feature.name,
        isIncluded: feature.isIncluded,
      })),
      previousPlanId: doc.previousPlanId?.toString() ?? null,
      previousPlanName: doc.previousPlanName ?? null,
      previousPrice: doc.previousPrice ?? null,
      paymentMethod: doc.paymentMethod ?? null,
      transactionId: doc.transactionId ?? null,
      description: doc.description ?? null,
      metadata: doc.metadata ? { ...doc.metadata } : null,
      performedAt: doc.performedAt,
      createdAt: doc.createdAt ?? null,
    });
  }

  static toPersistence(
    entity: DoctorSubscriptionHistory,
  ): Partial<IDoctorSubscriptionHistory> {
    return {
      doctorId: new Types.ObjectId(entity.doctorId),
      subscriptionId: new Types.ObjectId(entity.subscriptionId),
      planId: new Types.ObjectId(entity.planId),
      planName: entity.planName,
      action: entity.action,
      status: entity.status,
      billingCycle: entity.billingCycle,
      price: entity.price,
      currency: entity.currency,
      features: entity.features.map((feature) => ({
        id: feature.id,
        name: feature.name,
        isIncluded: feature.isIncluded,
      })),
      previousPlanId: entity.previousPlanId
        ? new Types.ObjectId(entity.previousPlanId)
        : null,
      previousPlanName: entity.previousPlanName,
      previousPrice: entity.previousPrice,
      paymentMethod: entity.paymentMethod,
      transactionId: entity.transactionId,
      description: entity.description,
      metadata: entity.metadata ? { ...entity.metadata } : null,
      performedAt: entity.performedAt,
      ...(entity.createdAt && { createdAt: entity.createdAt }),
    };
  }
}