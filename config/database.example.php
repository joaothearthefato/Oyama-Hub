<?php
/**
 * ============================================================================
 * OYAMA HUB — EXEMPLO DE CONFIGURAÇÃO DE BANCO DE DADOS
 * ============================================================================
 * 
 * Copie este arquivo para 'database.php' e informe suas credenciais locais.
 * NUNCA envie senhas reais de produção para repositórios públicos (GitHub/GitLab).
 * ============================================================================
 */

$db_config = [
    'host'     => 'localhost',
    'dbname'   => 'oyama_hub',
    'username' => 'root',
    'password' => '', // No XAMPP padrão geralmente a senha do root é vazia
    'charset'  => 'utf8mb4'
];

function get_pdo_connection(?array $cfg = null): PDO {
    static $pdo = null;

    if ($pdo !== null && $cfg === null) {
        return $pdo;
    }

    global $db_config;
    $c = $cfg ?? $db_config;

    $dsn = sprintf(
        'mysql:host=%s;dbname=%s;charset=%s',
        $c['host'],
        $c['dbname'],
        $c['charset']
    );

    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
        PDO::MYSQL_ATTR_INIT_COMMAND => sprintf(
            "SET NAMES %s COLLATE utf8mb4_unicode_ci, time_zone = '-03:00'",
            $c['charset']
        )
    ];

    try {
        $instance = new PDO($dsn, $c['username'], $c['password'], $options);
        if ($cfg === null) {
            $pdo = $instance;
        }
        return $instance;
    } catch (PDOException $e) {
        error_log("Erro na conexão PDO: " . $e->getMessage());
        http_response_code(503);
        die("Serviço temporariamente indisponível. Não foi possível conectar ao banco de dados com segurança.");
    }
}
