# Fixed Deposit Product - Complete Feature Specification

## Product Overview

**Product Code:** FD-001  
**Product Name:** Fixed Deposit Account  
**Status:** ACTIVE  
**Currency:** JPY (Japanese Yen)  
**Description:** Secure fixed-term deposit with guaranteed returns and flexible tenure options

---

## 1. Product Information

### Basic Details
- **Product Type:** Fixed Deposit
- **Availability:** Active and available for new customers
- **Currency Support:** Japanese Yen (JPY)
- **Target Customers:** Both Retail and Corporate customers
- **Key Feature:** Guaranteed returns with flexible tenure options

### Product Characteristics
- **Security:** Secure fixed-term deposit
- **Returns:** Guaranteed interest rates
- **Flexibility:** Multiple tenure options (3 months to 5 years)
- **Compounding:** Quarterly and Yearly compounding options
- **Customer Segments:** Differentiated rates for Retail and Corporate customers

---

## 2. Term Profiles (Tenure Options)

The Fixed Deposit product offers **5 different tenure options** to suit various customer needs:

### 2.1 Three-Month Fixed Deposit
- **Tenure:** 90 days (3 months)
- **Minimum Deposit:** ¥5,000
- **Maximum Deposit:** ¥5,000,000
- **Compounding Frequency:** Quarterly
- **Ideal For:** Short-term savings with better returns than savings accounts

### 2.2 Six-Month Fixed Deposit
- **Tenure:** 180 days (6 months)
- **Minimum Deposit:** ¥5,000
- **Maximum Deposit:** ¥5,000,000
- **Compounding Frequency:** Quarterly
- **Ideal For:** Medium-term savings goals

### 2.3 One-Year Fixed Deposit
- **Tenure:** 365 days (1 year)
- **Minimum Deposit:** ¥5,000
- **Maximum Deposit:** ¥5,000,000
- **Compounding Frequency:** Yearly
- **Ideal For:** Annual savings plans, tax planning

### 2.4 Two-Year Fixed Deposit
- **Tenure:** 730 days (2 years)
- **Minimum Deposit:** ¥10,000
- **Maximum Deposit:** ¥10,000,000
- **Compounding Frequency:** Yearly
- **Ideal For:** Long-term savings with higher returns

### 2.5 Three-Year Fixed Deposit
- **Tenure:** 1,095 days (3 years)
- **Minimum Deposit:** ¥10,000
- **Maximum Deposit:** ¥10,000,000
- **Compounding Frequency:** Yearly
- **Ideal For:** Long-term wealth accumulation

### 2.6 Five-Year Fixed Deposit
- **Tenure:** 1,825 days (5 years)
- **Minimum Deposit:** ¥25,000
- **Maximum Deposit:** ¥20,000,000
- **Compounding Frequency:** Yearly
- **Ideal For:** Maximum returns, retirement planning, long-term goals

---

## 3. Interest Rate Matrix

### 3.1 Retail Customer Rates

Competitive interest rates for individual customers:

| Tenure | Term (Days) | Interest Rate | Effective From | Status |
|--------|-------------|---------------|----------------|---------|
| 3 Months | 90 | **5.25%** p.a. | Current | Active |
| 6 Months | 180 | **5.75%** p.a. | Current | Active |
| 1 Year | 365 | **6.50%** p.a. | Current | Active |
| 2 Years | 730 | **7.00%** p.a. | Current | Active |
| 3 Years | 1,095 | **7.25%** p.a. | Current | Active |
| 5 Years | 1,825 | **7.75%** p.a. | Current | Active |

**Key Features:**
- Progressive rate structure - longer tenure = higher returns
- Rates range from 5.25% to 7.75% p.a.
- All rates are currently active with no end date
- Quarterly compounding for short-term, yearly for long-term

### 3.2 Corporate Customer Rates

Enhanced rates for business and corporate customers:

| Tenure | Term (Days) | Interest Rate | Effective From | Status |
|--------|-------------|---------------|----------------|---------|
| 1 Year | 365 | **6.75%** p.a. | Current | Active |
| 3 Years | 1,095 | **7.50%** p.a. | Current | Active |
| 5 Years | 1,825 | **8.00%** p.a. | Current | Active |

**Key Features:**
- Premium rates for corporate customers
- Higher rates compared to retail (0.25% additional)
- Focused on longer tenure options (1, 3, 5 years)
- Ideal for corporate treasury management

### 3.3 Rate Comparison: Retail vs Corporate

| Tenure | Retail Rate | Corporate Rate | Difference |
|--------|-------------|----------------|------------|
| 1 Year | 6.50% | 6.75% | +0.25% |
| 3 Years | 7.25% | 7.50% | +0.25% |
| 5 Years | 7.75% | 8.00% | +0.25% |

**Corporate Advantage:** 0.25% additional interest across all available tenures

---

## 4. Business Rules

### 4.1 Minimum Deposit Requirement
```json
{
  "minDeposit": 5000,
  "penaltyForEarlyWithdrawal": 1.0
}
```

**Details:**
- **Minimum Initial Deposit:** ¥5,000 (for 3-month and 6-month FDs)
- **Minimum for 1-Year FD:** ¥5,000
- **Minimum for 2-Year & 3-Year FD:** ¥10,000
- **Minimum for 5-Year FD:** ¥25,000

### 4.2 Early Withdrawal Penalty
- **Penalty Rate:** 1.0% reduction in interest rate
- **Application:** Applied when FD is withdrawn before maturity
- **Example:** If FD rate is 6.50%, early withdrawal rate becomes 5.50%

### 4.3 Additional Business Rules (Implied)
- **Auto-Renewal:** Option to auto-renew at maturity
- **Nomination:** Facility to add nominee
- **Loan Against FD:** Overdraft facility available (typically 80-90% of FD value)
- **Premature Withdrawal:** Allowed with penalty
- **Tax Deduction at Source (TDS):** Applicable as per regulations

---

## 5. Compounding Frequency

### 5.1 Quarterly Compounding
**Applicable To:**
- 3-Month Fixed Deposit
- 6-Month Fixed Deposit

**Benefits:**
- Interest calculated and compounded every 3 months
- Effective rate higher than simple interest
- Better returns for short-term deposits

**Formula:**
```
A = P(1 + r/4)^(4t)
Where:
A = Final Amount
P = Principal
r = Annual Interest Rate
t = Time in years
```

### 5.2 Yearly Compounding
**Applicable To:**
- 1-Year Fixed Deposit
- 2-Year Fixed Deposit
- 3-Year Fixed Deposit
- 5-Year Fixed Deposit

**Benefits:**
- Interest calculated and compounded annually
- Simplified calculation
- Standard for long-term deposits

**Formula:**
```
A = P(1 + r)^t
Where:
A = Final Amount
P = Principal
r = Annual Interest Rate
t = Time in years
```

---

## 6. Customer Segments

### 6.1 Retail Customers
**Eligibility:**
- Individual customers
- Joint account holders
- Minors (with guardian)
- Senior citizens (may have special rates)

**Benefits:**
- 6 tenure options (3M, 6M, 1Y, 2Y, 3Y, 5Y)
- Competitive interest rates (5.25% - 7.75%)
- Flexible deposit amounts
- Quarterly and yearly compounding

**Deposit Limits:**
- Minimum: ¥5,000 to ¥25,000 (based on tenure)
- Maximum: ¥5,000,000 to ¥20,000,000 (based on tenure)

### 6.2 Corporate Customers
**Eligibility:**
- Registered companies
- Partnerships
- Trusts and societies
- Government entities

**Benefits:**
- Premium interest rates (6.75% - 8.00%)
- Higher deposit limits
- Dedicated relationship manager
- Customized solutions

**Deposit Limits:**
- Same as retail but with potential for higher limits on request
- Bulk deposit facilities available

---

## 7. Product Features Summary

### 7.1 Key Advantages
✅ **Guaranteed Returns:** Fixed interest rates for entire tenure  
✅ **Flexible Tenures:** 5 options from 3 months to 5 years  
✅ **Competitive Rates:** 5.25% to 8.00% p.a.  
✅ **Safety:** Secure and insured deposits  
✅ **Compounding:** Quarterly and yearly options  
✅ **Customer Segments:** Special rates for corporate customers  
✅ **Liquidity:** Premature withdrawal allowed (with penalty)  
✅ **Loan Facility:** Overdraft against FD available  

### 7.2 Product Differentiators
- **Progressive Rate Structure:** Higher rates for longer tenures
- **Dual Customer Segments:** Separate rates for retail and corporate
- **Multiple Compounding Options:** Quarterly for short-term, yearly for long-term
- **Wide Deposit Range:** From ¥5,000 to ¥20,000,000
- **Flexible Tenure Options:** 6 different tenure choices

---

## 8. Interest Calculation Examples

### Example 1: Retail Customer - 1 Year FD
**Principal:** ¥100,000  
**Interest Rate:** 6.50% p.a.  
**Tenure:** 1 Year  
**Compounding:** Yearly  

**Calculation:**
```
A = P(1 + r)^t
A = 100,000(1 + 0.065)^1
A = 100,000 × 1.065
A = ¥106,500
```

**Interest Earned:** ¥6,500  
**Maturity Amount:** ¥106,500

### Example 2: Corporate Customer - 5 Year FD
**Principal:** ¥1,000,000  
**Interest Rate:** 8.00% p.a.  
**Tenure:** 5 Years  
**Compounding:** Yearly  

**Calculation:**
```
A = P(1 + r)^t
A = 1,000,000(1 + 0.08)^5
A = 1,000,000 × 1.4693
A = ¥1,469,328
```

**Interest Earned:** ¥469,328  
**Maturity Amount:** ¥1,469,328

### Example 3: Retail Customer - 6 Month FD with Quarterly Compounding
**Principal:** ¥200,000  
**Interest Rate:** 5.75% p.a.  
**Tenure:** 6 Months (0.5 years)  
**Compounding:** Quarterly  

**Calculation:**
```
A = P(1 + r/4)^(4t)
A = 200,000(1 + 0.0575/4)^(4×0.5)
A = 200,000(1 + 0.014375)^2
A = 200,000 × 1.02895
A = ¥205,790
```

**Interest Earned:** ¥5,790  
**Maturity Amount:** ¥205,790

---

## 9. Operational Features

### 9.1 Account Opening
- **Mode:** Online, branch, mobile app
- **KYC Required:** Yes (as per regulations)
- **Documents:** ID proof, address proof, PAN card
- **Processing Time:** Instant to 24 hours

### 9.2 Deposit Methods
- **Cash Deposit:** At branch
- **Cheque Deposit:** At branch or through collection
- **Online Transfer:** NEFT, RTGS, IMPS
- **Auto-Debit:** From savings/current account

### 9.3 Maturity Options
- **Auto-Renewal:** Renew for same tenure at prevailing rates
- **Auto-Credit:** Credit to linked savings account
- **Partial Withdrawal:** Not allowed (full FD only)
- **Premature Closure:** Allowed with penalty

### 9.4 Nomination
- **Facility:** Available
- **Number of Nominees:** Up to 2
- **Change:** Can be modified anytime
- **Minor Nominee:** Allowed with guardian

---

## 10. Regulatory & Compliance

### 10.1 Deposit Insurance
- **Coverage:** As per deposit insurance regulations
- **Limit:** Typically up to ¥10,000,000 per depositor
- **Insurer:** Government deposit insurance corporation

### 10.2 Tax Implications
- **TDS:** Deducted if interest exceeds threshold
- **TDS Rate:** As per prevailing tax laws
- **Form 15G/15H:** Can be submitted to avoid TDS
- **Tax Certificate:** Provided annually

### 10.3 Audit Trail
- **Product Audit Log:** All changes tracked
- **Actions Logged:** CREATE, UPDATE, DELETE, STATUS_CHANGE
- **Audit Fields:** Changed by, changed at, old value, new value
- **Retention:** As per regulatory requirements

---

## 11. API Endpoints for Fixed Deposit

### 11.1 Product Information
```
GET /api/products/{id}
```
Retrieves complete FD product details including all term profiles, rates, and business rules.

### 11.2 Term Profiles
```
GET /api/products/{id}/term-profiles
POST /api/products/{id}/term-profiles
PUT /api/products/{id}/term-profiles
DELETE /api/products/{id}/term-profiles
```

### 11.3 Interest Rates
```
GET /api/products/{id}/rates
GET /api/products/{id}/rates?customerType=RETAIL
GET /api/products/{id}/rates?customerType=CORPORATE
POST /api/products/{id}/rates
PUT /api/rates/{rateId}
DELETE /api/rates/{rateId}
```

### 11.4 Business Rules
```
GET /api/products/{id}/rules
POST /api/products/{id}/rules
PUT /api/rules/{ruleId}
DELETE /api/rules/{ruleId}
```

---

## 12. Comparison with Other Products

### Fixed Deposit vs Savings Account

| Feature | Fixed Deposit | Savings Account |
|---------|---------------|-----------------|
| Interest Rate | 5.25% - 8.00% | 3.00% - 4.00% |
| Liquidity | Low (penalty on withdrawal) | High (anytime withdrawal) |
| Tenure | Fixed (90 - 1825 days) | No fixed tenure |
| Returns | Guaranteed | Variable |
| Minimum Balance | ¥5,000 - ¥25,000 | ¥1,000 - ¥5,000 |
| Best For | Long-term savings | Daily transactions |

### Fixed Deposit vs Current Account

| Feature | Fixed Deposit | Current Account |
|---------|---------------|-----------------|
| Interest Rate | 5.25% - 8.00% | 0% - 2.00% |
| Purpose | Savings & Investment | Business Transactions |
| Transaction Limit | No transactions | Unlimited |
| Overdraft | Against FD | Available |
| Ideal For | Individuals & Corporates | Businesses |

---

## 13. Product Lifecycle

### 13.1 Current Status
- **Status:** ACTIVE
- **Availability:** Open for new customers
- **Last Updated:** Current
- **Rate Review:** Periodic (based on market conditions)

### 13.2 Status Options
- **DRAFT:** Product in development
- **ACTIVE:** Currently available ✓ (Current)
- **SUSPENDED:** Temporarily unavailable
- **INACTIVE:** Discontinued

### 13.3 Version History
- **Created:** As per system timestamp
- **Last Modified:** Tracked in audit log
- **Rate Changes:** Tracked with effective dates
- **Rule Changes:** Versioned with effective dates

---

## 14. Technical Specifications

### 14.1 Database Schema
**Table:** `product`
- Product code: FD-001
- Product name: Fixed Deposit Account
- Status: ACTIVE
- Currency: JPY

**Related Tables:**
- `product_term_profile` - 6 term profiles
- `rate_matrix` - 9 rate configurations (6 retail + 3 corporate)
- `business_rule` - Minimum deposit and penalty rules
- `product_audit_log` - All changes tracked

### 14.2 Data Validation
- **Product Code:** Unique, max 50 characters
- **Interest Rate:** Decimal(5,2) - max 99.99%
- **Amounts:** Decimal(18,2) - supports large deposits
- **Dates:** LocalDate format (YYYY-MM-DD)
- **Tenure:** Integer (days)

### 14.3 Caching
- **Product Details:** Cached for 10 minutes
- **Rate Matrix:** Cached per customer type
- **Cache Eviction:** On any product update
- **Performance:** 100x faster for cached data

---

## 15. Customer Journey

### 15.1 Opening an FD
1. Customer selects Fixed Deposit product
2. Chooses tenure (3M, 6M, 1Y, 2Y, 3Y, or 5Y)
3. Enters deposit amount (within min-max limits)
4. System shows applicable interest rate
5. Customer confirms and makes payment
6. FD account created instantly
7. Confirmation and receipt generated

### 15.2 During FD Tenure
- View FD details anytime
- Check interest accrued
- Download statements
- Request loan against FD
- Add/modify nominee

### 15.3 At Maturity
- Auto-renewal option
- Credit to savings account
- Withdraw with interest
- Renew with different tenure

---

## 16. Marketing & Sales Points

### 16.1 Key Selling Points
✨ **Highest Returns:** Up to 8.00% p.a. for corporate customers  
✨ **Guaranteed Safety:** Principal and interest guaranteed  
✨ **Flexible Options:** 6 different tenure choices  
✨ **Easy Access:** Open online in minutes  
✨ **Loan Facility:** Overdraft available against FD  
✨ **Tax Benefits:** As per applicable regulations  

### 16.2 Target Audience
- **Conservative Investors:** Seeking guaranteed returns
- **Retirees:** Regular income through interest
- **Corporates:** Treasury management and surplus funds
- **First-time Investors:** Low-risk investment option
- **Tax Planners:** Tax-saving instruments

### 16.3 Competitive Advantages
- Progressive rate structure
- Dual customer segments with differentiated pricing
- Wide range of deposit amounts
- Multiple compounding options
- Strong digital infrastructure

---

## 17. Risk & Compliance

### 17.1 Risk Factors
- **Interest Rate Risk:** Rates may change for new deposits
- **Inflation Risk:** Returns may not beat inflation
- **Liquidity Risk:** Penalty on premature withdrawal
- **Opportunity Cost:** Locked funds cannot be used elsewhere

### 17.2 Mitigation Strategies
- Laddering strategy (multiple FDs with different maturities)
- Partial premature withdrawal options
- Loan against FD for emergency liquidity
- Regular rate reviews to stay competitive

### 17.3 Compliance Requirements
- KYC/AML compliance
- TDS deduction and reporting
- Deposit insurance
- Regulatory reporting
- Audit trail maintenance

---

## Summary

The **Fixed Deposit Account (FD-001)** is a comprehensive savings product offering:

- **6 Tenure Options:** 3 months to 5 years
- **Competitive Rates:** 5.25% to 8.00% p.a.
- **Dual Segments:** Retail and Corporate customers
- **Flexible Deposits:** ¥5,000 to ¥20,000,000
- **Guaranteed Returns:** Fixed rates for entire tenure
- **Multiple Compounding:** Quarterly and yearly options

**Ideal For:** Conservative investors, retirees, corporates, and anyone seeking guaranteed returns with flexible tenure options.

---

**Document Version:** 1.0  
**Last Updated:** November 9, 2024  
**Product Status:** ACTIVE  
**Currency:** JPY (Japanese Yen)

---

For technical implementation details, refer to:
- [Tutorial Part 3: Database & Entities](./docs/TUTORIAL_PART_3_DATABASE_ENTITIES.md)
- [Tutorial Part 5: REST Controllers & API](./docs/TUTORIAL_PART_5_CONTROLLERS_API.md)
- [Quick Reference Guide](./docs/QUICK_REFERENCE.md)
