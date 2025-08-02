package com.example.Anonymousconfession.repository;

import com.example.Anonymousconfession.model.Confession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ConfessionRepository extends JpaRepository<Confession, Long> {
    List<Confession> findAllByOrderByCreatedAtDesc();
}

