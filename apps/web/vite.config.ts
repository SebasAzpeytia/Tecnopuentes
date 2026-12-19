import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

// TODO: una vez que existan los íconos reales (ver public/icons/),
// completar los tamaños en `manifest.icons` abajo.
export default defineConfig({
  server: {
    host: true, // Esto le dice a Vite que escuche en 0.0.0.0
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  plugins: [
    {
      name: 'fix-react-chessboard-react18',
      enforce: 'pre',
      transform(code, id) {
        if (id.includes('react-chessboard') && (code.includes('use(ChessboardContext)') || code.includes('React.use(ChessboardContext)'))) {
          return {
            code: code
              .replace(/use\(ChessboardContext\)/g, 'useContext(ChessboardContext)')
              .replace(/React\.use\(ChessboardContext\)/g, 'React.useContext(ChessboardContext)'),
            map: null,
          };
        }
      },
    },
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'TecnoPuentes',
        short_name: 'TecnoPuentes',
        description: 'Conectando generaciones a través de la tecnología',
        theme_color: '#1d459e',
        background_color: '#fefdf7',
        display: 'standalone',
        start_url: '/',
        icons: [
          // TODO: agregar icon-192.png e icon-512.png en public/icons/
        ],
      },
      workbox: {
        // Cachea el shell de la app; los datos siguen viniendo de Supabase.
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
    }),
  ],
  optimizeDeps: {
    esbuildOptions: {
      plugins: [
        {
          name: 'fix-react-chessboard-react18-esbuild',
          setup(build) {
            build.onLoad({ filter: /react-chessboard/ }, async (args) => {
              const fs = await import('fs');
              const contents = await fs.promises.readFile(args.path, 'utf8');
              return {
                contents: contents
                  .replace(/use\(ChessboardContext\)/g, 'useContext(ChessboardContext)')
                  .replace(/React\.use\(ChessboardContext\)/g, 'React.useContext(ChessboardContext)'),
                loader: 'js',
              };
            });
          },
        },
      ],
    },
  },
});
