import { Patient } from './patient';

export interface Appointment {
  id?: number;
  patient?: Patient;
  appointmentDateTime: string;
  doctorName: string;
  status?: string;
}
