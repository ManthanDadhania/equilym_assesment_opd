package com.opd.management.controller;

import com.opd.management.entity.Patient;
import com.opd.management.service.PatientService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "http://localhost:4200")
public class PatientController {
    private final PatientService service;
    public PatientController(PatientService service) { this.service = service; }

    @PostMapping
    public Patient add(@Valid @RequestBody Patient patient) { return service.add(patient); }

    @GetMapping
    public List<Patient> list(@RequestParam(required = false) String search) { return service.list(search); }
}
