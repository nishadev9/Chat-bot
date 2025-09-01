
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'application1',
      filename: 'remoteEntry.js',
      remotes: {
        sharedComponents: 'http://localhost:5002/assets/remoteEntry.js',
      },
      exposes: {
        './AssayForm': './src/components/AssayForm',
        './AssayRegistrationProvider': './src/context/AssayRegistrationContext',
        './useAssayRegistration': './src/hooks/useAssayRegistration',
        './Input': './src/components/UI/Input',
        './Select': './src/components/UI/Select',
        './TextArea': './src/components/UI/TextArea',
        './Button': './src/components/UI/Button'
      },
      shared: ['react', 'react-dom'],
    }),
    {
      name: 'vite-plugin-notify-host-on-rebuild',
      apply(config, { command }) {
        return Boolean(command === 'build' && config.build?.watch);
      },
      async buildEnd(error) {
        if (!error) {
          try {
            await fetch('http://localhost:5000/__fullReload');
          } catch (e) {
            console.log(e);
          }
        }
      },
    },
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5001,
    host: true
  }
});


