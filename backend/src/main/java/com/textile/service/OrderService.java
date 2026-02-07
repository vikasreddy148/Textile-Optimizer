package com.textile.service;

import com.textile.dto.OrderRequestDTO;
import com.textile.dto.OrderResponseDTO;
import com.textile.entity.Order;
import com.textile.exception.ResourceNotFoundException;
import com.textile.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    private static final double DYEING_SPEED_METERS_PER_HOUR = 50.0;
    private static final long APPROACHING_DEADLINE_HOURS = 24;
    private static final double SETUP_TIME_MINUTES = 15.0;

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Transactional
    public OrderResponseDTO createOrder(OrderRequestDTO request) {
        Order order = new Order();
        order.setOrderName(request.getOrderName());
        order.setColor(request.getColor());
        order.setColorFamily(request.getColorFamily());
        order.setQuantity(request.getQuantity());
        order.setDeadline(request.getDeadline());
        order.setOrderType(request.getOrderType());
        order.setProductionTime(calculateProductionTime(request.getQuantity()));
        order = orderRepository.save(order);
        return toResponseDTO(order);
    }

    public List<OrderResponseDTO> getAllOrders() {
        return orderRepository.findAll()
                .stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public OrderResponseDTO updateOrder(Long id, OrderRequestDTO request) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + id));
        order.setOrderName(request.getOrderName());
        order.setColor(request.getColor());
        order.setColorFamily(request.getColorFamily());
        order.setQuantity(request.getQuantity());
        order.setDeadline(request.getDeadline());
        order.setOrderType(request.getOrderType());
        order.setProductionTime(calculateProductionTime(request.getQuantity()));
        order = orderRepository.save(order);
        return toResponseDTO(order);
    }

    @Transactional
    public void deleteOrder(Long id) {
        if (!orderRepository.existsById(id)) {
            throw new ResourceNotFoundException("Order not found with id: " + id);
        }
        orderRepository.deleteById(id);
    }

    public List<Order> getAllOrdersAsEntity() {
        return orderRepository.findAll();
    }

    public OrderResponseDTO toResponseDTO(Order order) {
        OrderResponseDTO dto = new OrderResponseDTO();
        dto.setId(order.getId());
        dto.setOrderName(order.getOrderName());
        dto.setColor(order.getColor());
        dto.setColorFamily(order.getColorFamily());
        dto.setQuantity(order.getQuantity());
        dto.setDeadline(order.getDeadline());
        dto.setOrderType(order.getOrderType());
        dto.setProductionTime(order.getProductionTime());
        dto.setCleaningTimeFromPrevious(order.getCleaningTimeFromPrevious());
        dto.setPositionInSchedule(order.getPositionInSchedule());
        dto.setDeadlineStatus(computeDeadlineStatus(order.getDeadline()));
        return dto;
    }

    public static String computeDeadlineStatus(LocalDateTime deadline) {
        if (deadline == null) return "OK";
        LocalDateTime now = LocalDateTime.now();
        if (deadline.isBefore(now)) return "OVERDUE";
        long hoursUntil = ChronoUnit.HOURS.between(now, deadline);
        if (hoursUntil <= APPROACHING_DEADLINE_HOURS) return "APPROACHING";
        return "OK";
    }

    private double calculateProductionTime(double quantity) {
        double productionHours = quantity / DYEING_SPEED_METERS_PER_HOUR;
        return productionHours * 60 + SETUP_TIME_MINUTES; // Total minutes
    }
}
