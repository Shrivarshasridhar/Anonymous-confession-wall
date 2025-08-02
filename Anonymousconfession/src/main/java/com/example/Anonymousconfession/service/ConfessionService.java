package com.example.Anonymousconfession.service;

import com.example.Anonymousconfession.dto.ReactionUpdateRequest;
import com.example.Anonymousconfession.model.Confession;
import com.example.Anonymousconfession.repository.ConfessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ConfessionService {

    private final ConfessionRepository confessionRepository;

//    public Confession save(Confession confession) {
//        return confessionRepository.save(confession);
//    }

    public List<Confession> getAll() {
        return confessionRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<Confession> getTrendingConfessions() {
        List<Confession> all = confessionRepository.findAll();
        return all.stream()
                .sorted(Comparator.comparingInt(c -> -1 * (c.getLikes() + c.getLaughs() + c.getSads())))
                .limit(5)
                .toList();
    }

    public Confession react(Long id, String type) {
        Confession confession = confessionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Confession not found"));

        switch (type.toLowerCase()) {
            case "like" -> confession.setLikes(confession.getLikes() + 1);
            case "laugh" -> confession.setLaughs(confession.getLaughs() + 1);
            case "sad" -> confession.setSads(confession.getSads() + 1);
            default -> throw new IllegalArgumentException("Invalid reaction type");
        }

        return confessionRepository.save(confession);
    }

    public Confession updateReactions(Long id, ReactionUpdateRequest request) {
        Confession confession = confessionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Confession not found"));

        confession.setLikes(confession.getLikes() + request.getLikes());
        confession.setLaughs(confession.getLaughs() + request.getLaughs());
        confession.setSads(confession.getSads() + request.getSads());

        return confessionRepository.save(confession);
    }

//    public Confession updateConfession(Long id, Confession updatedConfession) {
//        Confession existing = confessionRepository.findById(id)
//                .orElseThrow(() -> new RuntimeException("Confession not found"));
//
//        existing.setContent(updatedConfession.getContent());
//        return confessionRepository.save(existing);
//    }
//
//    public void deleteConfession(Long id) {
//        if (!confessionRepository.existsById(id)) {
//            throw new RuntimeException("Confession with ID " + id + " not found");
//        }
//        confessionRepository.deleteById(id);
//    }

//public Confession updateConfession(Long id, Confession updatedConfession) {
//    Confession existing = confessionRepository.findById(id)
//            .orElseThrow(() -> new RuntimeException("Confession not found"));
//
//    if (!existing.getToken().equals(updatedConfession.getToken())) {
//        throw new RuntimeException("Unauthorized to update this confession");
//    }
//
//    existing.setContent(updatedConfession.getContent());
//    return confessionRepository.save(existing);
//}
public Confession updateConfession(Long id, Confession updatedConfession, String token) {
    Confession existing = confessionRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Confession not found"));

    if (!existing.getToken().equals(token)) {
        throw new RuntimeException("Unauthorized to update this confession");
    }

    existing.setContent(updatedConfession.getContent());
    return confessionRepository.save(existing);
}


    public void deleteConfession(Long id, String token) {
        Confession confession = confessionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Confession not found"));

        if (!confession.getToken().equals(token)) {
            throw new RuntimeException("Unauthorized to delete this confession");
        }

        confessionRepository.deleteById(id);
    }

    public Confession save(Confession confession) {
        // Generate unique token
        confession.setToken(UUID.randomUUID().toString());
        return confessionRepository.save(confession);
    }

}
