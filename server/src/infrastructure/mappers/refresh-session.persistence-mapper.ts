import { Types } from "mongoose";

import RefreshSession from "../../domain/entities/refresh-session.entity.ts";
import type { IRefreshSessionDocument } from "../models/refresh-session/refresh-session.types.ts";

export class RefreshSessionPersistenceMapper {
  static toDomain(doc: IRefreshSessionDocument): RefreshSession {
    return RefreshSession.create({
      id: doc._id.toString(),
      userId: doc.userId.toString(),
      tokenId: doc.tokenId,
      expiresAt: doc.expiresAt,
      revoked: doc.revoked,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    });
  }

  static toPersistence(
    session: RefreshSession,
  ): Partial<IRefreshSessionDocument> {
    return {
      userId: new Types.ObjectId(session.userId),
      tokenId: session.tokenId,
      expiresAt: session.expiresAt,
      revoked: session.revoked,
      createdAt: session.createdAt ?? null,
      updatedAt: session.updatedAt ?? null,
    };
  }
}
