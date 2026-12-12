import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IUserRepository } from "../../../../domain/repositories/i-user.repository.ts";
import type {
  IUpdateAdminProfileUseCase,
  UpdateAdminProfileDto,
  UpdateAdminProfileResponseDto,
} from "../../../interfaces/repositories/admin/profile/i-update-admin-profile.usecase.ts";


export class UpdateAdminProfileUseCase implements IUpdateAdminProfileUseCase {
  constructor(private readonly _userRepository: IUserRepository) {}

  async execute(
    userId: string,
    data: UpdateAdminProfileDto,
  ): Promise<UpdateAdminProfileResponseDto> {
    const existingUser = await this._userRepository.findById(userId);

    if (!existingUser || !existingUser.id) {
      throw new NotFoundError("Admin");
    }

    const updatedUser = await this._userRepository.findByIdAndUpdate(
      existingUser.id,
      {
        fullName: data.fullName.trim(),
        phone: data.phone.trim(),
      },
    );

    if (!updatedUser || !updatedUser.id) {
      throw new NotFoundError("Admin");
    }

    return {
      fullName: updatedUser.fullName,
      phone: updatedUser.phone,
      updatedAt: updatedUser.updatedAt,
    };
  }
}
