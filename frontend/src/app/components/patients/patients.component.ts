import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Patient } from '../../models/patient';
import { OpdService } from '../../services/opd.service';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patients.component.html',
  styleUrl: './patients.component.css'
})
export class PatientsComponent implements OnInit {
  patients: Patient[] = [];
  search = '';
  message = '';
  error = '';
  form: Patient = this.emptyForm();

  constructor(private opd: OpdService) {}
  ngOnInit(): void { this.loadPatients(); }

  emptyForm(): Patient { return { name: '', gender: '', age: 0, phone: '' }; }

  loadPatients(): void {
    this.opd.getPatients(this.search).subscribe({
      next: data => { this.patients = data; this.error = ''; },
      error: () => this.error = 'Could not load patients. Check that the backend is running.'
    });
  }

  addPatient(): void {
    this.message = ''; this.error = '';
    this.opd.addPatient(this.form).subscribe({
      next: () => {
        this.message = 'Patient added successfully.';
        this.form = this.emptyForm();
        this.loadPatients();
      },
      error: err => this.error = err.error?.detail || err.error?.message || 'Could not add patient. Check the entered details.'
    });
  }
}
