package com.fooddelivery;
import jakarta.persistence.*;
import lombok.Data;

 @Entity
 @Data  // helps to generate getters, setters, toString, equals, and hashCode methods
 @Table(name = "Restaurant") 
public class Restaurant {
  
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)

        private Long id;
        private String name;
        private String email;
        private String password;
        private String address;
        private String phoneNumber;
        
        @Enumerated(EnumType.STRING)
        private Status status = Status.PENDING;
        public enum Status{
            PENDING, APPROVED, REJECTED
        }
}

