import User from "../../domain/entities/user.entity.ts";
import type { IUserRepository } from "../../domain/repositories/i-user.repository.ts";
import type { Role } from "../../domain/types/user.types.ts";
import { UserPersistenceMapper } from "../mappers/user.persistence-mapper.ts";
import UserModel from "../models/user/user.model.ts";
import type { IUserDocument } from "../models/user/user.types.ts";
import { BaseRepository } from "./base/base.repository.ts";

export class UserRepository
  extends BaseRepository<User, IUserDocument>
  implements IUserRepository
{
  constructor() {
    super(UserModel);
  }

  async findAllCreatedToday(): Promise<User[] | null> {
    const today = new Date();
    const users = await UserModel.find({ createdAt: { $eq: today } }).sort({
      createdAt: -1,
    });

    if (!users) null;
    return users.map((user) => this.toDomain(user));
  }

  async findByEmail(email: string): Promise<User | null> {
    const userDoc = await UserModel.findOne({ email }).select("+password");
    if (!userDoc) return null;
    return this.toDomain(userDoc);
  }

  protected toDomain(doc: IUserDocument): User {
    return UserPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(entity: User): Partial<IUserDocument> {
    return UserPersistenceMapper.toPersistence(entity);
  }
}
