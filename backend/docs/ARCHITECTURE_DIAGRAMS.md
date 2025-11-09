# Architecture Diagrams & Visual Guide

## Visual Reference for Product & Pricing Module

---

## 🏗️ System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│  (Web Browser, Mobile App, Postman, External Systems)       │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/REST
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Controller Layer                          │
│  @RestController - Handle HTTP Requests/Responses           │
│  - ProductController                                         │
│  - RoleController                                            │
│  - TransactionTypeController                                 │
│  - BalanceTypeController                                     │
└────────────────────────┬────────────────────────────────────┘
                         │ Method Calls
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                     Service Layer                            │
│  @Service - Business Logic & Orchestration                  │
│  - ServiceLyrImpl                                            │
│  - Transaction Management                                    │
│  - Caching                                                   │
└────────────────────────┬────────────────────────────────────┘
                         │ Method Calls
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   Repository Layer                           │
│  @Repository - Data Access                                   │
│  - ProductRepository                                         │
│  - RoleRepository                                            │
│  - ProductTermProfileRepository                              │
│  - RateMatrixRepository                                      │
│  - BusinessRuleRepository                                    │
└────────────────────────┬────────────────────────────────────┘
                         │ JPA/Hibernate
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Database Layer                            │
│  MySQL 8.0 - Persistent Storage                             │
│  - product, role, rate_matrix, business_rule, etc.          │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Request Flow

### Example: Get Product Details

```
1. Client Request
   GET /api/products/1
        │
        ▼
2. ProductController
   @GetMapping("/{id}")
   getProductDetails(Long id)
        │
        ▼
3. ServiceLyrImpl
   Check Cache → Cache Miss
        │
        ▼
4. ProductRepository
   findById(1)
        │
        ▼
5. Hibernate/JPA
   SELECT * FROM product WHERE id = 1
   SELECT * FROM product_term_profile WHERE product_id = 1
   SELECT * FROM rate_matrix WHERE product_id = 1
   SELECT * FROM business_rule WHERE product_id = 1
        │
        ▼
6. MySQL Database
   Returns Product + Related Data
        │
        ▼
7. ServiceLyrImpl
   Convert Entity → DTO
   Store in Cache
        │
        ▼
8. ProductController
   Return ProductDetailsDTO
        │
        ▼
9. Spring Framework
   Convert DTO → JSON
        │
        ▼
10. Client Response
    {
      "id": 1,
      "productCode": "SAV001",
      "productName": "Savings Account",
      ...
    }
```

---

## 🗄️ Database Schema

### Entity Relationship Diagram

```
┌──────────────────────┐
│      Product         │
├──────────────────────┤
│ id (PK)              │
│ product_code (UK)    │
│ product_name         │
│ description          │
│ status               │
│ currency             │
│ created_at           │
│ updated_at           │
└──────────┬───────────┘
           │
           │ 1:N
           │
    ┌──────┴──────┬──────────────┬──────────────┐
    │             │              │              │
    ▼             ▼              ▼              ▼
┌────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│ Term   │  │   Rate   │  │ Business │  │  Audit   │
│Profile │  │  Matrix  │  │   Rule   │  │   Log    │
└────────┘  └──────────┘  └────┬─────┘  └──────────┘
                                │
                                │ N:1
                                ▼
                          ┌──────────┐
                          │   Rule   │
                          │   Type   │
                          └──────────┘

┌──────────────────────┐
│        Role          │
├──────────────────────┤
│ id (PK)              │
│ role_code (UK)       │
│ role_name            │
│ description          │
│ is_active            │
│ created_at           │
│ updated_at           │
└──────────────────────┘

┌──────────────────────┐     ┌──────────────────────┐
│  TransactionType     │     │    BalanceType       │
├──────────────────────┤     ├──────────────────────┤
│ id (PK)              │     │ id (PK)              │
│ type_code (UK)       │     │ type_code (UK)       │
│ type_name            │     │ type_name            │
│ description          │     │ description          │
└──────────┬───────────┘     └───────┬──────────────┘
           │                         │
           │         N:N             │
           └────────┬────────────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │    Relationship       │
        ├───────────────────────┤
        │ id (PK)               │
        │ relationship_code(UK) │
        │ relationship_name     │
        │ description           │
        └───────────────────────┘
                    │
                    │ 1:N
                    ▼
        ┌───────────────────────┐
        │ TransactionBalance    │
        │    Relationship       │
        ├───────────────────────┤
        │ id (PK)               │
        │ relationship_id (FK)  │
        │ transaction_type_id   │
        │ balance_type_id       │
        │ impact_type           │
        └───────────────────────┘
```

---

## 🔀 Data Flow Patterns

### Pattern 1: Create Product

```
Client
  │
  │ POST /api/products
  │ Body: ProductRequestDTO
  ▼
ProductController
  │
  │ Convert DTO → Entity
  │ Set default status = DRAFT
  ▼
ServiceLyrImpl
  │
  │ @Transactional
  │ @CacheEvict("products")
  ▼
ProductRepository.save()
  │
  ▼
Hibernate
  │
  │ INSERT INTO product (...)
  ▼
MySQL
  │
  │ Returns saved entity with ID
  ▼
ServiceLyrImpl
  │
  │ Create audit log
  │ Save audit log
  │ Clear cache
  ▼
ProductController
  │
  │ Return Product entity
  ▼
Client
  │
  │ Response: Product JSON
```

### Pattern 2: Update Product with Caching

```
Client
  │
  │ PUT /api/products/1
  │ Body: ProductRequestDTO
  ▼
ProductController
  │
  ▼
ServiceLyrImpl
  │
  │ @Transactional
  │ @CacheEvict("products", "productDetails")
  ▼
ProductRepository.findById(1)
  │
  ▼
Hibernate → MySQL
  │
  │ SELECT * FROM product WHERE id = 1
  ▼
ServiceLyrImpl
  │
  │ Update entity fields
  │ Save entity
  │ Create audit log
  │ Clear both caches
  ▼
ProductController
  │
  ▼
Client
  │
  │ Response: Updated Product JSON
```

---

## 🎯 Component Interaction

### Spring Boot Component Lifecycle

```
┌─────────────────────────────────────────────────────────┐
│                   Application Start                      │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│         SpringApplication.run()                          │
│  - Load application.properties                           │
│  - Scan for components (@Component, @Service, etc.)      │
│  - Create ApplicationContext                             │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│         Component Scanning                               │
│  Find all classes with:                                  │
│  - @RestController                                       │
│  - @Service                                              │
│  - @Repository                                           │
│  - @Configuration                                        │
│  - @Component                                            │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│         Bean Creation                                    │
│  1. Create repository beans                              │
│  2. Create service beans                                 │
│  3. Create controller beans                              │
│  4. Create configuration beans                           │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│         Dependency Injection                             │
│  Inject dependencies using @Autowired:                   │
│  - Controllers get Services                              │
│  - Services get Repositories                             │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│         Database Initialization                          │
│  - Connect to MySQL                                      │
│  - Create/Update tables (if ddl-auto=create)            │
│  - Run DataInitializer                                   │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│         Web Server Start                                 │
│  - Start Tomcat on port 8080                            │
│  - Register REST endpoints                               │
│  - Application ready for requests                        │
└─────────────────────────────────────────────────────────┘
```

---

## 🔐 Security Flow (Future Enhancement)

### With Spring Security

```
Client Request
      │
      ▼
┌─────────────────┐
│ Security Filter │
│     Chain       │
└────────┬────────┘
         │
         ▼
    Authenticated?
         │
    ┌────┴────┐
    │         │
   Yes       No
    │         │
    │         ▼
    │    Return 401
    │   Unauthorized
    │
    ▼
Authorized for
this endpoint?
    │
┌───┴───┐
│       │
Yes    No
│       │
│       ▼
│   Return 403
│   Forbidden
│
▼
Controller
    │
    ▼
Process Request
```

---

## 📊 Caching Strategy

### Cache Hierarchy

```
┌─────────────────────────────────────────────────────────┐
│                   Client Request                         │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│              Controller Layer                            │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│              Service Layer                               │
│              @Cacheable Check                            │
└────────────────────────┬────────────────────────────────┘
                         │
                    ┌────┴────┐
                    │         │
              Cache Hit   Cache Miss
                    │         │
                    │         ▼
                    │    ┌─────────────┐
                    │    │ Repository  │
                    │    └──────┬──────┘
                    │           │
                    │           ▼
                    │    ┌─────────────┐
                    │    │  Database   │
                    │    └──────┬──────┘
                    │           │
                    │           ▼
                    │    ┌─────────────┐
                    │    │ Store in    │
                    │    │   Cache     │
                    │    └──────┬──────┘
                    │           │
                    └───────────┘
                         │
                         ▼
                  Return Result
```

### Cache Eviction Flow

```
Modify Operation
(Create/Update/Delete)
        │
        ▼
@CacheEvict Annotation
        │
        ▼
Clear Specified Caches
        │
        ├─→ Clear "products" cache
        ├─→ Clear "productDetails" cache
        └─→ Clear other related caches
        │
        ▼
Next Read Operation
        │
        ▼
Cache Miss → Fetch Fresh Data
```

---

## 🔄 Transaction Management

### Transaction Boundary

```
@Transactional Method Start
        │
        ▼
┌───────────────────┐
│ Begin Transaction │
└────────┬──────────┘
         │
         ▼
┌───────────────────┐
│ Execute Business  │
│      Logic        │
│  - Save Product   │
│  - Save Audit Log │
│  - Update Related │
└────────┬──────────┘
         │
    ┌────┴────┐
    │         │
Success   Exception
    │         │
    │         ▼
    │    ┌─────────┐
    │    │Rollback │
    │    │  All    │
    │    │Changes  │
    │    └─────────┘
    │
    ▼
┌─────────┐
│ Commit  │
│  All    │
│Changes  │
└─────────┘
```

---

## 🎨 DTO Conversion Flow

### Entity to DTO Transformation

```
Database Entity
     │
     │ Product
     │ - id: 1
     │ - productCode: "SAV001"
     │ - productName: "Savings"
     │ - termProfiles: List<ProductTermProfile>
     │ - rateMatrices: List<RateMatrix>
     │ - businessRules: List<BusinessRule>
     │
     ▼
Service Layer
     │
     │ Convert to DTO
     │ - Map basic fields
     │ - Map nested entities to nested DTOs
     │ - Exclude @JsonIgnore fields
     │
     ▼
ProductDetailsDTO
     │
     │ - id: 1
     │ - productCode: "SAV001"
     │ - productName: "Savings"
     │ - termProfiles: List<ProductTermProfileDTO>
     │ - rateMatrices: List<RateMatrixDTO>
     │ - businessRules: List<BusinessRuleDTO>
     │
     ▼
Controller Layer
     │
     │ Return DTO
     │
     ▼
Spring Framework
     │
     │ Jackson JSON Conversion
     │
     ▼
JSON Response
{
  "id": 1,
  "productCode": "SAV001",
  "productName": "Savings",
  "termProfiles": [...],
  "rateMatrices": [...],
  "businessRules": [...]
}
```

---

## 🌐 REST API Design

### Resource Hierarchy

```
/api
 │
 ├─ /products
 │   │
 │   ├─ GET    /              → List all products
 │   ├─ POST   /              → Create product
 │   ├─ GET    /{id}          → Get product details
 │   ├─ PUT    /{id}          → Update product
 │   ├─ DELETE /{id}          → Delete product
 │   ├─ PATCH  /{id}/status   → Change status
 │   │
 │   ├─ /term-profiles
 │   │   ├─ POST   /{productId}/term-profiles
 │   │   ├─ GET    /{productId}/term-profiles
 │   │   ├─ PUT    /{productId}/term-profiles
 │   │   └─ DELETE /{productId}/term-profiles
 │   │
 │   ├─ /rates
 │   │   ├─ POST   /{productId}/rates
 │   │   ├─ GET    /{productId}/rates
 │   │   ├─ PUT    /rates/{rateId}
 │   │   └─ DELETE /rates/{rateId}
 │   │
 │   └─ /rules
 │       ├─ POST   /{productId}/rules
 │       ├─ GET    /{productId}/rules
 │       ├─ PUT    /rules/{ruleId}
 │       └─ DELETE /rules/{ruleId}
 │
 ├─ /roles
 │   ├─ GET    /              → List all roles
 │   ├─ GET    /active        → List active roles
 │   ├─ POST   /              → Create role
 │   ├─ PUT    /{id}          → Update role
 │   └─ DELETE /{id}          → Delete role
 │
 ├─ /transaction-types
 ├─ /balance-types
 ├─ /relationships
 └─ /customer-communications
```

---

## 🔍 Dependency Injection Graph

```
┌─────────────────────┐
│ ProductController   │
└──────────┬──────────┘
           │ @Autowired
           ▼
┌─────────────────────┐
│  ServiceLyrImpl     │
└──────────┬──────────┘
           │ @Autowired
           ├─────────────────────────────┐
           │                             │
           ▼                             ▼
┌──────────────────┐        ┌──────────────────────┐
│ProductRepository │        │ProductAuditLog       │
└──────────────────┘        │Repository            │
                            └──────────────────────┘
           │
           ├─────────────────────────────┐
           │                             │
           ▼                             ▼
┌──────────────────┐        ┌──────────────────────┐
│ProductTermProfile│        │RateMatrixRepository  │
│Repository        │        └──────────────────────┘
└──────────────────┘
           │
           ▼
┌──────────────────┐
│BusinessRule      │
│Repository        │
└──────────────────┘
```

---

## 📈 Performance Optimization

### Query Optimization

```
Without Optimization:
    GET /api/products/1
         │
         ▼
    SELECT * FROM product WHERE id = 1          (1 query)
    SELECT * FROM product_term_profile WHERE... (1 query)
    SELECT * FROM rate_matrix WHERE...          (1 query)
    SELECT * FROM business_rule WHERE...        (1 query)
    ───────────────────────────────────────
    Total: 4 queries (N+1 problem)

With Caching:
    First Request:  4 queries + store in cache
    Next Requests:  0 queries (cache hit)
    ───────────────────────────────────────
    Performance: 100x faster for cached data
```

---

## Summary

These diagrams illustrate:

1. **System Architecture** - Overall structure
2. **Request Flow** - How requests are processed
3. **Database Schema** - Data relationships
4. **Component Interaction** - How parts work together
5. **Caching Strategy** - Performance optimization
6. **Transaction Management** - Data consistency
7. **DTO Conversion** - Data transformation
8. **REST API Design** - Endpoint organization
9. **Dependency Injection** - Component wiring
10. **Performance** - Optimization strategies

Use these diagrams as visual references while studying the tutorial parts!

---

**Last Updated: November 9, 2024**
