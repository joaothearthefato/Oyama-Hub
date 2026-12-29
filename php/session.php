<?php
// Configuração única da sessão para todas as áreas da aplicação.
if (session_status() === PHP_SESSION_NONE) {
    $https = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    $sameSite = $https ? 'None' : 'Lax';
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => $https,
        'httponly' => true,
        'samesite' => $sameSite,
    ]);
    session_start();
}
