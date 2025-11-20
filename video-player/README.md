# Player de Vídeo - Atividade 10

Um player de vídeo funcional e responsivo desenvolvido com React, Next.js e Tailwind CSS. O player oferece controles completos de reprodução, incluindo play/pause, ajuste de volume, barra de progresso e modo tela cheia.

## Características

O player de vídeo inclui as seguintes funcionalidades:

- **Controles de Reprodução**: Play/pause com um clique no botão ou no vídeo
- **Controle de Volume**: Slider para ajuste fino + botão de mute/unmute
- **Barra de Progresso**: Clique ou arraste para pular para qualquer ponto do vídeo
- **Skip Forward/Backward**: Botões para avançar ou voltar 10 segundos
- **Modo Tela Cheia**: Expanda o player para a tela inteira
- **Suporte a YouTube**: Integração com vídeos do YouTube via embed
- **Suporte a Vídeos Locais**: Reproduza arquivos MP4 locais
- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Interface Intuitiva**: Controles aparecem ao passar o mouse, desaparecem automaticamente durante a reprodução

## Tecnologias Utilizadas

- **React 19**: Framework JavaScript para construir a interface
- **Next.js**: Framework React com SSR e otimizações
- **Tailwind CSS 4**: Framework de CSS utilitário para estilização
- **TypeScript**: Tipagem estática para maior segurança
- **Lucide React**: Ícones SVG modernos e customizáveis

## Instalação

### Pré-requisitos

- Node.js 18+ instalado
- npm ou pnpm como gerenciador de pacotes

### Passos de Instalação

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/video-player.git
cd video-player
```

2. Instale as dependências:

```bash
npm install
# ou
pnpm install
```

3. Execute o servidor de desenvolvimento:

```bash
npm run dev
# ou
pnpm dev
```

4. Abra seu navegador e acesse:

```
http://localhost:3000
```

## Como Usar

### Reproduzir um Vídeo Local

Para reproduzir um vídeo local, coloque o arquivo MP4 na pasta `client/public/` e importe o componente VideoPlayer:

```tsx
import VideoPlayer from "@/components/VideoPlayer";

export default function Home() {
  return (
    <VideoPlayer
      videoSrc="/seu-video.mp4"
      title="Título do Vídeo"
      poster="/video-poster.jpg"
    />
  );
}
```

### Reproduzir um Vídeo do YouTube

Para reproduzir um vídeo do YouTube, use as props `isYouTube` e `youtubeId`:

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

## Controles do Player

| Controle | Descrição |
|----------|-----------|
| **Play/Pause** | Clique no botão de play ou no vídeo para iniciar/pausar |
| **Volume** | Use o slider para ajustar o som (0-100%) |
| **Mute** | Clique no ícone de volume para mutar/desmutar |
| **Progresso** | Clique ou arraste a barra para pular para um ponto específico |
| **Skip Forward** | Clique para avançar 10 segundos |
| **Skip Backward** | Clique para voltar 10 segundos |
| **Tela Cheia** | Clique no ícone de tela cheia para expandir |

## Estrutura do Projeto

```
video-player/
├── client/
│   ├── public/
│   │   ├── sample-video.mp4      # Vídeo de demonstração
│   │   └── video-poster.jpg      # Imagem de poster
│   ├── src/
│   │   ├── components/
│   │   │   └── VideoPlayer.tsx   # Componente principal do player
│   │   ├── pages/
│   │   │   └── Home.tsx          # Página inicial
│   │   ├── App.tsx               # Componente raiz
│   │   └── main.tsx              # Ponto de entrada
│   └── index.html
├── server/                        # Placeholder para compatibilidade
├── shared/                        # Placeholder para compatibilidade
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Propriedades do Componente VideoPlayer

```typescript
interface VideoPlayerProps {
  videoSrc?: string;        // URL do vídeo (para vídeos locais)
  title?: string;           // Título do vídeo
  poster?: string;          // URL da imagem de poster
  isYouTube?: boolean;      // Se é um vídeo do YouTube
  youtubeId?: string;       // ID do vídeo do YouTube
}
```

## Testes

O projeto inclui testes unitários usando Vitest. Para executar os testes:

```bash
npm run test
# ou
pnpm test
```

## Build para Produção

Para criar um build otimizado para produção:

```bash
npm run build
npm run start
# ou
pnpm build
pnpm start
```

## Suporte a Navegadores

O player é compatível com os seguintes navegadores:

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Responsividade

O player é totalmente responsivo e funciona em:

- **Desktop**: Resolução 1920x1080 e superior
- **Tablet**: iPad e similares (768px - 1024px)
- **Mobile**: Smartphones (320px - 767px)

## Customização

### Alterar Cores

As cores podem ser customizadas editando o arquivo `client/src/index.css`:

```css
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 3.6%;
    /* ... outras cores ... */
  }
}
```

### Alterar Ícones

Os ícones são fornecidos pela biblioteca Lucide React. Para alterar um ícone, importe um diferente:

```tsx
import { Play, Pause, Volume2 } from 'lucide-react';
```

Veja a [documentação do Lucide React](https://lucide.dev/) para mais ícones disponíveis.

## Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está licenciado sob a MIT License - veja o arquivo LICENSE para detalhes.

## Autor

Desenvolvido como parte da Atividade 10 do curso de desenvolvimento web.

## Suporte

Para reportar bugs ou sugerir melhorias, abra uma issue no repositório do GitHub.

## Roadmap

Futuras melhorias planejadas:

- [ ] Suporte a legendas (SRT, VTT)
- [ ] Playlist de vídeos
- [ ] Controle de velocidade de reprodução
- [ ] Captura de screenshots
- [ ] Modo picture-in-picture
- [ ] Análise de visualizações
- [ ] Integração com Vimeo
