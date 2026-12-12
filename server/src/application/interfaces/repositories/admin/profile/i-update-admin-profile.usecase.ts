export interface UpdateAdminProfileDto {
  fullName: string;
  phone: string;
}

export interface UpdateAdminProfileResponseDto {
  fullName: string;
  phone: string;
  updatedAt: Date | null;
}

export interface IUpdateAdminProfileUseCase {
  execute(
    userId: string,
    data: UpdateAdminProfileDto,
  ): Promise<UpdateAdminProfileResponseDto>;
}
