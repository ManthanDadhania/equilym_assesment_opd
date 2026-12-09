package com.opd.management.service;

import com.opd.management.entity.Patient;
import com.opd.management.repository.PatientRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PatientServiceTest {
    @Mock
    private PatientRepository repository;

    @InjectMocks
    private PatientService service;

    @Test
    void addPatientSavesThePatient() {
        Patient patient = new Patient();
        patient.setName("Aarav Patel");
        patient.setGender("Male");
        patient.setAge(25);
        patient.setPhone("9876543210");

        when(repository.save(patient)).thenReturn(patient);

        Patient saved = service.add(patient);

        assertEquals("Aarav Patel", saved.getName());
        verify(repository).save(patient);
    }

    @Test
    void blankSearchReturnsAllPatients() {
        when(repository.findAll()).thenReturn(java.util.List.of(new Patient()));

        assertEquals(1, service.list("").size());
        verify(repository).findAll();
        verify(repository, never()).findByNameContainingIgnoreCaseOrPhoneContaining(anyString(), anyString());
    }
}
