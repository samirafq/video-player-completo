# Guia de Instalação - Player de Vídeo

Este documento fornece instruções passo a passo para instalar, configurar e executar o projeto do Player de Vídeo em sua máquina local.

## Pré-requisitos

Antes de começar, verifique se você tem os seguintes programas instalados em sua máquina:

- **Node.js 18.0.0 ou superior**: Necessário para executar o projeto
- **npm 9.0.0 ou superior** ou **pnpm 8.0.0 ou superior**: Gerenciador de pacotes
- **Git**: Para clonar o repositório
- **Um navegador moderno**: Chrome, Firefox, Safari ou Edge (versão recente)

### Verificar Instalações

Para verificar se você tem Node.js e npm instalados, execute os seguintes comandos no terminal:

```bash
node --version
npm --version
```

Se você não tiver Node.js instalado, baixe-o em [nodejs.org](https://nodejs.org/).

## Passo 1: Clonar o Repositório

Abra seu terminal e execute o seguinte comando para clonar o repositório:

```bash
git clone https://github.com/seu-usuario/video-player.git
cd video-player
```

Substitua `seu-usuario` pelo seu nome de usuário do GitHub.

## Passo 2: Instalar Dependências

Dentro do diretório do projeto, instale as dependências necessárias:

```bash
npm install
```

Ou, se você preferir usar pnpm:

```bash
pnpm install
```

Este comando irá baixar e instalar todas as dependências listadas no arquivo `package.json`.

## Passo 3: Iniciar o Servidor de Desenvolvimento

Para iniciar o servidor de desenvolvimento local, execute:

```bash
npm run dev
```

Ou com pnpm:

```bash
pnpm dev
```

O servidor iniciará e você verá uma mensagem similar a esta:

```
➜  Local:   http://localhost:3000/
➜  Network: http://169.254.0.21:3000/
```

## Passo 4: Acessar a Aplicação

Abra seu navegador e acesse:

```
http://localhost:3000
```

Você deverá ver a página inicial do Player de Vídeo com o componente do player funcionando.

## Adicionar Seus Próprios Vídeos

### Vídeos Locais

1. Coloque seus arquivos de vídeo (formato `.mp4`) na pasta `client/public/`:

```
client/public/
├── seu-video.mp4
├── outro-video.mp4
└── ...
```

2. Importe o componente VideoPlayer em sua página e use-o assim:

```tsx
import VideoPlayer from "@/components/VideoPlayer";

export default function Home() {
  return (
    <VideoPlayer
      videoSrc="/seu-video.mp4"
      title="Título do Seu Vídeo"
      poster="/poster.jpg"
    />
  );
}
```

### Vídeos do YouTube

Para usar vídeos do YouTube, use as props `isYouTube` e `youtubeId`:

```tsx
import VideoPlayer from "@/components/VideoPlayer";

export default function Home() {
  return (
    <VideoPlayer
      isYouTube={true}
      youtubeId="dQw4w9WgXcQ"
      title="Vídeo do YouTube"
    />
  );
}
```

Substitua `dQw4w9WgXcQ` pelo ID do seu vídeo do YouTube.

## Estrutura do Projeto

Após a instalação, seu projeto terá a seguinte estrutura:

```
video-player/
├── client/
│   ├── public/
│   │   ├── sample-video.mp4      # Vídeo de demonstração
│   │   ├── video-poster.jpg      # Imagem de poster
│   │   └── ...                   # Seus vídeos aqui
│   ├── src/
│   │   ├── components/
│   │   │   ├── VideoPlayer.tsx   # Componente principal
│   │   │   └── VideoPlayer.test.tsx
│   │   ├── pages/
│   │   │   └── Home.tsx          # Página inicial
│   │   ├── App.tsx               # Componente raiz
│   │   ├── main.tsx              # Ponto de entrada
│   │   └── index.css             # Estilos globais
│   └── index.html
├── server/                        # Placeholder
├── shared/                        # Placeholder
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── vite.config.ts
├── README.md
├── GUIA_INSTALACAO.md
└── ROTEIRO_APRESENTACAO.md
```

## Comandos Disponíveis

Aqui estão os principais comandos que você pode usar:

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria um build otimizado para produção |
| `npm run preview` | Visualiza o build de produção localmente |
| `npm run check` | Verifica erros de TypeScript |
| `npm run format` | Formata o código com Prettier |

## Executar Testes

Para executar os testes unitários:

```bash
npx vitest run
```

Para executar os testes em modo watch (reexecuta quando você faz mudanças):

```bash
npx vitest
```

## Troubleshooting

### Erro: "Port 3000 is already in use"

Se a porta 3000 já está em uso, você pode especificar uma porta diferente:

```bash
npm run dev -- --port 3001
```

### Erro: "Module not found"

Se você receber um erro de módulo não encontrado, tente limpar o cache e reinstalar:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Vídeo não carrega

Certifique-se de que:
1. O arquivo de vídeo está na pasta `client/public/`
2. O caminho no componente está correto (ex: `/seu-video.mp4`)
3. O navegador suporta o formato de vídeo (MP4 é amplamente suportado)

### Controles do player não aparecem

Os controles aparecem ao passar o mouse sobre o vídeo. Se você estiver em um dispositivo móvel, toque no vídeo para mostrar os controles.

## Próximos Passos

Após a instalação bem-sucedida, você pode:

1. **Personalizar o design**: Edite `client/src/index.css` para alterar cores e estilos
2. **Adicionar mais funcionalidades**: Estenda o componente VideoPlayer conforme necessário
3. **Fazer deploy**: Use Vercel, Netlify ou outro serviço para fazer deploy da aplicação
4. **Contribuir**: Faça um fork do repositório e envie pull requests com melhorias

## Suporte

Se você encontrar problemas durante a instalação ou uso, verifique:

1. O arquivo [README.md](./README.md) para informações gerais
2. O arquivo [ROTEIRO_APRESENTACAO.md](./ROTEIRO_APRESENTACAO.md) para dicas de apresentação
3. Abra uma issue no repositório do GitHub

## Recursos Adicionais

- [Documentação do React](https://react.dev/)
- [Documentação do Next.js](https://nextjs.org/docs)
- [Documentação do Tailwind CSS](https://tailwindcss.com/docs)
- [Documentação do Vite](https://vitejs.dev/)

Boa sorte com seu projeto! 🎥
