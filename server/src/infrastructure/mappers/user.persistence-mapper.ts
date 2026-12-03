import User from "../../domain/entities/user.entity.ts";
import type { Role } from "../../domain/types/user.types.ts";
import type { IUserDocument } from "../models/user/user.types.ts";

export class UserPersistenceMapper {
  static toDomain(doc: IUserDocument): User {
    return User.create({
      id: doc._id.toString(),
      fullName: doc.fullName,
      phone: doc.phone,
      email: doc.email,
      password: doc.password,
      role: doc.role,
      provider: doc.provider,
      isEmailVerified: doc.isEmailVerified,
      isBlocked: doc.isBlocked,
      isActive: doc.isActive,
      isTwoFactorenabled: doc.isTwoFactorenabled,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toPersistence(user: User): Partial<IUserDocument> {
    return {
      fullName: user.fullName,
      phone: user.phone,
      email: user.email,
      password: user.password,
      role: user.role as Role,
      provider: user.provider,
      isEmailVerified: user.isEmailVerified,
      isBlocked: user.isBlocked,
      isActive: user.isActive,
      isTwoFactorenabled: user.isTwoFactorenabled,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}