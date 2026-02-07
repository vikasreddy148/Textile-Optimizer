package com.textile.controller;

import com.textile.dto.SimulationTestCaseResult;
import com.textile.exception.ResourceNotFoundException;
import com.textile.service.SimulationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/simulation")
public class SimulationController {

    private final SimulationService simulationService;

    public SimulationController(SimulationService simulationService) {
        this.simulationService = simulationService;
    }

    @GetMapping("/run")
    public ResponseEntity<List<SimulationTestCaseResult>> runSimulation() {
        List<SimulationTestCaseResult> results = simulationService.runSimulation(100);
        return ResponseEntity.ok(results);
    }

    @GetMapping("/{testCaseId}")
    public ResponseEntity<SimulationTestCaseResult> getTestCase(@PathVariable Long testCaseId) {
        return simulationService.getById(testCaseId)
                .map(ResponseEntity::ok)
                .orElseThrow(() -> new ResourceNotFoundException("Simulation test case not found: " + testCaseId));
    }
}
