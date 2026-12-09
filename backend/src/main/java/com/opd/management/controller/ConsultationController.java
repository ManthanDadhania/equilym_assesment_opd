package com.opd.management.controller;

import com.opd.management.entity.Consultation;
import com.opd.management.service.ConsultationService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/consultations")
@CrossOrigin(origins = "http://localhost:4200")
public class ConsultationController {
    private final ConsultationService service;
    public ConsultationController(ConsultationService service) { this.service = service; }

    @PostMapping
    public Consultation complete(@RequestParam Long appointmentId, @Valid @RequestBody Consultation consultation) {
        return service.complete(appointmentId, consultation);
    }

    @GetMapping("/patient/{patientId}")
    public List<Consultation> forPatient(@PathVariable Long patientId) {
        return service.forPatient(patientId);
    }
}
