package com.smarttraffic.repository;

import com.smarttraffic.model.TrafficSignal;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TrafficSignalRepository
        extends JpaRepository<TrafficSignal, Long> {
}
