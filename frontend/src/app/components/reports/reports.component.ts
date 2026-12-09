import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface ReportSummary {
  totalPatients: number;
  todayAppointments: number;
  completedConsultations: number;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent implements OnInit {
  summary: ReportSummary = { totalPatients: 0, todayAppointments: 0, completedConsultations: 0 };
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.loading = true;
    this.http.get<ReportSummary>('http://localhost:8080/api/reports/summary').subscribe({
      next: data => { this.summary = data; this.loading = false; this.error = ''; },
      error: () => { this.error = 'Could not load report data. Check the backend connection.'; this.loading = false; }
    });
  }
}
