package com.smarttraffic.controller;

import com.smarttraffic.model.TrafficSignal;
import com.smarttraffic.service.TrafficSignalService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/signals")
@CrossOrigin(origins = "http://localhost:5173")
public class TrafficSignalController {

    private final TrafficSignalService service;

    public TrafficSignalController(TrafficSignalService service) {
        this.service = service;
    }

    @GetMapping
    public List<TrafficSignal> getSignals() {
        return service.getAllSignals();
    }

    @PutMapping("/{id}")
    public TrafficSignal updateSignal(
            @PathVariable Long id,
            @RequestBody TrafficSignal updated) {

        return service.updateStatus(id, updated.getCurrentStatus());
    }
}