package com.example.Anonymousconfession.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Confession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // ✅ Auto-generate ID
    private Long id;

    @Column(nullable = false)
    private String content;

    private int likes = 0;
    private int laughs = 0;
    private int sads = 0;

    private LocalDateTime createdAt;
    @Column(nullable = false)
    private String token;  // A secret token stored only on frontend


    @OneToMany(mappedBy = "confession", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private List<Comment> comments = new ArrayList<>();

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now(); // ✅ Set automatically before saving
    }
}
