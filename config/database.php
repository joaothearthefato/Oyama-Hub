<?php
/**
 * ============================================================================
 * OYAMA HUB — CONFIGURAÇÃO CENTRALIZADA DO BANCO DE DADOS
 * ============================================================================
 * 
 * Este arquivo centraliza todas as configurações de conexão com o banco MySQL
 * usando PDO e Prepared Statements.
 * 
 * Para alterar suas credenciais (ex: XAMPP local ou servidor escolar),
 * basta modificar os valores no array $db_config abaixo:
 * 
 *   - host:     Geralmente 'localhost' ou '127.0.0.1'
 *   - dbname:   Nome do banco de dados (ex: 'oyama_hub')
 *   - username: Usuário do MySQL (ex: 'root')
 *   - password: Senha do MySQL (no XAMPP padrão é vazio '', aqui configurado com a senha local)
 *   - charset:  Conjunto de caracteres (recomendado: 'utf8mb4')
 * ============================================================================
 */

$db_config = [
    'host'     => 'localhost',
    'dbname'   => 'oyama_hub',
    'username' => 'root',
    'password' => 'Home@spSENAI2025!',
    'charset'  => 'utf8mb4'
];

// Suporte opcional a arquivo local não versionado (config/database.local.php)
if (file_exists(__DIR__ . '/database.local.php')) {
    include __DIR__ . '/database.local.php';
}

// Suporte opcional a variáveis de ambiente caso existam no servidor
if (getenv('DB_HOST'))     $db_config['host']     = (string) getenv('DB_HOST');
if (getenv('DB_NAME'))     $db_config['dbname']   = (string) getenv('DB_NAME');
if (getenv('DB_USER'))     $db_config['username'] = (string) getenv('DB_USER');
if (getenv('DB_PASSWORD') !== false && getenv('DB_PASSWORD') !== '') {
    $db_config['password'] = (string) getenv('DB_PASSWORD');
}
if (getenv('DB_CHARSET'))  $db_config['charset']  = (string) getenv('DB_CHARSET');

/**
 * Cria ou retorna a instância PDO compartilhada (Singleton)
 *
 * Configurada com:
 *  - PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
 *  - PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
 *  - PDO::ATTR_EMULATE_PREPARES => false (Prepared Statements nativos contra SQL Injection)
 *  - Charset utf8mb4 e fuso horário de Brasília (-03:00)
 *
 * @param array|null $cfg Configuração opcional para sobrescrever
 * @return PDO Conexão ativa com o banco de dados
 */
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
        // Registra o erro no log interno do PHP sem expor senhas/detalhes na tela do usuário
        error_log("Erro na conexão PDO (Oyama Hub): " . $e->getMessage());
        http_response_code(503);
        die("Serviço temporariamente indisponível. Não foi possível conectar ao banco de dados com segurança.");
    }
}
