import { Types } from "mongoose";
import RefreshSession from "../../domain/entities/refresh-session.entity.ts";
import type { IRefreshSessionRepository } from "../../domain/repositories/i-refresh-session.repository.ts";
import { RefreshSessionModel } from "../models/refresh-session/refresh-session.model.ts";
import { BaseRepository } from "./base/base.repository.ts";
import type { IRefreshSessionDocument } from "../models/refresh-session/refresh-session.types.ts";
import { RefreshSessionPersistenceMapper } from "../mappers/refresh-session.persistence-mapper.ts";

export class RefreshSessionRepository
  extends BaseRepository<RefreshSession, IRefreshSessionDocument>
  implements IRefreshSessionRepository
{
  constructor() {
    super(RefreshSessionModel);
  }

  protected toDomain(doc: IRefreshSessionDocument): RefreshSession {
    return RefreshSessionPersistenceMapper.toDomain(doc);
  }

  protected toPersistence(
    entity: RefreshSession,
  ): Partial<IRefreshSessionDocument> {
    return RefreshSessionPersistenceMapper.toPersistence(entity);
  }

  async findByTokenId(tokenId: string): Promise<RefreshSession | null> {
    if (!tokenId) return null;

    const refreshDoc = await RefreshSessionModel.findOne({ tokenId });

    if (!refreshDoc) return null;

    return this.toDomain(refreshDoc);
  }

  async findAllByUserId(
    userId: string,
    isActive?: boolean,
  ): Promise<RefreshSession[]> {
    if (!userId) return [];

    const revoked = isActive ? isActive : false;

    const refreshDocs = await RefreshSessionModel.find({ userId, revoked });

    return refreshDocs.map((doc) => this.toDomain(doc));
  }
}
