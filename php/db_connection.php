<?php

date_default_timezone_set('America/Sao_Paulo');
mysqli_report(MYSQLI_REPORT_OFF);

require_once dirname(__DIR__) . '/config/database.php';

$host = (string) $db_config['host'];
$database = (string) $db_config['dbname'];
$username = (string) $db_config['username'];
$password = (string) $db_config['password'];
$port = (int) ($db_config['port'] ?? 3306);
$charset = (string) $db_config['charset'];

$conn = mysqli_connect($host, $username, $password, $database, $port);
if (!$conn) {
    $connectionError = mysqli_connect_error();
    error_log('Falha ao conectar ao MySQL do Oyama Hub: ' . $connectionError);
    http_response_code(503);
    exit(
        '<main style="font-family:sans-serif;max-width:680px;margin:40px auto;padding:24px">' .
        '<h1>Não foi possível conectar ao banco de dados</h1>' .
        '<p>Confira o host, o nome do banco, o usuário, a senha e a porta em ' .
        '<code>config/database.local.php</code> ou nas variáveis de ambiente do servidor.</p>' .
        '<p>Em hospedagens compartilhadas, crie o banco pelo painel da hospedagem e use o nome completo ' .
        'e o host MySQL informados pelo provedor. Depois, importe <code>database/schema.sql</code> ' .
        'no banco selecionado.</p></main>'
    );
}

if (!mysqli_set_charset($conn, $charset)) {
    $connectionError = mysqli_error($conn);
    error_log('Falha ao configurar charset MySQL do Oyama Hub: ' . $connectionError);
    http_response_code(503);
    exit('Não foi possível configurar a conexão com o banco de dados. Consulte o log do servidor.');
}

if (!mysqli_query($conn, "SET time_zone = '-03:00'")) {
    $connectionError = mysqli_error($conn);
    error_log('Falha ao configurar fuso horário MySQL do Oyama Hub: ' . $connectionError);
    http_response_code(503);
    exit('Não foi possível configurar a conexão com o banco de dados. Consulte o log do servidor.');
}
