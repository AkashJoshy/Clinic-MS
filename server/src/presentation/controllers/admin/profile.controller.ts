import type { NextFunction, Request, Response } from "express";
import type { UpdateAddressDto } from "../../../application/dto/shared.dto.ts";
import type { IUpdateAdminProfileUseCase } from "../../../application/interfaces/repositories/admin/profile/i-update-admin-profile.usecase.ts";
import type { IUpdateAddressUseCase } from "../../../application/interfaces/repositories/shared/i-update-address.usecase.ts";
import { RESPONSE_MESSAGE } from "../../../domain/constants/response.constant.ts";
import type User from "../../../domain/entities/user.entity.ts";
import { ResponseStatusCode } from "../../../domain/enums/response.enum.ts";


export class AdminProfileController {
  constructor(
    private readonly _updateAdminProfileUseCase: IUpdateAdminProfileUseCase,
    private readonly _updateAdminAddressUseCase: IUpdateAddressUseCase,
  ) {}

  async updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.user as User)?.id!;
      const { fullName, phone } = req.body;

      const result = await this._updateAdminProfileUseCase.execute(userId, {
        fullName,
        phone,
      });

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.ACCOUNT_UPDATED.replace("Account", "Admin profile"),
        data: result,
      });
    } catch (error) {
      return next(error);
    }
  }

  async updateAddress(req: Request, res: Response, next: NextFunction) {
    try {
      let ownerId = req.params.ownerId;
      ownerId = Array.isArray(ownerId) ? ownerId[0] : ownerId;

      const {
        addressLine,
        country,
        state,
        city,
        pincode,
      }: Omit<UpdateAddressDto, "ownerId"> = req.body;

      const result = await this._updateAdminAddressUseCase.execute({
        ownerId: ownerId || (req.user as User)?.id!,
        addressLine,
        country,
        state,
        city,
        pincode,
      });

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.UPDATED.replace("Resource", "Address"),
        data: result,
      });
    } catch (error) {
      return next(error);
    }
  }
}
