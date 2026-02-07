package com.textile.dto;

import java.util.ArrayList;
import java.util.List;

public class SimulationTestCaseResult {

    private Long testCaseId;
    private int ordersCount;
    private double fifoCleaningTime;
    private double optimizedCleaningTime;
    private double cleaningTimeSaved;
    private double improvementPercent;
    private List<SimulationOrder> orders = new ArrayList<>();

    public double getCleaningTimeSaved() {
        return cleaningTimeSaved;
    }

    public void setCleaningTimeSaved(double cleaningTimeSaved) {
        this.cleaningTimeSaved = cleaningTimeSaved;
    }

    public SimulationTestCaseResult() {
    }

    public Long getTestCaseId() {
        return testCaseId;
    }

    public void setTestCaseId(Long testCaseId) {
        this.testCaseId = testCaseId;
    }

    public int getOrdersCount() {
        return ordersCount;
    }

    public void setOrdersCount(int ordersCount) {
        this.ordersCount = ordersCount;
    }

    public double getFifoCleaningTime() {
        return fifoCleaningTime;
    }

    public void setFifoCleaningTime(double fifoCleaningTime) {
        this.fifoCleaningTime = fifoCleaningTime;
    }

    public double getOptimizedCleaningTime() {
        return optimizedCleaningTime;
    }

    public void setOptimizedCleaningTime(double optimizedCleaningTime) {
        this.optimizedCleaningTime = optimizedCleaningTime;
    }

    public double getImprovementPercent() {
        return improvementPercent;
    }

    public void setImprovementPercent(double improvementPercent) {
        this.improvementPercent = improvementPercent;
    }

    public List<SimulationOrder> getOrders() {
        return orders;
    }

    public void setOrders(List<SimulationOrder> orders) {
        this.orders = orders != null ? orders : new ArrayList<>();
    }
}
