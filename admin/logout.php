<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/security.php';
bc_start_session();
unset($_SESSION['bc_admin']);
header('Location: login.php');
exit;
