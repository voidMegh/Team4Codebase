# Complete Tutorial: Product & Pricing Module - Part 3

## Database Schema & Entity Layer

### Table of Contents
- [Database Overview](#database-overview)
- [JPA Annotations Explained](#jpa-annotations-explained)
- [Entity Classes Deep Dive](#entity-classes-deep-dive)
- [Relationships Explained](#relationships-explained)
- [Enumerations](#enumerations)

---

## Database Overview

### Entity Relationship Diagram (ERD)

```
┌─────────────────┐
│    Product      │◄────┐
│─────────────────│     │
│ id (PK)         │     │
│ product_code    │     │
│ product_name    │     │
│ description     │     │
│ status          │     │
│ currency        │     │
│ created_at      │     │
│ updated_at      │     │
└─────────────────┘     │
         ▲              │
         │              │
         │ 1:N          │
         │              │
┌────────┴────────┐     │
│                 │     │
│  ┌──────────────┴──────────────┐
│  │ ProductTermProfile          │
│  │─────────────────────────────│
│  │ id (PK)                     │
│  │ product_id (FK)             │
│  │ min_term_days               │
│  │ max_term_days               │
│  │ min_amount                  │
│  │ max_amount                  │
│  │ compounding_frequency       │
│  └─────────────────────────────┘
│
│  ┌─────────────────────────────┐
│  │ RateMatrix                  │
│  │─────────────────────────────│
│  │ id (PK)                     │
│  │ product_id (FK)             │
│  │ customer_type               │
│  │ term_from_days              │
│  │ term_to_days                │
│  │ interest_rate               │
│  │ effective_from              │
│  │ effective_to                │
│  └─────────────────────────────┘
│
│  ┌─────────────────────────────┐
│  │ BusinessRule                │
│  │─────────────────────────────│
│  │ id (PK)                     │
│  │ product_id (FK)             │
│  │ rule_type_id (FK)           │
│  │ rule_value (JSON)           │
│  │ effective_from              │
│  │ effective_to                │
│  └─────────────────────────────┘
│
└──┌─────────────────────────────┐
   │ ProductAuditLog             │
   │─────────────────────────────│
   │ id (PK)                     │
   │ product_id (FK)             │
   │ action                      │
   │ changed_by                  │
   │ changed_at                  │
   │ old_value                   │
   │ new_value                   │
   └─────────────────────────────┘
```

### Database Tables

1. **product**: Main product information
2. **product_term_profile**: Term and amount configurations
3. **rate_matrix**: Interest rate configurations
4. **business_rule**: Flexible business rules
5. **business_rule_type**: Types of business rules
6. **product_audit_log**: Audit trail for product changes
7. **role**: User roles
8. **transaction_type**: Types of transactions
9. **balance_type**: Types of balances
10. **relationship**: Maps transaction types to balance types
11. **transaction_balance_relationship**: Junction table
12. **customer_communication**: Communication templates

---

## JPA Annotations Explained

### Core Annotations

**@Entity**
```java
@Entity
public class Product { }
```
- Marks class as JPA entity
- Maps to database table
- Hibernate creates/manages table

**@Table**
```java
@Table(name = "product")
```
- Specifies table name in database
- Optional if class name matches table name
- Can specify schema, indexes, constraints

**@Id**
```java
@Id
private Long id;
```
- Marks field as primary key
- Required for every entity
- Uniquely identifies each row

**@GeneratedValue**
```java
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;
```
- Auto-generates primary key values
- Strategies:
  - **IDENTITY**: Database auto-increment (MySQL, PostgreSQL)
  - **SEQUENCE**: Database sequence (Oracle, PostgreSQL)
  - **AUTO**: JPA chooses strategy
  - **TABLE**: Uses separate table for ID generation

**@Column**
```java
@Column(name = "product_code", length = 50, nullable = false, unique = true)
private String productCode;
```
- Maps field to table column
- Attributes:
  - `name`: Column name in database
  - `length`: Maximum length (for strings)
  - `nullable`: Can be NULL?
  - `unique`: Must be unique?
  - `columnDefinition`: Custom SQL type

**@Enumerated**
```java
@Enumerated(EnumType.STRING)
private Status status;
```
- Maps Java enum to database
- Types:
  - **STRING**: Store enum name as string (e.g., "ACTIVE")
  - **ORDINAL**: Store enum position as integer (0, 1, 2...)
- **Best Practice**: Use STRING for readability and safety

### Relationship Annotations

**@OneToMany**
```java
@OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
private List<ProductTermProfile> termProfiles;
```
- One Product has many TermProfiles
- `mappedBy`: Field in child entity that owns relationship
- `cascade`: Operations to cascade to children
- `orphanRemoval`: Delete children when removed from parent

**@ManyToOne**
```java
@ManyToOne
@JoinColumn(name = "product_id", nullable = false)
private Product product;
```
- Many TermProfiles belong to one Product
- `@JoinColumn`: Specifies foreign key column
- Owning side of relationship

**@JsonIgnore**
```java
@JsonIgnore
private Product product;
```
- Prevents infinite recursion in JSON serialization
- Product → TermProfile → Product → TermProfile... (infinite loop)
- Breaks the cycle

---

## Entity Classes Deep Dive

### 1. Product Entity

```java
@Entity
@Table(name = "product")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "product_code", length = 50, nullable = false, unique = true)
    private String productCode;

    @Column(name = "product_name", length = 100, nullable = false)
    private String productName;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    private Status status;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Currency currency;

    @Column(name = "created_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime createdAt;

    @Column(name = "updated_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP")
    private LocalDateTime updatedAt;

    // Relationships
    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProductTermProfile> termProfiles;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProductAuditLog> auditLogs;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<RateMatrix> rateMatrices;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<BusinessRule> businessRules;

    public enum Status {
        ACTIVE, INACTIVE, SUSPENDED, DRAFT
    }

    public enum Currency {
        INR, JPY, KWD
    }

    // Getters and Setters...
}
```

#### Field Explanations

**id**
- Type: `Long` (can hold large numbers, nullable)
- Auto-generated by database
- Primary key

**productCode**
- Type: `String`
- Max length: 50 characters
- Must be unique (no two products with same code)
- Cannot be null
- Example: "SAV001", "FD001", "LOAN001"

**productName**
- Type: `String`
- Max length: 100 characters
- Cannot be null
- Example: "Regular Savings Account", "Fixed Deposit 1 Year"

**description**
- Type: `String`
- Stored as TEXT (unlimited length)
- Can be null
- Detailed product description

**status**
- Type: `Status` enum
- Stored as STRING in database
- Values: ACTIVE, INACTIVE, SUSPENDED, DRAFT
- Tracks product lifecycle

**currency**
- Type: `Currency` enum
- Cannot be null
- Values: INR (Indian Rupee), JPY (Japanese Yen), KWD (Kuwaiti Dinar)

**createdAt / updatedAt**
- Type: `LocalDateTime` (Java 8 date/time)
- Auto-managed by database
- Tracks when record was created/modified

**Relationships**
- `termProfiles`: List of term configurations for this product
- `auditLogs`: History of changes to this product
- `rateMatrices`: Interest rate configurations
- `businessRules`: Business rules applied to this product

---

### 2. ProductTermProfile Entity

```java
@Entity
@Table(name = "product_term_profile")
public class ProductTermProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Integer minTermDays;

    @Column(nullable = false)
    private Integer maxTermDays;

    @Column(precision = 18, scale = 2, nullable = false)
    private BigDecimal minAmount;

    @Column(precision = 18, scale = 2, nullable = false)
    private BigDecimal maxAmount;

    @Enumerated(EnumType.STRING)
    private CompoundingFrequency compoundingFrequency;

    @Column(name = "created_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime createdAt;

    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    @JsonIgnore
    private Product product;

    public enum CompoundingFrequency {
        DAILY, MONTHLY, QUARTERLY, YEARLY
    }

    // Getters and Setters...
}
```

#### Field Explanations

**minTermDays / maxTermDays**
- Type: `Integer`
- Defines term range in days
- Example: minTermDays=30, maxTermDays=90 (1-3 months)

**minAmount / maxAmount**
- Type: `BigDecimal` (precise decimal for money)
- `precision = 18`: Total digits
- `scale = 2`: Decimal places
- Example: 1000.00 to 100000.00

**compoundingFrequency**
- How often interest is compounded
- DAILY: Interest calculated daily
- MONTHLY: Interest calculated monthly
- QUARTERLY: Every 3 months
- YEARLY: Once per year

**product**
- Reference to parent Product
- `@ManyToOne`: Many profiles can belong to one product
- `@JoinColumn`: Foreign key column name
- `@JsonIgnore`: Prevents circular reference in JSON

---

### 3. RateMatrix Entity

```java
@Entity
@Table(name = "rate_matrix")
public class RateMatrix {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CustomerType customerType;

    @Column(nullable = false)
    private Integer termFromDays;

    @Column(nullable = false)
    private Integer termToDays;

    @Column(precision = 5, scale = 2, nullable = false)
    private BigDecimal interestRate;

    @Column(nullable = false)
    private LocalDate effectiveFrom;

    private LocalDate effectiveTo;

    @Column(name = "created_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime createdAt;

    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    @JsonIgnore
    private Product product;

    public enum CustomerType {
        RETAIL, CORPORATE
    }

    // Getters and Setters...
}
```

#### Field Explanations

**customerType**
- RETAIL: Individual customers
- CORPORATE: Business customers
- Different rates for different customer types

**termFromDays / termToDays**
- Defines term range for this rate
- Example: 30-90 days, 91-180 days

**interestRate**
- Type: `BigDecimal`
- `precision = 5`: Total digits (e.g., 12.50)
- `scale = 2`: Decimal places
- Example: 6.50 (6.50% interest)

**effectiveFrom / effectiveTo**
- Type: `LocalDate` (date without time)
- Defines when rate is valid
- effectiveTo can be null (ongoing)
- Allows historical rate tracking

---

### 4. BusinessRule Entity

```java
@Entity
@Table(name = "business_rule")
public class BusinessRule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "JSON", nullable = false)
    private String ruleValue;

    @Column(nullable = false)
    private LocalDate effectiveFrom;
    
    private LocalDate effectiveTo;

    @Column(name = "created_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime createdAt;

    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    @JsonIgnore
    private Product product;

    @ManyToOne()
    @JoinColumn(name = "rule_type_id", nullable = false)
    private BusinessRuleType ruleType;

    // Getters and Setters...
}
```

#### Field Explanations

**ruleValue**
- Stored as JSON string
- Flexible structure for different rule types
- Example: `{"minAge": 18, "maxAge": 65}`
- Example: `{"allowedCountries": ["IN", "US", "UK"]}`

**ruleType**
- Reference to BusinessRuleType entity
- Defines what kind of rule this is
- Example types: "Age Restriction", "Country Restriction", "Amount Limit"

---

### 5. Role Entity

```java
@Entity
@Table(name = "role")
public class Role {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "role_code", length = 50, nullable = false, unique = true)
    private String roleCode;

    @Column(name = "role_name", length = 100, nullable = false)
    private String roleName;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    @Column(name = "created_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime createdAt;

    @Column(name = "updated_at", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP")
    private LocalDateTime updatedAt;

    // Getters and Setters...
}
```

#### Field Explanations

**roleCode**
- Unique identifier for role
- Example: "ADMIN", "MANAGER", "CLERK"

**roleName**
- Human-readable name
- Example: "Administrator", "Branch Manager", "Customer Service"

**isActive**
- Type: `Boolean`
- Default: true
- Soft delete (mark inactive instead of deleting)

---

## Relationships Explained

### One-to-Many Relationship

**Example: Product → ProductTermProfile**

```java
// In Product.java
@OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
private List<ProductTermProfile> termProfiles;

// In ProductTermProfile.java
@ManyToOne
@JoinColumn(name = "product_id", nullable = false)
private Product product;
```

**How it works:**
1. One Product can have multiple TermProfiles
2. Each TermProfile belongs to exactly one Product
3. `mappedBy = "product"`: TermProfile owns the relationship
4. `cascade = CascadeType.ALL`: Operations on Product cascade to TermProfiles
5. `orphanRemoval = true`: Delete TermProfile if removed from Product's list

**Database Structure:**
```
product table:
id | product_code | product_name | ...
1  | SAV001       | Savings      | ...

product_term_profile table:
id | product_id | min_term_days | max_term_days | ...
1  | 1          | 30            | 90            | ...
2  | 1          | 91            | 180           | ...
3  | 1          | 181           | 365           | ...
```

### Cascade Types

**CascadeType.ALL**
- Cascades all operations (PERSIST, MERGE, REMOVE, REFRESH, DETACH)

**CascadeType.PERSIST**
- When saving Product, also save new TermProfiles

**CascadeType.REMOVE**
- When deleting Product, also delete TermProfiles

**CascadeType.MERGE**
- When updating Product, also update TermProfiles

### Orphan Removal

```java
orphanRemoval = true
```

**Example:**
```java
Product product = productRepository.findById(1L);
product.getTermProfiles().remove(0); // Remove first profile
productRepository.save(product);
// The removed TermProfile is automatically deleted from database
```

---

## Enumerations

### Why Use Enums?

**Without Enum:**
```java
private String status; // Can be anything: "active", "Active", "ACTIVE", "xyz"
```
Problems:
- No type safety
- Typos cause bugs
- Hard to validate

**With Enum:**
```java
public enum Status {
    ACTIVE, INACTIVE, SUSPENDED, DRAFT
}

private Status status; // Can only be one of the four values
```
Benefits:
- Type safe
- Compile-time checking
- Auto-completion in IDE
- Clear valid values

### Enum Storage

**@Enumerated(EnumType.STRING)**
```java
@Enumerated(EnumType.STRING)
private Status status;
```
Database stores: "ACTIVE", "INACTIVE", "SUSPENDED", "DRAFT"

**@Enumerated(EnumType.ORDINAL)** (Not recommended)
```java
@Enumerated(EnumType.ORDINAL)
private Status status;
```
Database stores: 0, 1, 2, 3

**Problem with ORDINAL:**
If you add a new enum value in the middle:
```java
// Before
enum Status { ACTIVE, INACTIVE, DRAFT }  // 0, 1, 2

// After
enum Status { ACTIVE, PENDING, INACTIVE, DRAFT }  // 0, 1, 2, 3
```
Now INACTIVE changed from 1 to 2! All existing data is corrupted.

**Always use EnumType.STRING!**

---

## Summary

In this part, you learned:

1. **Database Schema**: Tables and their relationships
2. **JPA Annotations**: @Entity, @Table, @Column, @Id, etc.
3. **Entity Classes**: Product, TermProfile, RateMatrix, BusinessRule, Role
4. **Relationships**: OneToMany, ManyToOne, cascade, orphanRemoval
5. **Enumerations**: Type-safe constants for status, currency, etc.

### Key Takeaways

- Entities map Java classes to database tables
- Annotations define table structure and relationships
- OneToMany/ManyToOne creates parent-child relationships
- Cascade operations propagate from parent to children
- Enums provide type safety for fixed value sets
- Use STRING for enum storage, not ORDINAL

---

## Next Steps

In **Part 4**, we'll explore:
- Repository layer and database operations
- Service layer and business logic
- Custom queries
- Transaction management

Continue to: [TUTORIAL_PART_4_REPOSITORY_SERVICE.md](./TUTORIAL_PART_4_REPOSITORY_SERVICE.md)
