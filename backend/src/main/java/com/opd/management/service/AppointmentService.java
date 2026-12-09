package com.opd.management.service;

import com.opd.management.entity.Appointment;
import com.opd.management.entity.Patient;
import com.opd.management.repository.AppointmentRepository;
import com.opd.management.repository.PatientRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.time.LocalDate;
import java.util.List;

@Service
public class AppointmentService {
    private final AppointmentRepository appointments;
    private final PatientRepository patients;

    public AppointmentService(AppointmentRepository appointments, PatientRepository patients) {
        this.appointments = appointments;
        this.patients = patients;
    }

    public Appointment book(Long patientId, Appointment request) {
        Patient patient = patients.findById(patientId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Patient not found"));
        request.setId(null);
        request.setPatient(patient);
        request.setStatus("BOOKED");
        return appointments.save(request);
    }

    public List<Appointment> today() {
        LocalDate today = LocalDate.now();
        return appointments.findByAppointmentDateTimeBetweenOrderByAppointmentDateTimeAsc(
                today.atStartOfDay(), today.plusDays(1).atStartOfDay().minusNanos(1));
    }
}
