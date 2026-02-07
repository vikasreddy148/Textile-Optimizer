package com.textile.dto;

import java.util.List;
import java.util.Map;

public class DashboardAnalyticsDTO {

    private Integer totalOrders;
    private Boolean scheduleReady;
    private Map<String, Long> ordersByColorFamily;
    private Map<String, Long> ordersByOrderType;
    private Double cleaningTimeSaved;
    private Double averageCleaningTimeSavedPerOrder;
    private Double fifoCleaningTime;
    private Double optimizedCleaningTime;
    private Double efficiencyScore;
    private Double deadlineCompliance;
    private List<OrderAlertItemDTO> overdueOrders;
    private List<OrderAlertItemDTO> approachingDeadlineOrders;

    public DashboardAnalyticsDTO() {
    }

    public List<OrderAlertItemDTO> getOverdueOrders() {
        return overdueOrders;
    }

    public void setOverdueOrders(List<OrderAlertItemDTO> overdueOrders) {
        this.overdueOrders = overdueOrders;
    }

    public List<OrderAlertItemDTO> getApproachingDeadlineOrders() {
        return approachingDeadlineOrders;
    }

    public void setApproachingDeadlineOrders(List<OrderAlertItemDTO> approachingDeadlineOrders) {
        this.approachingDeadlineOrders = approachingDeadlineOrders;
    }

    public Integer getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(Integer totalOrders) {
        this.totalOrders = totalOrders;
    }

    public Boolean getScheduleReady() {
        return scheduleReady;
    }

    public void setScheduleReady(Boolean scheduleReady) {
        this.scheduleReady = scheduleReady;
    }

    public Map<String, Long> getOrdersByColorFamily() {
        return ordersByColorFamily;
    }

    public void setOrdersByColorFamily(Map<String, Long> ordersByColorFamily) {
        this.ordersByColorFamily = ordersByColorFamily;
    }

    public Map<String, Long> getOrdersByOrderType() {
        return ordersByOrderType;
    }

    public void setOrdersByOrderType(Map<String, Long> ordersByOrderType) {
        this.ordersByOrderType = ordersByOrderType;
    }

    public Double getCleaningTimeSaved() {
        return cleaningTimeSaved;
    }

    public void setCleaningTimeSaved(Double cleaningTimeSaved) {
        this.cleaningTimeSaved = cleaningTimeSaved;
    }

    public Double getAverageCleaningTimeSavedPerOrder() {
        return averageCleaningTimeSavedPerOrder;
    }

    public void setAverageCleaningTimeSavedPerOrder(Double averageCleaningTimeSavedPerOrder) {
        this.averageCleaningTimeSavedPerOrder = averageCleaningTimeSavedPerOrder;
    }

    public Double getFifoCleaningTime() {
        return fifoCleaningTime;
    }

    public void setFifoCleaningTime(Double fifoCleaningTime) {
        this.fifoCleaningTime = fifoCleaningTime;
    }

    public Double getOptimizedCleaningTime() {
        return optimizedCleaningTime;
    }

    public void setOptimizedCleaningTime(Double optimizedCleaningTime) {
        this.optimizedCleaningTime = optimizedCleaningTime;
    }

    public Double getEfficiencyScore() {
        return efficiencyScore;
    }

    public void setEfficiencyScore(Double efficiencyScore) {
        this.efficiencyScore = efficiencyScore;
    }

    public Double getDeadlineCompliance() {
        return deadlineCompliance;
    }

    public void setDeadlineCompliance(Double deadlineCompliance) {
        this.deadlineCompliance = deadlineCompliance;
    }
}
