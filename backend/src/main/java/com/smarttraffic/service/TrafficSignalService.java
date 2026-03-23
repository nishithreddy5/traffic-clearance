
package com.smarttraffic.service;

import com.smarttraffic.model.TrafficSignal;
import com.smarttraffic.repository.TrafficSignalRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrafficSignalService {

    private final TrafficSignalRepository repo;

    public TrafficSignalService(TrafficSignalRepository repo) {
        this.repo = repo;
    }

    public List<TrafficSignal> getAllSignals() {
        return repo.findAll();
    }

    public TrafficSignal updateStatus(Long id, String status) {
        TrafficSignal signal = repo.findById(id).orElseThrow();
        signal.setCurrentStatus(status);
        return repo.save(signal);
    }

    public void setAllGreen() {
        List<TrafficSignal> signals = repo.findAll();
        for (TrafficSignal s : signals) {
            s.setCurrentStatus("GREEN");
            repo.save(s);
        }
    }
}