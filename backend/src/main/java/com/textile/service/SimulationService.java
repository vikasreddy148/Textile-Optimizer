package com.textile.service;

import com.textile.dto.SimulationOrder;
import com.textile.dto.SimulationTestCaseResult;
import com.textile.entity.ColorFamily;
import com.textile.entity.OrderType;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class SimulationService {

    private final ScheduleService scheduleService;
    private final Map<Long, SimulationTestCaseResult> resultsStore = new ConcurrentHashMap<>();

    private static final ColorFamily[] COLOR_FAMILIES = ColorFamily.values();
    private static final OrderType[] ORDER_TYPES = OrderType.values();
    private static final Random RANDOM = new Random();

    public SimulationService(ScheduleService scheduleService) {
        this.scheduleService = scheduleService;
    }

    private static int getColorFamilyPriority(ColorFamily family) {
        return switch (family) {
            case WHITE -> 1;
            case LIGHT -> 2;
            case MEDIUM -> 3;
            case DARK -> 4;
            case BLACK -> 5;
        };
    }

    private static int getOrderTypePriority(OrderType type) {
        return switch (type) {
            case RUSH -> 1;
            case STANDARD -> 2;
            case BULK -> 3;
        };
    }

    /**
     * Run simulation for given number of test cases. Each test case has 200–300 random orders.
     * Results are stored in memory and returned (summary only for list; full with orders via getById).
     */
    public List<SimulationTestCaseResult> runSimulation(int testCases) {
        resultsStore.clear();
        List<SimulationTestCaseResult> list = new ArrayList<>(testCases);
        LocalDateTime baseTime = LocalDateTime.now();

        for (long testCaseId = 1; testCaseId <= testCases; testCaseId++) {
            int ordersCount = 200 + RANDOM.nextInt(101); // 200 to 300 inclusive

            List<SimulationOrder> orders = new ArrayList<>(ordersCount);
            for (int i = 1; i <= ordersCount; i++) {
                SimulationOrder order = new SimulationOrder();
                order.setTestCaseId(testCaseId);
                order.setOrderName("ORD-" + i);
                order.setColorFamily(COLOR_FAMILIES[RANDOM.nextInt(COLOR_FAMILIES.length)]);
                order.setOrderType(ORDER_TYPES[RANDOM.nextInt(ORDER_TYPES.length)]);
                order.setTimestamp(baseTime.plusSeconds(RANDOM.nextInt(86400)));
                order.setFifoCleaningTime(0);
                order.setOptimizedCleaningTime(0);
                orders.add(order);
            }

            // FIFO: sequential order, sum cleaning times
            double fifoCleaningTime = 0;
            for (int i = 1; i < orders.size(); i++) {
                double cleaning = scheduleService.calculateCleaningTime(
                        orders.get(i - 1).getColorFamily(),
                        orders.get(i).getColorFamily()
                );
                orders.get(i).setFifoCleaningTime(cleaning);
                fifoCleaningTime += cleaning;
            }

            // Optimized: sort by ColorFamily → OrderType → timestamp
            List<SimulationOrder> optimizedOrder = new ArrayList<>(orders);
            optimizedOrder.sort(
                    Comparator.<SimulationOrder>comparingInt(o -> getColorFamilyPriority(o.getColorFamily()))
                            .thenComparingInt(o -> getOrderTypePriority(o.getOrderType()))
                            .thenComparing(SimulationOrder::getTimestamp)
            );

            double optimizedCleaningTime = 0;
            for (int i = 1; i < optimizedOrder.size(); i++) {
                double cleaning = scheduleService.calculateCleaningTime(
                        optimizedOrder.get(i - 1).getColorFamily(),
                        optimizedOrder.get(i).getColorFamily()
                );
                optimizedOrder.get(i).setOptimizedCleaningTime(cleaning);
                optimizedCleaningTime += cleaning;
            }

            double improvementPercent = fifoCleaningTime > 0
                    ? ((fifoCleaningTime - optimizedCleaningTime) / fifoCleaningTime) * 100
                    : 0;

            SimulationTestCaseResult result = new SimulationTestCaseResult();
            result.setTestCaseId(testCaseId);
            result.setOrdersCount(ordersCount);
            result.setFifoCleaningTime(Math.round(fifoCleaningTime * 10) / 10.0);
            result.setOptimizedCleaningTime(Math.round(optimizedCleaningTime * 10) / 10.0);
            result.setImprovementPercent(Math.round(improvementPercent * 10) / 10.0);
            result.setOrders(orders);

            resultsStore.put(testCaseId, result);

            SimulationTestCaseResult summary = new SimulationTestCaseResult();
            summary.setTestCaseId(testCaseId);
            summary.setOrdersCount(ordersCount);
            summary.setFifoCleaningTime(result.getFifoCleaningTime());
            summary.setOptimizedCleaningTime(result.getOptimizedCleaningTime());
            summary.setImprovementPercent(result.getImprovementPercent());
            summary.setOrders(Collections.emptyList());
            list.add(summary);
        }

        return list;
    }

    public Optional<SimulationTestCaseResult> getById(Long testCaseId) {
        return Optional.ofNullable(resultsStore.get(testCaseId));
    }
}
