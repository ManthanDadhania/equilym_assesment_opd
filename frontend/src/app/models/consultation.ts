import { Appointment } from './appointment';

export interface Consultation {
  id?: number;
  appointment?: Appointment;
  bloodPressure: string;
  pulse: string;
  notes: string;
  completed?: boolean;
}
