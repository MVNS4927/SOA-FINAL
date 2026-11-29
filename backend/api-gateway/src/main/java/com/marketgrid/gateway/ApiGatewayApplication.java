package com.marketgrid.gateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = {
        "com.marketgrid.gateway",
        "com.marketgrid.common"
})
public class ApiGatewayApplication {

    public static void main(String[] args) {

        SpringApplication.run(
                ApiGatewayApplication.class, 
                args  
        );
    }
}