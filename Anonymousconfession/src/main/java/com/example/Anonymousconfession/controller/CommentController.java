
package com.example.Anonymousconfession.controller;

import com.example.Anonymousconfession.model.Comment;
import com.example.Anonymousconfession.service.CommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/confessions") // ✅ Your base path
@RequiredArgsConstructor
public class CommentController {

    private final CommentService commentService;

    @PostMapping("/{confessionId}/comments")
    public ResponseEntity<Comment> addComment(
            @PathVariable Long confessionId,
            @RequestBody Comment comment
    ) {
        return ResponseEntity.ok(commentService.addComment(confessionId, comment));
    }

//    @PostMapping("/api/confessions/{confessionId}/comments")
//    public ResponseEntity<Comment> addComment(
//            @PathVariable Long confessionId,
//            @RequestBody Comment comment
//    ) {
//        Comment saved = commentService.addComment(confessionId, comment);
//        return ResponseEntity.ok(saved);
//    }


    @GetMapping("/{confessionId}/comments")
    public ResponseEntity<List<Comment>> getComments(
            @PathVariable Long confessionId
    ) {
        return ResponseEntity.ok(commentService.getCommentsByConfession(confessionId));
    }
}




