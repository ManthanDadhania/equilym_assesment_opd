import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Appointment } from '../../models/appointment';
import { Patient } from '../../models/patient';
import { OpdService } from '../../services/opd.service';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointments.component.html',
  styleUrl: './appointments.component.css'
})
export class AppointmentsComponent implements OnInit {
  patients: Patient[] = [];
  appointments: Appointment[] = [];
  patientId = 0;
  appointmentDateTime = '';
  doctorName = '';
  message = '';
  error = '';

  constructor(private opd: OpdService) {}
  ngOnInit(): void { this.loadPatients(); this.loadAppointments(); }

  loadPatients(): void {
    this.opd.getPatients().subscribe({
      next: data => this.patients = data,
      error: () => this.error = 'Could not load patients.'
    });
  }

  loadAppointments(): void {
    this.opd.getTodayAppointments().subscribe({
      next: data => this.appointments = data,
      error: () => this.error = 'Could not load appointments.'
    });
  }

  book(): void {
    this.message = ''; this.error = '';
    if (!this.patientId) { this.error = 'Please select a patient.'; return; }
    this.opd.bookAppointment(this.patientId, {
      appointmentDateTime: this.appointmentDateTime,
      doctorName: this.doctorName
    }).subscribe({
      next: () => {
        this.message = 'Appointment booked successfully.';
        this.appointmentDateTime = ''; this.doctorName = ''; this.patientId = 0;
        this.loadAppointments();
      },
      error: err => this.error = err.error?.detail || err.error?.message || 'Could not book appointment.'
    });
  }
}
