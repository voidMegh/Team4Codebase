package edu.manipal.btlab.controller;

import edu.manipal.btlab.dto.BalanceTypeDTO;
import edu.manipal.btlab.entity.BalanceType;
import edu.manipal.btlab.repository.BalanceTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/balance-types")
@CrossOrigin(origins = "http://localhost:3000")
public class BalanceTypeController {

    @Autowired
    private BalanceTypeRepository balanceTypeRepository;

    @GetMapping
    public List<BalanceTypeDTO> getAllBalanceTypes() {
        return balanceTypeRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BalanceTypeDTO> getBalanceTypeById(@PathVariable Long id) {
        return balanceTypeRepository.findById(id)
            .map(bt -> ResponseEntity.ok(convertToDTO(bt)))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/category/{category}")
    public List<BalanceTypeDTO> getBalanceTypesByCategory(@PathVariable String category) {
        return balanceTypeRepository.findByBalanceCategory(category).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @PostMapping
    public ResponseEntity<BalanceTypeDTO> createBalanceType(@RequestBody BalanceTypeDTO dto) {
        BalanceType bt = new BalanceType();
        bt.setBalanceCode(dto.getBalanceCode());
        bt.setBalanceName(dto.getBalanceName());
        bt.setDescription(dto.getDescription());
        bt.setBalanceCategory(dto.getBalanceCategory());
        bt.setIsActive(dto.getIsActive() != null ? dto.getIsActive() : true);
        bt.setCreatedAt(LocalDateTime.now());
        bt.setUpdatedAt(LocalDateTime.now());

        BalanceType saved = balanceTypeRepository.save(bt);
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BalanceTypeDTO> updateBalanceType(@PathVariable Long id, @RequestBody BalanceTypeDTO dto) {
        return balanceTypeRepository.findById(id)
            .map(bt -> {
                bt.setBalanceCode(dto.getBalanceCode());
                bt.setBalanceName(dto.getBalanceName());
                bt.setDescription(dto.getDescription());
                bt.setBalanceCategory(dto.getBalanceCategory());
                bt.setIsActive(dto.getIsActive());
                bt.setUpdatedAt(LocalDateTime.now());
                BalanceType updated = balanceTypeRepository.save(bt);
                return ResponseEntity.ok(convertToDTO(updated));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBalanceType(@PathVariable Long id) {
        if (balanceTypeRepository.existsById(id)) {
            balanceTypeRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private BalanceTypeDTO convertToDTO(BalanceType bt) {
        BalanceTypeDTO dto = new BalanceTypeDTO();
        dto.setId(bt.getId());
        dto.setBalanceCode(bt.getBalanceCode());
        dto.setBalanceName(bt.getBalanceName());
        dto.setDescription(bt.getDescription());
        dto.setBalanceCategory(bt.getBalanceCategory());
        dto.setIsActive(bt.getIsActive());
        dto.setCreatedAt(bt.getCreatedAt());
        dto.setUpdatedAt(bt.getUpdatedAt());
        return dto;
    }
}
