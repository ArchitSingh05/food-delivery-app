package com.fooddelivery;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/restaurants")

public class RestaurantController {

    @Autowired
    private RestaurantService restaurantService;

    @PostMapping("/register")
    public Restaurant register(@RequestBody Restaurant restaurant) {
        return restaurantService.registerRestaurant(restaurant);
    }

    @PostMapping("/login")
    public Restaurant login(@RequestParam String email, @RequestParam String password) {
        return restaurantService.login(email, password);
    }

    @GetMapping
    public List<Restaurant> getAllRestaurants() {
        return restaurantService.getAllRestaurants();
    }

    @PutMapping("/{id}/status")
    public Restaurant updateStatus(@PathVariable Long id, @RequestParam Restaurant.Status status) {
        return restaurantService.updateStatus(id, status);
    }   
}