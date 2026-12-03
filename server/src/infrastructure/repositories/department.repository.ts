import { Types } from "mongoose";
import { Department } from "../../domain/entities/department.entity.ts";
import type { IDepartmentRepository } from "../../domain/repositories/i-department.repository.ts";
import { DepartmentModel } from "../models/department/department.model.ts";
import { BaseRepository } from "./base/base.repository.ts";
import type { IDepartment } from "../models/department/department.types.ts";
import { DepartmentPersistenceMapper } from "../mappers/department.persistence-mapper.ts";

export class DepartmentRepository
  extends BaseRepository<Department, IDepartment>
  implements IDepartmentRepository
{
  constructor() {
    super(DepartmentModel);
  }

  async findByName(name: string): Promise<Department | null> {
    const dept = await DepartmentModel.findOne({ name });
    if (!dept) return null;
    return this.toDomain(dept);
  }

  protected toDomain(doc: IDepartment): Department {
    return DepartmentPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(entity: Department): Partial<IDepartment> {
    return DepartmentPersistenceMapper.toPersistence(entity);
  }
  
}
