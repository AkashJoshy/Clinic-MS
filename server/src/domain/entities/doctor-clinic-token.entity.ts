import type { DoctorClinicTokenProps } from "../types/doctor-clinic-token.types.ts";

export class DoctorClinicToken {
  constructor(
    public id: string | null,
    public doctorId: string,
    public doctorClinicId: string,
    public clinicId: string,
    public date: string,
    public lastTokenNumber: number,
    public maxTokenNumber: number,
    public readonly createdAt: Date | null,
    public updatedAt: Date | null,
  ) {}

  static create(props: Partial<DoctorClinicTokenProps>): DoctorClinicToken {
    return new DoctorClinicToken(
      props.id ?? null,
      props.doctorId!,
      props.doctorClinicId!,
      props.clinicId!,
      props.date!,
      props.lastTokenNumber ?? 0,
      props.maxTokenNumber ?? 20,
      props.createdAt ?? null,
      props.updatedAt ?? null,
    );
  }

  hasAvailableTokens(): boolean {
    return this.lastTokenNumber < this.maxTokenNumber;
  }

  isFull(): boolean {
    return this.lastTokenNumber >= this.maxTokenNumber;
  }

  getNextTokenNumber(): number | null {
    if (!this.hasAvailableTokens()) {
      return null;
    }
    return this.lastTokenNumber + 1;
  }

  incrementToken(): number {
    if (!this.hasAvailableTokens()) {
      throw new Error("Max token limit reached for this session");
    }
    this.lastTokenNumber += 1;
    return this.lastTokenNumber;
  }

  updateMaxTokens(newMax: number): void {
    if (newMax < this.lastTokenNumber) {
      throw new Error("Max token limit cannot be less than last issued token");
    }
    this.maxTokenNumber = newMax;
  }
}
