# Deploy e operação

## Configuração do banco

O projeto carrega a configuração de `config/database.php`, mesclada com o arquivo local ignorado pelo Git `config/database.local.php` e com variáveis de ambiente. Variáveis de ambiente têm precedência. Não há tentativa automática de adivinhar ou alternar senhas.

Para desenvolvimento local, crie `config/database.local.php` com `host`, `dbname`, `username`, `password`, `port` e `charset`. Em hospedagem compartilhada, use exatamente o hostname MySQL, nome completo do banco, usuário, senha e porta mostrados no painel do provedor; o hostname frequentemente não é `localhost`.

## Banco

- Crie primeiro um banco vazio no phpMyAdmin ou painel da hospedagem. O usuário MySQL precisa ter permissão para criar tabelas e inserir dados nele.
- Instalação nova: selecione o banco criado e importe `database/schema.sql`; o schema não cria nem seleciona um nome fixo de banco.
- Alternativamente, depois de criar e configurar o banco, execute `php php/setup_db.php` via CLI.
- Instalação existente: aplique as migrations em ordem, incluindo `002_remove_professor_account_type.sql` para substituir contas professor/sensei por aluno. O papel `admin` permanece reservado ao painel administrativo.
- `legacy/sql/schema.v2.5.sql` e `sql/schema.sql` são históricos e não devem ser usados em instalações ou migrações atuais.

## Apache/XAMPP

Ative PHP, MySQL/MariaDB, `mod_rewrite`, `mod_headers`, `mod_expires` e `mod_deflate`. Verifique o `.htaccess` em ambiente real antes de publicar.

## Migrações

O endpoint `php/setup_db.php` aceita CLI ou POST autenticado por administrador com CSRF. Em produção, prefira CLI ou pipeline de deploy.

## Recuperação de senha

O envio depende de `MAIL_FROM` e da configuração de envio do PHP no servidor. Sem um MTA/SMTP configurado, o token é armazenado, mas o usuário não receberá o link.
