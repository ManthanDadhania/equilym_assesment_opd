package com.opd.management.service;

import com.opd.management.entity.Appointment;
import com.opd.management.entity.Consultation;
import com.opd.management.repository.AppointmentRepository;
import com.opd.management.repository.ConsultationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class ConsultationService {
    private final ConsultationRepository consultations;
    private final AppointmentRepository appointments;

    public ConsultationService(ConsultationRepository consultations, AppointmentRepository appointments) {
        this.consultations = consultations;
        this.appointments = appointments;
    }

    public Consultation complete(Long appointmentId, Consultation request) {
        Appointment appointment = appointments.findById(appointmentId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found"));
        if (consultations.findByAppointmentPatientIdAndCompletedTrueOrderByIdDesc(
                appointment.getPatient().getId()).stream()
                .anyMatch(c -> c.getAppointment().getId().equals(appointmentId))) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Consultation already completed");
        }
        request.setId(null);
        request.setAppointment(appointment);
        request.setCompleted(true);
        appointment.setStatus("COMPLETED");
        appointments.save(appointment);
        return consultations.save(request);
    }

    public List<Consultation> forPatient(Long patientId) {
        return consultations.findByAppointmentPatientIdAndCompletedTrueOrderByIdDesc(patientId);
    }
}
