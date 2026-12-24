<?php
require_once __DIR__ . '/includes/security.php';
bc_start_session();
readfile(__DIR__ . '/new-arrivals.html');
