# Cards de Perfil

Página de **cards de perfil** interativos com tema claro/escuro, troca de avatar e botões de seguir. Desenvolvido apenas com **HTML**, **CSS** e **JavaScript** — sem frameworks nem back-end.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## Funcionalidades

- **Modo claro / escuro** — botão no topo alterna o tema da página
- **Mudar cor do card** — 4 opções de fundo (padrão + 3 cores) em cada perfil
- **Seguir / Deixar de seguir** — alterna texto, cor do botão e contador de seguidores
- **Trocar avatar** — clique na foto para alternar entre 2 imagens por perfil
- **Centralizar card** — clique no card para destacar no centro; clique no overlay ou no card de novo para fechar
- **Responsivo** — layout adaptável para mobile
- **Hover nos botões** — feedback visual ao passar o mouse

---

## Tecnologias

| | |
|---|---|
| **HTML5** | Estrutura semântica |
| **CSS3** | Variáveis (tema), Flexbox, media queries |
| **JavaScript** | DOM, eventos, manipulação de classes e conteúdo |

---

## Como rodar

1. **Clone o repositório**
   ```bash
   git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
   cd SEU-REPOSITORIO
   ```

2. **Imagens**  
   Coloque na pasta `imgs/` as 4 fotos:
   - `eu1.jpg` e `eu2.jpg` — fotos do primeiro perfil
   - `larissa1.jpg` e `larissa2.jpg` — fotos do segundo perfil  
   *(Se usar `.png`, altere as extensões no `index.html` e no `script.js`.)*

3. **Abra no navegador**  
   Duplo clique em `index.html` ou use uma extensão como **Live Server** no VS Code.

Não é necessário instalar dependências nem rodar servidor.

---

## Estrutura do projeto

```
├── index.html      # Estrutura da página
├── styles.css      # Estilos e tema claro/escuro
├── script.js       # Interatividade (tema, cores, seguir, avatar, centralizar)
├── README.md       # Este arquivo
└── imgs/           # Fotos dos perfis
    ├── eu1.jpg
    ├── eu2.jpg
    ├── larissa1.jpg
    └── larissa2.jpg
```

---

## Preview

*(Você pode adicionar um print ou GIF da página aqui depois.)*

---

## Licença

Este projeto é de uso livre. Sinta-se à vontade para usar e modificar.