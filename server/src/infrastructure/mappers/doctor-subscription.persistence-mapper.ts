import { Types } from "mongoose";

import { DoctorSubscription } from "../../domain/entities/doctor-subscription.entity.ts";
import type { IDoctorSubscription } from "../models/doctor-subscription/doctor-subscription.types.ts";

export class DoctorSubscriptionPersistenceMapper {
  static toDomain(doc: IDoctorSubscription): DoctorSubscription {
    return DoctorSubscription.create({
      id: doc._id.toString(),
      doctorId: doc.doctorId.toString(),
      planId: doc.planId.toString(),
      status: doc.status,
      billingCycle: doc.billingCycle,
      price: doc.price,
      currency: doc.currency,
      features: (doc.features ?? []).map((feature) => ({
        id: feature.id,
        name: feature.name,
        isIncluded: feature.isIncluded,
      })),
      startedAt: doc.startedAt,
      currentPeriodStart: doc.currentPeriodStart,
      currentPeriodEnd: doc.currentPeriodEnd,
      autoRenew: doc.autoRenew,
      paymentMethod: doc.paymentMethod,
      cancelledAt: doc.cancelledAt,
      cancellationReason: doc.cancellationReason,
      cancellationMessage: doc.cancellationMessage,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toPersistence(
    entity: DoctorSubscription,
  ): Partial<IDoctorSubscription> {
    return {
      doctorId: new Types.ObjectId(entity.doctorId),
      planId: new Types.ObjectId(entity.planId),
      status: entity.status,
      billingCycle: entity.billingCycle,
      price: entity.price,
      currency: entity.currency,
      features: entity.features.map((feature) => ({
        id: feature.id,
        name: feature.name,
        isIncluded: feature.isIncluded,
      })),
      startedAt: entity.startedAt,
      currentPeriodStart: entity.currentPeriodStart,
      currentPeriodEnd: entity.currentPeriodEnd,
      autoRenew: entity.autoRenew,
      paymentMethod: entity.paymentMethod,
      cancelledAt: entity.cancelledAt,
      cancellationReason: entity.cancellationReason,
      cancellationMessage: entity.cancellationMessage,
      ...(entity.createdAt && { createdAt: entity.createdAt }),
      ...(entity.updatedAt && { updatedAt: entity.updatedAt }),
    };
  }
}