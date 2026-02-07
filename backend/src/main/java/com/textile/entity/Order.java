package com.textile.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String orderName;

    @Column(nullable = false)
    private String color;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ColorFamily colorFamily;

    @Column(nullable = false)
    private Double quantity;

    @Column(nullable = false)
    private LocalDateTime deadline;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OrderType orderType;

    private Double productionTime;

    private Double cleaningTimeFromPrevious;

    private Integer positionInSchedule;

    public Order() {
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
