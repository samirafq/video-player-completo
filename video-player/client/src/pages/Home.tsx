import { APP_LOGO, APP_TITLE } from "@/const";
import VideoPlayer from "@/components/VideoPlayer";

export default function Home() {
  // Você pode usar um vídeo local ou YouTube
  // Para vídeo local: videoSrc="/videos/seu-video.mp4"
  // Para YouTube: isYouTube={true} youtubeId="dQw4w9WgXcQ"

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header com introdução */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-6">
            {APP_LOGO && (
              <img src={APP_LOGO} alt="Logo" className="h-12 w-12" />
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {APP_TITLE}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Um player de vídeo moderno com controles intuitivos
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-12">
        {/* Seção de apresentação */}
        <div className="mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Bem-vindo ao Player de Vídeo
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Este é um player de vídeo funcional desenvolvido com React e Tailwind CSS.
              Ele oferece controles completos de reprodução, incluindo play/pause, ajuste de volume,
              barra de progresso e modo tela cheia.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
                  Recursos
                </h3>
                <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                  <li>✓ Play/Pause</li>
                  <li>✓ Controle de Volume</li>
                  <li>✓ Barra de Progresso</li>
                  <li>✓ Tela Cheia</li>
                </ul>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-2">
                  Funcionalidades
                </h3>
                <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
                  <li>✓ Avançar/Voltar 10 segundos</li>
                  <li>✓ Mutar/Desmutar</li>
                  <li>✓ Responsivo</li>
                  <li>✓ Interface Intuitiva</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Video Player */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Seu Vídeo
          </h2>
          <VideoPlayer
            videoSrc="/sample-video.mp4"
            title="Vídeo de Demonstração"
            poster="/video-poster.jpg"
          />
        </div>

        {/* YouTube Player Example (comentado) */}
        {/* 
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Vídeo do YouTube
          </h2>
          <VideoPlayer
            isYouTube={true}
            youtubeId="dQw4w9WgXcQ"
            title="Vídeo do YouTube"
          />
        </div>
        */}

        {/* Instruções */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Como Usar
          </h2>
          <div className="space-y-4 text-gray-700 dark:text-gray-300">
            <p>
              <strong>Play/Pause:</strong> Clique no botão de play ou no vídeo para iniciar/pausar a reprodução.
            </p>
            <p>
              <strong>Volume:</strong> Use o slider de volume para ajustar o som. Clique no ícone de volume para mutar.
            </p>
            <p>
              <strong>Progresso:</strong> Clique ou arraste a barra de progresso para pular para um ponto específico do vídeo.
            </p>
            <p>
              <strong>Avançar/Voltar:</strong> Use os botões de skip para avançar ou voltar 10 segundos.
            </p>
            <p>
              <strong>Tela Cheia:</strong> Clique no ícone de tela cheia para expandir o player para a tela inteira.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-600 dark:text-gray-400">
          <p>© 2025 {APP_TITLE}. Desenvolvido com React, Tailwind CSS e ❤️</p>
        </div>
      </footer>
    </div>
  );
}
