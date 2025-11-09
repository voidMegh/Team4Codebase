# Quick Reference Guide

## 🚀 Quick Commands

### Start Application
```bash
# Using Maven Wrapper
./mvnw spring-boot:run

# Using JAR
java -jar target/btlab-0.0.1-SNAPSHOT.jar
```

### Start MySQL (Docker)
```bash
docker run --name btlab-mysql \
  -e MYSQL_ROOT_PASSWORD=yourpassword \
  -e MYSQL_DATABASE=btlab_testing \
  -p 3306:3306 -d mysql:8.0
```

### Build Project
```bash
./mvnw clean install
./mvnw clean package  # Create JAR
```

---

## 📡 API Endpoints Cheat Sheet

### Products
```http
GET    /api/products              # List all
GET    /api/products/{id}         # Get details
POST   /api/products              # Create
PUT    /api/products/{id}         # Update
DELETE /api/products/{id}         # Delete
PATCH  /api/products/{id}/status  # Change status
```

### Term Profiles
```http
POST   /api/products/{id}/term-profiles     # Add
GET    /api/products/{id}/term-profiles     # List
PUT    /api/products/{id}/term-profiles     # Update
DELETE /api/products/{id}/term-profiles     # Delete
```

### Rates
```http
POST   /api/products/{id}/rates   # Add
GET    /api/products/{id}/rates   # List
PUT    /api/rates/{id}            # Update
DELETE /api/rates/{id}            # Delete
```

### Business Rules
```http
POST   /api/products/{id}/rules   # Add
GET    /api/products/{id}/rules   # List
PUT    /api/rules/{id}            # Update
DELETE /api/rules/{id}            # Delete
```

### Roles
```http
GET    /api/roles                 # List all
GET    /api/roles/active          # List active
GET    /api/roles/{id}            # Get one
POST   /api/roles                 # Create
PUT    /api/roles/{id}            # Update
DELETE /api/roles/{id}            # Delete
```

---

## 🔧 Common Annotations

### Class-Level
```java
@Entity                    // JPA entity (database table)
@Table(name = "product")   // Specify table name
@RestController            // REST API controller
@Service                   // Service layer component
@Repository                // Data access layer
@Configuration             // Configuration class
@SpringBootApplication     // Main application class
```

### Field-Level
```java
@Id                        // Primary key
@GeneratedValue            // Auto-generate ID
@Column                    // Column mapping
@Enumerated                // Enum field
@OneToMany                 // One-to-many relationship
@ManyToOne                 // Many-to-one relationship
@JoinColumn                // Foreign key column
@JsonIgnore                // Exclude from JSON
@Autowired                 // Dependency injection
```

### Method-Level
```java
@GetMapping                // HTTP GET
@PostMapping               // HTTP POST
@PutMapping                // HTTP PUT
@DeleteMapping             // HTTP DELETE
@PatchMapping              // HTTP PATCH
@RequestMapping            // Base URL mapping
@Transactional             // Database transaction
@Cacheable                 // Cache result
@CacheEvict                // Clear cache
```

### Parameter-Level
```java
@PathVariable              // URL path parameter
@RequestParam              // Query string parameter
@RequestBody               // Request body (JSON)
@Valid                     // Enable validation
```

---

## 📊 Database Quick Reference

### Entity Relationships
```
Product 1 ──→ N ProductTermProfile
Product 1 ──→ N RateMatrix
Product 1 ──→ N BusinessRule
Product 1 ──→ N ProductAuditLog
BusinessRule N ──→ 1 BusinessRuleType
```

### Enums
```java
// Product.Status
ACTIVE, INACTIVE, SUSPENDED, DRAFT

// Product.Currency
INR, JPY, KWD

// RateMatrix.CustomerType
RETAIL, CORPORATE

// ProductTermProfile.CompoundingFrequency
DAILY, MONTHLY, QUARTERLY, YEARLY
```

---

## 🔍 JpaRepository Methods

### Basic CRUD
```java
save(entity)              // Insert or update
findById(id)              // Find by ID
findAll()                 // Find all
deleteById(id)            // Delete by ID
existsById(id)            // Check if exists
count()                   // Count all
```

### Custom Queries (Method Naming)
```java
findByProductCode(code)              // WHERE product_code = ?
findByStatus(status)                 // WHERE status = ?
findByStatusAndCurrency(s, c)        // WHERE status = ? AND currency = ?
findByCreatedAtBefore(date)          // WHERE created_at < ?
findByProductNameContaining(keyword) // WHERE product_name LIKE %?%
countByStatus(status)                // SELECT COUNT(*) WHERE status = ?
existsByProductCode(code)            // SELECT COUNT(*) > 0 WHERE...
```

---

## 🎯 Common Patterns

### Create Entity
```java
@PostMapping
public ResponseEntity<Product> create(@RequestBody ProductRequestDTO dto) {
    Product entity = new Product();
    entity.setProductCode(dto.getProductCode());
    entity.setProductName(dto.getProductName());
    // ... set other fields
    
    Product saved = repository.save(entity);
    return ResponseEntity.ok(saved);
}
```

### Update Entity
```java
@PutMapping("/{id}")
public ResponseEntity<Product> update(@PathVariable Long id, 
                                      @RequestBody ProductRequestDTO dto) {
    return repository.findById(id)
        .map(entity -> {
            entity.setProductName(dto.getProductName());
            // ... update other fields
            Product updated = repository.save(entity);
            return ResponseEntity.ok(updated);
        })
        .orElse(ResponseEntity.notFound().build());
}
```

### Delete Entity
```java
@DeleteMapping("/{id}")
public ResponseEntity<Void> delete(@PathVariable Long id) {
    if (repository.existsById(id)) {
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
    return ResponseEntity.notFound().build();
}
```

### Entity to DTO
```java
private ProductDTO toDTO(Product entity) {
    ProductDTO dto = new ProductDTO();
    dto.setId(entity.getId());
    dto.setProductCode(entity.getProductCode());
    dto.setProductName(entity.getProductName());
    return dto;
}
```

### Stream Mapping
```java
List<ProductDTO> dtos = repository.findAll().stream()
    .map(this::toDTO)
    .collect(Collectors.toList());
```

---

## ⚙️ Configuration Properties

### Database
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/btlab_testing
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
```

### JPA/Hibernate
```properties
spring.jpa.hibernate.ddl-auto=create     # create, update, validate, none
spring.jpa.show-sql=true                 # Show SQL in console
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
```

### Server
```properties
server.port=8080
spring.application.name=btlab
```

### Logging
```properties
logging.level.root=INFO
logging.level.edu.manipal.btlab=DEBUG
logging.level.org.hibernate.SQL=DEBUG
```

---

## 🧪 Testing with cURL

### Get All Products
```bash
curl http://localhost:8080/api/products
```

### Get Product by ID
```bash
curl http://localhost:8080/api/products/1
```

### Create Product
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "productCode": "SAV001",
    "productName": "Savings Account",
    "description": "Regular savings",
    "currency": "INR"
  }'
```

### Update Product
```bash
curl -X PUT http://localhost:8080/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "productCode": "SAV001",
    "productName": "Premium Savings",
    "description": "Updated description",
    "currency": "INR",
    "status": "ACTIVE"
  }'
```

### Delete Product
```bash
curl -X DELETE http://localhost:8080/api/products/1
```

### Change Status
```bash
curl -X PATCH "http://localhost:8080/api/products/1/status?status=SUSPENDED"
```

---

## 🐛 Troubleshooting Quick Fixes

### Port Already in Use
```bash
# Find and kill process
lsof -ti:8080 | xargs kill -9

# Or change port
# In application.properties: server.port=8081
```

### MySQL Connection Failed
```bash
# Check MySQL is running
docker ps

# Restart MySQL
docker restart btlab-mysql

# Check credentials in application.properties
```

### Tables Not Created
```properties
# In application.properties
spring.jpa.hibernate.ddl-auto=create
```

### CORS Error
```java
@CrossOrigin(origins = "http://localhost:3000")
public class YourController {
```

### Circular Reference Error
```java
@ManyToOne
@JoinColumn(name = "product_id")
@JsonIgnore  // Add this
private Product product;
```

---

## 📦 Maven Commands

```bash
./mvnw clean                    # Clean build directory
./mvnw compile                  # Compile source code
./mvnw test                     # Run tests
./mvnw package                  # Create JAR file
./mvnw install                  # Install to local repository
./mvnw spring-boot:run          # Run application
./mvnw clean install -DskipTests # Build without tests
```

---

## 🔐 Security Best Practices

### Don't Hardcode Passwords
```properties
# BAD
spring.datasource.password=mypassword

# GOOD
spring.datasource.password=${DB_PASSWORD:default}
```

### Use Environment Variables
```bash
export DB_PASSWORD=secretpassword
java -jar app.jar
```

### Production Settings
```properties
# Change DDL auto
spring.jpa.hibernate.ddl-auto=validate

# Disable SQL logging
spring.jpa.show-sql=false

# Enable SSL
spring.datasource.url=jdbc:mysql://localhost:3306/db?useSSL=true
```

---

## 📈 Performance Tips

### Enable Caching
```java
@Cacheable(value = "products")
public List<Product> getAllProducts() {
    return repository.findAll();
}

@CacheEvict(value = "products", allEntries = true)
public Product createProduct(Product product) {
    return repository.save(product);
}
```

### Use Pagination
```java
public Page<Product> getProducts(Pageable pageable) {
    return repository.findAll(pageable);
}

// Call with: ?page=0&size=20
```

### Optimize Queries
```java
// Use @Query for complex queries
@Query("SELECT p FROM Product p WHERE p.status = :status")
List<Product> findActiveProducts(@Param("status") String status);
```

---

## 🎓 Key Concepts Summary

### Layered Architecture
```
Request → Controller → Service → Repository → Database
Response ← Controller ← Service ← Repository ← Database
```

### Dependency Injection
```java
@Autowired  // Spring injects implementation
private ProductRepository repository;
```

### Transaction Management
```java
@Transactional  // All-or-nothing operation
public void complexOperation() {
    // Multiple database operations
    // If any fails, all rollback
}
```

### DTO Pattern
```
Entity (Database) ↔ Service ↔ DTO (API) ↔ Client
```

---

## 📞 Health Check Endpoints

```bash
# Application health
curl http://localhost:8080/actuator/health

# Application info
curl http://localhost:8080/actuator/info

# Metrics
curl http://localhost:8080/actuator/metrics
```

---

## 🎯 HTTP Status Codes

| Code | Meaning | When to Use |
|------|---------|-------------|
| 200 | OK | Successful GET, PUT, PATCH |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Invalid input data |
| 404 | Not Found | Resource doesn't exist |
| 500 | Internal Server Error | Server-side error |

---

## 💡 Pro Tips

1. **Always use DTOs** - Never expose entities directly
2. **Use @Transactional** - For methods that modify data
3. **Cache wisely** - Cache read-heavy, rarely-changed data
4. **Validate input** - Use @Valid and validation annotations
5. **Handle exceptions** - Use @ControllerAdvice for global handling
6. **Use environment variables** - For sensitive configuration
7. **Write tests** - Unit and integration tests
8. **Document APIs** - Use Swagger/OpenAPI
9. **Monitor performance** - Use Spring Actuator
10. **Follow REST conventions** - Use proper HTTP methods and status codes

---

**Quick Reference Last Updated: November 9, 2024**

For detailed explanations, see the full tutorial parts 1-6.
