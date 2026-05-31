package com.fooddelivery;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    // Register
    public Customer register(Customer customer) {
        return customerRepository.save(customer);
    }

    // Login
    public Customer login(String email, String password) {
        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Email not found"));

        if (!customer.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }

        return customer;
    }
}