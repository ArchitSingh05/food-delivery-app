package com.fooddelivery;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.springframework.http.ResponseEntity;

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
public ResponseEntity<?> login(@RequestBody Restaurant restaurant) {
    try {
        Restaurant result = restaurantService.login(restaurant.getEmail(), restaurant.getPassword());
        return ResponseEntity.ok(result);
    } catch (RuntimeException e) {
        return ResponseEntity.badRequest().body(e.getMessage());
    }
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