package com.textile.config;

import com.textile.entity.ColorFamily;
import com.textile.entity.Order;
import com.textile.entity.OrderType;
import com.textile.repository.OrderRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
@Profile("!test")
public class SampleDataInitializer implements CommandLineRunner {

    private final OrderRepository orderRepository;

    public SampleDataInitializer(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Override
    public void run(String... args) {
        if (orderRepository.count() > 0) {
            return;
        }

        LocalDateTime now = LocalDateTime.now();

        List<Order> sampleOrders = List.of(
                createOrder("ORD-001", "Ivory", ColorFamily.WHITE, 200.0, now.plusHours(12), OrderType.RUSH),
                createOrder("ORD-002", "Cream", ColorFamily.WHITE, 350.0, now.plusHours(24), OrderType.STANDARD),
                createOrder("ORD-003", "Pastel Pink", ColorFamily.LIGHT, 150.0, now.plusHours(10), OrderType.RUSH),
                createOrder("ORD-004", "Sky Blue", ColorFamily.LIGHT, 500.0, now.plusDays(2), OrderType.BULK),
                createOrder("ORD-005", "Sage Green", ColorFamily.MEDIUM, 300.0, now.plusHours(36), OrderType.STANDARD),
                createOrder("ORD-006", "Terracotta", ColorFamily.MEDIUM, 250.0, now.plusHours(20), OrderType.RUSH),
                createOrder("ORD-007", "Navy Blue", ColorFamily.DARK, 400.0, now.plusDays(1), OrderType.STANDARD),
                createOrder("ORD-008", "Forest Green", ColorFamily.DARK, 600.0, now.plusDays(3), OrderType.BULK),
                createOrder("ORD-009", "Charcoal", ColorFamily.BLACK, 180.0, now.plusHours(8), OrderType.RUSH),
                createOrder("ORD-010", "Jet Black", ColorFamily.BLACK, 450.0, now.plusHours(48), OrderType.STANDARD)
        );

        orderRepository.saveAll(sampleOrders);
    }

    private Order createOrder(String name, String color, ColorFamily family, double quantity,
                              LocalDateTime deadline, OrderType type) {
        Order order = new Order();
        order.setOrderName(name);
        order.setColor(color);
        order.setColorFamily(family);
        order.setQuantity(quantity);
        order.setDeadline(deadline);
        order.setOrderType(type);
        double productionTime = (quantity / 50.0) * 60 + 15;
        order.setProductionTime(productionTime);
        return order;
    }
}
