package com.smarttraffic.controller;

import com.smarttraffic.service.TrafficSignalService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ambulance")
@CrossOrigin(origins = "http://localhost:5173")
public class AmbulanceController {

    private final TrafficSignalService service;

    public AmbulanceController(TrafficSignalService service) {
        this.service = service;
    }

    @PostMapping("/activate")
    public String activateEmergency() {

        service.setAllGreen();

        return "Emergency Clearance Activated 🚑";
    }
}