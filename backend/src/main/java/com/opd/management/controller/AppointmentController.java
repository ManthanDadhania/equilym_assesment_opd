package com.opd.management.controller;

import com.opd.management.entity.Appointment;
import com.opd.management.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:4200")
public class AppointmentController {
    private final AppointmentService service;
    public AppointmentController(AppointmentService service) { this.service = service; }

    @PostMapping
    public Appointment book(@RequestParam Long patientId, @Valid @RequestBody Appointment appointment) {
        return service.book(patientId, appointment);
    }

    @GetMapping("/today")
    public List<Appointment> today() { return service.today(); }
}
