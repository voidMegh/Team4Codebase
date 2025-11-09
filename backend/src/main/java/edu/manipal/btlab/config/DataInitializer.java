package edu.manipal.btlab.config;

import edu.manipal.btlab.entity.*;
import edu.manipal.btlab.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(
            RoleRepository roleRepository,
            RelationshipRepository relationshipRepository,
            CustomerCommunicationRepository communicationRepository,
            TransactionTypeRepository transactionTypeRepository,
            BalanceTypeRepository balanceTypeRepository,
            ProductRepository productRepository,
            BusinessRuleTypeRepository businessRuleTypeRepository
    ) {
        return args -> {
            // Initialize Roles
            if (roleRepository.count() == 0) {
                Role accountHolder = new Role();
                accountHolder.setRoleCode("ACCT_HOLDER");
                accountHolder.setRoleName("Account Holder");
                accountHolder.setDescription("Primary account holder with full access");
                accountHolder.setIsActive(true);
                accountHolder.setCreatedAt(LocalDateTime.now());
                accountHolder.setUpdatedAt(LocalDateTime.now());
                roleRepository.save(accountHolder);

                Role jointHolder = new Role();
                jointHolder.setRoleCode("JOINT_HOLDER");
                jointHolder.setRoleName("Joint Account Holder");
                jointHolder.setDescription("Joint account holder with shared access");
                jointHolder.setIsActive(true);
                jointHolder.setCreatedAt(LocalDateTime.now());
                jointHolder.setUpdatedAt(LocalDateTime.now());
                roleRepository.save(jointHolder);

                Role beneficiary = new Role();
                beneficiary.setRoleCode("BENEFICIARY");
                beneficiary.setRoleName("Beneficiary");
                beneficiary.setDescription("Designated beneficiary of the account");
                beneficiary.setIsActive(true);
                beneficiary.setCreatedAt(LocalDateTime.now());
                beneficiary.setUpdatedAt(LocalDateTime.now());
                roleRepository.save(beneficiary);

                Role guardian = new Role();
                guardian.setRoleCode("GUARDIAN");
                guardian.setRoleName("Guardian");
                guardian.setDescription("Legal guardian for minor accounts");
                guardian.setIsActive(true);
                guardian.setCreatedAt(LocalDateTime.now());
                guardian.setUpdatedAt(LocalDateTime.now());
                roleRepository.save(guardian);

                Role powerOfAttorney = new Role();
                powerOfAttorney.setRoleCode("POA");
                powerOfAttorney.setRoleName("Power of Attorney");
                powerOfAttorney.setDescription("Authorized representative with power of attorney");
                powerOfAttorney.setIsActive(true);
                powerOfAttorney.setCreatedAt(LocalDateTime.now());
                powerOfAttorney.setUpdatedAt(LocalDateTime.now());
                roleRepository.save(powerOfAttorney);

                System.out.println("✓ Initialized 5 Roles");
            }

            // Initialize Relationships
            if (relationshipRepository.count() == 0) {
                Relationship spouse = new Relationship();
                spouse.setRelationshipCode("SPOUSE");
                spouse.setRelationshipName("Spouse");
                spouse.setDescription("Married partner");
                spouse.setRelationshipType("CUSTOMER_TO_CUSTOMER");
                spouse.setIsActive(true);
                spouse.setCreatedAt(LocalDateTime.now());
                spouse.setUpdatedAt(LocalDateTime.now());
                relationshipRepository.save(spouse);

                Relationship parent = new Relationship();
                parent.setRelationshipCode("PARENT");
                parent.setRelationshipName("Parent");
                parent.setDescription("Parent or legal guardian");
                parent.setRelationshipType("CUSTOMER_TO_CUSTOMER");
                parent.setIsActive(true);
                parent.setCreatedAt(LocalDateTime.now());
                parent.setUpdatedAt(LocalDateTime.now());
                relationshipRepository.save(parent);

                Relationship child = new Relationship();
                child.setRelationshipCode("CHILD");
                child.setRelationshipName("Child");
                child.setDescription("Son or daughter");
                child.setRelationshipType("CUSTOMER_TO_CUSTOMER");
                child.setIsActive(true);
                child.setCreatedAt(LocalDateTime.now());
                child.setUpdatedAt(LocalDateTime.now());
                relationshipRepository.save(child);

                Relationship sibling = new Relationship();
                sibling.setRelationshipCode("SIBLING");
                sibling.setRelationshipName("Sibling");
                sibling.setDescription("Brother or sister");
                sibling.setRelationshipType("CUSTOMER_TO_CUSTOMER");
                sibling.setIsActive(true);
                sibling.setCreatedAt(LocalDateTime.now());
                sibling.setUpdatedAt(LocalDateTime.now());
                relationshipRepository.save(sibling);

                Relationship business = new Relationship();
                business.setRelationshipCode("BUSINESS_PARTNER");
                business.setRelationshipName("Business Partner");
                business.setDescription("Business partnership relationship");
                business.setRelationshipType("CUSTOMER_TO_ACCOUNT");
                business.setIsActive(true);
                business.setCreatedAt(LocalDateTime.now());
                business.setUpdatedAt(LocalDateTime.now());
                relationshipRepository.save(business);

                System.out.println("✓ Initialized 5 Relationships");
            }

            // Initialize Communication Templates
            if (communicationRepository.count() == 0) {
                CustomerCommunication welcomeEmail = new CustomerCommunication();
                welcomeEmail.setCommunicationType("EMAIL");
                welcomeEmail.setTemplateCode("WELCOME_EMAIL");
                welcomeEmail.setTemplateName("Welcome Email");
                welcomeEmail.setSubject("Welcome to Our Banking Services");
                welcomeEmail.setContent("Dear {{customer_name}}, Welcome to our banking family! We're excited to have you on board.");
                welcomeEmail.setIsActive(true);
                welcomeEmail.setCreatedAt(LocalDateTime.now());
                welcomeEmail.setUpdatedAt(LocalDateTime.now());
                communicationRepository.save(welcomeEmail);

                CustomerCommunication accountOpenSMS = new CustomerCommunication();
                accountOpenSMS.setCommunicationType("SMS");
                accountOpenSMS.setTemplateCode("ACCT_OPEN_SMS");
                accountOpenSMS.setTemplateName("Account Opening SMS");
                accountOpenSMS.setSubject(null);
                accountOpenSMS.setContent("Your account {{account_number}} has been successfully opened. Thank you for banking with us!");
                accountOpenSMS.setIsActive(true);
                accountOpenSMS.setCreatedAt(LocalDateTime.now());
                accountOpenSMS.setUpdatedAt(LocalDateTime.now());
                communicationRepository.save(accountOpenSMS);

                CustomerCommunication statementEmail = new CustomerCommunication();
                statementEmail.setCommunicationType("EMAIL");
                statementEmail.setTemplateCode("MONTHLY_STMT");
                statementEmail.setTemplateName("Monthly Statement");
                statementEmail.setSubject("Your Monthly Account Statement");
                statementEmail.setContent("Dear {{customer_name}}, Your monthly statement for {{month}} is now available.");
                statementEmail.setIsActive(true);
                statementEmail.setCreatedAt(LocalDateTime.now());
                statementEmail.setUpdatedAt(LocalDateTime.now());
                communicationRepository.save(statementEmail);

                CustomerCommunication transactionAlert = new CustomerCommunication();
                transactionAlert.setCommunicationType("PUSH");
                transactionAlert.setTemplateCode("TXN_ALERT");
                transactionAlert.setTemplateName("Transaction Alert");
                transactionAlert.setSubject("Transaction Alert");
                transactionAlert.setContent("Transaction of {{amount}} {{type}} on account {{account_number}}");
                transactionAlert.setIsActive(true);
                transactionAlert.setCreatedAt(LocalDateTime.now());
                transactionAlert.setUpdatedAt(LocalDateTime.now());
                communicationRepository.save(transactionAlert);

                CustomerCommunication overdraftLetter = new CustomerCommunication();
                overdraftLetter.setCommunicationType("LETTER");
                overdraftLetter.setTemplateCode("OVERDRAFT_NOTICE");
                overdraftLetter.setTemplateName("Overdraft Notice");
                overdraftLetter.setSubject("Overdraft Notice");
                overdraftLetter.setContent("This is to inform you that your account has been overdrawn. Please contact us immediately.");
                overdraftLetter.setIsActive(true);
                overdraftLetter.setCreatedAt(LocalDateTime.now());
                overdraftLetter.setUpdatedAt(LocalDateTime.now());
                communicationRepository.save(overdraftLetter);

                System.out.println("✓ Initialized 5 Communication Templates");
            }

            // Initialize Transaction Types
            if (transactionTypeRepository.count() == 0) {
                TransactionType deposit = new TransactionType();
                deposit.setTransactionCode("DEP");
                deposit.setTransactionName("Deposit");
                deposit.setDescription("Cash or check deposit into account");
                deposit.setCategory("CREDIT");
                deposit.setIsActive(true);
                deposit.setCreatedAt(LocalDateTime.now());
                deposit.setUpdatedAt(LocalDateTime.now());
                transactionTypeRepository.save(deposit);

                TransactionType withdrawal = new TransactionType();
                withdrawal.setTransactionCode("WDL");
                withdrawal.setTransactionName("Withdrawal");
                withdrawal.setDescription("Cash withdrawal from account");
                withdrawal.setCategory("DEBIT");
                withdrawal.setIsActive(true);
                withdrawal.setCreatedAt(LocalDateTime.now());
                withdrawal.setUpdatedAt(LocalDateTime.now());
                transactionTypeRepository.save(withdrawal);

                TransactionType transfer = new TransactionType();
                transfer.setTransactionCode("TRF");
                transfer.setTransactionName("Transfer");
                transfer.setDescription("Transfer between accounts");
                transfer.setCategory("TRANSFER");
                transfer.setIsActive(true);
                transfer.setCreatedAt(LocalDateTime.now());
                transfer.setUpdatedAt(LocalDateTime.now());
                transactionTypeRepository.save(transfer);

                TransactionType fee = new TransactionType();
                fee.setTransactionCode("FEE");
                fee.setTransactionName("Service Fee");
                fee.setDescription("Bank service or maintenance fee");
                fee.setCategory("FEE");
                fee.setIsActive(true);
                fee.setCreatedAt(LocalDateTime.now());
                fee.setUpdatedAt(LocalDateTime.now());
                transactionTypeRepository.save(fee);

                TransactionType interest = new TransactionType();
                interest.setTransactionCode("INT");
                interest.setTransactionName("Interest Credit");
                interest.setDescription("Interest earned on account balance");
                interest.setCategory("CREDIT");
                interest.setIsActive(true);
                interest.setCreatedAt(LocalDateTime.now());
                interest.setUpdatedAt(LocalDateTime.now());
                transactionTypeRepository.save(interest);

                TransactionType payment = new TransactionType();
                payment.setTransactionCode("PMT");
                payment.setTransactionName("Payment");
                payment.setDescription("Bill payment or external payment");
                payment.setCategory("DEBIT");
                payment.setIsActive(true);
                payment.setCreatedAt(LocalDateTime.now());
                payment.setUpdatedAt(LocalDateTime.now());
                transactionTypeRepository.save(payment);

                System.out.println("✓ Initialized 6 Transaction Types");
            }

            // Initialize Balance Types
            if (balanceTypeRepository.count() == 0) {
                BalanceType available = new BalanceType();
                available.setBalanceCode("AVAIL");
                available.setBalanceName("Available Balance");
                available.setDescription("Balance available for immediate withdrawal");
                available.setBalanceCategory("AVAILABLE");
                available.setIsActive(true);
                available.setCreatedAt(LocalDateTime.now());
                available.setUpdatedAt(LocalDateTime.now());
                balanceTypeRepository.save(available);

                BalanceType current = new BalanceType();
                current.setBalanceCode("CURR");
                current.setBalanceName("Current Balance");
                current.setDescription("Current account balance including pending transactions");
                current.setBalanceCategory("CURRENT");
                current.setIsActive(true);
                current.setCreatedAt(LocalDateTime.now());
                current.setUpdatedAt(LocalDateTime.now());
                balanceTypeRepository.save(current);

                BalanceType ledger = new BalanceType();
                ledger.setBalanceCode("LEDGER");
                ledger.setBalanceName("Ledger Balance");
                ledger.setDescription("Balance as recorded in the general ledger");
                ledger.setBalanceCategory("LEDGER");
                ledger.setIsActive(true);
                ledger.setCreatedAt(LocalDateTime.now());
                ledger.setUpdatedAt(LocalDateTime.now());
                balanceTypeRepository.save(ledger);

                BalanceType hold = new BalanceType();
                hold.setBalanceCode("HOLD");
                hold.setBalanceName("Hold Balance");
                hold.setDescription("Amount on hold pending clearance");
                hold.setBalanceCategory("HOLD");
                hold.setIsActive(true);
                hold.setCreatedAt(LocalDateTime.now());
                hold.setUpdatedAt(LocalDateTime.now());
                balanceTypeRepository.save(hold);

                BalanceType minimum = new BalanceType();
                minimum.setBalanceCode("MIN");
                minimum.setBalanceName("Minimum Balance");
                minimum.setDescription("Required minimum balance to avoid fees");
                minimum.setBalanceCategory("MINIMUM");
                minimum.setIsActive(true);
                minimum.setCreatedAt(LocalDateTime.now());
                minimum.setUpdatedAt(LocalDateTime.now());
                balanceTypeRepository.save(minimum);

                System.out.println("✓ Initialized 5 Balance Types");
            }

            // Initialize Business Rule Types
            if (businessRuleTypeRepository.count() == 0) {
                BusinessRuleType minBalance = new BusinessRuleType();
                minBalance.setCode("MIN_BALANCE");
                minBalance.setName("Minimum Balance Rule");
                minBalance.setDescription("Defines minimum balance requirements");
                businessRuleTypeRepository.save(minBalance);

                BusinessRuleType maxWithdrawal = new BusinessRuleType();
                maxWithdrawal.setCode("MAX_WITHDRAWAL");
                maxWithdrawal.setName("Maximum Withdrawal Rule");
                maxWithdrawal.setDescription("Defines maximum withdrawal limits");
                businessRuleTypeRepository.save(maxWithdrawal);

                BusinessRuleType overdraft = new BusinessRuleType();
                overdraft.setCode("OVERDRAFT");
                overdraft.setName("Overdraft Rule");
                overdraft.setDescription("Defines overdraft protection rules");
                businessRuleTypeRepository.save(overdraft);

                System.out.println("✓ Initialized 3 Business Rule Types");
            }

            // Initialize Products with comprehensive data
            if (productRepository.count() == 0) {
                // 1. Premium Savings Account
                Product premiumSavings = new Product();
                premiumSavings.setProductCode("PSA-001");
                premiumSavings.setProductName("Premium Savings Account");
                premiumSavings.setDescription("High-yield savings account with premium benefits and competitive interest rates");
                premiumSavings.setStatus(Product.Status.ACTIVE);
                premiumSavings.setCurrency(Product.Currency.INR);
                premiumSavings.setCreatedAt(LocalDateTime.now());
                premiumSavings.setUpdatedAt(LocalDateTime.now());
                premiumSavings.setTermProfiles(new ArrayList<>());
                premiumSavings.setRateMatrices(new ArrayList<>());
                premiumSavings.setBusinessRules(new ArrayList<>());
                productRepository.save(premiumSavings);

                // Term Profiles for Premium Savings - Multiple tiers
                ProductTermProfile psaBasicProfile = new ProductTermProfile();
                psaBasicProfile.setMinTermDays(0);
                psaBasicProfile.setMaxTermDays(180);
                psaBasicProfile.setMinAmount(new BigDecimal("1000.00"));
                psaBasicProfile.setMaxAmount(new BigDecimal("100000.00"));
                psaBasicProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.MONTHLY);
                psaBasicProfile.setCreatedAt(LocalDateTime.now());
                psaBasicProfile.setProduct(premiumSavings);
                premiumSavings.getTermProfiles().add(psaBasicProfile);

                ProductTermProfile psaPremiumProfile = new ProductTermProfile();
                psaPremiumProfile.setMinTermDays(181);
                psaPremiumProfile.setMaxTermDays(365);
                psaPremiumProfile.setMinAmount(new BigDecimal("100000.00"));
                psaPremiumProfile.setMaxAmount(new BigDecimal("1000000.00"));
                psaPremiumProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.MONTHLY);
                psaPremiumProfile.setCreatedAt(LocalDateTime.now());
                psaPremiumProfile.setProduct(premiumSavings);
                premiumSavings.getTermProfiles().add(psaPremiumProfile);

                ProductTermProfile psaPlatinumProfile = new ProductTermProfile();
                psaPlatinumProfile.setMinTermDays(366);
                psaPlatinumProfile.setMaxTermDays(1825); // 5 years
                psaPlatinumProfile.setMinAmount(new BigDecimal("1000000.00"));
                psaPlatinumProfile.setMaxAmount(new BigDecimal("10000000.00"));
                psaPlatinumProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.QUARTERLY);
                psaPlatinumProfile.setCreatedAt(LocalDateTime.now());
                psaPlatinumProfile.setProduct(premiumSavings);
                premiumSavings.getTermProfiles().add(psaPlatinumProfile);

                // Rate Matrices for Premium Savings - Multiple tiers and customer types
                RateMatrix psaRetailBasic = new RateMatrix();
                psaRetailBasic.setCustomerType(RateMatrix.CustomerType.RETAIL);
                psaRetailBasic.setTermFromDays(0);
                psaRetailBasic.setTermToDays(180);
                psaRetailBasic.setInterestRate(new BigDecimal("3.25"));
                psaRetailBasic.setEffectiveFrom(LocalDate.now().minusMonths(1));
                psaRetailBasic.setEffectiveTo(null);
                psaRetailBasic.setCreatedAt(LocalDateTime.now());
                psaRetailBasic.setProduct(premiumSavings);
                premiumSavings.getRateMatrices().add(psaRetailBasic);

                RateMatrix psaRetailPremium = new RateMatrix();
                psaRetailPremium.setCustomerType(RateMatrix.CustomerType.RETAIL);
                psaRetailPremium.setTermFromDays(181);
                psaRetailPremium.setTermToDays(365);
                psaRetailPremium.setInterestRate(new BigDecimal("3.75"));
                psaRetailPremium.setEffectiveFrom(LocalDate.now().minusMonths(1));
                psaRetailPremium.setEffectiveTo(null);
                psaRetailPremium.setCreatedAt(LocalDateTime.now());
                psaRetailPremium.setProduct(premiumSavings);
                premiumSavings.getRateMatrices().add(psaRetailPremium);

                RateMatrix psaRetailPlatinum = new RateMatrix();
                psaRetailPlatinum.setCustomerType(RateMatrix.CustomerType.RETAIL);
                psaRetailPlatinum.setTermFromDays(366);
                psaRetailPlatinum.setTermToDays(1825);
                psaRetailPlatinum.setInterestRate(new BigDecimal("4.25"));
                psaRetailPlatinum.setEffectiveFrom(LocalDate.now().minusMonths(1));
                psaRetailPlatinum.setEffectiveTo(null);
                psaRetailPlatinum.setCreatedAt(LocalDateTime.now());
                psaRetailPlatinum.setProduct(premiumSavings);
                premiumSavings.getRateMatrices().add(psaRetailPlatinum);

                RateMatrix psaCorporateBasic = new RateMatrix();
                psaCorporateBasic.setCustomerType(RateMatrix.CustomerType.CORPORATE);
                psaCorporateBasic.setTermFromDays(0);
                psaCorporateBasic.setTermToDays(180);
                psaCorporateBasic.setInterestRate(new BigDecimal("3.50"));
                psaCorporateBasic.setEffectiveFrom(LocalDate.now().minusMonths(1));
                psaCorporateBasic.setEffectiveTo(null);
                psaCorporateBasic.setCreatedAt(LocalDateTime.now());
                psaCorporateBasic.setProduct(premiumSavings);
                premiumSavings.getRateMatrices().add(psaCorporateBasic);

                RateMatrix psaCorporatePremium = new RateMatrix();
                psaCorporatePremium.setCustomerType(RateMatrix.CustomerType.CORPORATE);
                psaCorporatePremium.setTermFromDays(181);
                psaCorporatePremium.setTermToDays(365);
                psaCorporatePremium.setInterestRate(new BigDecimal("4.00"));
                psaCorporatePremium.setEffectiveFrom(LocalDate.now().minusMonths(1));
                psaCorporatePremium.setEffectiveTo(null);
                psaCorporatePremium.setCreatedAt(LocalDateTime.now());
                psaCorporatePremium.setProduct(premiumSavings);
                premiumSavings.getRateMatrices().add(psaCorporatePremium);

                RateMatrix psaCorporatePlatinum = new RateMatrix();
                psaCorporatePlatinum.setCustomerType(RateMatrix.CustomerType.CORPORATE);
                psaCorporatePlatinum.setTermFromDays(366);
                psaCorporatePlatinum.setTermToDays(1825);
                psaCorporatePlatinum.setInterestRate(new BigDecimal("4.50"));
                psaCorporatePlatinum.setEffectiveFrom(LocalDate.now().minusMonths(1));
                psaCorporatePlatinum.setEffectiveTo(null);
                psaCorporatePlatinum.setCreatedAt(LocalDateTime.now());
                psaCorporatePlatinum.setProduct(premiumSavings);
                premiumSavings.getRateMatrices().add(psaCorporatePlatinum);

                // Business Rules for Premium Savings
                BusinessRule psaMinBalance = new BusinessRule();
                psaMinBalance.setRuleValue("{\"minBalance\": 1000, \"feeIfBelow\": 25}");
                psaMinBalance.setEffectiveFrom(LocalDate.now().minusMonths(1));
                psaMinBalance.setEffectiveTo(null);
                psaMinBalance.setCreatedAt(LocalDateTime.now());
                psaMinBalance.setProduct(premiumSavings);
                psaMinBalance.setRuleType(businessRuleTypeRepository.findAll().get(0));
                premiumSavings.getBusinessRules().add(psaMinBalance);

                BusinessRule psaMaxWithdrawal = new BusinessRule();
                psaMaxWithdrawal.setRuleValue("{\"maxDailyWithdrawal\": 50000, \"maxMonthlyWithdrawal\": 500000}");
                psaMaxWithdrawal.setEffectiveFrom(LocalDate.now().minusMonths(1));
                psaMaxWithdrawal.setEffectiveTo(null);
                psaMaxWithdrawal.setCreatedAt(LocalDateTime.now());
                psaMaxWithdrawal.setProduct(premiumSavings);
                psaMaxWithdrawal.setRuleType(businessRuleTypeRepository.findAll().get(1));
                premiumSavings.getBusinessRules().add(psaMaxWithdrawal);

                productRepository.save(premiumSavings);

                // 2. Fixed Deposit Account
                Product fixedDeposit = new Product();
                fixedDeposit.setProductCode("FD-001");
                fixedDeposit.setProductName("Fixed Deposit Account");
                fixedDeposit.setDescription("Secure fixed-term deposit with guaranteed returns and flexible tenure options");
                fixedDeposit.setStatus(Product.Status.ACTIVE);
                fixedDeposit.setCurrency(Product.Currency.JPY);
                fixedDeposit.setCreatedAt(LocalDateTime.now());
                fixedDeposit.setUpdatedAt(LocalDateTime.now());
                fixedDeposit.setTermProfiles(new ArrayList<>());
                fixedDeposit.setRateMatrices(new ArrayList<>());
                fixedDeposit.setBusinessRules(new ArrayList<>());
                productRepository.save(fixedDeposit);

                // Term Profiles for Fixed Deposit - Multiple tenures
                ProductTermProfile fd3Month = new ProductTermProfile();
                fd3Month.setMinTermDays(90);
                fd3Month.setMaxTermDays(90);
                fd3Month.setMinAmount(new BigDecimal("5000.00"));
                fd3Month.setMaxAmount(new BigDecimal("5000000.00"));
                fd3Month.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.QUARTERLY);
                fd3Month.setCreatedAt(LocalDateTime.now());
                fd3Month.setProduct(fixedDeposit);
                fixedDeposit.getTermProfiles().add(fd3Month);

                ProductTermProfile fd6Month = new ProductTermProfile();
                fd6Month.setMinTermDays(180);
                fd6Month.setMaxTermDays(180);
                fd6Month.setMinAmount(new BigDecimal("5000.00"));
                fd6Month.setMaxAmount(new BigDecimal("5000000.00"));
                fd6Month.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.QUARTERLY);
                fd6Month.setCreatedAt(LocalDateTime.now());
                fd6Month.setProduct(fixedDeposit);
                fixedDeposit.getTermProfiles().add(fd6Month);

                ProductTermProfile fd1Year = new ProductTermProfile();
                fd1Year.setMinTermDays(365);
                fd1Year.setMaxTermDays(365);
                fd1Year.setMinAmount(new BigDecimal("5000.00"));
                fd1Year.setMaxAmount(new BigDecimal("5000000.00"));
                fd1Year.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.YEARLY);
                fd1Year.setCreatedAt(LocalDateTime.now());
                fd1Year.setProduct(fixedDeposit);
                fixedDeposit.getTermProfiles().add(fd1Year);

                ProductTermProfile fd2Year = new ProductTermProfile();
                fd2Year.setMinTermDays(730);
                fd2Year.setMaxTermDays(730);
                fd2Year.setMinAmount(new BigDecimal("10000.00"));
                fd2Year.setMaxAmount(new BigDecimal("10000000.00"));
                fd2Year.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.YEARLY);
                fd2Year.setCreatedAt(LocalDateTime.now());
                fd2Year.setProduct(fixedDeposit);
                fixedDeposit.getTermProfiles().add(fd2Year);

                ProductTermProfile fd3Year = new ProductTermProfile();
                fd3Year.setMinTermDays(1095);
                fd3Year.setMaxTermDays(1095);
                fd3Year.setMinAmount(new BigDecimal("10000.00"));
                fd3Year.setMaxAmount(new BigDecimal("10000000.00"));
                fd3Year.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.YEARLY);
                fd3Year.setCreatedAt(LocalDateTime.now());
                fd3Year.setProduct(fixedDeposit);
                fixedDeposit.getTermProfiles().add(fd3Year);

                ProductTermProfile fd5Year = new ProductTermProfile();
                fd5Year.setMinTermDays(1825);
                fd5Year.setMaxTermDays(1825);
                fd5Year.setMinAmount(new BigDecimal("25000.00"));
                fd5Year.setMaxAmount(new BigDecimal("20000000.00"));
                fd5Year.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.YEARLY);
                fd5Year.setCreatedAt(LocalDateTime.now());
                fd5Year.setProduct(fixedDeposit);
                fixedDeposit.getTermProfiles().add(fd5Year);

                // Rate Matrices for Fixed Deposit - Multiple tenures and customer types
                RateMatrix fd3MonthRetail = new RateMatrix();
                fd3MonthRetail.setCustomerType(RateMatrix.CustomerType.RETAIL);
                fd3MonthRetail.setTermFromDays(90);
                fd3MonthRetail.setTermToDays(90);
                fd3MonthRetail.setInterestRate(new BigDecimal("5.25"));
                fd3MonthRetail.setEffectiveFrom(LocalDate.now().minusMonths(1));
                fd3MonthRetail.setEffectiveTo(null);
                fd3MonthRetail.setCreatedAt(LocalDateTime.now());
                fd3MonthRetail.setProduct(fixedDeposit);
                fixedDeposit.getRateMatrices().add(fd3MonthRetail);

                RateMatrix fd6MonthRetail = new RateMatrix();
                fd6MonthRetail.setCustomerType(RateMatrix.CustomerType.RETAIL);
                fd6MonthRetail.setTermFromDays(180);
                fd6MonthRetail.setTermToDays(180);
                fd6MonthRetail.setInterestRate(new BigDecimal("5.75"));
                fd6MonthRetail.setEffectiveFrom(LocalDate.now().minusMonths(1));
                fd6MonthRetail.setEffectiveTo(null);
                fd6MonthRetail.setCreatedAt(LocalDateTime.now());
                fd6MonthRetail.setProduct(fixedDeposit);
                fixedDeposit.getRateMatrices().add(fd6MonthRetail);

                RateMatrix fd1YearRetail = new RateMatrix();
                fd1YearRetail.setCustomerType(RateMatrix.CustomerType.RETAIL);
                fd1YearRetail.setTermFromDays(365);
                fd1YearRetail.setTermToDays(365);
                fd1YearRetail.setInterestRate(new BigDecimal("6.50"));
                fd1YearRetail.setEffectiveFrom(LocalDate.now().minusMonths(1));
                fd1YearRetail.setEffectiveTo(null);
                fd1YearRetail.setCreatedAt(LocalDateTime.now());
                fd1YearRetail.setProduct(fixedDeposit);
                fixedDeposit.getRateMatrices().add(fd1YearRetail);

                RateMatrix fd2YearRetail = new RateMatrix();
                fd2YearRetail.setCustomerType(RateMatrix.CustomerType.RETAIL);
                fd2YearRetail.setTermFromDays(730);
                fd2YearRetail.setTermToDays(730);
                fd2YearRetail.setInterestRate(new BigDecimal("7.00"));
                fd2YearRetail.setEffectiveFrom(LocalDate.now().minusMonths(1));
                fd2YearRetail.setEffectiveTo(null);
                fd2YearRetail.setCreatedAt(LocalDateTime.now());
                fd2YearRetail.setProduct(fixedDeposit);
                fixedDeposit.getRateMatrices().add(fd2YearRetail);

                RateMatrix fd3YearRetail = new RateMatrix();
                fd3YearRetail.setCustomerType(RateMatrix.CustomerType.RETAIL);
                fd3YearRetail.setTermFromDays(1095);
                fd3YearRetail.setTermToDays(1095);
                fd3YearRetail.setInterestRate(new BigDecimal("7.25"));
                fd3YearRetail.setEffectiveFrom(LocalDate.now().minusMonths(1));
                fd3YearRetail.setEffectiveTo(null);
                fd3YearRetail.setCreatedAt(LocalDateTime.now());
                fd3YearRetail.setProduct(fixedDeposit);
                fixedDeposit.getRateMatrices().add(fd3YearRetail);

                RateMatrix fd5YearRetail = new RateMatrix();
                fd5YearRetail.setCustomerType(RateMatrix.CustomerType.RETAIL);
                fd5YearRetail.setTermFromDays(1825);
                fd5YearRetail.setTermToDays(1825);
                fd5YearRetail.setInterestRate(new BigDecimal("7.75"));
                fd5YearRetail.setEffectiveFrom(LocalDate.now().minusMonths(1));
                fd5YearRetail.setEffectiveTo(null);
                fd5YearRetail.setCreatedAt(LocalDateTime.now());
                fd5YearRetail.setProduct(fixedDeposit);
                fixedDeposit.getRateMatrices().add(fd5YearRetail);

                // Corporate rates for Fixed Deposit
                RateMatrix fd1YearCorporate = new RateMatrix();
                fd1YearCorporate.setCustomerType(RateMatrix.CustomerType.CORPORATE);
                fd1YearCorporate.setTermFromDays(365);
                fd1YearCorporate.setTermToDays(365);
                fd1YearCorporate.setInterestRate(new BigDecimal("6.75"));
                fd1YearCorporate.setEffectiveFrom(LocalDate.now().minusMonths(1));
                fd1YearCorporate.setEffectiveTo(null);
                fd1YearCorporate.setCreatedAt(LocalDateTime.now());
                fd1YearCorporate.setProduct(fixedDeposit);
                fixedDeposit.getRateMatrices().add(fd1YearCorporate);

                RateMatrix fd3YearCorporate = new RateMatrix();
                fd3YearCorporate.setCustomerType(RateMatrix.CustomerType.CORPORATE);
                fd3YearCorporate.setTermFromDays(1095);
                fd3YearCorporate.setTermToDays(1095);
                fd3YearCorporate.setInterestRate(new BigDecimal("7.50"));
                fd3YearCorporate.setEffectiveFrom(LocalDate.now().minusMonths(1));
                fd3YearCorporate.setEffectiveTo(null);
                fd3YearCorporate.setCreatedAt(LocalDateTime.now());
                fd3YearCorporate.setProduct(fixedDeposit);
                fixedDeposit.getRateMatrices().add(fd3YearCorporate);

                RateMatrix fd5YearCorporate = new RateMatrix();
                fd5YearCorporate.setCustomerType(RateMatrix.CustomerType.CORPORATE);
                fd5YearCorporate.setTermFromDays(1825);
                fd5YearCorporate.setTermToDays(1825);
                fd5YearCorporate.setInterestRate(new BigDecimal("8.00"));
                fd5YearCorporate.setEffectiveFrom(LocalDate.now().minusMonths(1));
                fd5YearCorporate.setEffectiveTo(null);
                fd5YearCorporate.setCreatedAt(LocalDateTime.now());
                fd5YearCorporate.setProduct(fixedDeposit);
                fixedDeposit.getRateMatrices().add(fd5YearCorporate);

                // Business Rules for Fixed Deposit
                BusinessRule fdMinDeposit = new BusinessRule();
                fdMinDeposit.setRuleValue("{\"minDeposit\": 5000, \"penaltyForEarlyWithdrawal\": 1.0}");
                fdMinDeposit.setEffectiveFrom(LocalDate.now().minusMonths(1));
                fdMinDeposit.setEffectiveTo(null);
                fdMinDeposit.setCreatedAt(LocalDateTime.now());
                fdMinDeposit.setProduct(fixedDeposit);
                fdMinDeposit.setRuleType(businessRuleTypeRepository.findAll().get(0));
                fixedDeposit.getBusinessRules().add(fdMinDeposit);

                productRepository.save(fixedDeposit);

                // 3. Current Account
                Product currentAccount = new Product();
                currentAccount.setProductCode("CA-001");
                currentAccount.setProductName("Business Current Account");
                currentAccount.setDescription("Feature-rich current account for businesses with unlimited transactions");
                currentAccount.setStatus(Product.Status.ACTIVE);
                currentAccount.setCurrency(Product.Currency.KWD);
                currentAccount.setCreatedAt(LocalDateTime.now());
                currentAccount.setUpdatedAt(LocalDateTime.now());
                currentAccount.setTermProfiles(new ArrayList<>());
                currentAccount.setRateMatrices(new ArrayList<>());
                currentAccount.setBusinessRules(new ArrayList<>());
                productRepository.save(currentAccount);

                // Term Profiles for Current Account - Multiple tiers
                ProductTermProfile caBasicProfile = new ProductTermProfile();
                caBasicProfile.setMinTermDays(0);
                caBasicProfile.setMaxTermDays(365);
                caBasicProfile.setMinAmount(new BigDecimal("5000.00"));
                caBasicProfile.setMaxAmount(new BigDecimal("500000.00"));
                caBasicProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.MONTHLY);
                caBasicProfile.setCreatedAt(LocalDateTime.now());
                caBasicProfile.setProduct(currentAccount);
                currentAccount.getTermProfiles().add(caBasicProfile);

                ProductTermProfile caBusinessProfile = new ProductTermProfile();
                caBusinessProfile.setMinTermDays(0);
                caBusinessProfile.setMaxTermDays(365);
                caBusinessProfile.setMinAmount(new BigDecimal("500000.00"));
                caBusinessProfile.setMaxAmount(new BigDecimal("5000000.00"));
                caBusinessProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.MONTHLY);
                caBusinessProfile.setCreatedAt(LocalDateTime.now());
                caBusinessProfile.setProduct(currentAccount);
                currentAccount.getTermProfiles().add(caBusinessProfile);

                ProductTermProfile caEnterpriseProfile = new ProductTermProfile();
                caEnterpriseProfile.setMinTermDays(0);
                caEnterpriseProfile.setMaxTermDays(365);
                caEnterpriseProfile.setMinAmount(new BigDecimal("5000000.00"));
                caEnterpriseProfile.setMaxAmount(new BigDecimal("50000000.00"));
                caEnterpriseProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.QUARTERLY);
                caEnterpriseProfile.setCreatedAt(LocalDateTime.now());
                caEnterpriseProfile.setProduct(currentAccount);
                currentAccount.getTermProfiles().add(caEnterpriseProfile);

                // Rate Matrices for Current Account - Multiple tiers
                RateMatrix caRetailBasic = new RateMatrix();
                caRetailBasic.setCustomerType(RateMatrix.CustomerType.RETAIL);
                caRetailBasic.setTermFromDays(0);
                caRetailBasic.setTermToDays(365);
                caRetailBasic.setInterestRate(new BigDecimal("0.25"));
                caRetailBasic.setEffectiveFrom(LocalDate.now().minusMonths(1));
                caRetailBasic.setEffectiveTo(null);
                caRetailBasic.setCreatedAt(LocalDateTime.now());
                caRetailBasic.setProduct(currentAccount);
                currentAccount.getRateMatrices().add(caRetailBasic);

                RateMatrix caCorporateBasic = new RateMatrix();
                caCorporateBasic.setCustomerType(RateMatrix.CustomerType.CORPORATE);
                caCorporateBasic.setTermFromDays(0);
                caCorporateBasic.setTermToDays(365);
                caCorporateBasic.setInterestRate(new BigDecimal("0.50"));
                caCorporateBasic.setEffectiveFrom(LocalDate.now().minusMonths(1));
                caCorporateBasic.setEffectiveTo(null);
                caCorporateBasic.setCreatedAt(LocalDateTime.now());
                caCorporateBasic.setProduct(currentAccount);
                currentAccount.getRateMatrices().add(caCorporateBasic);

                RateMatrix caCorporateBusiness = new RateMatrix();
                caCorporateBusiness.setCustomerType(RateMatrix.CustomerType.CORPORATE);
                caCorporateBusiness.setTermFromDays(0);
                caCorporateBusiness.setTermToDays(365);
                caCorporateBusiness.setInterestRate(new BigDecimal("0.75"));
                caCorporateBusiness.setEffectiveFrom(LocalDate.now().minusMonths(1));
                caCorporateBusiness.setEffectiveTo(null);
                caCorporateBusiness.setCreatedAt(LocalDateTime.now());
                caCorporateBusiness.setProduct(currentAccount);
                currentAccount.getRateMatrices().add(caCorporateBusiness);

                RateMatrix caCorporateEnterprise = new RateMatrix();
                caCorporateEnterprise.setCustomerType(RateMatrix.CustomerType.CORPORATE);
                caCorporateEnterprise.setTermFromDays(0);
                caCorporateEnterprise.setTermToDays(365);
                caCorporateEnterprise.setInterestRate(new BigDecimal("1.00"));
                caCorporateEnterprise.setEffectiveFrom(LocalDate.now().minusMonths(1));
                caCorporateEnterprise.setEffectiveTo(null);
                caCorporateEnterprise.setCreatedAt(LocalDateTime.now());
                caCorporateEnterprise.setProduct(currentAccount);
                currentAccount.getRateMatrices().add(caCorporateEnterprise);

                // Business Rules for Current Account
                BusinessRule caMinBalance = new BusinessRule();
                caMinBalance.setRuleValue("{\"minBalance\": 5000, \"feeIfBelow\": 50}");
                caMinBalance.setEffectiveFrom(LocalDate.now().minusMonths(1));
                caMinBalance.setEffectiveTo(null);
                caMinBalance.setCreatedAt(LocalDateTime.now());
                caMinBalance.setProduct(currentAccount);
                caMinBalance.setRuleType(businessRuleTypeRepository.findAll().get(0));
                currentAccount.getBusinessRules().add(caMinBalance);

                BusinessRule caMaxWithdrawal = new BusinessRule();
                caMaxWithdrawal.setRuleValue("{\"maxDailyWithdrawal\": 200000, \"maxMonthlyWithdrawal\": 5000000}");
                caMaxWithdrawal.setEffectiveFrom(LocalDate.now().minusMonths(1));
                caMaxWithdrawal.setEffectiveTo(null);
                caMaxWithdrawal.setCreatedAt(LocalDateTime.now());
                caMaxWithdrawal.setProduct(currentAccount);
                caMaxWithdrawal.setRuleType(businessRuleTypeRepository.findAll().get(1));
                currentAccount.getBusinessRules().add(caMaxWithdrawal);

                BusinessRule caOverdraft = new BusinessRule();
                caOverdraft.setRuleValue("{\"overdraftLimit\": 100000, \"overdraftInterestRate\": 12.0}");
                caOverdraft.setEffectiveFrom(LocalDate.now().minusMonths(1));
                caOverdraft.setEffectiveTo(null);
                caOverdraft.setCreatedAt(LocalDateTime.now());
                caOverdraft.setProduct(currentAccount);
                caOverdraft.setRuleType(businessRuleTypeRepository.findAll().get(2));
                currentAccount.getBusinessRules().add(caOverdraft);

                productRepository.save(currentAccount);

                // 4. Youth Savings Account
                Product youthSavings = new Product();
                youthSavings.setProductCode("YSA-001");
                youthSavings.setProductName("Youth Savings Account");
                youthSavings.setDescription("Special savings account for young adults with no minimum balance and attractive rates");
                youthSavings.setStatus(Product.Status.ACTIVE);
                youthSavings.setCurrency(Product.Currency.INR);
                youthSavings.setCreatedAt(LocalDateTime.now());
                youthSavings.setUpdatedAt(LocalDateTime.now());
                youthSavings.setTermProfiles(new ArrayList<>());
                youthSavings.setRateMatrices(new ArrayList<>());
                youthSavings.setBusinessRules(new ArrayList<>());
                productRepository.save(youthSavings);

                // Term Profiles for Youth Savings - Multiple tiers
                ProductTermProfile ysaStarterProfile = new ProductTermProfile();
                ysaStarterProfile.setMinTermDays(0);
                ysaStarterProfile.setMaxTermDays(180);
                ysaStarterProfile.setMinAmount(new BigDecimal("0.00"));
                ysaStarterProfile.setMaxAmount(new BigDecimal("25000.00"));
                ysaStarterProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.MONTHLY);
                ysaStarterProfile.setCreatedAt(LocalDateTime.now());
                ysaStarterProfile.setProduct(youthSavings);
                youthSavings.getTermProfiles().add(ysaStarterProfile);

                ProductTermProfile ysaGrowthProfile = new ProductTermProfile();
                ysaGrowthProfile.setMinTermDays(181);
                ysaGrowthProfile.setMaxTermDays(365);
                ysaGrowthProfile.setMinAmount(new BigDecimal("25000.00"));
                ysaGrowthProfile.setMaxAmount(new BigDecimal("100000.00"));
                ysaGrowthProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.MONTHLY);
                ysaGrowthProfile.setCreatedAt(LocalDateTime.now());
                ysaGrowthProfile.setProduct(youthSavings);
                youthSavings.getTermProfiles().add(ysaGrowthProfile);

                ProductTermProfile ysaPremiumProfile = new ProductTermProfile();
                ysaPremiumProfile.setMinTermDays(366);
                ysaPremiumProfile.setMaxTermDays(1095);
                ysaPremiumProfile.setMinAmount(new BigDecimal("50000.00"));
                ysaPremiumProfile.setMaxAmount(new BigDecimal("500000.00"));
                ysaPremiumProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.QUARTERLY);
                ysaPremiumProfile.setCreatedAt(LocalDateTime.now());
                ysaPremiumProfile.setProduct(youthSavings);
                youthSavings.getTermProfiles().add(ysaPremiumProfile);

                // Rate Matrices for Youth Savings - Multiple tiers
                RateMatrix ysaStarterRate = new RateMatrix();
                ysaStarterRate.setCustomerType(RateMatrix.CustomerType.RETAIL);
                ysaStarterRate.setTermFromDays(0);
                ysaStarterRate.setTermToDays(180);
                ysaStarterRate.setInterestRate(new BigDecimal("4.00"));
                ysaStarterRate.setEffectiveFrom(LocalDate.now().minusMonths(1));
                ysaStarterRate.setEffectiveTo(null);
                ysaStarterRate.setCreatedAt(LocalDateTime.now());
                ysaStarterRate.setProduct(youthSavings);
                youthSavings.getRateMatrices().add(ysaStarterRate);

                RateMatrix ysaGrowthRate = new RateMatrix();
                ysaGrowthRate.setCustomerType(RateMatrix.CustomerType.RETAIL);
                ysaGrowthRate.setTermFromDays(181);
                ysaGrowthRate.setTermToDays(365);
                ysaGrowthRate.setInterestRate(new BigDecimal("4.50"));
                ysaGrowthRate.setEffectiveFrom(LocalDate.now().minusMonths(1));
                ysaGrowthRate.setEffectiveTo(null);
                ysaGrowthRate.setCreatedAt(LocalDateTime.now());
                ysaGrowthRate.setProduct(youthSavings);
                youthSavings.getRateMatrices().add(ysaGrowthRate);

                RateMatrix ysaPremiumRate = new RateMatrix();
                ysaPremiumRate.setCustomerType(RateMatrix.CustomerType.RETAIL);
                ysaPremiumRate.setTermFromDays(366);
                ysaPremiumRate.setTermToDays(1095);
                ysaPremiumRate.setInterestRate(new BigDecimal("5.00"));
                ysaPremiumRate.setEffectiveFrom(LocalDate.now().minusMonths(1));
                ysaPremiumRate.setEffectiveTo(null);
                ysaPremiumRate.setCreatedAt(LocalDateTime.now());
                ysaPremiumRate.setProduct(youthSavings);
                youthSavings.getRateMatrices().add(ysaPremiumRate);

                // Business Rules for Youth Savings
                BusinessRule ysaMaxWithdrawal = new BusinessRule();
                ysaMaxWithdrawal.setRuleValue("{\"maxDailyWithdrawal\": 10000, \"maxMonthlyWithdrawal\": 50000}");
                ysaMaxWithdrawal.setEffectiveFrom(LocalDate.now().minusMonths(1));
                ysaMaxWithdrawal.setEffectiveTo(null);
                ysaMaxWithdrawal.setCreatedAt(LocalDateTime.now());
                ysaMaxWithdrawal.setProduct(youthSavings);
                ysaMaxWithdrawal.setRuleType(businessRuleTypeRepository.findAll().get(1));
                youthSavings.getBusinessRules().add(ysaMaxWithdrawal);

                productRepository.save(youthSavings);

                // 5. Senior Citizen Savings
                Product seniorSavings = new Product();
                seniorSavings.setProductCode("SCS-001");
                seniorSavings.setProductName("Senior Citizen Savings");
                seniorSavings.setDescription("Premium savings account for senior citizens with enhanced interest rates and benefits");
                seniorSavings.setStatus(Product.Status.ACTIVE);
                seniorSavings.setCurrency(Product.Currency.JPY);
                seniorSavings.setCreatedAt(LocalDateTime.now());
                seniorSavings.setUpdatedAt(LocalDateTime.now());
                seniorSavings.setTermProfiles(new ArrayList<>());
                seniorSavings.setRateMatrices(new ArrayList<>());
                seniorSavings.setBusinessRules(new ArrayList<>());
                productRepository.save(seniorSavings);

                // Term Profiles for Senior Citizen Savings - Multiple tiers
                ProductTermProfile scsBasicProfile = new ProductTermProfile();
                scsBasicProfile.setMinTermDays(0);
                scsBasicProfile.setMaxTermDays(180);
                scsBasicProfile.setMinAmount(new BigDecimal("500.00"));
                scsBasicProfile.setMaxAmount(new BigDecimal("100000.00"));
                scsBasicProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.MONTHLY);
                scsBasicProfile.setCreatedAt(LocalDateTime.now());
                scsBasicProfile.setProduct(seniorSavings);
                seniorSavings.getTermProfiles().add(scsBasicProfile);

                ProductTermProfile scsPremiumProfile = new ProductTermProfile();
                scsPremiumProfile.setMinTermDays(181);
                scsPremiumProfile.setMaxTermDays(365);
                scsPremiumProfile.setMinAmount(new BigDecimal("100000.00"));
                scsPremiumProfile.setMaxAmount(new BigDecimal("1000000.00"));
                scsPremiumProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.MONTHLY);
                scsPremiumProfile.setCreatedAt(LocalDateTime.now());
                scsPremiumProfile.setProduct(seniorSavings);
                seniorSavings.getTermProfiles().add(scsPremiumProfile);

                ProductTermProfile scsPlatinumProfile = new ProductTermProfile();
                scsPlatinumProfile.setMinTermDays(366);
                scsPlatinumProfile.setMaxTermDays(1825);
                scsPlatinumProfile.setMinAmount(new BigDecimal("500000.00"));
                scsPlatinumProfile.setMaxAmount(new BigDecimal("5000000.00"));
                scsPlatinumProfile.setCompoundingFrequency(ProductTermProfile.CompoundingFrequency.QUARTERLY);
                scsPlatinumProfile.setCreatedAt(LocalDateTime.now());
                scsPlatinumProfile.setProduct(seniorSavings);
                seniorSavings.getTermProfiles().add(scsPlatinumProfile);

                // Rate Matrices for Senior Citizen Savings - Multiple tiers
                RateMatrix scsBasicRate = new RateMatrix();
                scsBasicRate.setCustomerType(RateMatrix.CustomerType.RETAIL);
                scsBasicRate.setTermFromDays(0);
                scsBasicRate.setTermToDays(180);
                scsBasicRate.setInterestRate(new BigDecimal("4.75"));
                scsBasicRate.setEffectiveFrom(LocalDate.now().minusMonths(1));
                scsBasicRate.setEffectiveTo(null);
                scsBasicRate.setCreatedAt(LocalDateTime.now());
                scsBasicRate.setProduct(seniorSavings);
                seniorSavings.getRateMatrices().add(scsBasicRate);

                RateMatrix scsPremiumRate = new RateMatrix();
                scsPremiumRate.setCustomerType(RateMatrix.CustomerType.RETAIL);
                scsPremiumRate.setTermFromDays(181);
                scsPremiumRate.setTermToDays(365);
                scsPremiumRate.setInterestRate(new BigDecimal("5.25"));
                scsPremiumRate.setEffectiveFrom(LocalDate.now().minusMonths(1));
                scsPremiumRate.setEffectiveTo(null);
                scsPremiumRate.setCreatedAt(LocalDateTime.now());
                scsPremiumRate.setProduct(seniorSavings);
                seniorSavings.getRateMatrices().add(scsPremiumRate);

                RateMatrix scsPlatinumRate = new RateMatrix();
                scsPlatinumRate.setCustomerType(RateMatrix.CustomerType.RETAIL);
                scsPlatinumRate.setTermFromDays(366);
                scsPlatinumRate.setTermToDays(1825);
                scsPlatinumRate.setInterestRate(new BigDecimal("5.75"));
                scsPlatinumRate.setEffectiveFrom(LocalDate.now().minusMonths(1));
                scsPlatinumRate.setEffectiveTo(null);
                scsPlatinumRate.setCreatedAt(LocalDateTime.now());
                scsPlatinumRate.setProduct(seniorSavings);
                seniorSavings.getRateMatrices().add(scsPlatinumRate);

                // Business Rules for Senior Citizen Savings
                BusinessRule scsMinBalance = new BusinessRule();
                scsMinBalance.setRuleValue("{\"minBalance\": 500, \"feeIfBelow\": 0}");
                scsMinBalance.setEffectiveFrom(LocalDate.now().minusMonths(1));
                scsMinBalance.setEffectiveTo(null);
                scsMinBalance.setCreatedAt(LocalDateTime.now());
                scsMinBalance.setProduct(seniorSavings);
                scsMinBalance.setRuleType(businessRuleTypeRepository.findAll().get(0));
                seniorSavings.getBusinessRules().add(scsMinBalance);

                BusinessRule scsMaxWithdrawal = new BusinessRule();
                scsMaxWithdrawal.setRuleValue("{\"maxDailyWithdrawal\": 100000, \"maxMonthlyWithdrawal\": 1000000}");
                scsMaxWithdrawal.setEffectiveFrom(LocalDate.now().minusMonths(1));
                scsMaxWithdrawal.setEffectiveTo(null);
                scsMaxWithdrawal.setCreatedAt(LocalDateTime.now());
                scsMaxWithdrawal.setProduct(seniorSavings);
                scsMaxWithdrawal.setRuleType(businessRuleTypeRepository.findAll().get(1));
                seniorSavings.getBusinessRules().add(scsMaxWithdrawal);

                productRepository.save(seniorSavings);

                // 6. Draft Product (Inactive)
                Product draftProduct = new Product();
                draftProduct.setProductCode("DFT-001");
                draftProduct.setProductName("Investment Plus Account");
                draftProduct.setDescription("Under development - High-yield investment account with market-linked returns");
                draftProduct.setStatus(Product.Status.DRAFT);
                draftProduct.setCurrency(Product.Currency.KWD);
                draftProduct.setCreatedAt(LocalDateTime.now());
                draftProduct.setUpdatedAt(LocalDateTime.now());
                draftProduct.setTermProfiles(new ArrayList<>());
                draftProduct.setRateMatrices(new ArrayList<>());
                draftProduct.setBusinessRules(new ArrayList<>());
                productRepository.save(draftProduct);

                System.out.println("✓ Initialized 6 Products with comprehensive data:");
                System.out.println("  - Premium Savings Account: 3 term profiles, 6 rate matrices, 2 business rules");
                System.out.println("  - Fixed Deposit Account: 6 term profiles, 9 rate matrices, 1 business rule");
                System.out.println("  - Business Current Account: 3 term profiles, 4 rate matrices, 3 business rules");
                System.out.println("  - Youth Savings Account: 3 term profiles, 3 rate matrices, 1 business rule");
                System.out.println("  - Senior Citizen Savings: 3 term profiles, 3 rate matrices, 2 business rules");
                System.out.println("  - Investment Plus Account: Draft status (no profiles/rules)");
            }

            System.out.println("\n✅ Database initialization completed successfully!");
        };
    }
}
