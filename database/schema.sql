-- ============================================================================
-- BANIYA COLLECTION — MySQL Relational Database Schema (phpMyAdmin Ready)
-- Database: baniya_collection
-- Engine: InnoDB | Charset: utf8mb4
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `baniya_collection`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `baniya_collection`;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `order_items`;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `wishlist_items`;
DROP TABLE IF EXISTS `wishlists`;
DROP TABLE IF EXISTS `cart_items`;
DROP TABLE IF EXISTS `carts`;
DROP TABLE IF EXISTS `product_sizes`;
DROP TABLE IF EXISTS `product_images`;
DROP TABLE IF EXISTS `products`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `newsletter_subscribers`;
DROP TABLE IF EXISTS `admin_users`;
DROP TABLE IF EXISTS `users`;

SET FOREIGN_KEY_CHECKS = 1;

-- 1. Customers / Users
CREATE TABLE `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(30) DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Categories
CREATE TABLE `categories` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `slug` VARCHAR(120) NOT NULL,
  `description` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_categories_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Products
CREATE TABLE `products` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `sku` VARCHAR(40) NOT NULL,
  `gender` ENUM('Men', 'Women', 'Unisex') NOT NULL DEFAULT 'Men',
  `category_id` INT UNSIGNED NOT NULL,
  `name` VARCHAR(180) NOT NULL,
  `slug` VARCHAR(200) NOT NULL,
  `description` TEXT NOT NULL,
  `fabric` VARCHAR(255) DEFAULT NULL,
  `care` VARCHAR(255) DEFAULT NULL,
  `price_inr` DECIMAL(10, 2) NOT NULL,
  `discount_price_inr` DECIMAL(10, 2) DEFAULT NULL,
  `badge` VARCHAR(40) DEFAULT NULL,
  `stock_status` VARCHAR(60) NOT NULL DEFAULT 'In Stock (Sample)',
  `is_bestseller` TINYINT(1) NOT NULL DEFAULT 0,
  `is_new_arrival` TINYINT(1) NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_products_sku` (`sku`),
  UNIQUE KEY `uq_products_slug` (`slug`),
  KEY `idx_products_gender_cat` (`gender`, `category_id`),
  KEY `idx_products_flags` (`is_bestseller`, `is_new_arrival`, `is_active`),
  CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Product Images
CREATE TABLE `product_images` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `product_id` INT UNSIGNED NOT NULL,
  `image_path` VARCHAR(255) NOT NULL,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_primary` TINYINT(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_product_images_product` (`product_id`),
  CONSTRAINT `fk_product_images_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Product Sizes
CREATE TABLE `product_sizes` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `product_id` INT UNSIGNED NOT NULL,
  `size_label` VARCHAR(16) NOT NULL,
  `stock_qty` INT UNSIGNED NOT NULL DEFAULT 25,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_product_size` (`product_id`, `size_label`),
  CONSTRAINT `fk_product_sizes_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Carts
CREATE TABLE `carts` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `session_token` VARCHAR(64) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_carts_session` (`session_token`),
  KEY `idx_carts_user` (`user_id`),
  CONSTRAINT `fk_carts_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Cart Items
CREATE TABLE `cart_items` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `cart_id` INT UNSIGNED NOT NULL,
  `product_id` INT UNSIGNED NOT NULL,
  `size_label` VARCHAR(16) NOT NULL DEFAULT 'M',
  `color_name` VARCHAR(60) NOT NULL DEFAULT 'Default',
  `quantity` INT UNSIGNED NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_cart_item_variant` (`cart_id`, `product_id`, `size_label`, `color_name`),
  KEY `idx_cart_items_product` (`product_id`),
  CONSTRAINT `fk_cart_items_cart` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_cart_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Wishlists
CREATE TABLE `wishlists` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `session_token` VARCHAR(64) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_wishlists_session` (`session_token`),
  KEY `idx_wishlists_user` (`user_id`),
  CONSTRAINT `fk_wishlists_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Wishlist Items
CREATE TABLE `wishlist_items` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `wishlist_id` INT UNSIGNED NOT NULL,
  `product_id` INT UNSIGNED NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_wishlist_product` (`wishlist_id`, `product_id`),
  KEY `idx_wishlist_items_product` (`product_id`),
  CONSTRAINT `fk_wishlist_items_wishlist` FOREIGN KEY (`wishlist_id`) REFERENCES `wishlists` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_wishlist_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Orders (Demo Checkout Mode — No Card Numbers, CVV, or Bank Details Stored)
CREATE TABLE `orders` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `order_number` VARCHAR(40) NOT NULL,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `customer_name` VARCHAR(120) NOT NULL,
  `customer_email` VARCHAR(190) NOT NULL,
  `customer_phone` VARCHAR(30) NOT NULL,
  `shipping_address` VARCHAR(255) NOT NULL,
  `city` VARCHAR(100) NOT NULL,
  `state` VARCHAR(100) NOT NULL,
  `postal_code` VARCHAR(20) NOT NULL,
  `subtotal_inr` DECIMAL(10, 2) NOT NULL,
  `shipping_inr` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  `total_inr` DECIMAL(10, 2) NOT NULL,
  `payment_mode` VARCHAR(40) NOT NULL DEFAULT 'Demo Checkout',
  `order_status` ENUM('Pending (Demo)', 'Confirmed (Demo)', 'Shipped (Demo)', 'Delivered (Demo)', 'Cancelled') NOT NULL DEFAULT 'Pending (Demo)',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_orders_number` (`order_number`),
  KEY `idx_orders_user` (`user_id`),
  KEY `idx_orders_email` (`customer_email`),
  CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Order Items
CREATE TABLE `order_items` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `order_id` INT UNSIGNED NOT NULL,
  `product_id` INT UNSIGNED DEFAULT NULL,
  `product_name` VARCHAR(180) NOT NULL,
  `size_label` VARCHAR(16) NOT NULL,
  `color_name` VARCHAR(60) NOT NULL DEFAULT 'Default',
  `unit_price_inr` DECIMAL(10, 2) NOT NULL,
  `quantity` INT UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  KEY `idx_order_items_order` (`order_id`),
  KEY `idx_order_items_product` (`product_id`),
  CONSTRAINT `fk_order_items_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_order_items_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Newsletter Subscribers
CREATE TABLE `newsletter_subscribers` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(190) NOT NULL,
  `source` VARCHAR(60) NOT NULL DEFAULT 'Website',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_newsletter_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Admin Users (No hardcoded credentials — use admin/setup.php once to create your admin account)
CREATE TABLE `admin_users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(80) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('superadmin', 'editor') NOT NULL DEFAULT 'superadmin',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `last_login_at` TIMESTAMP NULL DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admin_username` (`username`),
  UNIQUE KEY `uq_admin_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SEED DATA: CATEGORIES & SAMPLE PRODUCTS (From Baniya Collection Catalog)
-- ============================================================================

INSERT INTO `categories` (`id`, `name`, `slug`, `description`) VALUES
  (1, 'Oversized T-shirts', 'oversized-t-shirts', 'Drop-shoulder boxy silhouettes in heavyweight combed cotton.'),
  (2, 'Regular Fit T-shirts', 'regular-fit-t-shirts', 'Clean tailored crewnecks for everyday and smart-casual wear.'),
  (3, 'Graphic T-shirts', 'graphic-t-shirts', 'Minimalist architectural and tonal water-based prints.'),
  (4, 'Essential T-shirts', 'essential-t-shirts', 'Core everyday wardrobe staples in neutral tones.');

INSERT INTO `products`
  (`id`, `sku`, `gender`, `category_id`, `name`, `slug`, `description`, `fabric`, `care`, `price_inr`, `discount_price_inr`, `badge`, `stock_status`, `is_bestseller`, `is_new_arrival`)
VALUES
  (1, 'bc-os-01', 'Men', 1, 'Atelier Heavyweight Drop-Shoulder Tee', 'atelier-heavyweight-drop-shoulder-tee', 'Cut in a relaxed architectural silhouette from 280 GSM combed cotton jersey. Features a thick ribbed collar and dropped shoulder seam for effortless drape.', '100% Combed Ring-Spun Cotton · 280 GSM Heavyweight Jersey', 'Machine wash cold inside out. Dry flat in shade. Do not tumble dry.', 2699.00, 2299.00, 'Bestseller', 'In Stock (Sample)', 1, 0),
  (2, 'bc-os-02', 'Men', 1, 'Monolith Boxy Crewneck Tee', 'monolith-boxy-crewneck-tee', 'An elevated boxy tee engineered with enzyme-washed cotton for a lived-in matte finish and structured collar retention.', '100% Organic Cotton · 260 GSM Enzyme Washed', 'Gentle cold wash with similar colours. Steam or low iron.', 2499.00, NULL, 'New', 'In Stock (Sample)', 1, 1),
  (3, 'bc-os-03', 'Men', 1, 'Solstice Garment-Dyed Oversized Tee', 'solstice-garment-dyed-oversized-tee', 'Individually garment-dyed for subtle tonal depth and zero shrinkage. Designed with a slightly elongated hem and wide sleeve opening.', '100% Long-Staple Cotton · 270 GSM Garment-Dyed', 'Wash separately on first wash. Cold gentle cycle.', 2799.00, 2399.00, 'New', 'In Stock (Sample)', 0, 1),
  (4, 'bc-os-04', 'Men', 1, 'Studio Relaxed Pocket Oversized Tee', 'studio-relaxed-pocket-oversized-tee', 'Minimalist oversized silhouette accented with a tonal mitered chest pocket and reinforced twin-needle stitching.', '100% Combed Cotton · 265 GSM Interlock', 'Machine wash cold. Lay flat to dry.', 2599.00, NULL, 'New', 'Low Stock (Sample)', 0, 1),
  (5, 'bc-rf-01', 'Men', 2, 'Savile Supima Tailored Crew Tee', 'savile-supima-tailored-crew-tee', 'Tailored to skim the shoulders and torso cleanly without clinging. Crafted from silky extra-long staple Supima cotton.', '100% Supima Cotton · 210 GSM Mercerized Jersey', 'Machine wash cold gentle cycle. Hang dry or low tumble.', 2199.00, 1899.00, 'Bestseller', 'In Stock (Sample)', 1, 0),
  (6, 'bc-rf-02', 'Men', 2, 'Verona Mercerized Regular Tee', 'verona-mercerized-regular-tee', 'Double-mercerized for a subtle natural sheen and crisp handfeel. Designed for sharp everyday smart-casual dressing.', '100% Double-Mercerized Cotton · 200 GSM', 'Wash cold inside out. Warm iron on reverse.', 2299.00, NULL, NULL, 'In Stock (Sample)', 1, 0),
  (7, 'bc-rf-03', 'Men', 2, 'Espresso Fine-Knit Crewneck', 'espresso-fine-knit-crewneck', 'Rich espresso-dyed jersey with a clean bound collar and tailored sleeve taper for an uncluttered profile.', '100% Combed Cotton · 220 GSM Fine Knit', 'Machine wash cold. Dry flat.', 2399.00, 1999.00, 'New', 'In Stock (Sample)', 0, 1),
  (8, 'bc-gr-01', 'Men', 3, 'Architectural Line Study Graphic Tee', 'architectural-line-study-graphic-tee', 'Subtle tonal architectural line-art screen-printed using water-based inks on our signature heavyweight black jersey.', '100% Combed Cotton · 260 GSM · Water-Based Print', 'Wash cold inside out. Do not iron directly on print.', 2699.00, 2299.00, 'Bestseller', 'In Stock (Sample)', 1, 1),
  (9, 'bc-gr-02', 'Men', 3, 'Monochrome Atelier Emblem Tee', 'monochrome-atelier-emblem-tee', 'Refined botanical print on charcoal cotton. Designed for expressive visual interest.', '100% Organic Cotton · 250 GSM', 'Cold gentle wash inside out.', 2499.00, NULL, 'New', 'In Stock (Sample)', 1, 1),
  (10, 'bc-es-01', 'Men', 4, 'Core Signature Crew Tee — Jet Black', 'core-signature-crew-tee-jet-black', 'The foundation of a considered wardrobe. Clean neckline, balanced 220 GSM weight, and zero exterior branding.', '100% Combed Ring-Spun Cotton · 220 GSM', 'Machine wash cold. Tumble dry low or hang dry.', 1799.00, 1499.00, 'Bestseller', 'In Stock (Sample)', 1, 0),
  (11, 'bc-w-01', 'Women', 1, 'Solstice Women''s Oversized Coral Tee', 'solstice-womens-oversized-coral-tee', 'Relaxed drop-shoulder women''s silhouette in Dusty Coral with soft washed cotton drape and wide sleeves.', '100% Combed Cotton · 250 GSM Relaxed Jersey', 'Machine wash cold gentle cycle. Dry flat.', 2399.00, 1999.00, 'Bestseller', 'In Stock (Sample)', 1, 1),
  (12, 'bc-w-03', 'Women', 3, 'Atelier Women''s Graphic Street Tee', 'atelier-womens-graphic-street-tee', 'Contemporary graphic streetwear tee tailored in an effortless relaxed cut.', '100% Combed Cotton · 240 GSM', 'Wash cold inside out.', 2199.00, 1899.00, 'New', 'In Stock (Sample)', 1, 1);

INSERT INTO `product_images` (`product_id`, `image_path`, `sort_order`, `is_primary`) VALUES
  (1, 'assets/images/products/os-drop-ecru.jpg', 0, 1),
  (2, 'assets/images/products/os-boxy-black.jpg', 0, 1),
  (3, 'assets/images/products/os-garment-white.jpg', 0, 1),
  (4, 'assets/images/products/os-relaxed-ivory.jpg', 0, 1),
  (5, 'assets/images/products/rf-supima-white.jpg', 0, 1),
  (6, 'assets/images/products/rf-mercerized-green.jpg', 0, 1),
  (7, 'assets/images/products/rf-espresso-layer.jpg', 0, 1),
  (8, 'assets/images/products/gr-line-study.jpg', 0, 1),
  (9, 'assets/images/products/gr-botanical-studio.jpg', 0, 1),
  (10, 'assets/images/products/es-core-black.jpg', 0, 1),
  (11, 'assets/images/women/w-9.jpg', 0, 1),
  (12, 'assets/images/women/w-3.jpg', 0, 1);

INSERT INTO `product_sizes` (`product_id`, `size_label`, `stock_qty`) VALUES
  (1, 'S', 20), (1, 'M', 30), (1, 'L', 30), (1, 'XL', 20), (1, 'XXL', 15),
  (2, 'S', 20), (2, 'M', 30), (2, 'L', 25), (2, 'XL', 20), (2, 'XXL', 10),
  (3, 'S', 18), (3, 'M', 24), (3, 'L', 24), (3, 'XL', 15),
  (4, 'M', 15), (4, 'L', 15), (4, 'XL', 10), (4, 'XXL', 8),
  (5, 'S', 25), (5, 'M', 35), (5, 'L', 35), (5, 'XL', 25), (5, 'XXL', 15),
  (6, 'S', 20), (6, 'M', 30), (6, 'L', 30), (6, 'XL', 20),
  (7, 'S', 20), (7, 'M', 25), (7, 'L', 25), (7, 'XL', 18),
  (8, 'S', 20), (8, 'M', 28), (8, 'L', 28), (8, 'XL', 20),
  (9, 'S', 15), (9, 'M', 22), (9, 'L', 22), (9, 'XL', 16),
  (10, 'S', 30), (10, 'M', 40), (10, 'L', 40), (10, 'XL', 30), (10, 'XXL', 20),
  (11, 'XS', 15), (11, 'S', 25), (11, 'M', 30), (11, 'L', 25), (11, 'XL', 15),
  (12, 'XS', 15), (12, 'S', 25), (12, 'M', 28), (12, 'L', 22), (12, 'XL', 12);
