-- phpMyAdmin SQL Dump
-- version 2.10.1
-- http://www.phpmyadmin.net
-- 
-- Host: localhost
-- Generation Time: Dec 22, 2026 at 12:19 PM
-- Server version: 5.0.41
-- PHP Version: 5.2.3

SET SQL_MODE="NO_AUTO_VALUE_ON_ZERO";

-- 
-- Database: `shopping_db`
-- 

-- --------------------------------------------------------

-- 
-- Table structure for table `products`
-- 

CREATE TABLE `products` (
  `product_id` int(11) NOT NULL auto_increment,
  `product_name` varchar(100) default NULL,
  `original_price` decimal(10,2) default NULL,
  `discount_percentage` decimal(5,2) default NULL,
  `discount_amount` decimal(10,2) default NULL,
  `final_price` decimal(10,2) default NULL,
  PRIMARY KEY  (`product_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 AUTO_INCREMENT=8 ;

-- 
-- Dumping data for table `products`
-- 

INSERT INTO `products` (`product_id`, `product_name`, `original_price`, `discount_percentage`, `discount_amount`, `final_price`) VALUES 
(1, 'shoes', 1000.00, 10.00, 100.00, 900.00),
(2, 'Phone', 10000.00, 50.00, 5000.00, 5000.00),
(5, 'Laptop', 50000.00, 10.00, 5000.00, 45000.00),
(6, 'Charger1', 1000.00, 10.00, 100.00, 900.00),
(7, 'Fan', 5000.00, 10.00, 500.00, 4500.00);
