package com.textile.dto;

import com.textile.entity.ColorFamily;
import com.textile.entity.OrderType;

import java.time.LocalDateTime;

public class SimulationOrder {

    private Long testCaseId;
    private String orderName;
    private ColorFamily colorFamily;
    private OrderType orderType;
    private LocalDateTime timestamp;
    private Double quantity;
    private Double productionTime;
    private Integer positionInSchedule;
    private double fifoCleaningTime;
    private double optimizedCleaningTime;

    public SimulationOrder() {
    }

    public Double getQuantity() {
        return quantity;
    }

    public void setQuantity(Double quantity) {
        this.quantity = quantity;
    }

    public Double getProductionTime() {
        return productionTime;
    }

    public void setProductionTime(Double productionTime) {
        this.productionTime = productionTime;
    }

    public Integer getPositionInSchedule() {
        return positionInSchedule;
    }

    public void setPositionInSchedule(Integer positionInSchedule) {
        this.positionInSchedule = positionInSchedule;
    }

    public Long getTestCaseId() {
        return testCaseId;
    }

    public void setTestCaseId(Long testCaseId) {
        this.testCaseId = testCaseId;
    }

    public String getOrderName() {
        return orderName;
    }

    public void setOrderName(String orderName) {
        this.orderName = orderName;
    }

    public ColorFamily getColorFamily() {
        return colorFamily;
    }

    public void setColorFamily(ColorFamily colorFamily) {
        this.colorFamily = colorFamily;
    }

    public OrderType getOrderType() {
        return orderType;
    }

    public void setOrderType(OrderType orderType) {
        this.orderType = orderType;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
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
}
