import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Appointment } from '../../models/appointment';
import { Patient } from '../../models/patient';
import { Consultation } from '../../models/consultation';
import { OpdService } from '../../services/opd.service';

@Component({
  selector: 'app-consultations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './consultations.component.html',
  styleUrl: './consultations.component.css'
})
export class ConsultationsComponent implements OnInit {
  patients: Patient[] = [];
  appointments: Appointment[] = [];
  consultations: Consultation[] = [];
  patientId = 0;
  appointmentId = 0;
  bloodPressure = '';
  pulse = '';
  notes = '';
  message = '';
  error = '';

  constructor(private opd: OpdService) {}
  ngOnInit(): void {
    this.opd.getPatients().subscribe({ next: data => this.patients = data, error: () => this.error = 'Could not load patients.' });
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.opd.getTodayAppointments().subscribe({
      next: data => this.appointments = data.filter(a => a.status !== 'COMPLETED'),
      error: () => this.error = 'Could not load appointments.'
    });
  }

  patientChanged(): void {
    this.appointmentId = 0;
    this.consultations = [];
    if (this.patientId) {
      this.opd.getPatientConsultations(this.patientId).subscribe({
        next: data => this.consultations = data,
        error: () => this.error = 'Could not load consultation history.'
      });
    }
  }

  save(): void {
    this.message = ''; this.error = '';
    if (!this.appointmentId) { this.error = 'Please select an appointment.'; return; }
    this.opd.completeConsultation(this.appointmentId, {
      bloodPressure: this.bloodPressure, pulse: this.pulse, notes: this.notes
    }).subscribe({
      next: () => {
        this.message = 'Consultation marked complete.';
        this.bloodPressure = ''; this.pulse = ''; this.notes = ''; this.appointmentId = 0;
        this.loadAppointments(); this.patientChanged();
      },
      error: err => this.error = err.error?.detail || err.error?.message || 'Could not save consultation.'
    });
  }
}
