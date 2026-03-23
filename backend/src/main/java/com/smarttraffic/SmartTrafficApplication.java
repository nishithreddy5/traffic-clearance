package com.smarttraffic;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories("com.smarttraffic.repository")
public class SmartTrafficApplication {

    public static void main(String[] args) {
        SpringApplication.run(SmartTrafficApplication.class, args);
    }
}
