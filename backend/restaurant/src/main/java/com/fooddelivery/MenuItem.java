package com.fooddelivery;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "Menu")
public class MenuItem {
     @Id
     @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String price;
    
    @ManyToOne
    @JoinColumn(name = "restaurant_id")
    private Restaurant restaurant;


}