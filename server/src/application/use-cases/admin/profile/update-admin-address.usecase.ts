import { Address } from "../../../../domain/entities/address.entity.ts";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IAddressRepository } from "../../../../domain/repositories/i-address.repository.ts";
import type { IUserRepository } from "../../../../domain/repositories/i-user.repository.ts";
import type { UpdateAddressDto } from "../../../dto/shared.dto.ts";
import type { IUpdateAddressUseCase } from "../../../interfaces/repositories/shared/i-update-address.usecase.ts";

export class UpdateAdminAddressUseCase implements IUpdateAddressUseCase {
  constructor(
    private readonly _userRepository: IUserRepository,
    private readonly _addressRepository: IAddressRepository,
  ) {}

  async execute(data: UpdateAddressDto): Promise<UpdateAddressDto> {
    const admin = await this._userRepository.findById(data.ownerId!);

    if (!admin || !admin.id || admin.role !== "ADMIN") {
      throw new NotFoundError("Admin");
    }

    const { addressLine, country, state, city, pincode } = data;
    const existingAddress = await this._addressRepository.findOneBy({
      ownerId: admin.id,
    });

    let savedAddress: Address | null;

    if (existingAddress && existingAddress.id) {
      savedAddress = await this._addressRepository.findByIdAndUpdate(
        existingAddress.id,
        {
          addressLine,
          country,
          state,
          city,
          pincode,
        },
      );
    } else {
      const newAddress = Address.createForOwner(
        {
          ownerId: admin.id,
          addressLine,
          country,
          state,
          city,
          pincode,
        },
        "Admin",
      );
      savedAddress = await this._addressRepository.save(newAddress);
    }

    if (!savedAddress || !savedAddress.id) {
      throw new NotFoundError("Address");
    }

    const { id, createdAt, updatedAt, ownerType, ...updatedData } =
      savedAddress;

    return updatedData;
  }
}
