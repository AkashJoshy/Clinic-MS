import { Types } from "mongoose";
import type { IDepartment } from "../models/department/department.types.ts";
import { Department } from "../../domain/entities/department.entity.ts";

export class DepartmentPersistenceMapper {
  static toDomain(doc: IDepartment): Department {
    return Department.create({
      id: doc._id?.toString() ?? null,
      name: doc.name,
      status: doc.status,
      mode: doc.mode,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    });
  }

  static toPersistence(
    entity: Department,
  ): Partial<IDepartment> {
    return {
      ...(entity.id && { _id: new Types.ObjectId(entity.id) }),
      name: entity.name,
      status: entity.status,
      mode: entity.mode,
      createdAt: entity.createdAt ?? null,
      updatedAt: entity.updatedAt ?? null,
    };
  }
}