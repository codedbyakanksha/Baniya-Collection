<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/auth-check.php';

function bc_admin_header(string $title = 'Admin — Baniya Collection'): void
{
    $admin = bc_current_admin();
    ?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?= e($title) ?></title>
  <link rel="stylesheet" href="../css/tokens.css" />
  <link rel="stylesheet" href="../css/main.css" />
  <style>
    body { background: #F6F0E8; color: #211A18; font-family: Inter, sans-serif; margin: 0; }
    .adm-bar { background: #3B0D16; color: #F6F0E8; padding: 14px 24px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; border-bottom: 1px solid rgba(200,168,120,0.4); }
    .adm-brand { font-family: 'Playfair Display', serif; font-size: 1.15rem; letter-spacing: 0.12em; color: #C8A878; text-decoration: none; }
    .adm-nav { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; }
    .adm-nav a { color: #F6F0E8; text-decoration: none; font-size: 0.82rem; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; }
    .adm-nav a:hover { color: #C8A878; }
    .adm-wrap { max-width: 1200px; margin: 32px auto; padding: 0 20px; }
    .adm-card { background: #FFFFFF; border: 1px solid #DFD4C4; padding: 24px; margin-bottom: 24px; }
    .adm-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 24px; }
    .adm-stat { background: #3B0D16; color: #F6F0E8; padding: 20px; border: 1px solid rgba(200,168,120,0.4); }
    .adm-stat span { display: block; font-size: 0.72rem; letter-spacing: 0.16em; text-transform: uppercase; color: #C8A878; margin-bottom: 6px; }
    .adm-stat strong { font-family: 'Playfair Display', serif; font-size: 2rem; }
    table.adm-table { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
    table.adm-table th, table.adm-table td { text-align: left; padding: 11px 12px; border-bottom: 1px solid #E8DFD0; }
    table.adm-table th { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.12em; color: #701C2B; }
    .adm-btn { display: inline-block; background: #701C2B; color: #F6F0E8; border: 1px solid #701C2B; padding: 9px 16px; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none; cursor: pointer; }
    .adm-btn:hover { background: #3B0D16; }
    .adm-btn-outline { background: transparent; color: #701C2B; border: 1px solid #701C2B; }
    .adm-input, .adm-select, .adm-textarea { width: 100%; padding: 10px 12px; border: 1px solid #C8A878; background: #FFF; font-size: 0.9rem; margin-bottom: 14px; }
    .adm-alert { padding: 12px 16px; margin-bottom: 16px; border-left: 4px solid #701C2B; background: #EDE4D7; font-size: 0.875rem; }
  </style>
</head>
<body>
  <header class="adm-bar">
    <a href="index.php" class="adm-brand">BANIYA COLLECTION · ADMIN</a>
    <?php if ($admin): ?>
    <nav class="adm-nav">
      <a href="index.php">Dashboard</a>
      <a href="products.php">Products</a>
      <a href="categories.php">Categories</a>
      <a href="orders.php">Orders</a>
      <a href="customers.php">Customers</a>
      <a href="../index.php">Storefront</a>
      <a href="logout.php" style="color:#C8A878;">Sign Out (<?= e($admin['username']) ?>)</a>
    </nav>
    <?php endif; ?>
  </header>
  <main class="adm-wrap">
    <?php
}

function bc_admin_footer(): void
{
    echo "</main></body></html>";
}
