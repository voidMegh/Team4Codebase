# Complete Tutorial: Product & Pricing Module

## 📚 Comprehensive Guide for Beginners

This is a complete, beginner-friendly tutorial for understanding the **Product & Pricing Module** - a Spring Boot application for managing financial products, pricing, and business rules.

---

## 🎯 What You'll Learn

By the end of this tutorial, you will understand:

- ✅ Spring Boot application architecture
- ✅ Database design and JPA entities
- ✅ Repository pattern and data access
- ✅ Service layer and business logic
- ✅ REST API development
- ✅ Caching and performance optimization
- ✅ Testing and deployment

---

## 📖 Tutorial Structure

### [Part 1: Introduction & Prerequisites](./TUTORIAL_PART_1_INTRODUCTION.md)
**Topics Covered:**
- What this application does
- Required software and tools
- Technology stack overview
- Project structure

**Time Required:** 30 minutes  
**Difficulty:** Beginner

---

### [Part 2: Application Architecture](./TUTORIAL_PART_2_ARCHITECTURE.md)
**Topics Covered:**
- Application entry point (BtlabApplication.java)
- Layered architecture pattern
- Configuration files (application.properties)
- Dependency injection explained
- Caching configuration

**Time Required:** 45 minutes  
**Difficulty:** Beginner to Intermediate

---

### [Part 3: Database & Entity Layer](./TUTORIAL_PART_3_DATABASE_ENTITIES.md)
**Topics Covered:**
- Database schema and ERD
- JPA annotations (@Entity, @Table, @Column, etc.)
- Entity classes (Product, Role, TermProfile, etc.)
- Relationships (OneToMany, ManyToOne)
- Enumerations and best practices

**Time Required:** 1 hour  
**Difficulty:** Intermediate

---

### [Part 4: Repository & Service Layer](./TUTORIAL_PART_4_REPOSITORY_SERVICE.md)
**Topics Covered:**
- Repository pattern with JpaRepository
- Custom query methods
- Service layer implementation
- DTOs (Data Transfer Objects)
- Transaction management
- Caching strategies

**Time Required:** 1 hour  
**Difficulty:** Intermediate

---

### [Part 5: REST Controllers & API](./TUTORIAL_PART_5_CONTROLLERS_API.md)
**Topics Covered:**
- REST API fundamentals
- Controller annotations
- HTTP methods (GET, POST, PUT, DELETE, PATCH)
- Request/Response handling
- Complete API reference
- ProductController and RoleController deep dive

**Time Required:** 1 hour  
**Difficulty:** Intermediate

---

### [Part 6: Running, Testing & Deployment](./TUTORIAL_PART_6_RUNNING_TESTING.md)
**Topics Covered:**
- MySQL setup (local and Docker)
- Running the application
- Testing with Postman
- Common issues and solutions
- Production considerations
- Advanced topics (Flyway, Swagger, Validation)

**Time Required:** 1.5 hours  
**Difficulty:** Intermediate to Advanced

---

## 🚀 Quick Start

### Prerequisites Checklist

- [ ] Java 21 installed
- [ ] Maven 3.6+ installed
- [ ] MySQL 8.0+ running
- [ ] IDE (IntelliJ IDEA recommended)
- [ ] Postman for API testing

### 5-Minute Setup

```bash
# 1. Clone repository (if not already done)
cd /Users/meghp/Desktop/BTLab-PPModule/Team-4

# 2. Start MySQL (Docker)
docker run --name btlab-mysql \
  -e MYSQL_ROOT_PASSWORD=yourpassword \
  -e MYSQL_DATABASE=btlab_testing \
  -p 3306:3306 -d mysql:8.0

# 3. Update application.properties with your password

# 4. Run application
./mvnw spring-boot:run

# 5. Test API
curl http://localhost:8080/api/products
```

---

## 📋 Learning Path

### For Complete Beginners

**Week 1:**
- Read Part 1 (Introduction)
- Set up development environment
- Install all required software

**Week 2:**
- Study Part 2 (Architecture)
- Understand Spring Boot basics
- Learn about dependency injection

**Week 3:**
- Deep dive into Part 3 (Database & Entities)
- Practice with JPA annotations
- Create simple entity classes

**Week 4:**
- Study Part 4 (Repository & Service)
- Understand repository pattern
- Learn about transactions

**Week 5:**
- Master Part 5 (Controllers & API)
- Build REST endpoints
- Test with Postman

**Week 6:**
- Complete Part 6 (Running & Testing)
- Deploy application
- Explore advanced topics

### For Intermediate Developers

**Day 1-2:** Parts 1-3 (Overview, Architecture, Entities)  
**Day 3-4:** Parts 4-5 (Repository, Service, Controllers)  
**Day 5:** Part 6 (Running, Testing, Deployment)

### For Advanced Developers

**2-3 Hours:** Skim all parts, focus on architecture decisions and implementation patterns

---

## 🎓 Key Concepts Explained

### Layered Architecture
```
Client → Controller → Service → Repository → Database
```

### Entity Relationships
```
Product (1) ──→ (N) ProductTermProfile
Product (1) ──→ (N) RateMatrix
Product (1) ──→ (N) BusinessRule
```

### REST API Pattern
```
GET    /api/products      → List all
GET    /api/products/1    → Get one
POST   /api/products      → Create
PUT    /api/products/1    → Update
DELETE /api/products/1    → Delete
```

---

## 🔍 Technical Details

### Technology Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| Framework | Spring Boot | 3.5.5 |
| Language | Java | 21 |
| Database | MySQL | 8.0+ |
| ORM | Hibernate/JPA | (included) |
| Cache | Caffeine | (latest) |
| Build Tool | Maven | 3.6+ |

### Database Schema

**Main Tables:**
- `product` - Financial products
- `product_term_profile` - Term configurations
- `rate_matrix` - Interest rates
- `business_rule` - Business rules
- `role` - User roles
- `transaction_type` - Transaction types
- `balance_type` - Balance types

---

## 📝 API Endpoints Summary

### Products
- `GET /api/products` - List all products
- `GET /api/products/{id}` - Get product details
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Roles
- `GET /api/roles` - List all roles
- `POST /api/roles` - Create role
- `PUT /api/roles/{id}` - Update role
- `DELETE /api/roles/{id}` - Delete role

### Term Profiles
- `POST /api/products/{id}/term-profiles` - Add term profile
- `GET /api/products/{id}/term-profiles` - Get term profiles

### Rate Matrices
- `POST /api/products/{id}/rates` - Add rate
- `GET /api/products/{id}/rates` - Get rates

### Business Rules
- `POST /api/products/{id}/rules` - Add rule
- `GET /api/products/{id}/rules` - Get rules

---

## ❓ Frequently Asked Questions

### General Questions

**Q: Do I need prior Spring Boot experience?**  
A: No! This tutorial is designed for beginners. We explain everything from scratch.

**Q: How long will it take to complete?**  
A: 5-6 hours for complete beginners, 2-3 hours for intermediate developers.

**Q: Can I use this for my own project?**  
A: Yes! This is a great template for building financial or product management systems.

### Technical Questions

**Q: Why use DTOs instead of entities directly?**  
A: DTOs prevent circular references, improve security, and decouple API from database structure.

**Q: What's the difference between @Service and @Repository?**  
A: @Service contains business logic, @Repository handles database operations. Both are Spring components.

**Q: Why use @Transactional?**  
A: Ensures all database operations in a method succeed or fail together (atomicity).

**Q: When should I use caching?**  
A: For frequently accessed, rarely changed data (like product lists, configuration data).

### Troubleshooting

**Q: Application won't start - "Port 8080 already in use"**  
A: Change port in application.properties: `server.port=8081`

**Q: "Table doesn't exist" error**  
A: Check `spring.jpa.hibernate.ddl-auto=create` in application.properties

**Q: CORS error in frontend**  
A: Add `@CrossOrigin(origins = "http://localhost:3000")` to controller

**Q: Infinite recursion in JSON**  
A: Add `@JsonIgnore` to child entity's parent reference

---

## 🛠️ Troubleshooting Guide

### Common Issues

| Issue | Solution | Reference |
|-------|----------|-----------|
| MySQL connection failed | Check credentials, ensure MySQL is running | Part 6 |
| Port 8080 in use | Change port or kill existing process | Part 6 |
| Tables not created | Verify ddl-auto=create | Part 6 |
| 404 Not Found | Check URL and @RequestMapping | Part 5 |
| CORS error | Add @CrossOrigin annotation | Part 5 |

---

## 📚 Additional Resources

### Official Documentation
- [Spring Boot Reference](https://spring.io/projects/spring-boot)
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Hibernate ORM](https://hibernate.org/orm/documentation/)

### Tutorials
- [Spring Boot Guides](https://spring.io/guides)
- [Baeldung Spring Tutorials](https://www.baeldung.com/spring-tutorial)
- [Java Brains YouTube](https://www.youtube.com/c/JavaBrainsChannel)

### Tools
- [Postman Learning Center](https://learning.postman.com/)
- [IntelliJ IDEA Docs](https://www.jetbrains.com/idea/documentation/)
- [Maven Guide](https://maven.apache.org/guides/)

---

## 🤝 Contributing

Found an error or want to improve this tutorial?

1. Create an issue describing the problem
2. Submit a pull request with fixes
3. Suggest new topics to cover

---

## 📄 License

This tutorial is part of the BTLab Product & Pricing Module project.

---

## 🎯 Next Steps

1. **Start with Part 1** if you're a complete beginner
2. **Jump to Part 3** if you understand Spring Boot basics
3. **Go to Part 6** if you just want to run the application

### Ready to Begin?

👉 **[Start with Part 1: Introduction & Prerequisites](./TUTORIAL_PART_1_INTRODUCTION.md)**

---

## 📞 Support

If you get stuck:
1. Check the troubleshooting section in Part 6
2. Review the FAQ above
3. Search for error messages in official documentation
4. Ask your team or instructor

---

**Happy Learning! 🚀**

*Last Updated: November 9, 2024*
