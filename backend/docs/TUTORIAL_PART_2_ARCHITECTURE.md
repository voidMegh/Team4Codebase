# Complete Tutorial: Product & Pricing Module - Part 2

## Application Architecture & Configuration

### Table of Contents
- [Application Entry Point](#application-entry-point)
- [Spring Boot Architecture](#spring-boot-architecture)
- [Configuration Files](#configuration-files)
- [Dependency Injection](#dependency-injection)
- [Caching Configuration](#caching-configuration)

---

## Application Entry Point

### BtlabApplication.java

```java
package edu.manipal.btlab;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class BtlabApplication {
    public static void main(String[] args) {
        SpringApplication.run(BtlabApplication.class, args);
    }
}
```

#### Explanation Line by Line

1. **Package Declaration**
   ```java
   package edu.manipal.btlab;
   ```
   - Defines the package namespace
   - Organizes classes hierarchically
   - Convention: reverse domain name (edu.manipal.btlab)

2. **Imports**
   ```java
   import org.springframework.boot.SpringApplication;
   import org.springframework.boot.autoconfigure.SpringBootApplication;
   import org.springframework.cache.annotation.EnableCaching;
   ```
   - `SpringApplication`: Class that launches Spring Boot application
   - `@SpringBootApplication`: Main annotation for Spring Boot apps
   - `@EnableCaching`: Enables Spring's caching mechanism

3. **@SpringBootApplication Annotation**
   ```java
   @SpringBootApplication
   ```
   This is a **meta-annotation** that combines three annotations:
   
   - **@Configuration**: Marks class as source of bean definitions
   - **@EnableAutoConfiguration**: Tells Spring Boot to auto-configure based on dependencies
   - **@ComponentScan**: Scans for components in current package and sub-packages

   **What it does:**
   - Scans all classes in `edu.manipal.btlab` and sub-packages
   - Finds classes with @Controller, @Service, @Repository, @Component
   - Registers them as Spring beans
   - Auto-configures database, web server, etc.

4. **@EnableCaching Annotation**
   ```java
   @EnableCaching
   ```
   - Enables Spring's annotation-driven cache management
   - Allows use of @Cacheable, @CacheEvict, @CachePut
   - Works with CacheConfig.java to set up Caffeine cache

5. **Main Method**
   ```java
   public static void main(String[] args) {
       SpringApplication.run(BtlabApplication.class, args);
   }
   ```
   - Entry point of the application
   - `SpringApplication.run()` does:
     - Creates application context
     - Starts embedded Tomcat server
     - Scans for components
     - Initializes database connection
     - Loads configuration from application.properties

---

## Spring Boot Architecture

### Layered Architecture Pattern

```
┌─────────────────────────────────────┐
│     Client (Browser/Postman)        │
└──────────────┬──────────────────────┘
               │ HTTP Request
               ▼
┌─────────────────────────────────────┐
│      Controller Layer                │  ← @RestController
│  - Handles HTTP requests             │  ← Validates input
│  - Returns HTTP responses            │  ← Maps URLs to methods
└──────────────┬──────────────────────┘
               │ Calls service methods
               ▼
┌─────────────────────────────────────┐
│       Service Layer                  │  ← @Service
│  - Business logic                    │  ← Transactions
│  - Orchestrates operations           │  ← Caching
└──────────────┬──────────────────────┘
               │ Calls repository methods
               ▼
┌─────────────────────────────────────┐
│     Repository Layer                 │  ← @Repository
│  - Database operations               │  ← CRUD methods
│  - Query execution                   │  ← Custom queries
└──────────────┬──────────────────────┘
               │ JPA/Hibernate
               ▼
┌─────────────────────────────────────┐
│         Database (MySQL)             │
│  - Stores persistent data            │
└─────────────────────────────────────┘
```

### Why This Architecture?

1. **Separation of Concerns**
   - Each layer has a specific responsibility
   - Changes in one layer don't affect others
   - Easier to test and maintain

2. **Reusability**
   - Service methods can be called from multiple controllers
   - Repository methods can be used by multiple services

3. **Testability**
   - Each layer can be tested independently
   - Mock dependencies for unit testing

---

## Configuration Files

### application.properties

Location: `src/main/resources/application.properties`

```properties
spring.application.name=btlab

# Database Configuration
spring.datasource.url=${SPRING_DATASOURCE_URL:jdbc:mysql://localhost:3306/btlab_testing?createDatabaseIfNotExist=true&allowPublicKeyRetrieval=true&useSSL=false}
spring.datasource.username=${SPRING_DATASOURCE_USERNAME:root}
spring.datasource.password=${SPRING_DATASOURCE_PASSWORD:2402megh}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=create
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# Server Configuration
server.port=8080
```

#### Detailed Explanation

**1. Application Name**
```properties
spring.application.name=btlab
```
- Sets the application name
- Used in logs and monitoring tools

**2. Database URL**
```properties
spring.datasource.url=${SPRING_DATASOURCE_URL:jdbc:mysql://localhost:3306/btlab_testing?createDatabaseIfNotExist=true&allowPublicKeyRetrieval=true&useSSL=false}
```
Breaking it down:
- `${SPRING_DATASOURCE_URL:...}`: Environment variable with default value
- `jdbc:mysql://`: JDBC protocol for MySQL
- `localhost:3306`: MySQL server location and port
- `btlab_testing`: Database name
- `createDatabaseIfNotExist=true`: Auto-create database if missing
- `allowPublicKeyRetrieval=true`: Allow public key retrieval for authentication
- `useSSL=false`: Disable SSL (for local development only)

**3. Database Credentials**
```properties
spring.datasource.username=${SPRING_DATASOURCE_USERNAME:root}
spring.datasource.password=${SPRING_DATASOURCE_PASSWORD:2402megh}
```
- Uses environment variables if set, otherwise defaults
- **Security Note**: Never commit passwords to version control
- Use environment variables in production

**4. Database Driver**
```properties
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
```
- Specifies MySQL JDBC driver class
- Required for Spring to connect to MySQL

**5. Hibernate DDL Auto**
```properties
spring.jpa.hibernate.ddl-auto=create
```
Options and their meanings:
- **create**: Drop and recreate tables on startup (DEVELOPMENT ONLY)
- **update**: Update schema without dropping data
- **validate**: Only validate schema, don't change it
- **none**: Do nothing
- **create-drop**: Create on startup, drop on shutdown

**⚠️ WARNING**: `create` drops all data on restart. Use `update` or `validate` in production!

**6. Show SQL**
```properties
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```
- `show-sql=true`: Print SQL queries to console
- `format_sql=true`: Format SQL for readability
- Useful for debugging, disable in production

**7. Hibernate Dialect**
```properties
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
```
- Tells Hibernate which SQL dialect to use
- Optimizes queries for MySQL 8
- Ensures compatibility with MySQL-specific features

**8. Server Port**
```properties
server.port=8080
```
- Application runs on http://localhost:8080
- Change if port 8080 is already in use

---

## Dependency Injection

### What is Dependency Injection?

**Traditional Approach (Without DI):**
```java
public class ProductController {
    private ServiceLyr service = new ServiceLyrImpl(); // Tight coupling
}
```
Problems:
- Hard to test (can't mock ServiceLyr)
- Hard to change implementation
- Controller creates its own dependencies

**Spring's Approach (With DI):**
```java
@RestController
public class ProductController {
    @Autowired
    private ServiceLyr service; // Spring injects this
}
```
Benefits:
- Loose coupling
- Easy to test (can inject mocks)
- Spring manages object lifecycle

### How @Autowired Works

1. **Spring scans for beans** (classes with @Component, @Service, @Repository, @Controller)
2. **Creates instances** of these beans
3. **Injects dependencies** where @Autowired is used

Example from ProductController:
```java
@RestController
@RequestMapping("/api/products")
public class ProductController {
    @Autowired
    private ServiceLyrImpl Service; // Spring injects ServiceLyrImpl instance
    
    @Autowired
    private BusinessRuleTypeRepository ruleTypeRepository; // Spring injects repository
}
```

### Types of Injection

**1. Field Injection** (Used in this project)
```java
@Autowired
private ServiceLyr service;
```

**2. Constructor Injection** (Recommended for required dependencies)
```java
private final ServiceLyr service;

@Autowired
public ProductController(ServiceLyr service) {
    this.service = service;
}
```

**3. Setter Injection**
```java
private ServiceLyr service;

@Autowired
public void setService(ServiceLyr service) {
    this.service = service;
}
```

---

## Caching Configuration

### CacheConfig.java

```java
package edu.manipal.btlab.config;

import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.caffeine.CaffeineCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.concurrent.TimeUnit;

@Configuration
@EnableCaching
public class CacheConfig {

    @Bean
    public CacheManager cacheManager() {
        CaffeineCacheManager cacheManager = new CaffeineCacheManager(
            "products",       // Cache name for product list
            "productDetails", // Cache name for product details
            "rates",          // Cache name for rate matrices
            "termProfiles"    // Cache name for term profiles
        );
        cacheManager.setCaffeine(caffeineCacheBuilder());
        return cacheManager;
    }

    private Caffeine<Object, Object> caffeineCacheBuilder() {
        return Caffeine.newBuilder()
            .initialCapacity(100)      // Initial cache size
            .maximumSize(500)          // Max entries in cache
            .expireAfterWrite(10, TimeUnit.MINUTES) // Expire after 10 minutes
            .recordStats();            // Enable statistics
    }
}
```

### Explanation

**1. @Configuration**
- Marks class as configuration class
- Spring processes this class to create beans

**2. @EnableCaching**
- Enables caching support
- Allows use of @Cacheable, @CacheEvict, @CachePut

**3. @Bean**
- Method creates a Spring-managed bean
- Bean is singleton by default (one instance for entire application)

**4. Cache Names**
```java
"products", "productDetails", "rates", "termProfiles"
```
- Named caches for different data types
- Used in @Cacheable annotations

**5. Cache Configuration**
- `initialCapacity(100)`: Start with space for 100 entries
- `maximumSize(500)`: Maximum 500 entries, then evict oldest
- `expireAfterWrite(10, TimeUnit.MINUTES)`: Entries expire after 10 minutes
- `recordStats()`: Track cache hit/miss statistics

### How Caching Works

**Without Cache:**
```
Request → Controller → Service → Repository → Database
                                              ↓
Response ← Controller ← Service ← Repository ← Database
```

**With Cache (First Request):**
```
Request → Controller → Service → Repository → Database
                         ↓                      ↓
                      Cache Store            Data
                         ↓
Response ← Controller ← Service
```

**With Cache (Subsequent Requests):**
```
Request → Controller → Service → Cache (Hit!)
                         ↓
Response ← Controller ← Service
```

### Using Cache in Code

```java
@Cacheable(value = "products")
public List<ProductSummaryDTO> getAllProducts() {
    // This method result is cached
    // Next call returns cached data without hitting database
}

@CacheEvict(value = "products", allEntries = true)
public Product createProduct(Product product) {
    // This clears the "products" cache
    // Forces fresh data on next getAllProducts() call
}
```

---

## Summary

In this part, you learned:

1. **Application Entry Point**: How Spring Boot application starts
2. **Architecture**: Layered architecture pattern (Controller → Service → Repository → Database)
3. **Configuration**: Database and application settings in application.properties
4. **Dependency Injection**: How Spring manages object creation and dependencies
5. **Caching**: How Caffeine cache improves performance

### Key Takeaways

- `@SpringBootApplication` auto-configures the application
- Layered architecture separates concerns
- `application.properties` configures database and server
- `@Autowired` enables dependency injection
- Caching reduces database load and improves performance

---

## Next Steps

In **Part 3**, we'll explore:
- Database schema and entity relationships
- JPA annotations in detail
- Entity classes and their mappings
- Understanding relationships (OneToMany, ManyToOne)

Continue to: [TUTORIAL_PART_3_DATABASE_ENTITIES.md](./TUTORIAL_PART_3_DATABASE_ENTITIES.md)
