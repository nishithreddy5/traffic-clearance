package com.smarttraffic.model;

import jakarta.persistence.*;

@Entity
public class TrafficSignal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String locationName;
    private String currentStatus; // RED, YELLOW, GREEN
    private double latitude;
    private double longitude;

    // Getters & Setters

    public Long getId() { return id; }

    public String getLocationName() { return locationName; }
    public void setLocationName(String locationName) {
        this.locationName = locationName;
    }

    public String getCurrentStatus() { return currentStatus; }
    public void setCurrentStatus(String currentStatus) {
        this.currentStatus = currentStatus;
    }

    public double getLatitude() { return latitude; }
    public void setLatitude(double latitude) {
        this.latitude = latitude;
    }

    public double getLongitude() { return longitude; }
    public void setLongitude(double longitude) {
        this.longitude = longitude;
    }
}