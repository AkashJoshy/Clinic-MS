import type {
  GetPatientPaymentsQueryDto,
  PatientPaymentItemDto,
  PatientPaymentsResponseDto,
  PatientPaymentsSummaryDto,
} from "../../../dto/payment.dto.ts";
import type { IGetPatientPaymentsUseCase } from "../../../interfaces/repositories/patient/payment/i-get-patient-payments.usecase.ts";
import type { IPaymentRepository } from "../../../../domain/repositories/i-payment.repository.ts";
import type { IAppointmentRepository } from "../../../../domain/repositories/i-appointment.repository.ts";
import { PatientPaymentMapper } from "../../../mappers/payment/patient-payment.mapper.ts";
import type { IPaymentSummaryService } from "../../../interfaces/services/payment/i-payment-summary.service.ts";

const OBJECT_ID_REGEX = /^[a-f\d]{24}$/i;

export class GetPatientPaymentsUseCase implements IGetPatientPaymentsUseCase {
  constructor(
    private readonly _paymentRepository: IPaymentRepository,
    private readonly _appointmentRepository: IAppointmentRepository,
    private readonly _paymentSummaryService: IPaymentSummaryService,
  ) {}

  async execute(
    query: GetPatientPaymentsQueryDto,
  ): Promise<PatientPaymentsResponseDto> {
    const patientProfilesPayments = await this._paymentRepository.findByUserId(
      query.userId,
    );

    const paymentSummary: PatientPaymentsSummaryDto =
      this._paymentSummaryService.calculatePatientSummary(
        patientProfilesPayments,
      );

    const filters: Record<string, unknown> = {
      userId: query.userId,
    };

    if (query.status === "PAID") {
      filters.status = "PAID";
    } else if (query.status === "UNPAID") {
      filters.status = { $in: ["PENDING", "FAILED"] };
    }

    const search = query.search?.trim();
    if (search) {
      const regex = { $regex: search, $options: "i" };
      filters.$or = [
        { orderId: regex },
        { transactionId: regex },
        { referenceId: regex },
        { purpose: regex },
        { source: regex },
        { status: regex },
      ];
    }

    const paginated = await this._paymentRepository.paginate(filters, {
      page: query.page,
      limit: query.limit ?? 10,
      sort: { createdAt: -1 },
    });

    const appointmentRefIds = [
      ...new Set(
        paginated.data
          .filter(
            (p) =>
              p.purpose === "APPOINTMENT" &&
              OBJECT_ID_REGEX.test(p.referenceId),
          )
          .map((p) => p.referenceId),
      ),
    ];

    const appointments = appointmentRefIds.length
      ? await this._appointmentRepository.findByIds("id", appointmentRefIds)
      : [];

    const appointmentMap = new Map(appointments.map((appt) => [appt.id, appt]));

    const items: PatientPaymentItemDto[] = paginated.data.map((payment) => {
      const matchedAppointment =
        payment.purpose === "APPOINTMENT"
          ? appointmentMap.get(payment.referenceId)
          : undefined;

      return PatientPaymentMapper.toPatientPaymentItemDto(
        payment,
        matchedAppointment?.appointmentNumber,
      );
    });

    return PatientPaymentMapper.toPatientPaymentsResponseDto(
      items,
      paginated,
      paymentSummary,
    )
    
  }
}
