package edu.manipal.btlab.repository;

import edu.manipal.btlab.entity.BalanceType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BalanceTypeRepository extends JpaRepository<BalanceType, Long> {
    Optional<BalanceType> findByBalanceCode(String balanceCode);
    List<BalanceType> findByBalanceCategory(String balanceCategory);
    List<BalanceType> findByIsActive(Boolean isActive);
}
