package edu.manipal.btlab.repository;

import edu.manipal.btlab.entity.Relationship;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RelationshipRepository extends JpaRepository<Relationship, Long> {
    Optional<Relationship> findByRelationshipCode(String relationshipCode);
    List<Relationship> findByRelationshipType(String relationshipType);
    List<Relationship> findByIsActive(Boolean isActive);
}
