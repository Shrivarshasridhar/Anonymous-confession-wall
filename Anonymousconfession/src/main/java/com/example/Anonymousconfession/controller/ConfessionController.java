package com.example.Anonymousconfession.controller;

import com.example.Anonymousconfession.dto.ReactionUpdateRequest;
import com.example.Anonymousconfession.model.Confession;
import com.example.Anonymousconfession.service.ConfessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/confessions")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class ConfessionController {

    private final ConfessionService confessionService;

    @PostMapping
    public ResponseEntity<Confession> addConfession(@RequestBody Confession confession) {
        Confession saved = confessionService.save(confession);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<List<Confession>> getAllConfessions() {
        return ResponseEntity.ok(confessionService.getAll());
    }

    @GetMapping("/trending")
    public ResponseEntity<List<Confession>> getTrendingConfessions() {
        return ResponseEntity.ok(confessionService.getTrendingConfessions());
    }

    @PostMapping("/{id}/react")
    public ResponseEntity<Confession> reactToConfession(
            @PathVariable Long id,
            @RequestParam String type
    ) {
        return ResponseEntity.ok(confessionService.react(id, type));
    }

    @PutMapping("/{id}/reactions")
    public ResponseEntity<Confession> updateReactions(
            @PathVariable Long id,
            @RequestBody ReactionUpdateRequest reactionRequest
    ) {
        Confession updated = confessionService.updateReactions(id, reactionRequest);
        return ResponseEntity.ok(updated);
    }

//    @PreAuthorize("hasRole('ADMIN')")
//    @DeleteMapping("/{id}")
//    public ResponseEntity<String> deleteConfession(@PathVariable Long id) {
//        confessionService.deleteConfession(id);
//        return ResponseEntity.ok("Confession deleted");
//    }

//    @PutMapping("/{id}")
//    public ResponseEntity<Confession> updateConfession(
//            @PathVariable Long id,
//            @RequestBody Confession updatedConfession
//    ) {
//        return ResponseEntity.ok(confessionService.updateConfession(id, updatedConfession));
//    }

    @PutMapping("/{id}")
    public ResponseEntity<Confession> updateConfession(
            @PathVariable Long id,
            @RequestBody Confession updatedConfession,
            @RequestParam String token
    ) {
        return ResponseEntity.ok(confessionService.updateConfession(id, updatedConfession, token));
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteConfession(
            @PathVariable Long id,
            @RequestParam String token
    ) {
        confessionService.deleteConfession(id, token);
        return ResponseEntity.ok("Confession deleted");
    }


//    @PreAuthorize("hasRole('ADMIN')")
//    @PutMapping("/{id}")
//    public ResponseEntity<Confession> updateConfession(
//            @PathVariable Long id,
//            @RequestBody Confession updatedConfession
//    ) {
//        Confession updated = confessionService.updateConfession(id, updatedConfession);
//        return ResponseEntity.ok(updated);
//    }

}
