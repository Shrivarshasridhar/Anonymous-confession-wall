package com.example.Anonymousconfession.repository;



import com.example.Anonymousconfession.model.Comment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findByConfessionIdOrderByCreatedAtAsc(Long confessionId);
}