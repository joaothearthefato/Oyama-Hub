# 🥋 OYAMA HUB — Documentação Completa (Raio-X do Projeto)

> **Plataforma de gerenciamento de treinos e estudo de Kyokushin Karate**
> Stack: PHP 8+ · MySQL · HTML/CSS/JS Vanilla · XAMPP

---

## 📋 Sumário

1. [Visão Geral](#-1-visão-geral)
2. [Arquitetura e Estrutura de Arquivos](#-2-arquitetura-e-estrutura-de-arquivos)
3. [Banco de Dados](#-3-banco-de-dados)
4. [Sistema de Autenticação e Segurança](#-4-sistema-de-autenticação-e-segurança)
5. [Páginas Públicas (Pré-login)](#-5-páginas-públicas-pré-login)
6. [Área do Aluno (Dashboard)](#-6-área-do-aluno-dashboard)
7. [Painel Administrativo](#-7-painel-administrativo)
8. [Sistema de Estilos (CSS)](#-8-sistema-de-estilos-css)
9. [JavaScript e Interatividade](#-9-javascript-e-interatividade)
10. [Componentes Reutilizáveis (Includes)](#-10-componentes-reutilizáveis-includes)
11. [APIs REST Internas](#-11-apis-rest-internas)
12. [Fluxos de Navegação Completos](#-12-fluxos-de-navegação-completos)
13. [Conteúdo Técnico (Kyokushin)](#-13-conteúdo-técnico-kyokushin)
14. [SEO e Metadados](#-14-seo-e-metadados)
15. [Configuração e Deploy](#-15-configuração-e-deploy)

---

## 🌐 1. Visão Geral

**Oyama Hub** é uma aplicação web full-stack para praticantes de **Kyokushin Karate**. Permite que alunos registrem treinos, estudem Katas e Kihons com vídeos do YouTube, acompanhem seu progresso e façam anotações pessoais. Administradores gerenciam todo o conteúdo da plataforma via painel dedicado.

### Propósito

| Para quem | O que oferece |
|-----------|---------------|
| **Alunos** | Registrar treinos, estudar Katas/Kihons, acompanhar progresso, fazer anotações |
| **Professores** | Mesmas funcionalidades de aluno (papel intermediário) |
| **Administradores** | CRUD completo de usuários, Katas, Kihons, Exercícios, Faixas e visualização de logs |

### Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| **Backend** | PHP 8+ com MySQLi e PDO |
| **Banco de Dados** | MySQL (banco `oyama_hub`) |
| **Frontend** | HTML5 + CSS3 Vanilla + JavaScript ES6+ |
| **Servidor Local** | XAMPP (Apache + MySQL) |
| **Fontes** | Google Fonts: Cormorant Garamond, Inter, Bebas Neue, Oswald, Noto Serif JP |

---

## 🗂️ 2. Arquitetura e Estrutura de Arquivos

```
Kyokushin-Karate/
├── index.html                  ← Landing Page pública (SPA estática)
├── .htaccess                   ← Regras Apache (rewrite, segurança)
├── robots.txt                  ← Diretivas para crawlers
├── sitemap.xml                 ← Mapa do site para SEO
│
├── config/
│   ├── database.php            ← Configuração PDO centralizada (Singleton)
│   └── database.example.php   ← Template para configuração local
│
├── php/                        ← Backend PHP principal
│   ├── session.php             ← Inicialização segura de sessão
│   ├── config.php              ← Conexão MySQLi (usada pela maioria das páginas)
│   ├── csrf.php                ← Sistema CSRF centralizado
│   ├── auth_check.php          ← Middleware de autenticação e autorização
│   ├── login.php               ← Login de usuários
│   ├── logout.php              ← Encerramento de sessão
│   ├── registro.php            ← Cadastro de novos alunos
│   ├── registrar_aluno.php     ← Handler POST do registro
│   ├── dashboard.php           ← Página home do aluno (KPIs)
│   ├── redefinir_senha.php     ← Redefinição de senha via token
│   ├── solicitar_recuperacao.php ← Solicitação de link de recuperação
│   ├── acessibilidade.php      ← Página de declaração de acessibilidade
│   ├── Database.php            ← Classe OOP alternativa de conexão
│   ├── setup_db.php            ← Script de setup inicial do banco
│   └── admin/                  ← Painel Administrativo
│       ├── header.php          ← Shell HTML do admin (sidebar, nav)
│       ├── footer.php          ← Footer e scripts do admin
│       ├── index.php           ← Dashboard admin (KPIs globais + logs)
│       ├── users.php           ← Gestão de usuários
│       ├── katas.php           ← Gestão de Katas
│       ├── kihons.php          ← Gestão de Kihons
│       ├── exercicios.php      ← Gestão de Exercícios
│       ├── faixas.php          ← Gestão de Faixas
│       ├── treinos.php         ← Visualização de treinos (admin)
│       ├── progresso.php       ← Visão de progresso (admin)
│       ├── configuracoes.php   ← Configurações do sistema
│       └── api/                ← APIs REST do admin
│           ├── bootstrap.php   ← Setup das rotas da API
│           ├── users.php       ← API de usuários
│           ├── katas.php       ← API de Katas
│           ├── kihons.php      ← API de Kihons
│           ├── exercicios.php  ← API de Exercícios
│           ├── faixas.php      ← API de Faixas
│           ├── treinos.php     ← API de Treinos
│           ├── progresso.php   ← API de Progresso
│           └── stats.php       ← API de Estatísticas
│
├── dashboard/                  ← Páginas do aluno autenticado
│   ├── treinos.php             ← Registro e listagem de treinos
│   ├── katas.php               ← Biblioteca de Katas com vídeos
│   ├── kihons.php              ← Biblioteca de Kihons com vídeos
│   ├── progresso.php           ← Gráficos e histórico de progresso
│   ├── perfil.php              ← Perfil do usuário (edição, foto)
│   ├── anotacoes.php           ← Caderno de anotações pessoais
│   ├── atualizar_treino.php    ← Handler POST de edição de treino
│   ├── deletar_treino.php      ← Handler POST de exclusão de treino
│   ├── editar_treino.php       ← Formulário de edição de treino
│   ├── foto_perfil.php         ← Handler de upload/remoção de foto
│   ├── registrar_treino.php    ← Handler POST de novo treino
│   └── toggle_progresso.php    ← Toggle de conclusão de Kata/Kihon
│
├── css/                        ← Estilos
│   ├── tokens.css              ← Design tokens globais (vars CSS)
│   ├── landing-redesign.css    ← Estilos da landing page
│   ├── registerlogin.css       ← Estilos de login/registro
│   ├── internal-redesign.css   ← Base interna reutilizável
│   ├── dashboard.css           ← Layout base do dashboard
│   ├── dash_home.css           ← Home do aluno (KPIs, gráfico)
│   ├── treinos.css             ← Página de treinos
│   ├── katas.css               ← Página de Katas
│   ├── kihon.css               ← Página de Kihons
│   ├── perfil.css              ← Página de perfil
│   ├── progresso.css           ← Página de progresso
│   ├── anotacoes.css           ← Caderno de anotações
│   ├── admin.css               ← Painel administrativo
│   ├── navbar.css              ← Barra de navegação interna
│   ├── app-modal.css           ← Sistema de modals
│   ├── acessibilidade.css      ← Página de acessibilidade
│   └── style.css               ← Estilos legados/globais
│
├── js/                         ← JavaScript
│   ├── landing-redesign.js     ← Scripts da landing page
│   ├── acessibilidade.js       ← Widget de acessibilidade
│   ├── app-modal.js            ← Sistema de modals reutilizável
│   └── theme.js                ← Toggle dark/light mode
│
├── includes/                   ← Componentes PHP reutilizáveis
│   ├── navbar.php              ← Navbar interna (dashboard + admin)
│   ├── toast.php               ← Sistema de notificações toast
│   └── icons.php               ← Biblioteca de SVG icons
│
├── database/
│   ├── schema.sql              ← Schema completo v3.0 + seed data
│   └── migrations/
│       └── 001_create_anotacoes.sql ← Migration de anotações
│
├── uploads/                    ← Fotos de perfil enviadas pelos usuários
├── img/                        ← Imagens estáticas do projeto
├── docs/                       ← Documentação interna
├── tests/
│   └── smoke.ps1               ← Smoke test PowerShell
└── legacy/                     ← Código legado (não utilizado em produção)
```

---

## 🗄️ 3. Banco de Dados

### Banco: `oyama_hub` · Charset: `utf8mb4_unicode_ci`

### Diagrama de Relacionamentos

```
faixas ──────────────────────────────────────────────────┐
                                                          │ faixa_id
kihon_categorias ──── kihons                             │
                                                    usuarios ──── treinos ──── treino_exercicios
katas                                               │      │          │              │
                                                    │      │          └── exercicios_kyokushin
                                               progresso  atividades
                                               anotacoes
                                               password_resets
```

### Tabelas Detalhadas

#### 1. `faixas` — Graduações do Kyokushin

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | TINYINT UNSIGNED PK | Identificador |
| `nome` | VARCHAR(70) | Nome da faixa |
| `ordem` | TINYINT UNSIGNED UNIQUE | Sequência de graduação |
| `cor` | VARCHAR(20) | Cor hexadecimal |
| `requisitos` | TEXT | Requisitos para avançar |

**Seed (8 faixas):**
1. Branca (Iniciante) · 2. Laranja (10º Kyu) · 3. Azul (8º Kyu) · 4. Amarela (6º Kyu) · 5. Verde (4º Kyu) · 6. Marrom (2º Kyu) · 7. Marrom com Ponta Preta (1º Kyu) · 8. Preta (1º Dan)

---

#### 2. `kihon_categorias` — Categorias de Técnicas Básicas

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | TINYINT UNSIGNED PK | Identificador |
| `slug` | VARCHAR(20) UNIQUE | Identificador textual |
| `nome` | VARCHAR(60) | Nome em português |
| `kanji` | VARCHAR(30) | Caracteres japoneses |
| `cor` | VARCHAR(7) | Cor hexadecimal |
| `numero` | TINYINT UNSIGNED UNIQUE | Ordem de exibição |

**Seed (5 categorias):** Socos (Tsuki 🔴) · Chutes (Geri 🟡) · Bloqueios (Uke 🔵) · Posições (Dachi 🟢) · Golpes Especiais (Uchi 🟣)

---

#### 3. `katas` — Formas (Sequências de Movimento)

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | SMALLINT UNSIGNED PK | Identificador |
| `nome` | VARCHAR(100) | Nome do kata |
| `descricao` | TEXT | Descrição técnica |
| `video_url` | VARCHAR(255) | URL YouTube |
| `imagem_url` | VARCHAR(255) | Imagem de capa |
| `categoria` | VARCHAR(50) | Série (Taikyoku, Pinan, Sokugi, Goju-Ryu...) |
| `nivel` | ENUM | iniciante / intermediario / avancado |
| `ordem` | TINYINT UNSIGNED | Ordem no currículo |

**Conteúdo (18 katas cadastrados):** Da faixa Branca até Marrom 1º Kyu, cobrindo Taikyoku, Sokugi, Pinan, Yantsu, Sanchin, Tsuki no Kata, Saifa, Gekisai, Tekki.

---

#### 4. `exercicios_kyokushin` — Biblioteca de Exercícios

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | INT PK | Identificador |
| `nome` | VARCHAR(100) | Nome do exercício |
| `categoria` | VARCHAR(50) | Grupo (Força, Core, Resistência, Técnica...) |
| `tipo` | ENUM | Força / Resistência / Técnica / Mobilidade / Soco / Chute / Defesa / Cotovelada / Joelhada |
| `descricao` | TEXT | Descrição de execução |
| `quantidade` | VARCHAR(50) | Séries e repetições sugeridas |
| `video_url` | VARCHAR(255) | URL de referência |

**Conteúdo (35+ exercícios)** em 8 grupos: Força · Core · Resistência · Técnica · Soco · Chute · Explosão · Mobilidade

---

#### 5. `usuarios` — Praticantes e Administradores

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | INT UNSIGNED PK | Identificador |
| `nome` | VARCHAR(100) | Nome completo |
| `email` | VARCHAR(150) UNIQUE | E-mail (login) |
| `senha_hash` | VARCHAR(255) | Bcrypt hash |
| `nascimento` | DATE | Data de nascimento |
| `tipo` | ENUM | aluno / professor / admin |
| `faixa_id` | TINYINT FK → faixas | Faixa atual |
| `ativo` | BOOLEAN | Conta ativa/desativada |
| `foto_perfil` | VARCHAR(255) | Arquivo de foto |
| `criado_em` | TIMESTAMP | Data de cadastro |

---

#### 6. `kihons` — Técnicas Básicas Individuais

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | SMALLINT UNSIGNED PK | Identificador |
| `categoria_id` | TINYINT FK → kihon_categorias | Categoria |
| `nome` | VARCHAR(100) | Nome em português |
| `romaji` | VARCHAR(100) | Romanização |
| `kana` | VARCHAR(30) | Escrita japonesa (hiragana) |
| `descricao` | TEXT | Explicação técnica |
| `video_url` | VARCHAR(255) | URL YouTube |
| `nivel` | ENUM | Nível de dificuldade |
| `ordem` | TINYINT UNSIGNED | Ordem curricular |

**Conteúdo (14 kihons):** 2 Socos · 6 Chutes/Joelhadas · 4 Bloqueios · 4 Posições (Dachi)

---

#### 7. `treinos` — Sessões de Treino dos Alunos

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | INT UNSIGNED PK | Identificador |
| `usuario_id` | INT FK → usuarios | Dono do treino |
| `nome` | VARCHAR(100) | Nome do treino |
| `descricao` | TEXT | Descrição |
| `nivel` | ENUM | Nível do treino |
| `duracao_min` | SMALLINT UNSIGNED | Duração em minutos |
| `observacoes` | TEXT | Notas do praticante |
| `data_treino` | DATE | Data de realização |
| `criado_em` | TIMESTAMP | Registro no sistema |

---

#### 8. `treino_exercicios` — Exercícios por Treino

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | INT UNSIGNED PK | Identificador |
| `treino_id` | INT FK → treinos | Treino ao qual pertence |
| `exercicio_id` | INT FK → exercicios_kyokushin | Exercício (nullable) |
| `descricao` | VARCHAR(255) | Descrição customizada |
| `series` | TINYINT UNSIGNED | Número de séries |
| `repeticoes` | TINYINT UNSIGNED | Número de repetições |

---

#### 9. `progresso` — Conclusão de Katas e Kihons

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | INT UNSIGNED PK | Identificador |
| `usuario_id` | INT FK → usuarios | Usuário |
| `tipo` | ENUM | kata / kihon |
| `referencia_id` | SMALLINT UNSIGNED | ID do kata ou kihon |
| `concluido` | BOOLEAN | Marcado como aprendido |
| `atualizado` | TIMESTAMP | Última atualização |

**Restrição UNIQUE:** `(usuario_id, tipo, referencia_id)` — um usuário não pode duplicar o mesmo item.

---

#### 10. `atividades` — Log de Auditoria

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | INT UNSIGNED PK | Identificador |
| `usuario_id` | INT FK (nullable) | Usuário responsável |
| `acao` | VARCHAR(255) | Ação realizada (ex: "login") |
| `detalhes` | TEXT | Informações adicionais |
| `ip` | VARCHAR(45) | Endereço IP |
| `criado_em` | TIMESTAMP | Momento da ação |

---

#### 11. `anotacoes` — Caderno Pessoal do Aluno

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | INT UNSIGNED PK | Identificador |
| `usuario_id` | INT FK → usuarios | Dono |
| `titulo` | VARCHAR(255) | Título da anotação |
| `conteudo` | TEXT | Corpo do texto |
| `categoria` | VARCHAR(50) | Tática / Dica / Meta / Observação / Geral |
| `cor` | VARCHAR(20) | Cor de destaque |
| `criado_em` / `atualizado` | TIMESTAMP | Datas |

---

#### 12. `password_resets` — Recuperação de Senha

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | BIGINT UNSIGNED PK | Identificador |
| `usuario_id` | INT FK → usuarios | Usuário |
| `token_hash` | CHAR(64) UNIQUE | SHA-256 do token |
| `expires_at` | DATETIME | Validade do link |
| `usado_em` | DATETIME | Quando foi utilizado |
| `criado_em` | TIMESTAMP | Geração do token |

---

## 🔒 4. Sistema de Autenticação e Segurança

### Fluxo de Autenticação

```
Usuário → login.php (POST)
  → validar_csrf()
  → SELECT WHERE email=? AND ativo=1
  → password_verify($senha, $hash_bcrypt)
  → session_regenerate_id(true)
  → regenerar_csrf()
  → $_SESSION['id', 'nome', 'tipo']
  → log_activity($conn, 'login', ...)
  → redirect dashboard.php
```

### Arquivos de Segurança

#### [`php/session.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/session.php)
- Inicializa sessão com configurações seguras
- Define cookie `HttpOnly`; em HTTPS usa `Secure` e `SameSite=None` para permitir o iframe do portfólio, e em HTTP mantém `SameSite=Lax`

#### [`php/csrf.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/csrf.php)
Sistema CSRF completo com 4 funções:

| Função | Descrição |
|--------|-----------|
| `csrf_token()` | Gera/retorna token de 64 chars hex (random_bytes) |
| `csrf_input()` | Renderiza campo `<input type="hidden">` |
| `validar_csrf($isAjax)` | Valida token via POST, header ou JSON body — retorna HTTP 403 se inválido |
| `regenerar_csrf()` | Gera novo token (usado após login) |

#### [`php/auth_check.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/auth_check.php)
Middleware de autorização com 4 funções:

| Função | Descrição |
|--------|-----------|
| `is_logged_in()` | Verifica se há sessão ativa |
| `is_admin()` | Verifica se tipo é `admin` |
| `require_login()` | Redireciona para login se não autenticado (JSON 401 para APIs) |
| `require_admin()` | Redireciona com página 403 se não for admin |
| `log_activity($conn, $acao, $detalhes)` | Registra na tabela `atividades` |

### Proteções Implementadas

- ✅ **CSRF Tokens** em todos os formulários POST
- ✅ **SQL Injection**: Prepared Statements (MySQLi + PDO)
- ✅ **XSS**: `htmlspecialchars()` em todas as saídas
- ✅ **Brute-force**: Senhas com `password_hash()` Bcrypt
- ✅ **Session Hijacking**: `session_regenerate_id(true)` no login
- ✅ **Password Reset**: Token SHA-256 único, com expiração e flag `usado_em`
- ✅ **Autorização**: RBAC (aluno / professor / admin)
- ✅ **Upload de Foto**: Validação de tipo MIME (JPG, PNG, WEBP) e tamanho máx. 5MB

### Recuperação de Senha

```
Usuário → solicitar_recuperacao.php (email)
  → Gera token aleatório (bin2hex random_bytes)
  → Salva hash SHA-256 + expires_at (+1h) na tabela password_resets
  → Envia link por email (link: redefinir_senha.php?token=...)

Usuário → redefinir_senha.php (token + nova senha)
  → buscar_reset(): valida token, expiração e uso anterior
  → password_hash() da nova senha
  → Transação: UPDATE usuarios + UPDATE password_resets (usado_em=NOW())
```

---

## 🌍 5. Páginas Públicas (Pré-login)

### [`index.html`](file:///c:/xampp/htdocs/Kyokushin-Karate/index.html) — Landing Page

**Página pública principal.** Apresenta o Oyama Hub sem necessidade de login.

#### Seções da Landing Page

| # | ID | Título | Descrição |
|---|----|---------|-----------| 
| 1 | `#inicio` | **Hero** | Headline "O Caminho da Força Máxima", CTA para registro, foto editorial, selos SVG kanji 極真, estatísticas (100% contato, 15+ Katas, 11 Kyu) |
| 2 | `#filosofia` | **Filosofia / Mestre Oyama** | Texto sobre Masutatsu Oyama, citação "Mil dias de treino...", retrato fotográfico |
| 3 | `#pilares` | **Três Pilares** | Tabs interativos: Kihon 基本 / Kata 型 / Kumite 組手 com painéis expandíveis |
| 4 | `#graduacao` | **Sistema de Faixas** | Cards das 8 faixas com cores e Kyus correspondentes |
| 5 | `#equipamentos` | **Equipamentos** | Lista de equipamentos necessários (kimono, luvas, protetores...) |
| 6 | `#dojokun` | **Dojo Kun** | Os 5 preceitos do Kyokushin em japonês e português |
| 7 | `#contato` | **Contato / CTA Final** | Formulário de contato e chamada para registro |

#### Funcionalidades da Landing

- **Barra de progresso de leitura** (`#lp-progress-bar`) — mostra % scrollada
- **Botão "Voltar ao topo"** (`#lp-back-top`) — aparece após scroll
- **Header com scroll transparente** → fica sólido após scroll
- **Menu hamburger** responsivo para mobile
- **Toggle Dark/Light Mode** (persiste em `localStorage['oyama-theme']`)
- **Animações reveal** com `IntersectionObserver` (classe `.reveal` ao entrar no viewport)
- **Tabs dos Pilares** com conteúdo dinâmico e ARIA roles

---

### [`php/login.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/login.php) — Login

Layout em **duas colunas**: painel lateral esquerdo decorativo (oculto em mobile) + formulário direito.

**Campos:** E-mail · Senha
**Segurança:** CSRF token · `password_verify()` · session_regenerate_id
**Funcionalidades extras:**
- Mostra mensagem de sucesso quando vindo de recuperação (`?recovery=sent`)
- Link "Esqueci minha senha" → `solicitar_recuperacao.php`
- Link "Criar conta" → `registro.php`

---

### [`php/registro.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/registro.php) — Cadastro

Formulário de criação de conta com seletor de faixa atual.

**Campos:** Nome completo · E-mail · Data de nascimento · Faixa atual (dropdown com todas as faixas) · Senha · Confirmação de senha
**Validações (via `registrar_aluno.php`):**
- E-mail único (UNIQUE KEY no banco)
- Data de nascimento não pode ser futura
- Senha + confirmação devem coincidir
- Todos os campos obrigatórios

---

### [`php/acessibilidade.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/acessibilidade.php) — Declaração de Acessibilidade

Página estática com informações sobre as políticas de acessibilidade da plataforma.

---

## 🏠 6. Área do Aluno (Dashboard)

Todas as páginas da área do aluno **requerem sessão ativa** — caso contrário, redirecionam para `login.php`. A navbar interna é carregada via `includes/navbar.php`.

---

### [`php/dashboard.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/dashboard.php) — Home do Aluno

**Tela inicial após login.** Exibe visão geral personalizada do praticante.

#### KPIs Exibidos

| Métrica | Query |
|---------|-------|
| **Total de treinos** | `COUNT(*) FROM treinos WHERE usuario_id=?` |
| **Total de horas treinadas** | `SUM(duracao_min) / 60` |
| **Treinos esta semana** | `YEARWEEK(data_treino,1) = YEARWEEK(CURDATE(),1)` |
| **Treinos este mês** | `MONTH/YEAR comparados com CURDATE()` |
| **Último treino** | `ORDER BY data_treino DESC LIMIT 1` |
| **Faixa atual** | `JOIN faixas ON usuarios.faixa_id` |
| **Katas concluídos** | `FROM progresso WHERE tipo='kata' AND concluido=1` |
| **Kihons concluídos** | `FROM progresso WHERE tipo='kihon' AND concluido=1` |

#### Mini-gráfico de Frequência
- Últimos **6 meses** de treinos
- Labels em português abreviado (Jan, Fev, Mar...)
- Renderizado em CSS puro (barras proporcionais)

---

### [`dashboard/treinos.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/dashboard/treinos.php) — Gestão de Treinos

**Página principal de treinos do aluno.** CRUD completo de sessões de treino.

#### Funcionalidades

| Funcionalidade | Detalhes |
|----------------|----------|
| **Listar treinos** | Paginação (8 por página), busca por nome, filtros por mês/ano |
| **Registrar treino** | Modal com formulário: nome, data, duração, nível, observações, exercícios |
| **Adicionar exercícios** | Select agrupado por categoria + campos de séries/repetições |
| **Editar treino** | Formulário pré-preenchido via `editar_treino.php` |
| **Deletar treino** | Confirmação + handler `deletar_treino.php` |
| **Mensagens de feedback** | Via query string: `?sucesso=treino_registrado`, `?erro=data_futura` etc. |

#### Validações de Negócio
- ❌ Treinos com **data futura** são rejeitados
- ❌ Pelo menos **1 exercício** obrigatório
- ❌ Campos obrigatórios validados server-side

#### Handlers POST

| Arquivo | Responsabilidade |
|---------|-----------------|
| [`registrar_treino.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/dashboard/registrar_treino.php) | INSERT treino + treino_exercicios (transação) |
| [`atualizar_treino.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/dashboard/atualizar_treino.php) | UPDATE treino existente |
| [`deletar_treino.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/dashboard/deletar_treino.php) | DELETE treino (cascade exercicios) |

---

### [`dashboard/katas.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/dashboard/katas.php) — Biblioteca de Katas

**Estudo de Katas com vídeos do YouTube.**

#### Funcionalidades
- Exibe todos os katas ordenados pelo campo `ordem`
- Cards com nome, nível, categoria e thumbnail do YouTube
- **Player embed** ao clicar (YouTube iframe)
- **Checkbox de conclusão** — alterna via `toggle_progresso.php` (AJAX/POST)
- Visual distinto para katas já concluídos (checkmark + estilo)
- Filtragem por nível (iniciante / intermediário / avançado)

#### Toggle de Progresso

```php
// toggle_progresso.php
// INSERT ... ON DUPLICATE KEY UPDATE concluido = NOT concluido
// Tabela: progresso (usuario_id, tipo='kata', referencia_id)
```

---

### [`dashboard/kihons.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/dashboard/kihons.php) — Biblioteca de Kihons

**Estudo das técnicas básicas organizadas por categoria.**

#### Estrutura

```
Categorias (por cor):
  🔴 Socos (Tsuki) → kihons individuais
  🟡 Chutes (Geri)  → kihons individuais
  🔵 Bloqueios (Uke) → kihons individuais
  🟢 Posições (Dachi) → kihons individuais
  🟣 Golpes Especiais (Uchi) → kihons individuais
```

#### Funcionalidades
- Accordion por categoria (expansível/recolhível)
- Cada kihon exibe: nome PT, romanji, kana hiragana, descrição
- Thumbnail do YouTube com embed ao clicar
- Nível (iniciante/intermediário/avançado)
- **Checkbox de conclusão** via `toggle_progresso.php`

---

### [`dashboard/progresso.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/dashboard/progresso.php) — Progresso e Estatísticas

**Visão analítica do progresso do praticante.**

#### Seções

| Seção | Conteúdo |
|-------|---------|
| **KPIs** | Total de treinos · Horas treinadas · Média de duração · Faixa atual |
| **Gráfico de Frequência** | Treinos por mês (últimos 6 meses) com Chart.js |
| **Gráfico de Evolução** | Minutos treinados por mês |
| **Histórico** | Últimos 10 treinos com data e duração |
| **Progresso Katas** | Percentual concluído |
| **Progresso Kihons** | Percentual concluído |

#### Queries Principais
- Total treinos: `COUNT(*) FROM treinos`
- Tempo total: `SUM(duracao_min)`
- Frequência mensal: `GROUP BY DATE_FORMAT(data_treino, '%Y-%m')`
- Garante que todos os 6 meses apareçam mesmo sem treinos (loop PHP + merge)

---

### [`dashboard/perfil.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/dashboard/perfil.php) — Perfil do Usuário

**Edição de dados pessoais e foto de perfil.**

#### Funcionalidades

| Funcionalidade | Detalhes |
|----------------|----------|
| **Visualizar perfil** | Nome, e-mail, faixa, data de nascimento, foto, membro desde |
| **Editar dados** | Modal com campos: Nome, Data de Nascimento |
| **Alterar senha** | Opcional — campos Nova Senha + Confirmação no mesmo modal |
| **Upload de foto** | Drag & drop ou clique — aceita JPG/PNG/WEBP até 5MB |
| **Remover foto** | Volta para avatar padrão (`default_avatar.png`) |
| **Resumo de atividade** | Total de treinos, horas, katas/kihons concluídos |

#### Handler de Foto ([`foto_perfil.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/dashboard/foto_perfil.php))
- Valida tipo MIME real do arquivo (não apenas extensão)
- Redimensiona/processa com GD Library
- Salva em `uploads/` com nome único (`{usuario_id}_{timestamp}.webp`)
- Remove foto anterior ao substituir

---

### [`dashboard/anotacoes.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/dashboard/anotacoes.php) — Caderno de Anotações

**Sistema de notas pessoais com categorias e cores.**

#### Categorias Disponíveis

| Categoria | Cor | Ícone |
|-----------|-----|-------|
| Tática | Vermelho | ⚔️ |
| Dica | Dourado | 💡 |
| Meta | Verde | 🎯 |
| Observação | Azul | 📋 |
| Geral | Roxo | 📝 |

#### CRUD Completo (via POST)

| Action | Operação |
|--------|---------|
| `criar` | INSERT INTO anotacoes |
| `editar` | UPDATE anotacoes WHERE id=? AND usuario_id=? |
| `excluir` | DELETE anotacoes WHERE id=? AND usuario_id=? |

**Segurança:** Todas as operações validam CSRF + conferem que `usuario_id` da anotação pertence ao usuário logado (sem IDOR).

#### Interface
- Grid de cards coloridos por categoria
- Modal de criação/edição
- Filtro por categoria
- Busca por título/conteúdo

---

## 👑 7. Painel Administrativo

**Acesso restrito a usuários com `tipo = 'admin'`.** Protegido por `require_admin()` no `header.php`.

### Layout
Layout com **sidebar fixa** (colapsável em mobile) e **área de conteúdo** à direita. Design dark premium com fontes Bebas Neue + Oswald.

### Páginas do Admin

---

#### [`php/admin/index.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/admin/index.php) — Dashboard Administrativo

**KPIs Globais do Sistema:**
- Usuários Cadastrados
- Treinos Registrados
- Katas no Banco
- Kihons no Banco
- Exercícios Cadastrados
- Faixas Ativas

**Log de Atividades:**
- Últimas 100 ações do sistema
- Filtrável por data (`?log_date=YYYY-MM-DD`)
- Exibe: usuário, ação, detalhes, IP, timestamp

---

#### [`php/admin/users.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/admin/users.php) — Gestão de Usuários

**Funcionalidades:**
- Tabela de todos os usuários com busca (nome/email) em tempo real
- Filtro por tipo (aluno / professor / admin)
- **Cadastrar** novo usuário via modal
- **Editar** dados: nome, email, faixa, tipo, status
- **Ativar/Desativar** conta (campo `ativo`)
- **Deletar** usuário (com confirmação)

Dados da tabela: ID · Nome · E-mail · Faixa · Tipo · Status · Data Cadastro · Ações

---

#### [`php/admin/katas.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/admin/katas.php) — Gestão de Katas

**Funcionalidades:**
- Tabela com todos os katas + capa (thumbnail YouTube automática)
- Busca por nome/categoria
- Filtro por nível (pills: Todos / Iniciante / Intermediário / Avançado)
- **Adicionar** kata: nome, descrição, URL YouTube, categoria, nível, ordem
- **Editar** kata existente
- **Deletar** kata (com confirmação)

---

#### [`php/admin/kihons.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/admin/kihons.php) — Gestão de Kihons

Similar à gestão de Katas, adicionando campos de:
- Categoria (Tsuki/Geri/Uke/Dachi/Uchi)
- Romaji (romanização)
- Kana (hiragana)

---

#### [`php/admin/exercicios.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/admin/exercicios.php) — Gestão de Exercícios

CRUD completo da biblioteca de exercícios com campos: nome, categoria, tipo, descrição, quantidade sugerida, URL de vídeo.

---

#### [`php/admin/faixas.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/admin/faixas.php) — Gestão de Faixas

CRUD das faixas de graduação com campos: nome, ordem, cor, requisitos.

---

#### [`php/admin/treinos.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/php/admin/treinos.php) — Visualização de Treinos

Visão administrativa de todos os treinos registrados por todos os alunos.

---

## 🎨 8. Sistema de Estilos (CSS)

### Arquitetura de Estilização

```
tokens.css               ← Variáveis CSS globais (cores, espaçamentos, tipografia)
  └── landing-redesign.css  ← Landing page
  └── registerlogin.css     ← Login/Registro
  └── internal-redesign.css ← Base interna (compartilhada pelas páginas internas)
      └── dashboard.css     ← Layout do dashboard
      └── navbar.css        ← Navbar
      └── app-modal.css     ← Modals
      └── [page].css        ← Estilos específicos de cada página
```

### [`css/tokens.css`](file:///c:/xampp/htdocs/Kyokushin-Karate/css/tokens.css) — Design Tokens

Define toda a paleta de cores e variáveis do design system:

```css
/* Modo dark (padrão) */
--bg: #0a0a0a          /* Fundo principal */
--surface: #111111     /* Cards/superfícies */
--border: rgba(255,255,255,0.08)
--text: #f2ede8        /* Texto primário */
--accent: #c8000a      /* Vermelho Kyokushin */
--gold: #d4af37        /* Dourado (faixa) */

/* Modo light (classe .light no <html>) */
--bg: #f5f0ea
--text: #1a1a1a
```

### Temas

**Dark Mode** (padrão): Fundo quase preto `#0a0a0a` + vermelho `#c8000a` + dourado `#d4af37`

**Light Mode** (opcional): Ativado pela classe `.light` no `<html>` — persiste em `localStorage['oyama-theme']`

### Fontes por Contexto

| Contexto | Fonte |
|---------|-------|
| Landing page (titulares) | Cormorant Garamond (editorial/serifada) |
| Landing page (corpo) | Crimson Pro · Inter |
| Dashboard (titulares) | Bebas Neue · Oswald |
| Dashboard (corpo) | Inter · Barlow Condensed |
| Japonês | Noto Serif JP |

---

## ⚡ 9. JavaScript e Interatividade

### [`js/landing-redesign.js`](file:///c:/xampp/htdocs/Kyokushin-Karate/js/landing-redesign.js)

Script principal da landing page com os seguintes sistemas:

| Sistema | Descrição |
|---------|-----------|
| **Reading Progress Bar** | `scroll` listener → calcula % da página scrollada → atualiza `#lp-progress-bar` |
| **Back to Top Button** | Aparece após 300px de scroll, clique volta ao topo com `scrollTo()` |
| **Header Scroll** | Adiciona classe `scrolled` ao header após 50px |
| **Reveal Animations** | `IntersectionObserver` → adiciona `.is-visible` quando elemento entra na viewport |
| **Pilares Tabs** | Troca conteúdo do painel ao clicar nos tabs com animação fade |
| **Hamburger Menu** | Toggle do menu mobile com ARIA `aria-expanded` |
| **Theme Toggle** | Alterna classe `.light` no `<html>` + salva em `localStorage` |

### [`js/acessibilidade.js`](file:///c:/xampp/htdocs/Kyokushin-Karate/js/acessibilidade.js)

**Widget de Acessibilidade flutuante** presente em todas as páginas internas.

Funcionalidades:
- **Aumentar/Diminuir fonte** (escala global via `font-size` no `<html>`)
- **Alto contraste** (toggle classe `high-contrast`)
- **Espaçamento de letras** aumentado para dislexia
- **Links sublinhados** sempre visíveis
- **Cursor grande** para baixa visão
- Persiste todas as configurações em `localStorage`

### [`js/app-modal.js`](file:///c:/xampp/htdocs/Kyokushin-Karate/js/app-modal.js)

**Sistema de modals reutilizável** utilizado em todas as páginas internas.

API exposta:
```javascript
AppModal.open(id)      // Abre modal pelo ID
AppModal.close(id)     // Fecha modal pelo ID
AppModal.closeAll()    // Fecha todos
```

Suporta:
- Fechar ao clicar fora (backdrop)
- Fechar com `Escape`
- Foco preso dentro do modal (acessibilidade)
- Animações de entrada/saída

### [`js/theme.js`](file:///c:/xampp/htdocs/Kyokushin-Karate/js/theme.js)

Toggle simples de tema dark/light para páginas que não usam o script completo da landing.

---

## 🧩 10. Componentes Reutilizáveis (Includes)

### [`includes/navbar.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/includes/navbar.php)

Navbar interna compartilhada entre dashboard e área admin. Detecta o diretório atual (`dashboard/` ou `php/`) e ajusta os paths relativos automaticamente.

**Links de navegação:**
- 🏠 Dashboard
- 🥋 Katas
- 💪 Treinos
- 📚 Kihons
- 📊 Progresso
- 📝 Anotações
- 👤 Perfil
- 🔒 Admin *(visível apenas para admins)*
- 🚪 Sair

**Funcionalidades:**
- Destaca link ativo (compara `basename($_SERVER['PHP_SELF'])`)
- Hamburger menu mobile
- Toggle dark/light mode
- Widget de acessibilidade

### [`includes/toast.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/includes/toast.php)

Sistema de notificações **toast** (pop-up temporário) para feedback de ações.

### [`includes/icons.php`](file:///c:/xampp/htdocs/Kyokushin-Karate/includes/icons.php)

Biblioteca de ícones SVG inline. Evita dependências externas (Font Awesome etc.) para ícones usados no PHP.

---

## 🔌 11. APIs REST Internas

Localizadas em `php/admin/api/`. Todas respondem em JSON e exigem autenticação admin.

### Estrutura de Resposta Padrão

```json
{
  "status": "success" | "error",
  "code": 200 | 400 | 401 | 403 | 404 | 500,
  "data": { ... } | null,
  "message": "..."
}
```

### Endpoints Disponíveis

| Arquivo | Recurso | Operações |
|---------|---------|-----------|
| `api/users.php` | Usuários | GET list, GET single, POST create, PUT update, DELETE |
| `api/katas.php` | Katas | GET list, GET single, POST create, PUT update, DELETE |
| `api/kihons.php` | Kihons | GET list, GET single, POST create, PUT update, DELETE |
| `api/exercicios.php` | Exercícios | GET list, POST create, PUT update, DELETE |
| `api/faixas.php` | Faixas | GET list, POST create, PUT update, DELETE |
| `api/treinos.php` | Treinos | GET list (admin), GET single |
| `api/progresso.php` | Progresso | GET stats por usuário |
| `api/stats.php` | Estatísticas | GET KPIs globais do sistema |

### Autenticação das APIs

Toda requisição para `/api/` verifica:
1. `require_admin()` → falha com JSON 403 se não for admin
2. CSRF Token via header `X-CSRF-Token` ou body `csrf_token`

---

## 🗺️ 12. Fluxos de Navegação Completos

### Fluxo Público → Registro → Dashboard

```
index.html
  ├── [Entrar] → php/login.php
  │     ├── Sucesso → php/dashboard.php
  │     ├── Falha → php/login.php (mensagem de erro)
  │     └── [Esqueci senha] → php/solicitar_recuperacao.php
  │           └── Link por email → php/redefinir_senha.php?token=...
  │                 └── Sucesso → php/login.php?recovery=sent
  └── [Registrar] → php/registro.php
        └── [Submit] → php/registrar_aluno.php (POST)
              ├── Sucesso → php/registro.php?status=sucesso_registro
              └── Falha → php/registro.php?status=erro&msg=...
```

### Fluxo do Aluno Logado

```
php/dashboard.php (Home — KPIs)
  ├── dashboard/treinos.php
  │     ├── [Novo Treino] → Modal → dashboard/registrar_treino.php (POST)
  │     ├── [Editar] → dashboard/editar_treino.php → dashboard/atualizar_treino.php
  │     └── [Deletar] → dashboard/deletar_treino.php
  ├── dashboard/katas.php
  │     └── [Toggle ✓] → dashboard/toggle_progresso.php (POST)
  ├── dashboard/kihons.php
  │     └── [Toggle ✓] → dashboard/toggle_progresso.php (POST)
  ├── dashboard/progresso.php
  ├── dashboard/anotacoes.php
  │     └── CRUD via POST (criar/editar/excluir)
  ├── dashboard/perfil.php
  │     ├── [Editar] → POST na mesma página
  │     └── [Upload Foto] → dashboard/foto_perfil.php (POST)
  └── php/logout.php → index.html
```

### Fluxo do Administrador

```
php/admin/index.php (Dashboard Admin)
  ├── php/admin/users.php → api/users.php (AJAX)
  ├── php/admin/katas.php → api/katas.php (AJAX)
  ├── php/admin/kihons.php → api/kihons.php (AJAX)
  ├── php/admin/exercicios.php → api/exercicios.php (AJAX)
  ├── php/admin/faixas.php → api/faixas.php (AJAX)
  ├── php/admin/treinos.php (read-only)
  ├── php/admin/progresso.php → api/progresso.php (AJAX)
  └── php/admin/configuracoes.php
```

---

## 🥋 13. Conteúdo Técnico (Kyokushin)

### Sistema de Faixas (8 graduações)

```
⬜ Branca (Iniciante)
🟠 Laranja (10º Kyu)
🔵 Azul (8º Kyu)
🟡 Amarela (6º Kyu)
🟢 Verde (4º Kyu)
🟤 Marrom (2º Kyu)
🟤⚫ Marrom com Ponta Preta (1º Kyu)
⚫ Preta (1º Dan — Shodan)
```

### Katas por Faixa (18 katas, todos com vídeo YouTube)

| Faixa | Katas |
|-------|-------|
| ⬜ Branca | Taikyoku Sono Ichi, Taikyoku Sono Ni |
| 🟠 Laranja | Taikyoku Sono San, Sokugi Taikyoku Sono Ichi |
| 🔵 Azul | Pinan Sono Ichi, Pinan Sono Ni, Sokugi Taikyoku Sono Ni |
| 🟡 Amarela | Pinan Sono San, Pinan Sono Yon, Pinan Sono Go, Sokugi Taikyoku Sono San |
| 🟢 Verde | Yantsu, Sanchin no Kata, Tsuki no Kata |
| 🟤 Marrom 2º Kyu | Saifa, Gekisai Sono Ichi, Tekki Sono Ichi |
| 🟤 Marrom 1º Kyu | Gekisai Sono Ni |

### Kihons por Categoria (14 técnicas)

| Categoria | Técnicas |
|-----------|---------|
| **Socos (Tsuki)** | Seiken Chudan Tsuki, Seiken Jodan Tsuki |
| **Chutes (Geri)** | Mae Geri, Mae Keage, Hiza Geri, Kin Geri |
| **Bloqueios (Uke)** | Seiken Jodan Uke, Seiken Chudan Uchi Uke, Seiken Chudan Soto Uke, Seiken Gedan Barai |
| **Posições (Dachi)** | Fudo Dachi, Zenkutsu Dachi, Kiba Dachi, Kokutsu Dachi |

### Exercícios (35+ exercícios em 8 grupos)

Força · Core · Resistência · Técnica · Socos · Chutes · Explosão · Mobilidade/Alongamento

### Dojo Kun (5 Preceitos do Kyokushin)

Exibidos na landing page na seção `#dojokun` em japonês e português.

---

## 🔍 14. SEO e Metadados

### Landing Page (`index.html`)

```html
<title>Oyama Hub | Kyokushin Karate — Estudo, Disciplina, Progresso</title>
<meta name="description" content="...">
<link rel="canonical" href="./">
<meta property="og:type" content="website">
<meta property="og:title" content="...">
<meta property="og:image" content="./img/hero_editorial.jpg">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{ "@context": "schema.org", "@type": "WebSite" }</script>
```

### Sitemap e Robots

- [`sitemap.xml`](file:///c:/xampp/htdocs/Kyokushin-Karate/sitemap.xml) — URLs indexáveis
- [`robots.txt`](file:///c:/xampp/htdocs/Kyokushin-Karate/robots.txt) — Restringe crawling de `php/`, `dashboard/`, `uploads/`

### Acessibilidade (WCAG)
- Atributos ARIA em toda a navegação
- `role="navigation"`, `aria-label`, `aria-expanded`, `aria-controls`
- Hierarquia correta de headings (H1 único por página)
- Imagens com `alt` descritivo
- Widget de acessibilidade em todas as páginas internas

---

## ⚙️ 15. Configuração e Deploy

### Pré-requisitos

| Requisito | Versão mínima |
|-----------|--------------|
| PHP | 8.0+ |
| MySQL | 5.7+ / MariaDB 10.4+ |
| Apache | 2.4+ (com mod_rewrite) |
| XAMPP | Qualquer versão recente |

### Instalação Local (XAMPP)

```powershell
# 1. Clonar/copiar para htdocs
# Destino: C:\xampp\htdocs\Kyokushin-Karate\

# 2. Iniciar XAMPP (Apache + MySQL)

# 3. Criar banco de dados
# MySQL → Criar banco "oyama_hub" charset utf8mb4

# 4. Executar schema
# Importar: database/schema.sql
# Isso cria todas as tabelas + insere o conteúdo + cria admin

# 5. Configurar credenciais
# Editar: config/database.php (host, dbname, username, password)
# E/ou: php/config.php (conexão MySQLi)

# 6. Verificar uploads/
# Deve ter permissão de escrita (gravação de fotos de perfil)

# 7. Acessar
# http://localhost/Kyokushin-Karate/
```

### Credenciais do Admin Padrão

```
Email: admin@admin.com
Senha: (definida no hash bcrypt do schema.sql)
```

> [!CAUTION]
> Altere a senha do administrador imediatamente após o primeiro acesso em produção.

### Suporte a Variáveis de Ambiente

O `config/database.php` lê automaticamente as variáveis de ambiente se definidas:

```env
DB_HOST=localhost
DB_NAME=oyama_hub
DB_USER=root
DB_PASSWORD=senha
DB_CHARSET=utf8mb4
```

### Arquivo `.htaccess`

- Regras de rewrite para URLs amigáveis
- Proteção de diretórios sensíveis (`config/`, `database/`)
- Headers de segurança (CSP `frame-ancestors`, X-Content-Type-Options)
- Redirecionamento HTTPS (se configurado)

### Migrations

Sistema simples de migrations em `database/migrations/`:
- `001_create_anotacoes.sql` — Criação da tabela de anotações (retrocompatível)

---

## 📊 Resumo Executivo

| Categoria | Quantidade |
|-----------|-----------|
| **Páginas PHP** | ~30 páginas/handlers |
| **Arquivos CSS** | 17 arquivos |
| **Arquivos JS** | 4 arquivos |
| **Tabelas no banco** | 12 tabelas |
| **Katas cadastrados** | 18 katas com vídeo |
| **Kihons cadastrados** | 14 técnicas com vídeo |
| **Exercícios cadastrados** | 35+ exercícios |
| **Faixas** | 8 graduações |
| **APIs REST** | 9 endpoints |
| **Roles de usuário** | 3 (aluno / professor / admin) |

---

*Documentação gerada em 30/10/2026 · Oyama Hub v3.0*
