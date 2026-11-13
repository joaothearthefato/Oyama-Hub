<?php
date_default_timezone_set('America/Sao_Paulo');

// Erros do mysqli são tratados pelos retornos das funções (mysqli_query,
// mysqli_stmt_execute...) e não por exceções que interromperiam respostas JSON.
mysqli_report(MYSQLI_REPORT_OFF);

// Carrega a configuração centralizada do banco de dados (config/database.php)
// Sem dependência obrigatória de arquivo .env
require_once dirname(__DIR__) . '/config/database.php';

// Variáveis de conexão extraídas da configuração central
$host    = $db_config['host'];
$usuario = $db_config['username'];
$senha   = $db_config['password'];
$banco   = $db_config['dbname'];
$charset = $db_config['charset'];

// Conexão MySQLi com fallback para demonstração (compatibilidade legado)
$conn = @mysqli_connect($host, $usuario, $senha, $banco);

if (!$conn) {
    // Tenta fallback entre senha padrão XAMPP vazia e senha SENAI
    $fallbackSenha = ($senha === '') ? 'Home@spSENAI2025!' : '';
    $conn = @mysqli_connect($host, $usuario, $fallbackSenha, $banco);
    if ($conn) {
        $senha = $fallbackSenha;
        $db_config['password'] = $fallbackSenha;
    }
}

if ($conn) {
    mysqli_set_charset($conn, $charset);
    mysqli_query($conn, "SET time_zone = '-03:00'");
} else {
    error_log("Erro de conexão MySQLi no Oyama Hub: " . mysqli_connect_error());
    die(
        "<div style='font-family: sans-serif; max-width: 600px; margin: 40px auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px; background: #fff5f5; color: #9b2c2c;'>" .
        "<h2 style='margin-top:0;'>Erro de Conexão MySQLi</h2>" .
        "<p>Não foi possível conectar ao banco de dados <strong>" . htmlspecialchars($banco) . "</strong> com o usuário <strong>" . htmlspecialchars($usuario) . "</strong>.</p>" .
        "<p>Verifique se o MySQL está rodando no XAMPP ou ajuste a senha em <code>config/database.php</code>.</p>" .
        "</div>"
    );
}

// Inicializar Conexão PDO Centralizada (Disponibiliza $pdo para toda a aplicação)
$pdo = get_pdo_connection($db_config);

// Configurar o Singleton Database para arquivos que chamam Database::getConnection()
require_once __DIR__ . '/Database.php';
Database::configure($host, $banco, $usuario, $senha, $charset);
