package edu.manipal.btlab.repository;

import edu.manipal.btlab.entity.TransactionBalanceRelationship;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TransactionBalanceRelationshipRepository extends JpaRepository<TransactionBalanceRelationship, Long> {
    List<TransactionBalanceRelationship> findByTransactionTypeId(Long transactionTypeId);
    List<TransactionBalanceRelationship> findByBalanceTypeId(Long balanceTypeId);
    List<TransactionBalanceRelationship> findByIsActive(Boolean isActive);
}
