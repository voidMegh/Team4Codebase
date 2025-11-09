package edu.manipal.btlab.controller;

import edu.manipal.btlab.dto.TransactionTypeDTO;
import edu.manipal.btlab.entity.TransactionType;
import edu.manipal.btlab.repository.TransactionTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/transaction-types")
@CrossOrigin(origins = "http://localhost:3000")
public class TransactionTypeController {

    @Autowired
    private TransactionTypeRepository transactionTypeRepository;

    @GetMapping
    public List<TransactionTypeDTO> getAllTransactionTypes() {
        return transactionTypeRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TransactionTypeDTO> getTransactionTypeById(@PathVariable Long id) {
        return transactionTypeRepository.findById(id)
            .map(tt -> ResponseEntity.ok(convertToDTO(tt)))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/category/{category}")
    public List<TransactionTypeDTO> getTransactionTypesByCategory(@PathVariable String category) {
        return transactionTypeRepository.findByCategory(category).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @PostMapping
    public ResponseEntity<TransactionTypeDTO> createTransactionType(@RequestBody TransactionTypeDTO dto) {
        TransactionType tt = new TransactionType();
        tt.setTransactionCode(dto.getTransactionCode());
        tt.setTransactionName(dto.getTransactionName());
        tt.setDescription(dto.getDescription());
        tt.setCategory(dto.getCategory());
        tt.setIsActive(dto.getIsActive() != null ? dto.getIsActive() : true);
        tt.setCreatedAt(LocalDateTime.now());
        tt.setUpdatedAt(LocalDateTime.now());

        TransactionType saved = transactionTypeRepository.save(tt);
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TransactionTypeDTO> updateTransactionType(@PathVariable Long id, @RequestBody TransactionTypeDTO dto) {
        return transactionTypeRepository.findById(id)
            .map(tt -> {
                tt.setTransactionCode(dto.getTransactionCode());
                tt.setTransactionName(dto.getTransactionName());
                tt.setDescription(dto.getDescription());
                tt.setCategory(dto.getCategory());
                tt.setIsActive(dto.getIsActive());
                tt.setUpdatedAt(LocalDateTime.now());
                TransactionType updated = transactionTypeRepository.save(tt);
                return ResponseEntity.ok(convertToDTO(updated));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTransactionType(@PathVariable Long id) {
        if (transactionTypeRepository.existsById(id)) {
            transactionTypeRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private TransactionTypeDTO convertToDTO(TransactionType tt) {
        TransactionTypeDTO dto = new TransactionTypeDTO();
        dto.setId(tt.getId());
        dto.setTransactionCode(tt.getTransactionCode());
        dto.setTransactionName(tt.getTransactionName());
        dto.setDescription(tt.getDescription());
        dto.setCategory(tt.getCategory());
        dto.setIsActive(tt.getIsActive());
        dto.setCreatedAt(tt.getCreatedAt());
        dto.setUpdatedAt(tt.getUpdatedAt());
        return dto;
    }
}
