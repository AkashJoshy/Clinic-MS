import type {
  GetPaymentSummaryDto,
  PaymentsSummaryResponseDto,
} from "../../../dto/payment.dto.ts";

export interface IPaymentSummaryService {
  calculatePatientSummary(
    payments: GetPaymentSummaryDto[],
  ): PaymentsSummaryResponseDto;

  calculateDoctorSummary(
    payments: GetPaymentSummaryDto[],
  ): PaymentsSummaryResponseDto;

  calculateDoctorAndPatientSummary(
    payments: GetPaymentSummaryDto[],
  ): PaymentsSummaryResponseDto;
}
