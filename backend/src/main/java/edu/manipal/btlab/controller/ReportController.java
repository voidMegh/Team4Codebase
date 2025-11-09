package edu.manipal.btlab.controller;

import edu.manipal.btlab.dto.ProductSummaryDTO;
import edu.manipal.btlab.dto.RateMatrixDTO;
import edu.manipal.btlab.entity.Product;
import edu.manipal.btlab.entity.RateMatrix;
import edu.manipal.btlab.repository.ProductRepository;
import edu.manipal.btlab.repository.RateMatrixRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:3000")
public class ReportController {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private RateMatrixRepository rateMatrixRepository;

    /**
     * Report: Product list based on filter criteria
     * Filters: status, currency, productCode
     */
    @GetMapping("/products")
    public List<ProductSummaryDTO> getProductReport(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String currency,
            @RequestParam(required = false) String productCode) {
        
        List<Product> products = productRepository.findAll();
        
        // Apply filters
        if (status != null && !status.isEmpty()) {
            products = products.stream()
                .filter(p -> p.getStatus().name().equalsIgnoreCase(status))
                .collect(Collectors.toList());
        }
        
        if (currency != null && !currency.isEmpty()) {
            products = products.stream()
                .filter(p -> p.getCurrency().name().equalsIgnoreCase(currency))
                .collect(Collectors.toList());
        }
        
        if (productCode != null && !productCode.isEmpty()) {
            products = products.stream()
                .filter(p -> p.getProductCode().toLowerCase().contains(productCode.toLowerCase()))
                .collect(Collectors.toList());
        }
        
        return products.stream().map(p -> {
            ProductSummaryDTO dto = new ProductSummaryDTO();
            dto.setId(p.getId());
            dto.setProductCode(p.getProductCode());
            dto.setProductName(p.getProductName());
            dto.setStatus(p.getStatus());
            return dto;
        }).collect(Collectors.toList());
    }

    /**
     * Report: Active products only
     */
    @GetMapping("/products/active")
    public List<ProductSummaryDTO> getActiveProducts() {
        return productRepository.findAll().stream()
            .filter(p -> p.getStatus() == Product.Status.ACTIVE)
            .map(p -> {
                ProductSummaryDTO dto = new ProductSummaryDTO();
                dto.setId(p.getId());
                dto.setProductCode(p.getProductCode());
                dto.setProductName(p.getProductName());
                dto.setStatus(p.getStatus());
                return dto;
            })
            .collect(Collectors.toList());
    }

    /**
     * Report: Interest rates for a specific product
     */
    @GetMapping("/products/{productId}/interest-rates")
    public List<RateMatrixDTO> getInterestRateReport(@PathVariable Long productId) {
        List<RateMatrix> rates = rateMatrixRepository.findByProductId(productId);
        
        return rates.stream().map(rate -> {
            RateMatrixDTO dto = new RateMatrixDTO();
            dto.setId(rate.getId());
            dto.setCustomerType(rate.getCustomerType());
            dto.setTermFromDays(rate.getTermFromDays());
            dto.setTermToDays(rate.getTermToDays());
            dto.setInterestRate(rate.getInterestRate());
            dto.setEffectiveFrom(rate.getEffectiveFrom());
            dto.setEffectiveTo(rate.getEffectiveTo());
            dto.setCreatedAt(rate.getCreatedAt());
            return dto;
        }).collect(Collectors.toList());
    }

    /**
     * Report: Interest rates across all products
     */
    @GetMapping("/interest-rates")
    public Map<String, Object> getAllInterestRates(
            @RequestParam(required = false) String customerType,
            @RequestParam(required = false) BigDecimal minRate,
            @RequestParam(required = false) BigDecimal maxRate) {
        
        List<RateMatrix> rates = rateMatrixRepository.findAll();
        
        // Apply filters
        if (customerType != null && !customerType.isEmpty()) {
            rates = rates.stream()
                .filter(r -> r.getCustomerType().name().equalsIgnoreCase(customerType))
                .collect(Collectors.toList());
        }
        
        if (minRate != null) {
            rates = rates.stream()
                .filter(r -> r.getInterestRate().compareTo(minRate) >= 0)
                .collect(Collectors.toList());
        }
        
        if (maxRate != null) {
            rates = rates.stream()
                .filter(r -> r.getInterestRate().compareTo(maxRate) <= 0)
                .collect(Collectors.toList());
        }
        
        List<Map<String, Object>> rateData = rates.stream().map(rate -> {
            Map<String, Object> data = new HashMap<>();
            data.put("productId", rate.getProduct().getId());
            data.put("productCode", rate.getProduct().getProductCode());
            data.put("productName", rate.getProduct().getProductName());
            data.put("customerType", rate.getCustomerType());
            data.put("termFromDays", rate.getTermFromDays());
            data.put("termToDays", rate.getTermToDays());
            data.put("interestRate", rate.getInterestRate());
            data.put("effectiveFrom", rate.getEffectiveFrom());
            data.put("effectiveTo", rate.getEffectiveTo());
            return data;
        }).collect(Collectors.toList());
        
        Map<String, Object> response = new HashMap<>();
        response.put("totalRecords", rateData.size());
        response.put("rates", rateData);
        
        return response;
    }

    /**
     * Report: Product statistics
     */
    @GetMapping("/products/statistics")
    public Map<String, Object> getProductStatistics() {
        List<Product> allProducts = productRepository.findAll();
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalProducts", allProducts.size());
        stats.put("activeProducts", allProducts.stream().filter(p -> p.getStatus() == Product.Status.ACTIVE).count());
        stats.put("inactiveProducts", allProducts.stream().filter(p -> p.getStatus() == Product.Status.INACTIVE).count());
        stats.put("draftProducts", allProducts.stream().filter(p -> p.getStatus() == Product.Status.DRAFT).count());
        stats.put("suspendedProducts", allProducts.stream().filter(p -> p.getStatus() == Product.Status.SUSPENDED).count());
        
        // Group by currency
        Map<String, Long> byCurrency = allProducts.stream()
            .collect(Collectors.groupingBy(p -> p.getCurrency().name(), Collectors.counting()));
        stats.put("productsByCurrency", byCurrency);
        
        return stats;
    }
}
