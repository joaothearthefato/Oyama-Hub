# Oyama Hub

Plataforma web para praticantes de Karate Kyokushin organizarem treinos, estudarem Katas e Kihons e acompanharem a evolução por graduação.

## Estrutura

- `index.html`: landing page pública.
- `php/`: entrypoints públicos, autenticação, infraestrutura e área administrativa.
- `dashboard/`: páginas e handlers compatíveis da área do aluno.
- `includes/`: componentes PHP compartilhados.
- `css/`, `js/`, `img/`: assets públicos organizados por responsabilidade.
- `database/`: schema canônico e migrations incrementais.
- `uploads/`: arquivos de usuário; não contém código executável.
- `tests/`: smoke tests executáveis localmente.
- `docs/`: auditorias, requisitos e documentação operacional.
- `legacy/`: arquivos históricos sem referências ativas, mantidos para consulta.

## Configuração do banco de dados

1. Inicie Apache e MySQL/MariaDB. No phpMyAdmin ou painel da hospedagem, crie um banco vazio com charset `utf8mb4`.
2. Crie `config/database.local.php` (esse arquivo é ignorado pelo Git) e informe os dados do banco:

   ```php
   <?php
   $db_config = [
       'host' => 'localhost',
       'dbname' => 'oyama_hub',
       'username' => 'root',
       'password' => '',
       'port' => 3306,
       'charset' => 'utf8mb4',
   ];
   ```

   Use os valores do provedor em hospedagem compartilhada — especialmente o host MySQL e o nome completo do banco. Não presuma que `localhost` ou `oyama_hub` sejam válidos fora do ambiente local.
3. No phpMyAdmin, selecione o banco criado e importe `database/schema.sql`. O arquivo cria tabelas e dados iniciais dentro do banco selecionado.
4. A alternativa é executar `php php/setup_db.php` pela CLI depois de configurar a conexão e criar o banco.
5. Aponte o Apache para a raiz do projeto (ex.: `http://localhost/Kyokushin-Karate/`).

Em servidores que oferecem variáveis de ambiente, use `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` e, se necessário, `DB_PORT` e `DB_CHARSET`. As variáveis de ambiente têm precedência sobre `config/database.local.php`.

## Testes

No PowerShell:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\tests\smoke.ps1
```

O smoke test valida sintaxe PHP/JavaScript, arquivos críticos e integridade do schema canônico.

## Convenções

- Use `require_once __DIR__ . '/...'` para dependências PHP internas.
- `database/schema.sql` é a fonte oficial para novas instalações.
- `sql/` não é mais usado para migrações operacionais.
- URLs públicas existentes são mantidas por compatibilidade; reorganizações futuras devem usar wrappers ou redirects testados.

## Documentação

Consulte [docs/architecture.md](docs/architecture.md), [docs/deployment.md](docs/deployment.md) e [docs/AUDITORIA_WEB_COMPLETA.md](docs/AUDITORIA_WEB_COMPLETA.md).
