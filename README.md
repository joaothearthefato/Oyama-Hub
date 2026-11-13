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

## Configuração local (Modo Demonstração)

1. **Sem necessidade de `.env`**: As credenciais de conexão estão diretamente em `config/database.php`, pré-configuradas para XAMPP local padrão (usuário `root`, senha vazia ou senha do laboratório SENAI `Home@spSENAI2025!`). O sistema faz detecção e fallback automático entre ambas.
2. Caso utilize outra credencial, basta editar diretamente o arquivo `config/database.php`.
3. Importe o banco de dados executando `database/schema.sql` no phpMyAdmin ou execute via CLI: `php php/setup_db.php`.
4. Aponte o Apache do XAMPP para a raiz do projeto (ex: `http://localhost/Kyokushin-Karate/`).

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
