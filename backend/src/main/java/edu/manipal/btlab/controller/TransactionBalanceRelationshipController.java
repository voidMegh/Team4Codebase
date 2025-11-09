package edu.manipal.btlab.controller;

import edu.manipal.btlab.dto.TransactionBalanceRelationshipDTO;
import edu.manipal.btlab.entity.BalanceType;
import edu.manipal.btlab.entity.TransactionBalanceRelationship;
import edu.manipal.btlab.entity.TransactionType;
import edu.manipal.btlab.repository.BalanceTypeRepository;
import edu.manipal.btlab.repository.TransactionBalanceRelationshipRepository;
import edu.manipal.btlab.repository.TransactionTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/transaction-balance-relationships")
@CrossOrigin(origins = "http://localhost:3000")
public class TransactionBalanceRelationshipController {

    @Autowired
    private TransactionBalanceRelationshipRepository relationshipRepository;

    @Autowired
    private TransactionTypeRepository transactionTypeRepository;

    @Autowired
    private BalanceTypeRepository balanceTypeRepository;

    @GetMapping
    public List<TransactionBalanceRelationshipDTO> getAllRelationships() {
        return relationshipRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TransactionBalanceRelationshipDTO> getRelationshipById(@PathVariable Long id) {
        return relationshipRepository.findById(id)
            .map(rel -> ResponseEntity.ok(convertToDTO(rel)))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/transaction/{transactionTypeId}")
    public List<TransactionBalanceRelationshipDTO> getByTransactionType(@PathVariable Long transactionTypeId) {
        return relationshipRepository.findByTransactionTypeId(transactionTypeId).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @GetMapping("/balance/{balanceTypeId}")
    public List<TransactionBalanceRelationshipDTO> getByBalanceType(@PathVariable Long balanceTypeId) {
        return relationshipRepository.findByBalanceTypeId(balanceTypeId).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @PostMapping
    public ResponseEntity<TransactionBalanceRelationshipDTO> createRelationship(@RequestBody TransactionBalanceRelationshipDTO dto) {
        TransactionType transactionType = transactionTypeRepository.findById(dto.getTransactionTypeId())
            .orElseThrow(() -> new IllegalArgumentException("Transaction Type not found"));
        
        BalanceType balanceType = balanceTypeRepository.findById(dto.getBalanceTypeId())
            .orElseThrow(() -> new IllegalArgumentException("Balance Type not found"));

        TransactionBalanceRelationship rel = new TransactionBalanceRelationship();
        rel.setTransactionType(transactionType);
        rel.setBalanceType(balanceType);
        rel.setImpactType(dto.getImpactType());
        rel.setPriority(dto.getPriority() != null ? dto.getPriority() : 1);
        rel.setIsActive(dto.getIsActive() != null ? dto.getIsActive() : true);
        rel.setCreatedAt(LocalDateTime.now());
        rel.setUpdatedAt(LocalDateTime.now());

        TransactionBalanceRelationship saved = relationshipRepository.save(rel);
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TransactionBalanceRelationshipDTO> updateRelationship(@PathVariable Long id, @RequestBody TransactionBalanceRelationshipDTO dto) {
        return relationshipRepository.findById(id)
            .map(rel -> {
                if (dto.getTransactionTypeId() != null) {
                    TransactionType transactionType = transactionTypeRepository.findById(dto.getTransactionTypeId())
                        .orElseThrow(() -> new IllegalArgumentException("Transaction Type not found"));
                    rel.setTransactionType(transactionType);
                }
                
                if (dto.getBalanceTypeId() != null) {
                    BalanceType balanceType = balanceTypeRepository.findById(dto.getBalanceTypeId())
                        .orElseThrow(() -> new IllegalArgumentException("Balance Type not found"));
                    rel.setBalanceType(balanceType);
                }
                
                rel.setImpactType(dto.getImpactType());
                rel.setPriority(dto.getPriority());
                rel.setIsActive(dto.getIsActive());
                rel.setUpdatedAt(LocalDateTime.now());
                
                TransactionBalanceRelationship updated = relationshipRepository.save(rel);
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

    private TransactionBalanceRelationshipDTO convertToDTO(TransactionBalanceRelationship rel) {
        TransactionBalanceRelationshipDTO dto = new TransactionBalanceRelationshipDTO();
        dto.setId(rel.getId());
        dto.setTransactionTypeId(rel.getTransactionType().getId());
        dto.setTransactionTypeName(rel.getTransactionType().getTransactionName());
        dto.setBalanceTypeId(rel.getBalanceType().getId());
        dto.setBalanceTypeName(rel.getBalanceType().getBalanceName());
        dto.setImpactType(rel.getImpactType());
        dto.setPriority(rel.getPriority());
        dto.setIsActive(rel.getIsActive());
        dto.setCreatedAt(rel.getCreatedAt());
        dto.setUpdatedAt(rel.getUpdatedAt());
        return dto;
    }
}
