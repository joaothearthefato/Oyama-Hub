<?php
/**
 * ============================================================================
 * OYAMA HUB — CONFIGURAÇÃO DO BANCO DE DADOS (MODO DEMONSTRAÇÃO)
 * ============================================================================
 * 
 * PROJETO ACADÊMICO / DEMONSTRAÇÃO (SENAI-SP)
 * 
 * Para facilitar a apresentação e a execução em qualquer ambiente XAMPP,
 * as credenciais estão centralizadas e expostas diretamente abaixo.
 * 
 * >> NÃO É NECESSÁRIO CRIAR OU CONFIGURAR ARQUIVO .ENV <<
 * 
 * Se você estiver rodando em uma máquina diferente, basta alterar os valores
 * no array $db_config abaixo:
 *   - 'host'     => 'localhost'
 *   - 'dbname'   => 'oyama_hub'
 *   - 'username' => 'root'
 *   - 'password' => '' (no XAMPP padrão é vazio; no laboratório SENAI pode ser 'Home@spSENAI2025!')
 * ============================================================================
 */

$db_config = [
    'host'     => 'localhost',
    'dbname'   => 'oyama_hub',
    'username' => 'root',
    'password' => 'Home@spSENAI2025!', // Altere diretamente aqui se sua senha for vazia ''
    'charset'  => 'utf8mb4'
];

// Suporte opcional a arquivo local (apenas se existir)
if (file_exists(__DIR__ . '/database.local.php')) {
    include __DIR__ . '/database.local.php';
}

// Suporte opcional a variáveis de ambiente (caso o servidor as defina)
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
 * Inclui auto-fallback entre senha SENAI e senha vazia (padrão XAMPP)
 * para garantir que o projeto funcione em qualquer máquina de apresentação.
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
        // Fallback automático para apresentação: se falhar com a senha informada,
        // tenta alternar automaticamente entre senha vazia (XAMPP padrão) e senha do laboratório
        $fallbackPassword = ($c['password'] === '') ? 'Home@spSENAI2025!' : '';
        try {
            $instance = new PDO($dsn, $c['username'], $fallbackPassword, $options);
            if ($cfg === null) {
                $db_config['password'] = $fallbackPassword;
                $pdo = $instance;
            }
            return $instance;
        } catch (PDOException $eFallback) {
            error_log("Erro na conexão PDO (Oyama Hub): " . $eFallback->getMessage());
            http_response_code(503);
            die(
                "<div style='font-family: sans-serif; max-width: 600px; margin: 40px auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px; background: #fff5f5; color: #9b2c2c;'>" .
                "<h2 style='margin-top:0;'>Erro de Conexão com o Banco de Dados</h2>" .
                "<p>Não foi possível conectar ao banco de dados <strong>" . htmlspecialchars($c['dbname']) . "</strong> no servidor <strong>" . htmlspecialchars($c['host']) . "</strong> com o usuário <strong>" . htmlspecialchars($c['username']) . "</strong>.</p>" .
                "<p><strong>Modo Demonstração:</strong></p>" .
                "<ul>" .
                "<li>Verifique se o MySQL está iniciado no Painel do XAMPP.</li>" .
                "<li>As credenciais podem ser editadas diretamente no arquivo <code>config/database.php</code>.</li>" .
                "<li>O banco pode ser criado/populado importando <code>database/schema.sql</code> no phpMyAdmin.</li>" .
                "</ul>" .
                "</div>"
            );
        }
    }
}
