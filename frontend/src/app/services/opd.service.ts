import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Patient } from '../models/patient';
import { Appointment } from '../models/appointment';
import { Consultation } from '../models/consultation';

@Injectable({ providedIn: 'root' })
export class OpdService {
  private readonly api = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getPatients(search = ''): Observable<Patient[]> {
    let params = new HttpParams();
    if (search.trim()) params = params.set('search', search.trim());
    return this.http.get<Patient[]>(`${this.api}/patients`, { params });
  }

  addPatient(patient: Patient): Observable<Patient> {
    return this.http.post<Patient>(`${this.api}/patients`, patient);
  }

  getTodayAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.api}/appointments/today`);
  }

  bookAppointment(patientId: number, appointment: Appointment): Observable<Appointment> {
    const params = new HttpParams().set('patientId', patientId);
    return this.http.post<Appointment>(`${this.api}/appointments`, appointment, { params });
  }

  completeConsultation(appointmentId: number, consultation: Consultation): Observable<Consultation> {
    const params = new HttpParams().set('appointmentId', appointmentId);
    return this.http.post<Consultation>(`${this.api}/consultations`, consultation, { params });
  }

  getPatientConsultations(patientId: number): Observable<Consultation[]> {
    return this.http.get<Consultation[]>(`${this.api}/consultations/patient/${patientId}`);
  }
}
