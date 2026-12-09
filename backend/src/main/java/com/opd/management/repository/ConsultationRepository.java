package com.opd.management.repository;

import com.opd.management.entity.Consultation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ConsultationRepository extends JpaRepository<Consultation, Long> {
    long countByCompletedTrue();

    List<Consultation> findByAppointmentPatientIdAndCompletedTrueOrderByIdDesc(Long patientId);
}
