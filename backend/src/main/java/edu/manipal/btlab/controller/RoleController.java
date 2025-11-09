package edu.manipal.btlab.controller;

import edu.manipal.btlab.dto.RoleDTO;
import edu.manipal.btlab.entity.Role;
import edu.manipal.btlab.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/roles")
@CrossOrigin(origins = "http://localhost:3000")
public class RoleController {

    @Autowired
    private RoleRepository roleRepository;

    @GetMapping
    public List<RoleDTO> getAllRoles() {
        return roleRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RoleDTO> getRoleById(@PathVariable Long id) {
        return roleRepository.findById(id)
            .map(role -> ResponseEntity.ok(convertToDTO(role)))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/active")
    public List<RoleDTO> getActiveRoles() {
        return roleRepository.findByIsActive(true).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @PostMapping
    public ResponseEntity<RoleDTO> createRole(@RequestBody RoleDTO roleDTO) {
        Role role = new Role();
        role.setRoleCode(roleDTO.getRoleCode());
        role.setRoleName(roleDTO.getRoleName());
        role.setDescription(roleDTO.getDescription());
        role.setIsActive(roleDTO.getIsActive() != null ? roleDTO.getIsActive() : true);
        role.setCreatedAt(LocalDateTime.now());
        role.setUpdatedAt(LocalDateTime.now());

        Role saved = roleRepository.save(role);
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<RoleDTO> updateRole(@PathVariable Long id, @RequestBody RoleDTO roleDTO) {
        return roleRepository.findById(id)
            .map(role -> {
                role.setRoleCode(roleDTO.getRoleCode());
                role.setRoleName(roleDTO.getRoleName());
                role.setDescription(roleDTO.getDescription());
                role.setIsActive(roleDTO.getIsActive());
                role.setUpdatedAt(LocalDateTime.now());
                Role updated = roleRepository.save(role);
                return ResponseEntity.ok(convertToDTO(updated));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRole(@PathVariable Long id) {
        if (roleRepository.existsById(id)) {
            roleRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private RoleDTO convertToDTO(Role role) {
        RoleDTO dto = new RoleDTO();
        dto.setId(role.getId());
        dto.setRoleCode(role.getRoleCode());
        dto.setRoleName(role.getRoleName());
        dto.setDescription(role.getDescription());
        dto.setIsActive(role.getIsActive());
        dto.setCreatedAt(role.getCreatedAt());
        dto.setUpdatedAt(role.getUpdatedAt());
        return dto;
    }
}
