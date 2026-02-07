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
    private static final double DYEING_SPEED_METERS_PER_HOUR = 50.0;
    private static final double SETUP_TIME_MINUTES = 15.0;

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

    private static double calculateProductionTime(double quantity) {
        double productionHours = quantity / DYEING_SPEED_METERS_PER_HOUR;
        return productionHours * 60 + SETUP_TIME_MINUTES;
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
                double qty = 100 + RANDOM.nextDouble() * 900; // 100-1000 meters per problem spec
                order.setQuantity(Math.round(qty * 10) / 10.0);
                order.setProductionTime(Math.round(calculateProductionTime(order.getQuantity()) * 10) / 10.0);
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

            // Optimized: RUSH first, then color family, then timestamp (matches main schedule)
            List<SimulationOrder> optimizedOrder = new ArrayList<>(orders);
            optimizedOrder.sort(
                    Comparator.<SimulationOrder>comparingInt(o -> getOrderTypePriority(o.getOrderType()))
                            .thenComparingInt(o -> getColorFamilyPriority(o.getColorFamily()))
                            .thenComparing(SimulationOrder::getTimestamp)
            );

            double optimizedCleaningTime = 0;
            for (int i = 0; i < optimizedOrder.size(); i++) {
                SimulationOrder o = optimizedOrder.get(i);
                o.setPositionInSchedule(i + 1);
                if (i == 0) {
                    o.setOptimizedCleaningTime(0);
                } else {
                    double cleaning = scheduleService.calculateCleaningTime(
                            optimizedOrder.get(i - 1).getColorFamily(),
                            o.getColorFamily()
                    );
                    o.setOptimizedCleaningTime(cleaning);
                    optimizedCleaningTime += cleaning;
                }
            }

            double cleaningTimeSaved = Math.max(0, fifoCleaningTime - optimizedCleaningTime);
            double improvementPercent = fifoCleaningTime > 0
                    ? (cleaningTimeSaved / fifoCleaningTime) * 100
                    : 0;

            SimulationTestCaseResult result = new SimulationTestCaseResult();
            result.setTestCaseId(testCaseId);
            result.setOrdersCount(ordersCount);
            result.setFifoCleaningTime(Math.round(fifoCleaningTime * 10) / 10.0);
            result.setOptimizedCleaningTime(Math.round(optimizedCleaningTime * 10) / 10.0);
            result.setCleaningTimeSaved(Math.round(cleaningTimeSaved * 10) / 10.0);
            result.setImprovementPercent(Math.round(improvementPercent * 10) / 10.0);
            result.setOrders(optimizedOrder);

            resultsStore.put(testCaseId, result);

            SimulationTestCaseResult summary = new SimulationTestCaseResult();
            summary.setTestCaseId(testCaseId);
            summary.setOrdersCount(ordersCount);
            summary.setFifoCleaningTime(result.getFifoCleaningTime());
            summary.setOptimizedCleaningTime(result.getOptimizedCleaningTime());
            summary.setCleaningTimeSaved(result.getCleaningTimeSaved());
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
