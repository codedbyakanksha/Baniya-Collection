<?php
/**
 * BANIYA COLLECTION — Reusable PHP Header Include (Storefront & PHP Views)
 */
require_once __DIR__ . '/security.php';
bc_start_session();
$pageTitle = $pageTitle ?? 'BANIYA COLLECTION — Contemporary Men\'s & Women\'s Fashion';
$basePath = $basePath ?? '';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?= e($pageTitle) ?></title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="<?= e($basePath) ?>css/tokens.css" />
  <link rel="stylesheet" href="<?= e($basePath) ?>css/main.css" />
  <link rel="stylesheet" href="<?= e($basePath) ?>css/components.css" />
  <link rel="stylesheet" href="<?= e($basePath) ?>css/pages.css" />
</head>
<body>
  <div id="site-header-mount"></div>
