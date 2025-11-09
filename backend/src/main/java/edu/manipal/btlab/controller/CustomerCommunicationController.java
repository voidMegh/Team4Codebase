package edu.manipal.btlab.controller;

import edu.manipal.btlab.dto.CustomerCommunicationDTO;
import edu.manipal.btlab.entity.CustomerCommunication;
import edu.manipal.btlab.repository.CustomerCommunicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/communications")
@CrossOrigin(origins = "http://localhost:3000")
public class CustomerCommunicationController {

    @Autowired
    private CustomerCommunicationRepository communicationRepository;

    @GetMapping
    public List<CustomerCommunicationDTO> getAllCommunications() {
        return communicationRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CustomerCommunicationDTO> getCommunicationById(@PathVariable Long id) {
        return communicationRepository.findById(id)
            .map(comm -> ResponseEntity.ok(convertToDTO(comm)))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/type/{type}")
    public List<CustomerCommunicationDTO> getCommunicationsByType(@PathVariable String type) {
        return communicationRepository.findByCommunicationType(type).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @PostMapping
    public ResponseEntity<CustomerCommunicationDTO> createCommunication(@RequestBody CustomerCommunicationDTO dto) {
        CustomerCommunication comm = new CustomerCommunication();
        comm.setCommunicationType(dto.getCommunicationType());
        comm.setTemplateCode(dto.getTemplateCode());
        comm.setTemplateName(dto.getTemplateName());
        comm.setContent(dto.getContent());
        comm.setSubject(dto.getSubject());
        comm.setIsActive(dto.getIsActive() != null ? dto.getIsActive() : true);
        comm.setCreatedAt(LocalDateTime.now());
        comm.setUpdatedAt(LocalDateTime.now());

        CustomerCommunication saved = communicationRepository.save(comm);
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CustomerCommunicationDTO> updateCommunication(@PathVariable Long id, @RequestBody CustomerCommunicationDTO dto) {
        return communicationRepository.findById(id)
            .map(comm -> {
                comm.setCommunicationType(dto.getCommunicationType());
                comm.setTemplateCode(dto.getTemplateCode());
                comm.setTemplateName(dto.getTemplateName());
                comm.setContent(dto.getContent());
                comm.setSubject(dto.getSubject());
                comm.setIsActive(dto.getIsActive());
                comm.setUpdatedAt(LocalDateTime.now());
                CustomerCommunication updated = communicationRepository.save(comm);
                return ResponseEntity.ok(convertToDTO(updated));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCommunication(@PathVariable Long id) {
        if (communicationRepository.existsById(id)) {
            communicationRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private CustomerCommunicationDTO convertToDTO(CustomerCommunication comm) {
        CustomerCommunicationDTO dto = new CustomerCommunicationDTO();
        dto.setId(comm.getId());
        dto.setCommunicationType(comm.getCommunicationType());
        dto.setTemplateCode(comm.getTemplateCode());
        dto.setTemplateName(comm.getTemplateName());
        dto.setContent(comm.getContent());
        dto.setSubject(comm.getSubject());
        dto.setIsActive(comm.getIsActive());
        dto.setCreatedAt(comm.getCreatedAt());
        dto.setUpdatedAt(comm.getUpdatedAt());
        return dto;
    }
}
