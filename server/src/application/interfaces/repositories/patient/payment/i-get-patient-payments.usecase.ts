import type {
  GetPatientPaymentsQueryDto,
  PatientPaymentsResponseDto,
} from "../../../../dto/payment.dto.ts";

export interface IGetPatientPaymentsUseCase {
  execute(
    query: GetPatientPaymentsQueryDto,
  ): Promise<PatientPaymentsResponseDto>;
}
