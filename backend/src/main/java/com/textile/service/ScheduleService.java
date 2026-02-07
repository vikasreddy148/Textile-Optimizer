package com.textile.service;

import com.textile.dto.OrderResponseDTO;
import com.textile.dto.ScheduleResponseDTO;
import com.textile.entity.ColorFamily;
import com.textile.entity.Order;
import com.textile.entity.OrderType;
import com.textile.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ScheduleService {

    private static final double PRODUCTION_HOURS_PER_DAY = 16.0;
    private static final double PRODUCTION_MINUTES_PER_DAY = PRODUCTION_HOURS_PER_DAY * 60;
    private static final double AVG_ORDER_PRODUCTION_MINUTES = 45.0; // avg setup + dyeing for typical order

    private final OrderRepository orderRepository;
    private final OrderService orderService;

    public ScheduleService(OrderRepository orderRepository, OrderService orderService) {
        this.orderRepository = orderRepository;
        this.orderService = orderService;
    }

    /**
     * Cleaning time matrix from problem statement:
     * White→Light:10, Light→Medium:10, Medium→Dark:15, Dark→Black:15
     * Black→Dark:30, Dark→Medium:25, Medium→Light:20, Light→White:45
     * Same family: 5-8 min (use 6), White→Black: 60 min
     */
    public double calculateCleaningTime(ColorFamily from, ColorFamily to) {
        if (from == to) {
            return 6; // Same family: 5-8 min (minimal cleaning)
        }
        // White → Black: 60 min (extreme jump - avoid)
        if (from == ColorFamily.WHITE && to == ColorFamily.BLACK) {
            return 60;
        }
        // Forward progression (Light → Dark)
        if (from == ColorFamily.WHITE && to == ColorFamily.LIGHT) return 10;
        if (from == ColorFamily.LIGHT && to == ColorFamily.MEDIUM) return 10;
        if (from == ColorFamily.MEDIUM && to == ColorFamily.DARK) return 15;
        if (from == ColorFamily.DARK && to == ColorFamily.BLACK) return 15;
        // Reverse progression (Dark → Light)
        if (from == ColorFamily.BLACK && to == ColorFamily.DARK) return 30;
        if (from == ColorFamily.DARK && to == ColorFamily.MEDIUM) return 25;
        if (from == ColorFamily.MEDIUM && to == ColorFamily.LIGHT) return 20;
        if (from == ColorFamily.LIGHT && to == ColorFamily.WHITE) return 45;
        // Adjacent transitions not listed explicitly - use reasonable defaults
        if (from.ordinal() < to.ordinal()) {
            return 15; // light to dark (moderate)
        }
        return 30; // dark to light (thorough)
    }

    private int getOrderTypePriority(OrderType type) {
        return switch (type) {
            case RUSH -> 0;
            case STANDARD -> 1;
            case BULK -> 2;
        };
    }

    /**
     * Compute total cleaning time for a given order sequence.
     */
    private double computeTotalCleaningTime(List<Order> orders) {
        double total = 0;
        for (int i = 1; i < orders.size(); i++) {
            total += calculateCleaningTime(
                    orders.get(i - 1).getColorFamily(),
                    orders.get(i).getColorFamily()
            );
        }
        return total;
    }

    /**
     * FIFO schedule: orders by id (insertion order).
     */
    private List<Order> getFifoSchedule(List<Order> allOrders) {
        return allOrders.stream()
                .sorted(Comparator.comparing(Order::getId))
                .collect(Collectors.toList());
    }

    /**
     * Calculate cumulative completion times and count orders meeting deadline.
     */
    private int countDeadlineCompliant(List<Order> schedule, LocalDateTime dayStart) {
        if (schedule.isEmpty()) return 0;
        double cumulativeMinutes = 0;
        int compliant = 0;
        for (Order order : schedule) {
            double prodTime = order.getProductionTime() != null ? order.getProductionTime() : 30;
            double cleanTime = order.getCleaningTimeFromPrevious() != null ? order.getCleaningTimeFromPrevious() : 0;
            cumulativeMinutes += cleanTime + prodTime;
            LocalDateTime completionTime = dayStart.plusMinutes((long) cumulativeMinutes);
            if (!completionTime.isAfter(order.getDeadline())) {
                compliant++;
            }
        }
        return compliant;
    }

    @Transactional
    public ScheduleResponseDTO optimizeSchedule() {
        List<Order> allOrders = orderRepository.findAll();

        if (allOrders.isEmpty()) {
            return new ScheduleResponseDTO(
                    Collections.emptyList(), 0.0, 0.0, 0, 0.0, 100.0, 100.0, 0
            );
        }

        // FIFO schedule for comparison (actual cleaning time if orders processed in insertion order)
        List<Order> fifoOrders = getFifoSchedule(allOrders);
        double fifoCleaning = computeTotalCleaningTime(fifoOrders);

        // Optimized: WHITE → LIGHT → MEDIUM → DARK → BLACK, RUSH first within family
        Map<ColorFamily, List<Order>> ordersByFamily = allOrders.stream()
                .collect(Collectors.groupingBy(Order::getColorFamily));

        ColorFamily[] familyOrder = {ColorFamily.WHITE, ColorFamily.LIGHT, ColorFamily.MEDIUM, ColorFamily.DARK, ColorFamily.BLACK};
        List<Order> optimizedOrders = new ArrayList<>();
        for (ColorFamily family : familyOrder) {
            List<Order> familyOrders = ordersByFamily.getOrDefault(family, Collections.emptyList());
            familyOrders.sort(Comparator.comparing(Order::getOrderType, (t1, t2) ->
                    Integer.compare(getOrderTypePriority(t1), getOrderTypePriority(t2))));
            optimizedOrders.addAll(familyOrders);
        }

        double totalCleaningTime = 0.0;
        for (int i = 0; i < optimizedOrders.size(); i++) {
            Order current = optimizedOrders.get(i);
            double cleaningTime = i == 0 ? 0.0 : calculateCleaningTime(
                    optimizedOrders.get(i - 1).getColorFamily(), current.getColorFamily());
            current.setCleaningTimeFromPrevious(cleaningTime);
            current.setPositionInSchedule(i + 1);
            totalCleaningTime += cleaningTime;
        }

        orderRepository.saveAll(optimizedOrders);

        List<OrderResponseDTO> schedule = optimizedOrders.stream()
                .map(orderService::toResponseDTO)
                .collect(Collectors.toList());

        double cleaningTimeSaved = Math.max(0, fifoCleaning - totalCleaningTime);

        double totalProductionTime = optimizedOrders.stream()
                .mapToDouble(o -> o.getProductionTime() != null ? o.getProductionTime() : 30)
                .sum();
        double efficiencyScore = totalProductionTime + totalCleaningTime > 0
                ? (totalProductionTime / (totalProductionTime + totalCleaningTime)) * 100
                : 100.0;
        efficiencyScore = Math.round(efficiencyScore * 10.0) / 10.0;

        LocalDateTime dayStart = LocalDate.now().atTime(8, 0);
        int compliant = countDeadlineCompliant(optimizedOrders, dayStart);
        double deadlineCompliance = optimizedOrders.size() > 0
                ? Math.round((100.0 * compliant / optimizedOrders.size()) * 10.0) / 10.0
                : 100.0;

        int extraCapacity = (int) Math.floor(cleaningTimeSaved / AVG_ORDER_PRODUCTION_MINUTES);

        return new ScheduleResponseDTO(
                schedule,
                totalCleaningTime,
                fifoCleaning,
                optimizedOrders.size(),
                cleaningTimeSaved,
                efficiencyScore,
                deadlineCompliance,
                Math.max(0, extraCapacity)
        );
    }

    public ScheduleResponseDTO getOptimizedSchedule() {
        List<Order> orders = orderRepository.findAll()
                .stream()
                .filter(o -> o.getPositionInSchedule() != null)
                .sorted(Comparator.comparing(Order::getPositionInSchedule))
                .collect(Collectors.toList());

        if (orders.isEmpty()) {
            return new ScheduleResponseDTO(
                    Collections.emptyList(), 0.0, 0.0, 0, 0.0, 100.0, 100.0, 0
            );
        }

        double totalCleaningTime = orders.stream()
                .mapToDouble(o -> o.getCleaningTimeFromPrevious() != null ? o.getCleaningTimeFromPrevious() : 0)
                .sum();

        List<OrderResponseDTO> schedule = orders.stream()
                .map(orderService::toResponseDTO)
                .collect(Collectors.toList());

        List<Order> allOrders = orderRepository.findAll();
        List<Order> fifoOrders = getFifoSchedule(allOrders);
        double fifoCleaning = computeTotalCleaningTime(fifoOrders);
        double cleaningTimeSaved = Math.max(0, fifoCleaning - totalCleaningTime);

        double totalProductionTime = orders.stream()
                .mapToDouble(o -> o.getProductionTime() != null ? o.getProductionTime() : 30)
                .sum();
        double efficiencyScore = totalProductionTime + totalCleaningTime > 0
                ? (totalProductionTime / (totalProductionTime + totalCleaningTime)) * 100
                : 100.0;
        efficiencyScore = Math.round(efficiencyScore * 10.0) / 10.0;

        LocalDateTime dayStart = LocalDate.now().atTime(8, 0);
        int compliant = countDeadlineCompliant(orders, dayStart);
        double deadlineCompliance = orders.size() > 0
                ? Math.round((100.0 * compliant / orders.size()) * 10.0) / 10.0
                : 100.0;

        int extraCapacity = (int) Math.floor(cleaningTimeSaved / AVG_ORDER_PRODUCTION_MINUTES);

        return new ScheduleResponseDTO(
                schedule,
                totalCleaningTime,
                fifoCleaning,
                orders.size(),
                cleaningTimeSaved,
                efficiencyScore,
                deadlineCompliance,
                Math.max(0, extraCapacity)
        );
    }
}
