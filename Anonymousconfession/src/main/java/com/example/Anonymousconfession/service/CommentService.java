package com.example.Anonymousconfession.service;

import com.example.Anonymousconfession.model.Comment;
import com.example.Anonymousconfession.model.Confession;
import com.example.Anonymousconfession.repository.CommentRepository;
import com.example.Anonymousconfession.repository.ConfessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CommentService {

    private final CommentRepository commentRepository;
    private final ConfessionRepository confessionRepository;

    public Comment addComment(Long confessionId, Comment comment) {
        Confession confession = confessionRepository.findById(confessionId)
                .orElseThrow(() -> new RuntimeException("Confession not found"));
        comment.setConfession(confession);
        return commentRepository.save(comment);
    }

    public List<Comment> getCommentsByConfession(Long confessionId) {
        return commentRepository.findByConfessionIdOrderByCreatedAtAsc(confessionId);
    }
}

