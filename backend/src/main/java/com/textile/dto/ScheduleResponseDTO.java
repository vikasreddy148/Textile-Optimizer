package com.textile.dto;

import java.util.List;

public class ScheduleResponseDTO {

    private List<OrderResponseDTO> schedule;
    private Double totalCleaningTime;
    private Double fifoCleaningTime;
    private Integer totalOrders;
    private Double cleaningTimeSaved;
    private Double efficiencyScore;
    private Double deadlineCompliance;
    private Integer extraCapacity;

    public ScheduleResponseDTO() {
    }

    public ScheduleResponseDTO(List<OrderResponseDTO> schedule, Double totalCleaningTime,
                               Integer totalOrders, Double cleaningTimeSaved, Double efficiencyScore) {
        this(schedule, totalCleaningTime, null, totalOrders, cleaningTimeSaved, efficiencyScore, null, null);
    }

    public ScheduleResponseDTO(List<OrderResponseDTO> schedule, Double totalCleaningTime,
                               Double fifoCleaningTime, Integer totalOrders, Double cleaningTimeSaved,
                               Double efficiencyScore, Double deadlineCompliance, Integer extraCapacity) {
        this.schedule = schedule;
        this.totalCleaningTime = totalCleaningTime;
        this.fifoCleaningTime = fifoCleaningTime;
        this.totalOrders = totalOrders;
        this.cleaningTimeSaved = cleaningTimeSaved;
        this.efficiencyScore = efficiencyScore;
        this.deadlineCompliance = deadlineCompliance;
        this.extraCapacity = extraCapacity;
    }

    public List<OrderResponseDTO> getSchedule() {
        return schedule;
    }

    public void setSchedule(List<OrderResponseDTO> schedule) {
        this.schedule = schedule;
    }

    public Double getTotalCleaningTime() {
        return totalCleaningTime;
    }

    public void setTotalCleaningTime(Double totalCleaningTime) {
        this.totalCleaningTime = totalCleaningTime;
    }

    public Integer getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(Integer totalOrders) {
        this.totalOrders = totalOrders;
    }

    public Double getCleaningTimeSaved() {
        return cleaningTimeSaved;
    }

    public void setCleaningTimeSaved(Double cleaningTimeSaved) {
        this.cleaningTimeSaved = cleaningTimeSaved;
    }

    public Double getEfficiencyScore() {
        return efficiencyScore;
    }

    public void setEfficiencyScore(Double efficiencyScore) {
        this.efficiencyScore = efficiencyScore;
    }

    public Double getFifoCleaningTime() {
        return fifoCleaningTime;
    }

    public void setFifoCleaningTime(Double fifoCleaningTime) {
        this.fifoCleaningTime = fifoCleaningTime;
    }

    public Double getDeadlineCompliance() {
        return deadlineCompliance;
    }

    public void setDeadlineCompliance(Double deadlineCompliance) {
        this.deadlineCompliance = deadlineCompliance;
    }

    public Integer getExtraCapacity() {
        return extraCapacity;
    }

    public void setExtraCapacity(Integer extraCapacity) {
        this.extraCapacity = extraCapacity;
    }
}
