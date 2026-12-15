package com.founderlink.auth_service.config;

import com.founderlink.auth_service.entity.Role;
import com.founderlink.auth_service.repository.RoleRepository;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Component;

@RequiredArgsConstructor
@Component
public class RoleInitializer {

    private final RoleRepository roleRepository;

    @PostConstruct
    public void init() {

        createIfNotExists("ROLE_ADMIN");
        createIfNotExists("ROLE_FOUNDER");
        createIfNotExists("ROLE_COFOUNDER");
        createIfNotExists("ROLE_INVESTOR");

    }

    private Role createIfNotExists(String roleName) {
        return roleRepository.findByName(roleName)
                .orElseGet(() -> roleRepository.save(
                        Role.builder().name(roleName).build()
                ));
    }
}
