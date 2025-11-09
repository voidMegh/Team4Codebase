CI Pipeline Status - ![CI](https://github.com/CashCached-BT-Lab/Team-4/actions/workflows/ci.yml/badge.svg)

# Team-4: Product & Pricing Module

Repo for Product & Pricing Module (Team 4). Don't push to main, create branches for any feature changes/development!

---

## 📚 Complete Tutorial Documentation Available!

**A comprehensive, beginner-friendly tutorial has been created for this application!**

### 🎯 Quick Start

- **New to Spring Boot?** → [Start Here: Tutorial Index](./TUTORIAL_INDEX.md)
- **Need Quick Reference?** → [Quick Reference Guide](./docs/QUICK_REFERENCE.md)
- **Want Visual Diagrams?** → [Architecture Diagrams](./docs/ARCHITECTURE_DIAGRAMS.md)
- **Complete Documentation** → [Master README](./docs/README.md)

### 📖 Tutorial Parts (5-6 hours total)

1. **[Part 1: Introduction & Prerequisites](./docs/TUTORIAL_PART_1_INTRODUCTION.md)** (30 min)
   - What this application does, required tools, technology stack

2. **[Part 2: Application Architecture](./docs/TUTORIAL_PART_2_ARCHITECTURE.md)** (45 min)
   - Spring Boot architecture, configuration, dependency injection, caching

3. **[Part 3: Database & Entity Layer](./docs/TUTORIAL_PART_3_DATABASE_ENTITIES.md)** (1 hour)
   - Database schema, JPA annotations, entities, relationships

4. **[Part 4: Repository & Service Layer](./docs/TUTORIAL_PART_4_REPOSITORY_SERVICE.md)** (1 hour)
   - Repository pattern, service layer, DTOs, transactions

5. **[Part 5: REST Controllers & API](./docs/TUTORIAL_PART_5_CONTROLLERS_API.md)** (1 hour)
   - REST fundamentals, controllers, HTTP methods, complete API reference

6. **[Part 6: Running, Testing & Deployment](./docs/TUTORIAL_PART_6_RUNNING_TESTING.md)** (1.5 hours)
   - Setup, running application, testing with Postman, troubleshooting

### 📋 What's Included

- ✅ **143+ pages** of detailed documentation
- ✅ **200+ code examples** with explanations
- ✅ **30+ API endpoints** documented
- ✅ **Visual diagrams** for architecture and data flow
- ✅ **Step-by-step tutorials** for beginners
- ✅ **Quick reference guide** for experienced developers
- ✅ **Troubleshooting guide** for common issues
- ✅ **Production deployment** best practices

---

## 🚀 Quick Setup

```bash
# 1. Start MySQL (Docker)
docker run --name btlab-mysql \
  -e MYSQL_ROOT_PASSWORD=yourpassword \
  -e MYSQL_DATABASE=btlab_testing \
  -p 3306:3306 -d mysql:8.0

# 2. Update application.properties with your password

# 3. Run application
./mvnw spring-boot:run

# 4. Test API
curl http://localhost:8080/api/products
```

---

## 🏗️ Architecture Overview

```
Client → Controller → Service → Repository → Database
         (REST API)   (Business) (Data Access) (MySQL)
```

**Technology Stack:**
- Spring Boot 3.5.5
- Java 21
- MySQL 8.0
- JPA/Hibernate
- Caffeine Cache
- Maven

---

## 📡 API Endpoints

### Products
- `GET /api/products` - List all products
- `GET /api/products/{id}` - Get product details
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Additional Endpoints
- Roles: `/api/roles`
- Transaction Types: `/api/transaction-types`
- Balance Types: `/api/balance-types`
- Term Profiles, Rate Matrices, Business Rules, and more...

**Total: 30+ REST endpoints** - See [Part 5](./docs/TUTORIAL_PART_5_CONTROLLERS_API.md) for complete reference

---

## 📊 Database Schema

ERD For Reference:

<img width="969" height="783" alt="Product_Pricing_ERD" src="https://github.com/user-attachments/assets/73af7cce-a9fe-4537-8fc8-9a3700b068e9" />

**Main Entities:**
- Product, ProductTermProfile, RateMatrix, BusinessRule
- Role, TransactionType, BalanceType, Relationship
- ProductAuditLog, CustomerCommunication

See [Part 3](./docs/TUTORIAL_PART_3_DATABASE_ENTITIES.md) for detailed entity explanations.

---

## 🎓 Learning Resources

### For Beginners
Start with [Tutorial Index](./TUTORIAL_INDEX.md) and follow the 6-week learning path.

### For Intermediate Developers
Jump to specific parts based on your needs, or complete all parts in 5 days.

### For Quick Reference
Use the [Quick Reference Guide](./docs/QUICK_REFERENCE.md) for commands, APIs, and patterns.

---

## 🤝 Contributing

1. Create a feature branch (don't push to main!)
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## 📞 Support

- **Tutorial Issues?** Check [Part 6 Troubleshooting](./docs/TUTORIAL_PART_6_RUNNING_TESTING.md#common-issues--solutions)
- **Quick Answers?** See [Quick Reference](./docs/QUICK_REFERENCE.md)
- **Architecture Questions?** Review [Architecture Diagrams](./docs/ARCHITECTURE_DIAGRAMS.md)

---

## 📄 License

Part of the BTLab Product & Pricing Module project.

---

**Ready to learn?** 👉 [Start with the Tutorial Index](./TUTORIAL_INDEX.md)

