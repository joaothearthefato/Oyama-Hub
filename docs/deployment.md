# Deploy e operação

## Ambiente (Modo Demonstração)

Para fins didáticos e demonstração prática, as credenciais do banco MySQL estão diretamente centralizadas em `config/database.php`. O sistema possui suporte nativo e fallback automático entre senha padrão vazia do XAMPP e senha de laboratório (`Home@spSENAI2025!`), dispensando o uso de arquivo `.env` para simplificar a apresentação e testes.

Caso seja necessário personalizar as credenciais, altere diretamente o arquivo `config/database.php`.

## Banco

- Instalação nova: execute `database/schema.sql`.
- Instalação existente: aplique as migrations em ordem, incluindo `002_remove_professor_account_type.sql` para substituir contas professor/sensei por aluno. O papel `admin` permanece reservado ao painel administrativo.
- `legacy/sql/schema.v2.5.sql` e `sql/schema.sql` são históricos e não devem ser usados em instalações ou migrações atuais.

## Apache/XAMPP

Ative PHP, MySQL/MariaDB, `mod_rewrite`, `mod_headers`, `mod_expires` e `mod_deflate`. Verifique o `.htaccess` em ambiente real antes de publicar.

## Migrações

O endpoint `php/setup_db.php` aceita CLI ou POST autenticado por administrador com CSRF. Em produção, prefira CLI ou pipeline de deploy.

## Recuperação de senha

O envio depende de `MAIL_FROM` e da configuração de envio do PHP no servidor. Sem um MTA/SMTP configurado, o token é armazenado, mas o usuário não receberá o link.
