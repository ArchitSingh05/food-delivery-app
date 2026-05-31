package com.fooddelivery;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    // Place an order
    public Order placeOrder(Order order) {
        order.setStatus(Order.Status.PLACED);
        return orderRepository.save(order);
    }

    // Get all orders for a customer
    public List<Order> getOrdersByCustomer(Long customerId) {
        return orderRepository.findByCustomerId(customerId);
    }
}