package com.fooddelivery;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class RestaurantService {
    @Autowired
    private RestaurantRepository restaurantRepository;

    // Register a new restaurant
    public Restaurant registerRestaurant(Restaurant restaurant){
        return restaurantRepository.save(restaurant);   
    }
    //login
    public Restaurant login(String email,String password){
        Restaurant restaurant =  restaurantRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("Restaurant not found"));
        if (!restaurant.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }
        return restaurant;
    }
    public java.util.List<Restaurant> getAllRestaurants(){
        return restaurantRepository.findAll();
    }

    public Restaurant updateStatus(Long id,Restaurant.Status status){
       Restaurant restaurant = restaurantRepository.findById(id).orElseThrow(() -> new RuntimeException("Restaurant not found"));
       restaurant.setStatus(status);
       return restaurantRepository.save(restaurant);
    }

}
