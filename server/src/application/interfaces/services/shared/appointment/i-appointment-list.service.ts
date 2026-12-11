import type { IAppointmentRepository } from "../../../../../domain/repositories/i-appointment.repository.ts";
import type {
  AppointmentListOptionsDto,
} from "../../../../dto/appointment.dto.ts";

export interface IAppointmentListService {
  execute<TResponse>(
    appointments: Awaited<ReturnType<IAppointmentRepository["paginate"]>>,
    overallAppointments: Awaited<
      ReturnType<IAppointmentRepository["findByIds"]>
    >,
    options?: AppointmentListOptionsDto,
  ): Promise<TResponse>;
}
