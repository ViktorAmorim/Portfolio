# DevPortfólio — João Victor Amorim

Landing page de portfólio pessoal desenvolvida para apresentar trajetória profissional, habilidades técnicas, projetos acadêmicos/pessoais e canais de contato direto.

Construída como atividade prática extra do curso de **Introdução à Programação Front-End e Back-End (SCTec)**, consolidando fundamentos de HTML5, CSS3 e JavaScript puro em uma interface responsiva com tema escuro.

---

## 🎯 Objetivo

Criar uma página web estática, funcional e organizada para:

- Apresentar perfil profissional e trajetória de aprendizado desde 2024
- Exibir projetos desenvolvidos com tecnologias utilizadas e links diretos para os repositórios
- Organizar habilidades técnicas por categoria
- Facilitar o contato por e-mail, WhatsApp e redes sociais

---

## ✨ Funcionalidades e Seções

- **Barra de navegação responsiva (`navbar`)**: links para as seções da página e menu hambúrguer (`#hamburguer`) com animação e efeito *backdrop blur* em telas menores (`<= 768px`)
- **Hero / Apresentação**: destaque de nome, badge animada de disponibilidade e resumo de atuação
- **Sobre Mim (`#sobre`)**: texto de apresentação profissional e indicadores de destaque (`3+` projetos desenvolvidos, início em `2024`, atuação `Full Stack`)
- **Meus Projetos (`#projetos`)**: grade responsiva de cards com imagem, descrição, stack utilizada e link para o GitHub
- **Habilidades Técnicas (`.skills`)**: categorias com tags e ícones da biblioteca Devicon
- **Contato (`#contato`)**:
  - **E-mail**: abre o cliente de e-mail (`mailto:`) com assunto e corpo pré-preenchidos via JavaScript
  - **WhatsApp**: redireciona para o WhatsApp (`wa.me`) em nova aba com mensagem automática via JavaScript
  - **Localização**: Florianópolis - SC
  - **Redes Sociais**: links para GitHub, Instagram e LinkedIn

---

## 💼 Projetos Apresentados

| Projeto | Descrição | Tecnologias | Repositório |
| :--- | :--- | :--- | :--- |
| **Sistema Petshop (em desenvolvimento)** | Aplicação full stack para gerenciamento de petshop (clientes, serviços e atendimentos) | React, TypeScript, Node.js, Express, MongoDB, EJS | [GitHub](https://github.com/ViktorAmorim/project-pet-2.0) |
| **Integração Web com Banco de Dados** | Projeto acadêmico focado em integração web/backend e operações CRUD | Angular, TypeScript, Bootstrap, Node.js, Express, MongoDB | [GitHub](https://github.com/ViktorAmorim/DGT2815-Integracao-de-Paginas-Web-com-Banco-de-Dados) |
| **Desenvolvimento Back-End com Java** | Projeto acadêmico voltado à lógica de programação e organização de código em Java | Java, POO | [GitHub](https://github.com/ViktorAmorim/DGT2811-Programacao-Back-end-Com-Java) |
| **Back-End Corporativo com Java e Cloud** | Projeto acadêmico explorando aplicações corporativas escaláveis e nuvem | Java, Java EE (EJB, WAR), JSP, Aplicações Web | [GitHub](https://github.com/ViktorAmorim/DGT2811-Desenvolvimento-Back-End-Corporativo-com-Java-E-Cloud) |

---

## 🛠️ Tecnologias Utilizadas

### Projeto do Portfólio
- **HTML5**: estrutura semântica das seções da página
- **CSS3**: estilização com tema escuro, Flexbox, CSS Grid, animações (`@keyframes pulse`) e media queries para responsividade
- **JavaScript (Vanilla)**: manipulação do DOM e eventos para o menu mobile e links dinâmicos de contato (e-mail e WhatsApp)
- **Recursos externos via CDN**:
  - [Google Fonts (`Inter`)](https://fonts.google.com/specimen/Inter)
  - [Devicon](https://devicon.dev/) (ícones das tecnologias na seção de habilidades)

### Stack Exibida na Seção de Habilidades
- **Linguagens**: JavaScript, TypeScript, Java
- **Front-end**: HTML, CSS, React, Angular
- **Back-end**: Node.js (Express)
- **Banco de Dados**: MySQL, MongoDB (Mongoose)
- **Ferramentas**: Git, GitHub, Sequelize

---

## 📁 Estrutura do Projeto

```text
Portfolio/
├── assets/
│   ├── backCorpoJava.jpg
│   ├── backJava.jpg
│   ├── Domus.jpg
│   └── webBanco.jpg
├── index.html
├── styles.css
├── script.js
└── README.md
```

- `index.html`: estrutura principal da página e conteúdo das seções
- `styles.css`: layout, paleta escura com destaques em verde esmeralda (`#34d399` / `#00ff88`), animações e regras responsivas
- `script.js`: alternância do menu hambúrguer e construção das URLs de contato (e-mail e WhatsApp)
- `assets/`: imagens de capa dos cards de projetos

---

## ▶️ Como Executar o Projeto

Não é necessário instalar dependências nem configurar servidor local (apenas conexão com a internet para carregar as fontes do Google Fonts e ícones do Devicon via CDN).

### Opção 1 — Clonando com Git

```bash
git clone https://github.com/ViktorAmorim/Portfolio.git
cd Portfolio
```

Depois, abra o arquivo `index.html` diretamente no navegador de sua preferência (ou utilize uma extensão como o **Live Server** no VS Code).

### Opção 2 — Download via ZIP

1. Faça o download do repositório compactado (`.zip`) no GitHub
2. Extraia os arquivos em uma pasta
3. Abra o arquivo `index.html` em qualquer navegador web

---

## 📚 Contexto Acadêmico

Desenvolvido como atividade prática extra do curso de **Introdução à Programação Front-End e Back-End (SCTec)**, aplicando na prática:

- Estruturação semântica de páginas com HTML5
- Estilização moderna e responsiva com CSS3 (Grid, Flexbox e Media Queries)
- Manipulação de eventos e DOM com JavaScript

---

## 👨‍💻 Autor

**João Victor Amorim** — Estudante de Desenvolvimento Full Stack (Florianópolis - SC)

- **GitHub**: [@ViktorAmorim](https://github.com/ViktorAmorim)
- **LinkedIn**: [joao-victor-fullstack](https://www.linkedin.com/in/joao-victor-fullstack)
- **Instagram**: [@sht_viktorr](https://instagram.com/sht_viktorr)
- **E-mail**: joao.victor.amorim.martins@hotmail.com
