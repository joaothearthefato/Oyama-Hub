$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$phpCommand = Get-Command php -ErrorAction SilentlyContinue
if ($phpCommand) {
    $php = $phpCommand.Source
} elseif (Test-Path 'C:\xampp\php\php.exe') {
    $php = 'C:\xampp\php\php.exe'
} else {
    $laragonPhp = Get-ChildItem 'C:\laragon\bin\php' -Filter php.exe -Recurse -ErrorAction SilentlyContinue |
        Sort-Object FullName -Descending |
        Select-Object -First 1 -ExpandProperty FullName
    if (-not $laragonPhp) { throw 'PHP CLI não encontrado no PATH, XAMPP ou Laragon.' }
    $php = $laragonPhp
}

$phpFiles = Get-ChildItem -Recurse -Filter *.php | Where-Object { $_.FullName -notmatch '\\uploads\\' }
foreach ($file in $phpFiles) {
    & $php -l $file.FullName *> $null
    if ($LASTEXITCODE -ne 0) { throw "Sintaxe PHP inválida: $($file.FullName)" }
}

# Verificação opcional de JS se o Node.js estiver disponível
$node = Get-Command node -ErrorAction SilentlyContinue
if ($node) {
    $jsFiles = Get-ChildItem js -Filter *.js
    foreach ($file in $jsFiles) {
        & node --check $file.FullName
        if ($LASTEXITCODE -ne 0) { throw "Sintaxe JavaScript inválida: $($file.FullName)" }
    }
}

# Credenciais podem estar expostas diretamente para fins didáticos/demonstração (modo simplificado)

$required = @(
    'config/database.php',
    'php/db_connection.php',
    'php/session.php',
    'php/csrf.php',
    'php/solicitar_recuperacao.php',
    'php/redefinir_senha.php',
    'database/schema.sql',
    'database/migrations/001_create_anotacoes.sql',
    'database/migrations/002_remove_professor_account_type.sql',
    'uploads/perfil/.htaccess'
)
foreach ($path in $required) {
    if (-not (Test-Path $path)) { throw "Arquivo obrigatório ausente: $path" }
}

$schema = Get-Content -Raw database/schema.sql
foreach ($table in @('anotacoes', 'password_resets')) {
    if ($schema -notmatch "CREATE TABLE IF NOT EXISTS $table") { throw "Tabela ausente no schema canônico: $table" }
}
if ($schema -notmatch "tipo\s+ENUM\('aluno','admin'\)") { throw 'O schema deve manter apenas contas de aluno e administradores técnicos.' }
if ($schema -match '(?im)^\s*(CREATE DATABASE|USE\s+)') { throw 'O schema não deve criar/selecionar um nome fixo de banco.' }

$databaseEnvKeys = @('DB_HOST', 'DB_NAME', 'DB_USER', 'DB_PASSWORD', 'DB_PORT', 'DB_CHARSET')
$previousDatabaseEnv = @{}
foreach ($key in $databaseEnvKeys) { $previousDatabaseEnv[$key] = [Environment]::GetEnvironmentVariable($key, 'Process') }
try {
    $env:DB_HOST = 'db.test.invalid'
    $env:DB_NAME = 'test_database'
    $env:DB_USER = 'test_user'
    $env:DB_PASSWORD = ''
    $env:DB_PORT = '3307'
    $env:DB_CHARSET = 'utf8mb4'
    $configJson = & $php -r 'require $argv[1]; echo json_encode($db_config);' (Join-Path $root 'config\database.php')
    if ($LASTEXITCODE -ne 0) { throw 'Não foi possível carregar config/database.php com variáveis de ambiente.' }
    $databaseConfig = $configJson | ConvertFrom-Json
    if ($databaseConfig.host -ne 'db.test.invalid' -or $databaseConfig.dbname -ne 'test_database' -or
        $databaseConfig.username -ne 'test_user' -or $databaseConfig.password -ne '' -or
        $databaseConfig.port -ne 3307) {
        throw 'A configuração do banco não respeitou as variáveis de ambiente.'
    }
} finally {
    foreach ($key in $databaseEnvKeys) {
        [Environment]::SetEnvironmentVariable($key, $previousDatabaseEnv[$key], 'Process')
    }
}

Write-Output "SMOKE_OK PHP=$($phpFiles.Count) JS=$($jsFiles.Count)"
