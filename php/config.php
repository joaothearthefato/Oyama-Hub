<?php
date_default_timezone_set('America/Sao_Paulo');

// Erros do mysqli são tratados pelos retornos das funções (mysqli_query,
// mysqli_stmt_execute...) e não por exceções que interromperiam respostas JSON.
mysqli_report(MYSQLI_REPORT_OFF);

// Carrega a configuração centralizada do banco de dados (config/database.php)
// Sem dependência obrigatória do arquivo .env
require_once dirname(__DIR__) . '/config/database.php';

// Variáveis de conexão extraídas da configuração central
$host    = $db_config['host'];
$usuario = $db_config['username'];
$senha   = $db_config['password'];
$banco   = $db_config['dbname'];
$charset = $db_config['charset'];

// Conexão MySQLi (mantida para total compatibilidade com consultas legadas)
$conn = @mysqli_connect($host, $usuario, $senha, $banco);

if ($conn) {
    mysqli_set_charset($conn, $charset);
    mysqli_query($conn, "SET time_zone = '-03:00'");
} else {
    error_log("Erro de conexão MySQLi no Oyama Hub: " . mysqli_connect_error());
    die("Serviço temporariamente indisponível. Por favor, tente novamente mais tarde.");
}

// Inicializar Conexão PDO Centralizada (Disponibiliza $pdo para toda a aplicação)
$pdo = get_pdo_connection($db_config);

// Configurar o Singleton Database para arquivos que chamam Database::getConnection()
require_once __DIR__ . '/Database.php';
Database::configure($host, $banco, $usuario, $senha, $charset);
