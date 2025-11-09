# Complete Tutorial: Product & Pricing Module - Part 1

## Table of Contents
- [Introduction](#introduction)
- [What This Application Does](#what-this-application-does)
- [Prerequisites](#prerequisites)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)

---

## Introduction

This is a **Product & Pricing Module** built using **Spring Boot 3.5.5** and **Java 21**. It's a RESTful web service designed for banking/financial institutions to manage:
- Financial products (like savings accounts, fixed deposits, loans)
- Product pricing configurations
- Interest rate matrices
- Business rules
- Transaction types and balance types
- Customer communications

The application follows a **layered architecture** pattern and uses **MySQL** as its database.

---

## What This Application Does

### Core Functionality

1. **Product Management**
   - Create, read, update, and delete financial products
   - Track product status (ACTIVE, INACTIVE, SUSPENDED, DRAFT)
   - Support multiple currencies (INR, JPY, KWD)
   - Maintain audit logs for all product changes

2. **Term Profile Management**
   - Define term ranges (min/max days) for products
   - Set amount limits (min/max amounts)
   - Configure compounding frequencies (DAILY, MONTHLY, QUARTERLY, YEARLY)

3. **Rate Matrix Management**
   - Manage interest rates for different customer types (RETAIL, CORPORATE)
   - Define rates based on term ranges
   - Set effective dates for rate changes
   - Historical rate tracking

4. **Business Rules Management**
   - Create flexible business rules for products
   - Store rules as JSON for flexibility
   - Time-bound rules with effective dates
   - Different rule types (stored in business_rule_type table)

5. **Supporting Entities**
   - **Roles**: User role management
   - **Transaction Types**: Define different transaction types
   - **Balance Types**: Define different balance categories
   - **Relationships**: Map transaction types to balance types
   - **Customer Communications**: Manage customer communication templates

---

## Prerequisites

### Required Software

1. **Java Development Kit (JDK) 21**
   - Download from: https://www.oracle.com/java/technologies/downloads/
   - Verify installation:
     ```bash
     java -version
     # Should show: java version "21.x.x"
     ```

2. **Maven 3.6+** (Build tool)
   - Usually comes with IDEs, or download from: https://maven.apache.org/download.cgi
   - Verify installation:
     ```bash
     mvn -version
     ```

3. **MySQL 8.0+** (Database)
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Or use Docker:
     ```bash
     docker run --name mysql-btlab -e MYSQL_ROOT_PASSWORD=yourpassword -p 3306:3306 -d mysql:8.0
     ```

4. **IDE (Integrated Development Environment)**
   - **IntelliJ IDEA** (Recommended) - https://www.jetbrains.com/idea/
   - **Eclipse** - https://www.eclipse.org/downloads/
   - **VS Code** with Java extensions

5. **Postman or cURL** (For API testing)
   - Postman: https://www.postman.com/downloads/

### Recommended Knowledge

- **Basic Java**: Classes, objects, methods, inheritance
- **Basic SQL**: SELECT, INSERT, UPDATE, DELETE
- **HTTP/REST**: GET, POST, PUT, DELETE methods
- **JSON**: Understanding JSON data format
- **Command Line**: Basic terminal/command prompt usage

---

## Technology Stack

### Backend Framework
- **Spring Boot 3.5.5**: Main application framework
  - Simplifies Java application development
  - Provides auto-configuration
  - Embedded web server (Tomcat)

### Core Dependencies

1. **Spring Boot Starter Web**
   - Purpose: Build RESTful web services
   - Includes: Spring MVC, Jackson (JSON), Tomcat server
   - Used for: Creating REST controllers and handling HTTP requests

2. **Spring Boot Starter Data JPA**
   - Purpose: Database access using JPA (Java Persistence API)
   - Includes: Hibernate ORM, Spring Data JPA
   - Used for: Database operations without writing SQL

3. **MySQL Connector**
   - Purpose: Connect Java application to MySQL database
   - Driver for MySQL database communication

4. **Spring Boot Starter Actuator**
   - Purpose: Production-ready monitoring and management
   - Provides: Health checks, metrics, application info
   - Endpoints: `/actuator/health`, `/actuator/info`

5. **Spring Boot Starter Cache**
   - Purpose: Caching support to improve performance
   - Used with: Caffeine cache implementation

6. **Caffeine Cache**
   - Purpose: High-performance in-memory caching
   - Benefits: Faster data retrieval, reduced database load

7. **Jackson Datatype JSR310**
   - Purpose: Handle Java 8 date/time types (LocalDate, LocalDateTime)
   - Enables: Proper JSON serialization of dates

### Database
- **MySQL 8.0**: Relational database management system
- **Hibernate**: ORM (Object-Relational Mapping) framework

---

## Project Structure

```
Team-4/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── edu/manipal/btlab/
│   │   │       ├── BtlabApplication.java          # Main application entry point
│   │   │       ├── config/                        # Configuration classes
│   │   │       │   ├── CacheConfig.java          # Cache configuration
│   │   │       │   └── DataInitializer.java      # Initial data loader
│   │   │       ├── controller/                    # REST Controllers (API endpoints)
│   │   │       │   ├── ProductController.java
│   │   │       │   ├── RoleController.java
│   │   │       │   ├── TransactionTypeController.java
│   │   │       │   ├── BalanceTypeController.java
│   │   │       │   ├── RelationshipController.java
│   │   │       │   ├── CustomerCommunicationController.java
│   │   │       │   ├── ReportController.java
│   │   │       │   └── TransactionBalanceRelationshipController.java
│   │   │       ├── dto/                           # Data Transfer Objects
│   │   │       │   ├── ProductRequestDTO.java
│   │   │       │   ├── ProductSummaryDTO.java
│   │   │       │   ├── ProductDetailsDTO.java
│   │   │       │   ├── RoleDTO.java
│   │   │       │   └── ... (other DTOs)
│   │   │       ├── entity/                        # Database entities (tables)
│   │   │       │   ├── Product.java
│   │   │       │   ├── ProductTermProfile.java
│   │   │       │   ├── RateMatrix.java
│   │   │       │   ├── BusinessRule.java
│   │   │       │   ├── BusinessRuleType.java
│   │   │       │   ├── ProductAuditLog.java
│   │   │       │   ├── Role.java
│   │   │       │   ├── TransactionType.java
│   │   │       │   ├── BalanceType.java
│   │   │       │   ├── Relationship.java
│   │   │       │   ├── TransactionBalanceRelationship.java
│   │   │       │   └── CustomerCommunication.java
│   │   │       ├── repository/                    # Database access layer
│   │   │       │   ├── ProductRepository.java
│   │   │       │   ├── RoleRepository.java
│   │   │       │   └── ... (other repositories)
│   │   │       └── service/                       # Business logic layer
│   │   │           ├── ServiceLyr.java           # Service interface
│   │   │           └── impl/
│   │   │               └── ServiceLyrImpl.java   # Service implementation
│   │   └── resources/
│   │       ├── application.properties             # Application configuration
│   │       ├── static/                           # Static resources (HTML, CSS, JS)
│   │       └── templates/                        # Template files
│   └── test/                                      # Test files
├── pom.xml                                        # Maven dependencies
├── README.md                                      # Project readme
└── mvnw, mvnw.cmd                                # Maven wrapper scripts
```

### Layer Explanation

1. **Entity Layer** (`entity/`)
   - Represents database tables as Java classes
   - Uses JPA annotations (@Entity, @Table, @Column)
   - Defines relationships between tables

2. **Repository Layer** (`repository/`)
   - Interfaces for database operations
   - Extends JpaRepository for CRUD operations
   - Custom query methods

3. **Service Layer** (`service/`)
   - Contains business logic
   - Coordinates between controllers and repositories
   - Handles transactions and complex operations

4. **Controller Layer** (`controller/`)
   - REST API endpoints
   - Handles HTTP requests/responses
   - Validates input and returns appropriate responses

5. **DTO Layer** (`dto/`)
   - Data Transfer Objects
   - Used to transfer data between layers
   - Prevents exposing entity structure directly

6. **Config Layer** (`config/`)
   - Application configuration
   - Cache setup
   - Initial data loading

---

## Next Steps

In **Part 2**, we'll dive deep into:
- Application architecture patterns
- How Spring Boot auto-configuration works
- Understanding dependency injection
- Database configuration and connection

Continue to: [TUTORIAL_PART_2_ARCHITECTURE.md](./TUTORIAL_PART_2_ARCHITECTURE.md)
