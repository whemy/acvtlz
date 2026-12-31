import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv, type ConfigEnv, type UserConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  const env = loadEnv(mode, process.cwd());
  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
    },
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
      extensions: ['.js', '.ts', '.vue', '.json', '.css', '.scss'],
    },
    server: {
      host: '0.0.0.0',
      proxy: {
        [env.VITE_APP_BASEAPI]: {
          target: env.VITE_APP_PROXY,
          changeOrigin: true,
        },
      },
    },
  };
});
