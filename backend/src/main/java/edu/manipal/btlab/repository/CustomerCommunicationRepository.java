package edu.manipal.btlab.repository;

import edu.manipal.btlab.entity.CustomerCommunication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CustomerCommunicationRepository extends JpaRepository<CustomerCommunication, Long> {
    Optional<CustomerCommunication> findByTemplateCode(String templateCode);
    List<CustomerCommunication> findByCommunicationType(String communicationType);
    List<CustomerCommunication> findByIsActive(Boolean isActive);
}
