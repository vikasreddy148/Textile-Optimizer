package com.textile.dto;

import com.textile.entity.ColorFamily;
import com.textile.entity.OrderType;

import java.time.LocalDateTime;

public class OrderResponseDTO {

    private Long id;
    private String orderName;
    private String color;
    private ColorFamily colorFamily;
    private Double quantity;
    private LocalDateTime deadline;
    private OrderType orderType;
    private Double productionTime;
    private Double cleaningTimeFromPrevious;
    private Integer positionInSchedule;
    private String deadlineStatus; // OK, APPROACHING (within 24h), OVERDUE

    public OrderResponseDTO() {
    }

    public String getDeadlineStatus() {
        return deadlineStatus;
    }

    public void setDeadlineStatus(String deadlineStatus) {
        this.deadlineStatus = deadlineStatus;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getOrderName() {
        return orderName;
    }

    public void setOrderName(String orderName) {
        this.orderName = orderName;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public ColorFamily getColorFamily() {
        return colorFamily;
    }

    public void setColorFamily(ColorFamily colorFamily) {
        this.colorFamily = colorFamily;
    }

    public Double getQuantity() {
        return quantity;
    }

    public void setQuantity(Double quantity) {
        this.quantity = quantity;
    }

    public LocalDateTime getDeadline() {
        return deadline;
    }

    public void setDeadline(LocalDateTime deadline) {
        this.deadline = deadline;
    }

    public OrderType getOrderType() {
        return orderType;
    }

    public void setOrderType(OrderType orderType) {
        this.orderType = orderType;
    }

    public Double getProductionTime() {
        return productionTime;
    }

    public void setProductionTime(Double productionTime) {
        this.productionTime = productionTime;
    }

    public Double getCleaningTimeFromPrevious() {
        return cleaningTimeFromPrevious;
    }

    public void setCleaningTimeFromPrevious(Double cleaningTimeFromPrevious) {
        this.cleaningTimeFromPrevious = cleaningTimeFromPrevious;
    }

    public Integer getPositionInSchedule() {
        return positionInSchedule;
    }

    public void setPositionInSchedule(Integer positionInSchedule) {
        this.positionInSchedule = positionInSchedule;
    }
}
