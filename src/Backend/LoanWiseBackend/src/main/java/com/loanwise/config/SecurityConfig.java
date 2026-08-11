
package com.loanwise.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
            // Disable CSRF for REST API
            .csrf(csrf -> csrf.disable())

            // Allow frontend requests
            .cors(cors -> {})

            // API permissions
            .authorizeHttpRequests(auth -> auth

                // Signup API
                .requestMatchers(
                    "/api/users/register"
                ).permitAll()

                // Login API
                .requestMatchers(
                    "/api/users/login"
                ).permitAll()

                // Everything else requires authentication
                .anyRequest().authenticated()
            );

        return http.build();
    }
}

