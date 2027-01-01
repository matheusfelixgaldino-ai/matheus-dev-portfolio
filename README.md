# Matheus Galdino

**Estudante de Ciência da Computação e desenvolvedor web, em São Paulo.**
Procuro um estágio em T.I. para aprender na prática e contribuir com o time.

### [🕹️ Abrir o site: matheus-dev-portfolio-ashy.vercel.app](https://matheus-dev-portfolio-ashy.vercel.app/)

[LinkedIn](https://www.linkedin.com/in/matheus-felix-galdino-3262a8264) | [matheusfelixgaldino@gmail.com](mailto:matheusfelixgaldino@gmail.com) | [Currículo em PDF](public/curriculo-matheus-galdino.pdf) | [GitHub](https://github.com/matheusfelixgaldino-ai)

[![Prévia animada do portfólio: abertura com o MG em blocos, foto em pixel art, Grana.app, fliperama de projetos e tecnologias](docs/previa.webp)](docs/portfolio-matheus-galdino.mp4)

**[▶ Assistir ao vídeo completo do site](docs/portfolio-matheus-galdino.mp4)** (1 min 32 s, sem som)

## Sobre mim

Cresci entre celulares, videogames e jogos online, até que usar tecnologia deixou de bastar. Passei pela Mecatrônica, ajudei a construir uma chocadeira automática e hoje crio para a web enquanto curso Ciência da Computação. Aprendo rápido e por conta própria, e tenho interesse especial em Inteligência Artificial.

## Projetos

### Grana.app, o projeto principal

Um app de finanças que responde a uma pergunta: **quanto você pode gastar hoje, e quantos dias de fôlego isso compra.** A ideia foi minha: facilitar o controle do dinheiro no dia a dia, principalmente para quem tem dificuldade com gastos por impulso. Desenvolvido com o Claude Code.

`Next.js` `React` `TypeScript` `Tailwind CSS` `Zustand` `Vitest` `Playwright`

[Testar com dados de exemplo](https://grana-app-chi.vercel.app/?exemplo) | [Ver código](https://github.com/matheusfelixgaldino-ai/grana.app)

### QueroFree

Plataforma que conecta freelancers a contratantes, feita em equipe de 7 na faculdade.

**Minha parte:** identidade visual e paleta de cores; back-end, API e banco de dados, com apoio de IA; documentação e diagramas; organização do grupo, do GitHub e do Scrum.

`React` `TypeScript` `Node.js` `SQLite`

[Ver código](https://github.com/matheusfelixgaldino-ai/QueroFree)

### Simulador de Gravidade

Jogo no Roblox com ilhas, evolução de força, pets e auras.

`Roblox Studio` `Blender`

### Chocadeira automática

TCC do técnico em Mecatrônica, em equipe de 3, para controlar temperatura e umidade. Fiz a lógica de controle, participei da usinagem e serralheria e apresentei à banca.

## Tecnologias que eu uso

| Área | Tecnologias |
|---|---|
| Web | HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS |
| Back-end, dados e linguagens | Node.js, SQLite, Python, Java |
| Ferramentas | Git, GitHub, Figma, Claude Code |
| Jogos e eletrônica | Roblox Studio, Blender, Arduino |

## Formação

| Curso | Onde | Quando |
|---|---|---|
| Ciência da Computação | Universidade São Judas Tadeu | desde 2026, conclusão prevista para junho de 2030 |
| Técnico em Mecatrônica | ETEC Professor Basilides de Godoy | 2022 a 2024 |
| Nanocurso de Cybersecurity (120 h) | FIAP | 2026 |

**Idiomas:** português nativo e inglês intermediário.

---

## Sobre este site

Portfólio em estilo fliperama, com três cenas 3D modeladas no próprio código (sem arquivos de modelo prontos).

- Abertura em blocos e um `MG` 3D que reage ao mouse e ao toque
- Foto que vira pixel art por onde o ponteiro passa
- Fliperama 3D cuja tela mostra o projeto em foco
- Tema claro e escuro, e menu em tela cheia
- Respeita "reduzir movimento" e continua legível sem suporte a 3D

`React` `Vite` `three.js` `GSAP` `Lenis` `CSS puro`

**Como usei IA:** o design e o código deste site foram construídos com o Claude. O conteúdo, a direção visual e as decisões ficaram comigo, aprovadas etapa por etapa.

### Rodar no computador

Precisa do Node.js 18 ou superior.

```bash
npm install
npm run dev
```

`npm run build` gera a versão final em `dist/`, e `npm run preview` mostra essa versão.

### Onde mudar cada coisa

| O que mudar | Arquivo |
|---|---|
| Nome, "Sobre mim", formação, menu e links do Grana.app | `src/data/profile.js` |
| Projetos e fotos | `src/data/projects.js` (fotos em `src/assets/img/`) |
| Tecnologias | `src/data/technologies.js` |
| Redes sociais e contato | `src/data/social.js` |
| Cores, fontes e layout | `src/index.css` |
| Currículo para baixar | `public/curriculo-matheus-galdino.pdf` |

### Estrutura

```text
src/
├── App.jsx          # ordem das seções
├── components/      # uma peça da página por arquivo
├── data/            # textos, links e listas
├── effects/         # pixel na foto, cortina e animações de rolagem
├── lib/             # rolagem suave e utilidades
└── three/           # as três cenas 3D (abertura, MG da capa e fliperama)
```

Fontes: Big Shoulders e Public Sans (licença OFL). Ícones: Simple Icons e Font Awesome Free.
