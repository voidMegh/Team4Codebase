# Complete Tutorial: Product & Pricing Module - Part 4

## Repository & Service Layer

### Table of Contents
- [Repository Layer](#repository-layer)
- [Service Layer](#service-layer)
- [DTOs (Data Transfer Objects)](#dtos-data-transfer-objects)
- [Transactions](#transactions)
- [Caching in Action](#caching-in-action)

---

## Repository Layer

### What is a Repository?

A **Repository** is an interface that provides database access methods. Spring Data JPA automatically implements these interfaces at runtime.

### JpaRepository Interface

```java
public interface ProductRepository extends JpaRepository<Product, Long> {
    boolean existsByProductCode(String productCode);
    List<Product> findByStatus(String status);
}
```

#### Breaking it Down

**extends JpaRepository<Product, Long>**
- `Product`: Entity type this repository manages
- `Long`: Type of the entity's primary key (ID)

**Built-in Methods** (provided by JpaRepository):
```java
// Save operations
Product save(Product product);              // Insert or update
List<Product> saveAll(List<Product> products);

// Find operations
Optional<Product> findById(Long id);        // Find by ID
List<Product> findAll();                    // Find all records
List<Product> findAllById(List<Long> ids);  // Find by multiple IDs

// Delete operations
void deleteById(Long id);                   // Delete by ID
void delete(Product product);               // Delete entity
void deleteAll();                           // Delete all records

// Count operations
long count();                               // Count all records
boolean existsById(Long id);                // Check if exists
```

**Custom Query Methods** (Spring Data JPA auto-implements):
```java
boolean existsByProductCode(String productCode);
// SQL: SELECT COUNT(*) > 0 FROM product WHERE product_code = ?

List<Product> findByStatus(String status);
// SQL: SELECT * FROM product WHERE status = ?
```

### Method Naming Convention

Spring Data JPA creates queries from method names:

| Method Name | Generated SQL |
|-------------|---------------|
| `findByProductCode(String code)` | `WHERE product_code = ?` |
| `findByProductName(String name)` | `WHERE product_name = ?` |
| `findByStatusAndCurrency(Status s, Currency c)` | `WHERE status = ? AND currency = ?` |
| `findByCreatedAtBefore(LocalDateTime date)` | `WHERE created_at < ?` |
| `findByProductNameContaining(String keyword)` | `WHERE product_name LIKE %?%` |
| `countByStatus(Status status)` | `SELECT COUNT(*) WHERE status = ?` |
| `deleteByStatus(Status status)` | `DELETE FROM product WHERE status = ?` |

### All Repository Interfaces in Project

**1. ProductRepository**
```java
public interface ProductRepository extends JpaRepository<Product, Long> {
    boolean existsByProductCode(String productCode);
    List<Product> findByStatus(String status);
}
```

**2. RoleRepository**
```java
public interface RoleRepository extends JpaRepository<Role, Long> {
    List<Role> findByIsActive(Boolean isActive);
}
```

**3. ProductTermProfileRepository**
```java
public interface ProductTermProfileRepository extends JpaRepository<ProductTermProfile, Long> {
    // Inherits all JpaRepository methods
}
```

**4. RateMatrixRepository**
```java
public interface RateMatrixRepository extends JpaRepository<RateMatrix, Long> {
    // Inherits all JpaRepository methods
}
```

**5. BusinessRuleRepository**
```java
public interface BusinessRuleRepository extends JpaRepository<BusinessRule, Long> {
    // Inherits all JpaRepository methods
}
```

### How Repositories Work

**1. You define the interface:**
```java
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByStatus(String status);
}
```

**2. Spring creates implementation at runtime:**
```java
// Spring generates this automatically
public class ProductRepositoryImpl implements ProductRepository {
    @Override
    public List<Product> findByStatus(String status) {
        // Spring generates SQL query
        // Executes query
        // Maps results to Product entities
        // Returns list
    }
}
```

**3. You use it via dependency injection:**
```java
@Autowired
private ProductRepository productRepository;

List<Product> activeProducts = productRepository.findByStatus("ACTIVE");
```

---

## Service Layer

### What is a Service?

The **Service Layer** contains business logic and coordinates between controllers and repositories.

### Service Interface

```java
public interface ServiceLyr {
    List<ProductSummaryDTO> getAllProducts();
    ProductDetailsDTO getProductDetails(Long id);
    Product createProduct(Product product, String createdBy);
    Product updateProduct(Long productId, Product product, String updatedBy);
    void deleteProduct(Long productId, String deletedBy);
    Product changeStatus(Long productId, String status, String updatedBy);
    ProductDetailsDTO getProductById(Long productId);
    List<ProductSummaryDTO> listProducts(String status);
}
```

### Service Implementation

```java
@Service
@Transactional
public class ServiceLyrImpl {

    @Autowired private ProductRepository productRepository;
    @Autowired private ProductAuditLogRepository auditLogRepository;
    @Autowired private ProductTermProfileRepository termProfileRepository;
    @Autowired private RateMatrixRepository rateMatrixRepository;
    @Autowired private BusinessRuleRepository ruleRepository;
    @Autowired private BusinessRuleTypeRepository ruleTypeRepository;

    // Methods...
}
```

#### Annotations Explained

**@Service**
- Marks class as a service component
- Spring creates and manages instance
- Enables dependency injection

**@Transactional**
- All methods run in database transactions
- If method throws exception, changes are rolled back
- Ensures data consistency

**@Autowired**
- Injects repository instances
- Spring provides implementations

### Service Methods Deep Dive

#### 1. Get All Products (with Caching)

```java
@Cacheable(value = "products")
public List<ProductSummaryDTO> getAllProducts() {
    return productRepository.findAll().stream().map(p -> {
        ProductSummaryDTO dto = new ProductSummaryDTO();
        dto.setId(p.getId());
        dto.setProductCode(p.getProductCode());
        dto.setProductName(p.getProductName());
        dto.setStatus(p.getStatus());
        return dto;
    }).collect(Collectors.toList());
}
```

**Step-by-Step Execution:**

1. **Check Cache**
   - Spring checks if "products" cache has data
   - If yes, return cached data (skip database)
   - If no, continue to step 2

2. **Query Database**
   ```java
   productRepository.findAll()
   ```
   - Executes: `SELECT * FROM product`
   - Returns List<Product>

3. **Stream Processing**
   ```java
   .stream()
   ```
   - Converts List to Stream for functional processing

4. **Map to DTO**
   ```java
   .map(p -> {
       ProductSummaryDTO dto = new ProductSummaryDTO();
       dto.setId(p.getId());
       dto.setProductCode(p.getProductCode());
       dto.setProductName(p.getProductName());
       dto.setStatus(p.getStatus());
       return dto;
   })
   ```
   - For each Product entity, create ProductSummaryDTO
   - Copy only needed fields (not all entity data)

5. **Collect Results**
   ```java
   .collect(Collectors.toList())
   ```
   - Converts Stream back to List

6. **Store in Cache**
   - Spring stores result in "products" cache
   - Next call returns cached data instantly

#### 2. Get Product Details (with Keyed Cache)

```java
@Cacheable(value = "productDetails", key = "#id")
public ProductDetailsDTO getProductDetails(Long id) {
    return productRepository.findById(id).map(p -> {
        ProductDetailsDTO dto = new ProductDetailsDTO();
        dto.setId(p.getId());
        dto.setProductCode(p.getProductCode());
        dto.setProductName(p.getProductName());
        dto.setDescription(p.getDescription());
        dto.setStatus(p.getStatus().name());
        dto.setCurrency(p.getCurrency().name());
        dto.setCreatedAt(p.getCreatedAt());
        dto.setUpdatedAt(p.getUpdatedAt());

        // Map Term Profiles
        dto.setTermProfiles(p.getTermProfiles().stream().map(tp -> {
            ProductTermProfileDTO tpdto = new ProductTermProfileDTO();
            tpdto.setId(tp.getId());
            tpdto.setMinTermDays(tp.getMinTermDays());
            tpdto.setMaxTermDays(tp.getMaxTermDays());
            tpdto.setMinAmount(tp.getMinAmount());
            tpdto.setMaxAmount(tp.getMaxAmount());
            tpdto.setCompoundingFrequency(tp.getCompoundingFrequency());
            tpdto.setCreatedAt(tp.getCreatedAt());
            return tpdto;
        }).collect(Collectors.toList()));

        // Map Rate Matrices
        dto.setRateMatrices(p.getRateMatrices().stream().map(rm -> {
            RateMatrixDTO rmdto = new RateMatrixDTO();
            rmdto.setId(rm.getId());
            rmdto.setCustomerType(rm.getCustomerType());
            rmdto.setTermFromDays(rm.getTermFromDays());
            rmdto.setTermToDays(rm.getTermToDays());
            rmdto.setInterestRate(rm.getInterestRate());
            rmdto.setEffectiveFrom(rm.getEffectiveFrom());
            rmdto.setEffectiveTo(rm.getEffectiveTo());
            rmdto.setCreatedAt(rm.getCreatedAt());
            return rmdto;
        }).collect(Collectors.toList()));

        // Map Business Rules
        dto.setBusinessRules(p.getBusinessRules().stream().map(br -> {
            BusinessRuleDTO brdto = new BusinessRuleDTO();
            brdto.setId(br.getId());
            brdto.setRuleType(br.getRuleType());
            brdto.setRuleValue(br.getRuleValue());
            brdto.setEffectiveFrom(br.getEffectiveFrom());
            brdto.setEffectiveTo(br.getEffectiveTo());
            brdto.setCreatedAt(br.getCreatedAt());
            return brdto;
        }).collect(Collectors.toList()));

        return dto;
    }).orElse(null);
}
```

**Key Points:**

**@Cacheable(value = "productDetails", key = "#id")**
- Cache name: "productDetails"
- Cache key: Product ID
- Each product cached separately
- Product 1 cached separately from Product 2

**Optional.map()**
```java
productRepository.findById(id).map(p -> { ... })
```
- `findById()` returns Optional<Product>
- If product exists, map to DTO
- If not exists, return null

**Nested Mapping**
- Maps Product entity to ProductDetailsDTO
- Maps child entities (TermProfiles, RateMatrices, BusinessRules) to DTOs
- Returns complete product information

---

## DTOs (Data Transfer Objects)

### Why Use DTOs?

**Problem with Direct Entity Exposure:**
```java
@GetMapping
public List<Product> getAllProducts() {
    return productRepository.findAll(); // BAD!
}
```

Issues:
1. **Circular References**: Product → TermProfile → Product → ... (infinite loop)
2. **Over-fetching**: Client gets all data, even unnecessary fields
3. **Security**: Exposes internal entity structure
4. **Tight Coupling**: Changes to entity break API

**Solution with DTOs:**
```java
@GetMapping
public List<ProductSummaryDTO> getAllProducts() {
    return service.getAllProducts(); // GOOD!
}
```

Benefits:
1. **No Circular References**: DTOs don't have back-references
2. **Selective Data**: Only send what's needed
3. **Security**: Hide sensitive fields
4. **Flexibility**: Change entity without breaking API

### DTO Examples

**ProductSummaryDTO** (Minimal data for lists)
```java
public class ProductSummaryDTO {
    private Long id;
    private String productCode;
    private String productName;
    private Product.Status status;
    
    // Getters and Setters...
}
```

**ProductDetailsDTO** (Complete data for detail view)
```java
public class ProductDetailsDTO {
    private Long id;
    private String productCode;
    private String productName;
    private String description;
    private String status;
    private String currency;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<ProductTermProfileDTO> termProfiles;
    private List<RateMatrixDTO> rateMatrices;
    private List<BusinessRuleDTO> businessRules;
    
    // Getters and Setters...
}
```

**ProductRequestDTO** (Data for create/update)
```java
public class ProductRequestDTO {
    private String productCode;
    private String productName;
    private String description;
    private String currency;
    private String status;
    
    // Getters and Setters...
}
```

### Entity vs DTO Flow

```
Client Request (JSON)
    ↓
ProductRequestDTO (Controller receives)
    ↓
Product Entity (Service converts)
    ↓
Database (Repository saves)
    ↓
Product Entity (Repository returns)
    ↓
ProductDetailsDTO (Service converts)
    ↓
Client Response (JSON)
```

---

## Transactions

### What is a Transaction?

A **transaction** is a unit of work that either:
- **Commits**: All changes saved to database
- **Rolls back**: All changes discarded

### @Transactional Annotation

```java
@Service
@Transactional
public class ServiceLyrImpl {
    // All methods are transactional
}
```

**What it does:**
1. Starts transaction when method begins
2. Executes method
3. If successful, commits transaction
4. If exception thrown, rolls back transaction

### Transaction Example

```java
@Transactional
public Product createProduct(Product product, String createdBy) {
    // Step 1: Save product
    Product saved = productRepository.save(product);
    
    // Step 2: Create audit log
    ProductAuditLog log = new ProductAuditLog();
    log.setProduct(saved);
    log.setAction("CREATE");
    log.setChangedBy(createdBy);
    log.setChangedAt(LocalDateTime.now());
    auditLogRepository.save(log);
    
    return saved;
}
```

**Scenario 1: Success**
- Product saved ✓
- Audit log saved ✓
- Transaction commits
- Both records in database

**Scenario 2: Failure**
```java
Product saved = productRepository.save(product); // ✓ Success
// ... some code ...
throw new RuntimeException("Error!"); // ✗ Exception
```
- Transaction rolls back
- Product NOT in database
- Audit log NOT in database
- Database remains consistent

### Transaction Isolation

**Default Isolation Level: READ_COMMITTED**
- Prevents dirty reads
- Allows non-repeatable reads
- Good for most applications

**Other Levels:**
- **READ_UNCOMMITTED**: Fastest, least safe
- **REPEATABLE_READ**: Prevents non-repeatable reads
- **SERIALIZABLE**: Slowest, most safe

---

## Caching in Action

### Cache Annotations

**@Cacheable** (Read from cache)
```java
@Cacheable(value = "products")
public List<ProductSummaryDTO> getAllProducts() {
    // First call: Executes method, stores result in cache
    // Subsequent calls: Returns cached result, skips method
}
```

**@CacheEvict** (Clear cache)
```java
@CacheEvict(value = "products", allEntries = true)
public Product createProduct(Product product, String createdBy) {
    // After creating product, clear "products" cache
    // Next getAllProducts() call will fetch fresh data
}
```

**@CachePut** (Update cache)
```java
@CachePut(value = "productDetails", key = "#result.id")
public Product updateProduct(Long id, Product product) {
    // Updates cache with new product data
    // Cache key is the product ID
}
```

### Cache Flow Example

**First Request:**
```
GET /api/products
    ↓
Controller calls service.getAllProducts()
    ↓
@Cacheable checks cache → MISS
    ↓
Execute method → Query database
    ↓
Store result in cache
    ↓
Return result to client
```

**Second Request:**
```
GET /api/products
    ↓
Controller calls service.getAllProducts()
    ↓
@Cacheable checks cache → HIT
    ↓
Return cached result (no database query!)
    ↓
Return result to client
```

**After Creating Product:**
```
POST /api/products
    ↓
Controller calls service.createProduct()
    ↓
Save product to database
    ↓
@CacheEvict clears "products" cache
    ↓
Next GET /api/products will fetch fresh data
```

### Cache Configuration Recap

From CacheConfig.java:
```java
.initialCapacity(100)      // Start with 100 entries
.maximumSize(500)          // Max 500 entries
.expireAfterWrite(10, TimeUnit.MINUTES) // Expire after 10 min
.recordStats()             // Track statistics
```

**Cache Eviction Strategies:**
1. **Time-based**: After 10 minutes
2. **Size-based**: When exceeds 500 entries
3. **Manual**: @CacheEvict annotation

---

## Summary

In this part, you learned:

1. **Repository Layer**: Database access with JpaRepository
2. **Service Layer**: Business logic and transaction management
3. **DTOs**: Data transfer between layers
4. **Transactions**: Ensuring data consistency
5. **Caching**: Improving performance

### Key Takeaways

- Repositories provide CRUD operations automatically
- Services contain business logic and coordinate operations
- DTOs prevent circular references and control data exposure
- @Transactional ensures all-or-nothing operations
- Caching reduces database load significantly

---

## Next Steps

In **Part 5**, we'll explore:
- REST Controllers and API endpoints
- HTTP methods (GET, POST, PUT, DELETE)
- Request/Response handling
- API testing with Postman

Continue to: [TUTORIAL_PART_5_CONTROLLERS_API.md](./TUTORIAL_PART_5_CONTROLLERS_API.md)
