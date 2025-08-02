// Role.java
package com.example.Anonymousconfession.model;

import org.springframework.security.core.GrantedAuthority;

public enum Role implements GrantedAuthority {
    USER, ADMIN;

    @Override
    public String getAuthority() {
        return "ROLE_" + name(); // ROLE_ADMIN or ROLE_USER
    }
}
