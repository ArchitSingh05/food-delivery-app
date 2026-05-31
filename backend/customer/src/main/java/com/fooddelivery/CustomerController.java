package com.fooddelivery;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @Autowired
    private RestTemplate restTemplate;

    @PostMapping("/register")
    public Customer register(@RequestBody Customer customer) {
        return customerService.register(customer);
    }

    @PostMapping("/login")
    public Customer login(@RequestBody Customer customer) {
        return customerService.login(customer.getEmail(), customer.getPassword());
    }

    @GetMapping("/restaurants")
    public Object getRestaurants() {
        return restTemplate.getForObject("http://localhost:8081/api/restaurants", Object.class);
    }

    @GetMapping("/restaurants/{restaurantId}/menu")
    public Object getMenu(@PathVariable Long restaurantId) {
        return restTemplate.getForObject("http://localhost:8081/api/restaurants/" + restaurantId + "/menu", Object.class);
    }
}