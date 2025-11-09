# Complete Tutorial: Product & Pricing Module - Part 5

## REST Controllers & API Endpoints

### Table of Contents
- [REST API Basics](#rest-api-basics)
- [Controller Annotations](#controller-annotations)
- [HTTP Methods](#http-methods)
- [ProductController Deep Dive](#productcontroller-deep-dive)
- [RoleController Deep Dive](#rolecontroller-deep-dive)
- [Complete API Reference](#complete-api-reference)

---

## REST API Basics

### What is REST?

**REST** (Representational State Transfer) is an architectural style for building web services.

**Key Principles:**
1. **Resources**: Everything is a resource (Product, Role, etc.)
2. **URIs**: Each resource has a unique identifier (URL)
3. **HTTP Methods**: Standard operations (GET, POST, PUT, DELETE)
4. **Stateless**: Each request is independent
5. **JSON**: Data format for request/response

### REST Example

```
Resource: Product with ID 1

GET    /api/products/1     → Get product details
POST   /api/products       → Create new product
PUT    /api/products/1     → Update product
DELETE /api/products/1     → Delete product
```

---

## Controller Annotations

### @RestController

```java
@RestController
@RequestMapping("/api/products")
public class ProductController {
    // Methods...
}
```

**@RestController** combines:
- **@Controller**: Marks class as Spring MVC controller
- **@ResponseBody**: Automatically converts return values to JSON

**@RequestMapping("/api/products")**
- Base URL for all endpoints in this controller
- All methods inherit this prefix

### Method-Level Annotations

**@GetMapping** (Read data)
```java
@GetMapping
public List<ProductSummaryDTO> getAllProducts() {
    // GET /api/products
}

@GetMapping("/{id}")
public ProductDetailsDTO getProductDetails(@PathVariable Long id) {
    // GET /api/products/123
}
```

**@PostMapping** (Create data)
```java
@PostMapping
public ResponseEntity<Product> createProduct(@RequestBody ProductRequestDTO request) {
    // POST /api/products
}
```

**@PutMapping** (Update data)
```java
@PutMapping("/{id}")
public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody ProductRequestDTO request) {
    // PUT /api/products/123
}
```

**@DeleteMapping** (Delete data)
```java
@DeleteMapping("/{id}")
public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
    // DELETE /api/products/123
}
```

**@PatchMapping** (Partial update)
```java
@PatchMapping("/{id}/status")
public ResponseEntity<Product> changeStatus(@PathVariable Long id, @RequestParam Status status) {
    // PATCH /api/products/123/status?status=ACTIVE
}
```

### Parameter Annotations

**@PathVariable** (From URL path)
```java
@GetMapping("/{id}")
public ProductDetailsDTO getProduct(@PathVariable Long id) {
    // URL: /api/products/123
    // id = 123
}
```

**@RequestParam** (From query string)
```java
@GetMapping
public List<RateMatrixDTO> getRates(@RequestParam(required = false) String customerType) {
    // URL: /api/products/1/rates?customerType=RETAIL
    // customerType = "RETAIL"
}
```

**@RequestBody** (From request body)
```java
@PostMapping
public ResponseEntity<Product> createProduct(@RequestBody ProductRequestDTO request) {
    // Request body (JSON):
    // {
    //   "productCode": "SAV001",
    //   "productName": "Savings Account"
    // }
}
```

### CORS Configuration

```java
@CrossOrigin(origins = "http://localhost:3000")
```
- Allows requests from frontend running on port 3000
- Required for web applications
- Prevents CORS (Cross-Origin Resource Sharing) errors

---

## HTTP Methods

### GET - Retrieve Data

**Characteristics:**
- Read-only operation
- No request body
- Cacheable
- Idempotent (multiple calls = same result)

**Example:**
```http
GET /api/products/1 HTTP/1.1
Host: localhost:8080
```

**Response:**
```json
{
  "id": 1,
  "productCode": "SAV001",
  "productName": "Savings Account",
  "status": "ACTIVE"
}
```

### POST - Create Data

**Characteristics:**
- Creates new resource
- Has request body
- Not idempotent (multiple calls = multiple resources)
- Returns created resource

**Example:**
```http
POST /api/products HTTP/1.1
Host: localhost:8080
Content-Type: application/json

{
  "productCode": "SAV002",
  "productName": "Premium Savings",
  "description": "High interest savings account",
  "currency": "INR"
}
```

**Response:**
```json
{
  "id": 2,
  "productCode": "SAV002",
  "productName": "Premium Savings",
  "status": "DRAFT",
  "createdAt": "2024-11-09T12:00:00"
}
```

### PUT - Update Data

**Characteristics:**
- Updates existing resource
- Has request body
- Idempotent (multiple calls = same result)
- Replaces entire resource

**Example:**
```http
PUT /api/products/2 HTTP/1.1
Host: localhost:8080
Content-Type: application/json

{
  "productCode": "SAV002",
  "productName": "Premium Savings Plus",
  "description": "Updated description",
  "currency": "INR",
  "status": "ACTIVE"
}
```

### DELETE - Remove Data

**Characteristics:**
- Deletes resource
- No request body
- Idempotent
- Returns 204 No Content or 404 Not Found

**Example:**
```http
DELETE /api/products/2 HTTP/1.1
Host: localhost:8080
```

**Response:**
```http
HTTP/1.1 204 No Content
```

### PATCH - Partial Update

**Characteristics:**
- Updates specific fields
- Has request body (only changed fields)
- Idempotent
- More efficient than PUT

**Example:**
```http
PATCH /api/products/1/status?status=SUSPENDED HTTP/1.1
Host: localhost:8080
```

---

## ProductController Deep Dive

### Complete Controller Code

```java
@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {
    @Autowired
    private ServiceLyrImpl Service;

    @Autowired
    private BusinessRuleTypeRepository ruleTypeRepository;

    // Product Management Endpoints
    // Term Profile Management Endpoints
    // Rate Matrix Management Endpoints
    // Business Rule Management Endpoints
}
```

### Product Management Endpoints

#### 1. Get All Products

```java
@GetMapping
public List<ProductSummaryDTO> getAllProducts() {
    return Service.getAllProducts();
}
```

**API Call:**
```http
GET /api/products
```

**Response:**
```json
[
  {
    "id": 1,
    "productCode": "SAV001",
    "productName": "Savings Account",
    "status": "ACTIVE"
  },
  {
    "id": 2,
    "productCode": "FD001",
    "productName": "Fixed Deposit",
    "status": "ACTIVE"
  }
]
```

**Use Case:** Populate dropdown lists, show product catalog

#### 2. Get Product Details

```java
@GetMapping("/{id}")
public ProductDetailsDTO getProductDetails(@PathVariable Long id) {
    return Service.getProductDetails(id);
}
```

**API Call:**
```http
GET /api/products/1
```

**Response:**
```json
{
  "id": 1,
  "productCode": "SAV001",
  "productName": "Savings Account",
  "description": "Regular savings account with competitive interest rates",
  "status": "ACTIVE",
  "currency": "INR",
  "createdAt": "2024-11-01T10:00:00",
  "updatedAt": "2024-11-09T12:00:00",
  "termProfiles": [
    {
      "id": 1,
      "minTermDays": 30,
      "maxTermDays": 90,
      "minAmount": 1000.00,
      "maxAmount": 100000.00,
      "compoundingFrequency": "MONTHLY"
    }
  ],
  "rateMatrices": [
    {
      "id": 1,
      "customerType": "RETAIL",
      "termFromDays": 30,
      "termToDays": 90,
      "interestRate": 6.50,
      "effectiveFrom": "2024-01-01",
      "effectiveTo": null
    }
  ],
  "businessRules": []
}
```

**Use Case:** Product detail page, editing product

#### 3. Create Product

```java
@PostMapping
public ResponseEntity<Product> createProduct(@RequestBody ProductRequestDTO request) {
    Product product = new Product();
    product.setProductCode(request.getProductCode());
    product.setProductName(request.getProductName());
    product.setDescription(request.getDescription());
    product.setCurrency(Product.Currency.valueOf(request.getCurrency()));
    product.setStatus(Status.DRAFT);
    product.setCreatedAt(LocalDateTime.now());
    product.setUpdatedAt(LocalDateTime.now());

    String createdBy = "admin@example.com";

    Product createdProduct = Service.createProduct(product, createdBy);
    return ResponseEntity.ok(createdProduct);
}
```

**API Call:**
```http
POST /api/products
Content-Type: application/json

{
  "productCode": "LOAN001",
  "productName": "Personal Loan",
  "description": "Unsecured personal loan",
  "currency": "INR"
}
```

**Response:**
```json
{
  "id": 3,
  "productCode": "LOAN001",
  "productName": "Personal Loan",
  "description": "Unsecured personal loan",
  "status": "DRAFT",
  "currency": "INR",
  "createdAt": "2024-11-09T12:30:00",
  "updatedAt": "2024-11-09T12:30:00"
}
```

**Use Case:** Admin creates new financial product

#### 4. Update Product

```java
@PutMapping("/{id}")
public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody ProductRequestDTO request) {
    Product updated = new Product();
    updated.setProductCode(request.getProductCode());
    updated.setProductName(request.getProductName());
    updated.setDescription(request.getDescription());
    updated.setCurrency(Product.Currency.valueOf(request.getCurrency()));
    
    if (request.getStatus() != null && !request.getStatus().isEmpty()) {
        updated.setStatus(Product.Status.valueOf(request.getStatus()));
    }
    
    updated.setUpdatedAt(LocalDateTime.now());

    String updatedBy = "admin@example.com";

    Product result = Service.updateProduct(id, updated, updatedBy);
    return ResponseEntity.ok(result);
}
```

**API Call:**
```http
PUT /api/products/3
Content-Type: application/json

{
  "productCode": "LOAN001",
  "productName": "Personal Loan Premium",
  "description": "Premium personal loan with lower rates",
  "currency": "INR",
  "status": "ACTIVE"
}
```

**Use Case:** Admin updates product information

#### 5. Delete Product

```java
@DeleteMapping("/{productId}")
public void deleteProduct(@PathVariable Long productId) {
    String deletedBy = "admin@example.com";
    Service.deleteProduct(productId, deletedBy);
}
```

**API Call:**
```http
DELETE /api/products/3
```

**Response:**
```http
HTTP/1.1 200 OK
```

**Use Case:** Admin removes obsolete product

#### 6. Change Product Status

```java
@PatchMapping("/{productId}/status")
public ResponseEntity<Product> changeStatus(@PathVariable Long productId, @RequestParam Status status) {
    String updatedBy = "admin@example.com";
    Product result = Service.changeStatus(productId, status, updatedBy);
    return ResponseEntity.ok(result);
}
```

**API Call:**
```http
PATCH /api/products/1/status?status=SUSPENDED
```

**Response:**
```json
{
  "id": 1,
  "productCode": "SAV001",
  "status": "SUSPENDED",
  "updatedAt": "2024-11-09T13:00:00"
}
```

**Use Case:** Quickly activate/deactivate/suspend product

### Term Profile Management Endpoints

#### 1. Add Term Profile

```java
@PostMapping("/{productId}/term-profiles")
public ProductTermProfileDTO addTermProfile(@PathVariable Long productId, @RequestBody TermProfileRequestDTO request) {
    return Service.addTermProfile(productId, request);
}
```

**API Call:**
```http
POST /api/products/1/term-profiles
Content-Type: application/json

{
  "minTermDays": 91,
  "maxTermDays": 180,
  "minAmount": 5000.00,
  "maxAmount": 500000.00,
  "compoundingFrequency": "QUARTERLY"
}
```

#### 2. Get Term Profiles

```java
@GetMapping("/{productId}/term-profiles")
public List<ProductTermProfileDTO> getTermProfiles(@PathVariable Long productId) {
    return Service.getTermProfiles(productId);
}
```

**API Call:**
```http
GET /api/products/1/term-profiles
```

### Rate Matrix Management Endpoints

#### 1. Add Rate

```java
@PostMapping("/{productId}/rates")
public RateMatrixDTO addRate(@PathVariable Long productId, @RequestBody RateRequestDTO request) {
    return Service.addRate(productId, request);
}
```

**API Call:**
```http
POST /api/products/1/rates
Content-Type: application/json

{
  "customerType": "CORPORATE",
  "termFromDays": 30,
  "termToDays": 90,
  "interestRate": 7.25,
  "effectiveFrom": "2024-11-01"
}
```

#### 2. Get Rates

```java
@GetMapping("/{productId}/rates")
public List<RateMatrixDTO> getRates(@PathVariable Long productId, @RequestParam(required = false) String customerType) {
    return Service.getRates(productId, customerType);
}
```

**API Call:**
```http
GET /api/products/1/rates?customerType=RETAIL
```

### Business Rule Management Endpoints

#### 1. Add Business Rule

```java
@PostMapping("/{productId}/rules")
public BusinessRuleDTO addRule(@PathVariable Long productId, @RequestBody BusinessRuleRequestDTO request) {
    return Service.addRule(productId, request);
}
```

**API Call:**
```http
POST /api/products/1/rules
Content-Type: application/json

{
  "ruleTypeId": 1,
  "ruleValue": "{\"minAge\": 18, \"maxAge\": 65}",
  "effectiveFrom": "2024-01-01"
}
```

#### 2. Get Business Rules

```java
@GetMapping("/{productId}/rules")
public List<BusinessRuleDTO> getRules(@PathVariable Long productId) {
    return Service.getRules(productId);
}
```

---

## RoleController Deep Dive

### Complete Controller Code

```java
@RestController
@RequestMapping("/api/roles")
@CrossOrigin(origins = "http://localhost:3000")
public class RoleController {

    @Autowired
    private RoleRepository roleRepository;

    @GetMapping
    public List<RoleDTO> getAllRoles() {
        return roleRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RoleDTO> getRoleById(@PathVariable Long id) {
        return roleRepository.findById(id)
            .map(role -> ResponseEntity.ok(convertToDTO(role)))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/active")
    public List<RoleDTO> getActiveRoles() {
        return roleRepository.findByIsActive(true).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    @PostMapping
    public ResponseEntity<RoleDTO> createRole(@RequestBody RoleDTO roleDTO) {
        Role role = new Role();
        role.setRoleCode(roleDTO.getRoleCode());
        role.setRoleName(roleDTO.getRoleName());
        role.setDescription(roleDTO.getDescription());
        role.setIsActive(roleDTO.getIsActive() != null ? roleDTO.getIsActive() : true);
        role.setCreatedAt(LocalDateTime.now());
        role.setUpdatedAt(LocalDateTime.now());

        Role saved = roleRepository.save(role);
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<RoleDTO> updateRole(@PathVariable Long id, @RequestBody RoleDTO roleDTO) {
        return roleRepository.findById(id)
            .map(role -> {
                role.setRoleCode(roleDTO.getRoleCode());
                role.setRoleName(roleDTO.getRoleName());
                role.setDescription(roleDTO.getDescription());
                role.setIsActive(roleDTO.getIsActive());
                role.setUpdatedAt(LocalDateTime.now());
                Role updated = roleRepository.save(role);
                return ResponseEntity.ok(convertToDTO(updated));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRole(@PathVariable Long id) {
        if (roleRepository.existsById(id)) {
            roleRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private RoleDTO convertToDTO(Role role) {
        RoleDTO dto = new RoleDTO();
        dto.setId(role.getId());
        dto.setRoleCode(role.getRoleCode());
        dto.setRoleName(role.getRoleName());
        dto.setDescription(role.getDescription());
        dto.setIsActive(role.getIsActive());
        dto.setCreatedAt(role.getCreatedAt());
        dto.setUpdatedAt(role.getUpdatedAt());
        return dto;
    }
}
```

### Key Differences from ProductController

1. **Direct Repository Access**
   - RoleController uses repository directly
   - ProductController uses service layer
   - Simple CRUD doesn't need service layer

2. **ResponseEntity**
   - Returns `ResponseEntity<RoleDTO>` for better HTTP control
   - Can return different status codes (200, 404, 204)

3. **Optional Handling**
   ```java
   return roleRepository.findById(id)
       .map(role -> ResponseEntity.ok(convertToDTO(role)))
       .orElse(ResponseEntity.notFound().build());
   ```
   - If role found: Return 200 OK with data
   - If not found: Return 404 Not Found

---

## Complete API Reference

### Product APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get product details |
| POST | `/api/products` | Create product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |
| PATCH | `/api/products/{id}/status` | Change status |
| POST | `/api/products/{id}/term-profiles` | Add term profile |
| GET | `/api/products/{id}/term-profiles` | Get term profiles |
| PUT | `/api/products/{id}/term-profiles` | Update term profile |
| DELETE | `/api/products/{id}/term-profiles` | Delete term profile |
| POST | `/api/products/{id}/rates` | Add rate |
| GET | `/api/products/{id}/rates` | Get rates |
| PUT | `/api/rates/{id}` | Update rate |
| DELETE | `/api/rates/{id}` | Delete rate |
| POST | `/api/products/{id}/rules` | Add business rule |
| GET | `/api/products/{id}/rules` | Get business rules |
| PUT | `/api/rules/{id}` | Update business rule |
| DELETE | `/api/rules/{id}` | Delete business rule |
| GET | `/api/products/rule-types` | Get all rule types |

### Role APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/roles` | Get all roles |
| GET | `/api/roles/{id}` | Get role by ID |
| GET | `/api/roles/active` | Get active roles |
| POST | `/api/roles` | Create role |
| PUT | `/api/roles/{id}` | Update role |
| DELETE | `/api/roles/{id}` | Delete role |

### Other APIs

Similar patterns for:
- `/api/transaction-types`
- `/api/balance-types`
- `/api/relationships`
- `/api/customer-communications`
- `/api/reports`

---

## Summary

In this part, you learned:

1. **REST Basics**: Resources, URIs, HTTP methods
2. **Controller Annotations**: @RestController, @GetMapping, @PostMapping, etc.
3. **Parameter Handling**: @PathVariable, @RequestParam, @RequestBody
4. **ProductController**: Complete product management API
5. **RoleController**: Simple CRUD operations
6. **API Reference**: All available endpoints

### Key Takeaways

- Controllers handle HTTP requests and return responses
- @RestController automatically converts objects to JSON
- Use appropriate HTTP methods (GET, POST, PUT, DELETE, PATCH)
- PathVariable for URL parameters, RequestParam for query strings
- ResponseEntity provides fine-grained HTTP response control

---

## Next Steps

In **Part 6**, we'll cover:
- Setting up the development environment
- Running the application
- Testing APIs with Postman
- Common troubleshooting
- Deployment considerations

Continue to: [TUTORIAL_PART_6_RUNNING_TESTING.md](./TUTORIAL_PART_6_RUNNING_TESTING.md)
