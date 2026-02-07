package com.textile.dto;

import com.textile.entity.ColorFamily;
import com.textile.entity.OrderType;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class OrderRequestDTO {

    @NotBlank(message = "Order name is required")
    private String orderName;

    @NotBlank(message = "Color is required")
    private String color;

    @NotNull(message = "Color family is required")
    private ColorFamily colorFamily;

    @NotNull(message = "Quantity is required")
    @Min(value = 100, message = "Minimum quantity is 100 meters")
    @Max(value = 1000, message = "Maximum quantity is 1000 meters")
    private Double quantity;

    @NotNull(message = "Deadline is required")
    private LocalDateTime deadline;

    @NotNull(message = "Order type is required")
    private OrderType orderType;

    public OrderRequestDTO() {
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
}
