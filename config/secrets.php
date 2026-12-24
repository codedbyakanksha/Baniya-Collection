<?php
/**
 * BANIYA COLLECTION — Local XAMPP Credentials (Protected by .htaccess)
 * Update these values for your local/production MySQL server.
 */
return [
    'db_host' => getenv('BC_DB_HOST') ?: '127.0.0.1',
    'db_port' => getenv('BC_DB_PORT') ?: '3306',
    'db_name' => getenv('BC_DB_NAME') ?: 'baniya_collection',
    'db_user' => getenv('BC_DB_USER') ?: 'root',
    'db_pass' => getenv('BC_DB_PASS') !== false ? getenv('BC_DB_PASS') : '',
    'db_charset' => 'utf8mb4',
];
