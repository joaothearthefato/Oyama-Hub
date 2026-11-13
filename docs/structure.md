# Mapa de estrutura

## Organização atual

Os arquivos são agrupados na raiz do repositório por tipo e responsabilidade. As pastas de runtime mantêm seus caminhos porque URLs, includes e assets dependem deles.

```text
.
├── index.html                 # entrada pública
├── config/                    # configuração da conexão
├── css/                       # tokens e estilos por área/página
├── dashboard/                 # páginas e ações da área do aluno
├── database/                  # schema atual e migrations
├── docs/                      # arquitetura, operação, auditoria e referências
├── img/                       # imagens usadas pelo site
├── includes/                  # componentes PHP compartilhados
├── js/                        # scripts ativos do frontend
├── legacy/                    # schema SQL histórico, fora do runtime
├── php/                       # autenticação, infraestrutura e administração
│   └── admin/api/             # endpoints da área administrativa
├── tests/                     # verificações locais
└── uploads/                   # arquivos enviados por usuários
```

Arquivos de entrada, configuração do servidor e documentação geral permanecem na raiz (`README.md`, `.htaccess`, `robots.txt` e `sitemap.xml`).

### Convenções

- Mantenha CSS, JavaScript e imagens em suas pastas próprias; não copie assets para páginas PHP.
- Agrupe páginas e handlers por área: `dashboard/` para o aluno e `php/admin/` para administração.
- Use `database/schema.sql` como schema canônico e `database/migrations/` para alterações incrementais.
- Guarde material histórico em `legacy/`; não adicione referências ativas a essa pasta.
- Antes de remover ou mover um arquivo, procure referências em HTML, PHP, CSS, JavaScript, configuração do Apache e documentação.
- Preserve caminhos públicos existentes. Reorganizar arquivos de runtime exige atualizar includes/URLs e testar no Apache local.

## Histórico da reorganização

### Estrutura anterior

```text
index.html
php/                 entrypoints, autenticação, infraestrutura e admin
php/admin/           telas administrativas
php/admin/api/       APIs administrativas
dashboard/           telas e handlers do aluno
includes/            componentes PHP compartilhados
css/                 tokens, landing, dashboard, admin e módulos
js/                  scripts compartilhados e landing
img/                 imagens públicas
database/            schema canônico e migrations
sql/                 schema histórico duplicado
uploads/              uploads de perfil
tests/               smoke test
documentação na raiz
```

### Estrutura resultante

```text
.
├── index.html                 # entrada pública preservada
├── php/                       # entrypoints compatíveis e backend atual
├── dashboard/                 # área do aluno preservada
├── includes/                 # componentes compartilhados
├── css/ js/ img/              # assets ativos preservados
├── database/                  # schema e migrations oficiais
├── uploads/                   # storage público restrito
├── tests/                     # testes
├── docs/                      # auditorias, arquitetura, deploy e referências
├── legacy/                    # arquivos sem referências ativas
├── README.md
├── config/
└── .gitignore
```

## Arquivos movidos e removidos

```text
AUDITORIA_WEB_COMPLETA.md -> docs/AUDITORIA_WEB_COMPLETA.md
RequisitosSites.docx      -> docs/reference/RequisitosSites.docx
php/navbar.php, css/perfil_aluno.css e css/registro.css -> removidos após confirmar ausência de referências ativas
sql/schema.sql             -> legacy/sql/schema.v2.5.sql (mantido como referência histórica)
```

## Decisões de compatibilidade

Não foram movidos `php/`, `dashboard/`, `includes/`, `css/`, `js/` ou `img/`: seus caminhos aparecem em HTML, PHP, JavaScript, CSS, redirects, formulários e URLs públicas. Mover esses grupos exige wrappers/rewrite e testes HTTP em Apache real.

A próxima etapa natural é criar uma camada `app/` atrás dos entrypoints existentes, começando por serviços de autenticação, treinos e notas, sem alterar as URLs públicas.
