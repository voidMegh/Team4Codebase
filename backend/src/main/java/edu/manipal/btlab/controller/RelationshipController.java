package edu.manipal.btlab.controller;

import edu.manipal.btlab.dto.RelationshipDTO;
import edu.manipal.btlab.entity.Relationship;
import edu.manipal.btlab.repository.RelationshipRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/relationships")
@CrossOrigin(origins = "http://localhost:3000")
public class RelationshipController {

    @Autowired
    private RelationshipRepository relationshipRepository;

    @GetMapping
    public List<RelationshipDTO> getAllRelationships() {
        return relationshipRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RelationshipDTO> getRelationshipById(@PathVariable Long id) {
        return relationshipRepository.findById(id)
            .map(rel -> ResponseEntity.ok(convertToDTO(rel)))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/type/{type}")
    public List<RelationshipDTO> getRelationshipsByType(@PathVariable String type) {
        return relationshipRepository.findByRelationshipType(type).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @PostMapping
    public ResponseEntity<RelationshipDTO> createRelationship(@RequestBody RelationshipDTO dto) {
        Relationship rel = new Relationship();
        rel.setRelationshipCode(dto.getRelationshipCode());
        rel.setRelationshipName(dto.getRelationshipName());
        rel.setDescription(dto.getDescription());
        rel.setRelationshipType(dto.getRelationshipType());
        rel.setIsActive(dto.getIsActive() != null ? dto.getIsActive() : true);
        rel.setCreatedAt(LocalDateTime.now());
        rel.setUpdatedAt(LocalDateTime.now());

        Relationship saved = relationshipRepository.save(rel);
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<RelationshipDTO> updateRelationship(@PathVariable Long id, @RequestBody RelationshipDTO dto) {
        return relationshipRepository.findById(id)
            .map(rel -> {
                rel.setRelationshipCode(dto.getRelationshipCode());
                rel.setRelationshipName(dto.getRelationshipName());
                rel.setDescription(dto.getDescription());
                rel.setRelationshipType(dto.getRelationshipType());
                rel.setIsActive(dto.getIsActive());
                rel.setUpdatedAt(LocalDateTime.now());
                Relationship updated = relationshipRepository.save(rel);
                return ResponseEntity.ok(convertToDTO(updated));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRelationship(@PathVariable Long id) {
        if (relationshipRepository.existsById(id)) {
            relationshipRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private RelationshipDTO convertToDTO(Relationship rel) {
        RelationshipDTO dto = new RelationshipDTO();
        dto.setId(rel.getId());
        dto.setRelationshipCode(rel.getRelationshipCode());
        dto.setRelationshipName(rel.getRelationshipName());
        dto.setDescription(rel.getDescription());
        dto.setRelationshipType(rel.getRelationshipType());
        dto.setIsActive(rel.getIsActive());
        dto.setCreatedAt(rel.getCreatedAt());
        dto.setUpdatedAt(rel.getUpdatedAt());
        return dto;
    }
}
