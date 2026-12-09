package com.opd.management.service;

import com.opd.management.entity.Patient;
import com.opd.management.repository.PatientRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PatientService {
    private final PatientRepository repository;

    public PatientService(PatientRepository repository) {
        this.repository = repository;
    }

    public Patient add(Patient patient) {
        patient.setId(null);
        return repository.save(patient);
    }

    public List<Patient> list(String search) {
        if (search == null || search.isBlank()) return repository.findAll();
        return repository.findByNameContainingIgnoreCaseOrPhoneContaining(search, search);
    }
}
