package com.textile.service;

import com.textile.dto.DashboardAnalyticsDTO;
import com.textile.dto.OrderAlertItemDTO;
import com.textile.dto.OrderResponseDTO;
import com.textile.dto.ScheduleResponseDTO;
import com.textile.entity.ColorFamily;
import com.textile.entity.Order;
import com.textile.entity.OrderType;
import com.textile.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final OrderRepository orderRepository;
    private final OrderService orderService;
    private final ScheduleService scheduleService;

    public DashboardService(OrderRepository orderRepository, OrderService orderService, ScheduleService scheduleService) {
        this.orderRepository = orderRepository;
        this.orderService = orderService;
        this.scheduleService = scheduleService;
    }

    public DashboardAnalyticsDTO getAnalytics() {
        DashboardAnalyticsDTO dto = new DashboardAnalyticsDTO();
        List<Order> allOrders = orderRepository.findAll();

        dto.setTotalOrders(allOrders.size());
        dto.setOrdersByColorFamily(computeOrdersByColorFamily(allOrders));
        dto.setOrdersByOrderType(computeOrdersByOrderType(allOrders));
        dto.setOverdueOrders(computeOverdueOrders(allOrders));
        dto.setApproachingDeadlineOrders(computeApproachingDeadlineOrders(allOrders));

        ScheduleResponseDTO schedule = scheduleService.getOptimizedSchedule();
        boolean scheduleReady = schedule.getSchedule() != null && !schedule.getSchedule().isEmpty();
        dto.setScheduleReady(scheduleReady);

        if (scheduleReady) {
            dto.setCleaningTimeSaved(schedule.getCleaningTimeSaved());
            dto.setFifoCleaningTime(schedule.getFifoCleaningTime());
            dto.setOptimizedCleaningTime(schedule.getTotalCleaningTime());
            dto.setEfficiencyScore(schedule.getEfficiencyScore());
            dto.setDeadlineCompliance(schedule.getDeadlineCompliance());

            int totalOrders = schedule.getTotalOrders() != null ? schedule.getTotalOrders() : 0;
            double saved = schedule.getCleaningTimeSaved() != null ? schedule.getCleaningTimeSaved() : 0;
            dto.setAverageCleaningTimeSavedPerOrder(totalOrders > 0
                    ? Math.round((saved / totalOrders) * 10.0) / 10.0
                    : 0.0);
        } else {
            dto.setCleaningTimeSaved(0.0);
            dto.setAverageCleaningTimeSavedPerOrder(0.0);
            dto.setFifoCleaningTime(null);
            dto.setOptimizedCleaningTime(null);
            dto.setEfficiencyScore(null);
            dto.setDeadlineCompliance(null);
        }

        return dto;
    }

    private Map<String, Long> computeOrdersByColorFamily(List<Order> orders) {
        Map<String, Long> counts = orders.stream()
                .collect(Collectors.groupingBy(
                        o -> o.getColorFamily().name(),
                        Collectors.counting()));
        for (ColorFamily cf : ColorFamily.values()) {
            counts.putIfAbsent(cf.name(), 0L);
        }
        return counts;
    }

    private Map<String, Long> computeOrdersByOrderType(List<Order> orders) {
        Map<String, Long> counts = orders.stream()
                .collect(Collectors.groupingBy(
                        o -> o.getOrderType().name(),
                        Collectors.counting()));
        for (OrderType ot : OrderType.values()) {
            counts.putIfAbsent(ot.name(), 0L);
        }
        return counts;
    }

    private List<OrderAlertItemDTO> computeOverdueOrders(List<Order> orders) {
        return orders.stream()
                .map(orderService::toResponseDTO)
                .filter(dto -> "OVERDUE".equals(dto.getDeadlineStatus()))
                .map(this::toAlertItem)
                .collect(Collectors.toList());
    }

    private List<OrderAlertItemDTO> computeApproachingDeadlineOrders(List<Order> orders) {
        return orders.stream()
                .map(orderService::toResponseDTO)
                .filter(dto -> "APPROACHING".equals(dto.getDeadlineStatus()))
                .map(this::toAlertItem)
                .collect(Collectors.toList());
    }

    private OrderAlertItemDTO toAlertItem(OrderResponseDTO dto) {
        OrderAlertItemDTO item = new OrderAlertItemDTO();
        item.setId(dto.getId());
        item.setOrderName(dto.getOrderName());
        item.setDeadline(dto.getDeadline());
        item.setOrderType(dto.getOrderType() != null ? dto.getOrderType().name() : null);
        item.setDeadlineStatus(dto.getDeadlineStatus());
        return item;
    }
}
