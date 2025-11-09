# Complete Tutorial: Product & Pricing Module - Part 6

## Running, Testing & Deployment

### Table of Contents
- [Setting Up MySQL](#setting-up-mysql)
- [Running the Application](#running-the-application)
- [Testing with Postman](#testing-with-postman)
- [Common Issues & Solutions](#common-issues--solutions)
- [Production Considerations](#production-considerations)
- [Advanced Topics](#advanced-topics)

---

## Setting Up MySQL

### Option 1: Install MySQL Locally

**macOS (using Homebrew):**
```bash
# Install MySQL
brew install mysql

# Start MySQL service
brew services start mysql

# Secure installation
mysql_secure_installation
```

**Windows:**
1. Download MySQL Installer from https://dev.mysql.com/downloads/installer/
2. Run installer and follow wizard
3. Choose "Developer Default" setup type
4. Set root password
5. Complete installation

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo mysql_secure_installation
```

### Option 2: Use Docker

```bash
# Pull MySQL image
docker pull mysql:8.0

# Run MySQL container
docker run --name btlab-mysql \
  -e MYSQL_ROOT_PASSWORD=yourpassword \
  -e MYSQL_DATABASE=btlab_testing \
  -p 3306:3306 \
  -d mysql:8.0

# Verify container is running
docker ps

# Access MySQL shell
docker exec -it btlab-mysql mysql -uroot -p
```

### Create Database

```sql
-- Connect to MySQL
mysql -u root -p

-- Create database
CREATE DATABASE btlab_testing;

-- Verify database
SHOW DATABASES;

-- Exit
EXIT;
```

### Update application.properties

Edit `src/main/resources/application.properties`:

```properties
# Update these values to match your setup
spring.datasource.url=jdbc:mysql://localhost:3306/btlab_testing?createDatabaseIfNotExist=true&allowPublicKeyRetrieval=true&useSSL=false
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD_HERE
```

**⚠️ Security Note:** Never commit passwords to Git! Use environment variables:

```properties
spring.datasource.password=${DB_PASSWORD:default_password}
```

Then set environment variable:
```bash
export DB_PASSWORD=your_actual_password
```

---

## Running the Application

### Using IDE (IntelliJ IDEA)

1. **Open Project**
   - File → Open → Select `Team-4` folder
   - Wait for Maven to download dependencies

2. **Configure JDK**
   - File → Project Structure → Project
   - Set SDK to Java 21
   - Click OK

3. **Run Application**
   - Navigate to `BtlabApplication.java`
   - Right-click → Run 'BtlabApplication'
   - Or click green play button in gutter

4. **Check Console Output**
   ```
   Started BtlabApplication in 5.234 seconds (JVM running for 6.123)
   ```

### Using Command Line

**Maven Wrapper (Recommended):**
```bash
# Navigate to project directory
cd /Users/meghp/Desktop/BTLab-PPModule/Team-4

# Clean and build
./mvnw clean install

# Run application
./mvnw spring-boot:run
```

**Maven (if installed globally):**
```bash
mvn clean install
mvn spring-boot:run
```

**Java JAR:**
```bash
# Build JAR
./mvnw clean package

# Run JAR
java -jar target/btlab-0.0.1-SNAPSHOT.jar
```

### Verify Application is Running

**1. Check Console Output**
```
2024-11-09 12:00:00.123  INFO 12345 --- [main] edu.manipal.btlab.BtlabApplication: Started BtlabApplication
2024-11-09 12:00:00.456  INFO 12345 --- [main] o.s.b.w.embedded.tomcat.TomcatWebServer: Tomcat started on port(s): 8080 (http)
```

**2. Access Health Endpoint**
```bash
curl http://localhost:8080/actuator/health
```

Response:
```json
{
  "status": "UP"
}
```

**3. Test API Endpoint**
```bash
curl http://localhost:8080/api/products
```

### Application Startup Sequence

1. **Spring Boot Initialization**
   - Loads application.properties
   - Configures beans
   - Sets up dependency injection

2. **Database Connection**
   - Connects to MySQL
   - Creates/updates tables (ddl-auto=create)
   - Initializes schema

3. **Data Initialization**
   - DataInitializer runs
   - Populates initial data
   - Creates sample products, roles, etc.

4. **Web Server Start**
   - Tomcat starts on port 8080
   - Registers REST endpoints
   - Application ready for requests

---

## Testing with Postman

### Install Postman

Download from: https://www.postman.com/downloads/

### Create Collection

1. Open Postman
2. Click "New" → "Collection"
3. Name: "BTLab Product & Pricing API"

### Test Scenarios

#### Scenario 1: Get All Products

**Request:**
```
GET http://localhost:8080/api/products
```

**Headers:**
```
Content-Type: application/json
```

**Expected Response (200 OK):**
```json
[
  {
    "id": 1,
    "productCode": "SAV001",
    "productName": "Savings Account",
    "status": "ACTIVE"
  }
]
```

#### Scenario 2: Get Product Details

**Request:**
```
GET http://localhost:8080/api/products/1
```

**Expected Response (200 OK):**
```json
{
  "id": 1,
  "productCode": "SAV001",
  "productName": "Savings Account",
  "description": "Regular savings account",
  "status": "ACTIVE",
  "currency": "INR",
  "termProfiles": [...],
  "rateMatrices": [...],
  "businessRules": [...]
}
```

#### Scenario 3: Create Product

**Request:**
```
POST http://localhost:8080/api/products
```

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "productCode": "FD002",
  "productName": "Fixed Deposit 2 Years",
  "description": "2-year fixed deposit with guaranteed returns",
  "currency": "INR"
}
```

**Expected Response (200 OK):**
```json
{
  "id": 5,
  "productCode": "FD002",
  "productName": "Fixed Deposit 2 Years",
  "status": "DRAFT",
  "createdAt": "2024-11-09T12:30:00"
}
```

#### Scenario 4: Update Product

**Request:**
```
PUT http://localhost:8080/api/products/5
```

**Body:**
```json
{
  "productCode": "FD002",
  "productName": "Fixed Deposit 2 Years Premium",
  "description": "Premium 2-year fixed deposit",
  "currency": "INR",
  "status": "ACTIVE"
}
```

#### Scenario 5: Change Product Status

**Request:**
```
PATCH http://localhost:8080/api/products/5/status?status=SUSPENDED
```

#### Scenario 6: Add Term Profile

**Request:**
```
POST http://localhost:8080/api/products/1/term-profiles
```

**Body:**
```json
{
  "minTermDays": 365,
  "maxTermDays": 730,
  "minAmount": 10000.00,
  "maxAmount": 1000000.00,
  "compoundingFrequency": "YEARLY"
}
```

#### Scenario 7: Add Rate Matrix

**Request:**
```
POST http://localhost:8080/api/products/1/rates
```

**Body:**
```json
{
  "customerType": "RETAIL",
  "termFromDays": 365,
  "termToDays": 730,
  "interestRate": 7.50,
  "effectiveFrom": "2024-11-01",
  "effectiveTo": null
}
```

#### Scenario 8: Delete Product

**Request:**
```
DELETE http://localhost:8080/api/products/5
```

**Expected Response (200 OK):**
```
(Empty body)
```

### Testing Roles API

#### Get All Roles
```
GET http://localhost:8080/api/roles
```

#### Get Active Roles
```
GET http://localhost:8080/api/roles/active
```

#### Create Role
```
POST http://localhost:8080/api/roles
Content-Type: application/json

{
  "roleCode": "AUDITOR",
  "roleName": "Auditor",
  "description": "Internal auditor role",
  "isActive": true
}
```

### Postman Collection Export

Save your collection for team sharing:
1. Click "..." next to collection name
2. Export → Collection v2.1
3. Save as `BTLab_API_Collection.json`
4. Share with team

---

## Common Issues & Solutions

### Issue 1: Application Won't Start

**Error:**
```
Error creating bean with name 'dataSource'
```

**Cause:** Cannot connect to MySQL

**Solutions:**
1. Check MySQL is running:
   ```bash
   # macOS/Linux
   sudo systemctl status mysql
   
   # Docker
   docker ps
   ```

2. Verify credentials in application.properties

3. Test MySQL connection:
   ```bash
   mysql -u root -p -h localhost
   ```

4. Check port 3306 is not blocked:
   ```bash
   netstat -an | grep 3306
   ```

### Issue 2: Port 8080 Already in Use

**Error:**
```
Web server failed to start. Port 8080 was already in use.
```

**Solutions:**

**Option 1: Kill process using port 8080**
```bash
# macOS/Linux
lsof -ti:8080 | xargs kill -9

# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

**Option 2: Change application port**
```properties
# application.properties
server.port=8081
```

### Issue 3: Tables Not Created

**Error:**
```
Table 'btlab_testing.product' doesn't exist
```

**Cause:** Hibernate not creating tables

**Solutions:**
1. Check ddl-auto setting:
   ```properties
   spring.jpa.hibernate.ddl-auto=create
   ```

2. Verify database exists:
   ```sql
   SHOW DATABASES;
   ```

3. Check Hibernate dialect:
   ```properties
   spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
   ```

### Issue 4: JSON Serialization Error

**Error:**
```
Could not write JSON: Infinite recursion
```

**Cause:** Circular reference between entities

**Solution:** Ensure @JsonIgnore on child entity references:
```java
@ManyToOne
@JoinColumn(name = "product_id")
@JsonIgnore  // ← This prevents circular reference
private Product product;
```

### Issue 5: 404 Not Found

**Error:**
```
GET /api/products → 404 Not Found
```

**Solutions:**
1. Check application is running
2. Verify URL is correct
3. Check @RequestMapping path:
   ```java
   @RequestMapping("/api/products")  // Must match URL
   ```
4. Ensure controller is in scanned package (edu.manipal.btlab.*)

### Issue 6: 500 Internal Server Error

**Check logs for specific error:**
```bash
# In IDE console or terminal
tail -f logs/spring.log
```

**Common causes:**
- Null pointer exception
- Database constraint violation
- Invalid data type conversion

### Issue 7: CORS Error (Frontend)

**Error in browser console:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:** Add @CrossOrigin:
```java
@RestController
@CrossOrigin(origins = "http://localhost:3000")  // ← Add this
public class ProductController {
```

---

## Production Considerations

### 1. Security

**Change Default Credentials:**
```properties
# Use environment variables
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
```

**Add Spring Security:**
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>
```

**Enable HTTPS:**
```properties
server.ssl.enabled=true
server.ssl.key-store=classpath:keystore.p12
server.ssl.key-store-password=${SSL_PASSWORD}
```

### 2. Database Configuration

**Change DDL Auto:**
```properties
# NEVER use 'create' in production!
spring.jpa.hibernate.ddl-auto=validate
```

**Connection Pooling:**
```properties
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=30000
```

**Enable SSL:**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/btlab?useSSL=true
```

### 3. Logging

**Configure Log Levels:**
```properties
# application-prod.properties
logging.level.root=WARN
logging.level.edu.manipal.btlab=INFO
logging.level.org.springframework.web=INFO
logging.file.name=logs/application.log
```

**Disable SQL Logging:**
```properties
spring.jpa.show-sql=false
```

### 4. Caching

**Production Cache Settings:**
```java
return Caffeine.newBuilder()
    .initialCapacity(500)
    .maximumSize(5000)
    .expireAfterWrite(30, TimeUnit.MINUTES)
    .recordStats();
```

### 5. Monitoring

**Enable Actuator Endpoints:**
```properties
management.endpoints.web.exposure.include=health,info,metrics
management.endpoint.health.show-details=when-authorized
```

**Access Metrics:**
```
GET /actuator/metrics
GET /actuator/health
```

### 6. Deployment

**Build Production JAR:**
```bash
./mvnw clean package -DskipTests
```

**Run with Production Profile:**
```bash
java -jar target/btlab-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

**Docker Deployment:**
```dockerfile
FROM openjdk:21-jdk-slim
COPY target/btlab-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

Build and run:
```bash
docker build -t btlab-app .
docker run -p 8080:8080 \
  -e DB_PASSWORD=secret \
  -e SPRING_PROFILES_ACTIVE=prod \
  btlab-app
```

---

## Advanced Topics

### 1. Database Migration (Flyway)

Instead of Hibernate DDL auto, use Flyway for version-controlled migrations:

**Add Dependency:**
```xml
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-core</artifactId>
</dependency>
```

**Create Migration:**
```sql
-- src/main/resources/db/migration/V1__create_product_table.sql
CREATE TABLE product (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_code VARCHAR(50) NOT NULL UNIQUE,
    product_name VARCHAR(100) NOT NULL,
    -- ...
);
```

### 2. API Documentation (Swagger)

**Add Dependency:**
```xml
<dependency>
    <groupId>org.springdoc</groupId>
    <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
    <version>2.2.0</version>
</dependency>
```

**Access Swagger UI:**
```
http://localhost:8080/swagger-ui.html
```

### 3. Validation

**Add Validation Annotations:**
```java
public class ProductRequestDTO {
    @NotBlank(message = "Product code is required")
    @Size(max = 50)
    private String productCode;
    
    @NotBlank(message = "Product name is required")
    @Size(max = 100)
    private String productName;
    
    @NotNull
    private String currency;
}
```

**Enable Validation:**
```java
@PostMapping
public ResponseEntity<Product> createProduct(@Valid @RequestBody ProductRequestDTO request) {
    // ...
}
```

### 4. Exception Handling

**Global Exception Handler:**
```java
@ControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(EntityNotFoundException ex) {
        ErrorResponse error = new ErrorResponse(
            HttpStatus.NOT_FOUND.value(),
            ex.getMessage(),
            LocalDateTime.now()
        );
        return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
    }
    
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGeneral(Exception ex) {
        ErrorResponse error = new ErrorResponse(
            HttpStatus.INTERNAL_SERVER_ERROR.value(),
            "An error occurred",
            LocalDateTime.now()
        );
        return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
```

### 5. Testing

**Unit Test Example:**
```java
@SpringBootTest
class ProductControllerTest {
    
    @Autowired
    private MockMvc mockMvc;
    
    @Test
    void testGetAllProducts() throws Exception {
        mockMvc.perform(get("/api/products"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$").isArray());
    }
}
```

### 6. Profiles

**Development Profile:**
```properties
# application-dev.properties
spring.jpa.hibernate.ddl-auto=create
spring.jpa.show-sql=true
```

**Production Profile:**
```properties
# application-prod.properties
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
```

**Activate Profile:**
```bash
java -jar app.jar --spring.profiles.active=prod
```

---

## Summary

In this final part, you learned:

1. **MySQL Setup**: Local installation and Docker options
2. **Running Application**: IDE and command line methods
3. **Testing with Postman**: Complete API testing scenarios
4. **Troubleshooting**: Common issues and solutions
5. **Production**: Security, deployment, and best practices
6. **Advanced Topics**: Migrations, documentation, validation

### Complete Learning Path

✅ **Part 1**: Introduction and Prerequisites  
✅ **Part 2**: Application Architecture  
✅ **Part 3**: Database and Entities  
✅ **Part 4**: Repository and Service Layer  
✅ **Part 5**: REST Controllers and APIs  
✅ **Part 6**: Running, Testing, and Deployment  

### Next Steps for Learning

1. **Practice**: Build similar features for other entities
2. **Extend**: Add authentication and authorization
3. **Optimize**: Implement pagination and sorting
4. **Test**: Write comprehensive unit and integration tests
5. **Deploy**: Deploy to cloud (AWS, Azure, Heroku)

### Resources

- **Spring Boot Docs**: https://spring.io/projects/spring-boot
- **Spring Data JPA**: https://spring.io/projects/spring-data-jpa
- **MySQL Docs**: https://dev.mysql.com/doc/
- **Postman Learning**: https://learning.postman.com/

---

## Congratulations! 🎉

You now have a complete understanding of the Product & Pricing Module application, from database entities to REST APIs. You can:

- Understand the layered architecture
- Work with JPA entities and relationships
- Create repositories and services
- Build REST controllers
- Test APIs
- Deploy to production

Keep practicing and building! 🚀
