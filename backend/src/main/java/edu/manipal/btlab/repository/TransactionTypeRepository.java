package edu.manipal.btlab.repository;

import edu.manipal.btlab.entity.TransactionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TransactionTypeRepository extends JpaRepository<TransactionType, Long> {
    Optional<TransactionType> findByTransactionCode(String transactionCode);
    List<TransactionType> findByCategory(String category);
    List<TransactionType> findByIsActive(Boolean isActive);
}
