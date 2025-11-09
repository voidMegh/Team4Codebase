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