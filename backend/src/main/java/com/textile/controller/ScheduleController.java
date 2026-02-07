package com.textile.controller;

import com.textile.dto.ScheduleResponseDTO;
import com.textile.service.ScheduleService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/schedule")
public class ScheduleController {

    private final ScheduleService scheduleService;

    public ScheduleController(ScheduleService scheduleService) {
        this.scheduleService = scheduleService;
    }

    @PostMapping("/optimize")
    public ResponseEntity<ScheduleResponseDTO> optimizeSchedule() {
        ScheduleResponseDTO result = scheduleService.optimizeSchedule();
        return ResponseEntity.ok(result);
    }

    @GetMapping
    public ResponseEntity<ScheduleResponseDTO> getOptimizedSchedule() {
        ScheduleResponseDTO result = scheduleService.getOptimizedSchedule();
        return ResponseEntity.ok(result);
    }
}
