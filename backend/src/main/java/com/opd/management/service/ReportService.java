package com.opd.management.service;

import com.opd.management.repository.AppointmentRepository;
import com.opd.management.repository.ConsultationRepository;
import com.opd.management.repository.PatientRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class ReportService {
    private final PatientRepository patients;
    private final AppointmentRepository appointments;
    private final ConsultationRepository consultations;

    public ReportService(PatientRepository patients, AppointmentRepository appointments,
                         ConsultationRepository consultations) {
        this.patients = patients;
        this.appointments = appointments;
        this.consultations = consultations;
    }

    public Map<String, Long> summary() {
        LocalDate today = LocalDate.now();
        long todayAppointments = appointments
                .findByAppointmentDateTimeBetweenOrderByAppointmentDateTimeAsc(
                        today.atStartOfDay(), today.plusDays(1).atStartOfDay().minusNanos(1))
                .size();

        Map<String, Long> result = new LinkedHashMap<>();
        result.put("totalPatients", patients.count());
        result.put("todayAppointments", todayAppointments);
        result.put("completedConsultations", consultations.countByCompletedTrue());
        return result;
    }
}
