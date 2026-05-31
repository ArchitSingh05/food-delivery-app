package com.fooddelivery;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long customerId;
    private Long restaurantId;
    private String items;
    private Double totalPrice;
    private String instructions;

    @Enumerated(EnumType.STRING)
    private Status status = Status.PLACED;

    public enum Status {
        PLACED, ACCEPTED, DELIVERED
    }
}