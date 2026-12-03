import type { PatientDoctorDetailsResponseDto } from "../../../../dto/doctor.dto.ts";

export interface IGetDoctorUseCase {
  execute(doctorId: string): Promise<PatientDoctorDetailsResponseDto | null>;
}
