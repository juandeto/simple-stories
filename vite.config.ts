import { defineConfig } from 'vite';
import { resolve } from 'path';
import react from '@vitejs/plugin-react';
import { libInjectCss } from 'vite-plugin-lib-inject-css';
import dts from 'vite-plugin-dts';
import { glob } from 'glob';
import { fileURLToPath } from 'url';
import { relative, extname } from 'path';

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isDev = command === 'serve';

  return {
    plugins: [
      react({
        babel: {
          plugins: [['babel-plugin-react-compiler']],
        },
      }),
      ...(isDev ? [] : [libInjectCss()]),
      ...(isDev
        ? []
        : [dts({ include: ['lib'], tsconfigPath: './tsconfig-build.json' })]),
    ],
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './vitest.setup.ts',
      css: true,
      coverage: {
        provider: 'v8',
        reporter: ['text', 'json', 'html'],
      },
    },
    ...(isDev
      ? {}
      : {
          build: {
            lib: {
              entry: resolve(__dirname, 'lib/main.tsx'),
              formats: ['es'],
            },
            rollupOptions: {
              external: ['react', 'react/jsx-runtime'],
              input: Object.fromEntries(
                glob
                  .sync('lib/**/*.{ts,tsx}', {
                    ignore: ['lib/**/*.d.ts', 'lib/**/*.stories.tsx'],
                  })
                  .map((file) => [
                    relative(
                      'lib',
                      file.slice(0, file.length - extname(file).length),
                    ),
                    fileURLToPath(new URL(file, import.meta.url)),
                  ]),
              ),
              output: {
                assetFileNames: 'assets/[name][extname]',
                entryFileNames: '[name].js',
              },
            },
          },
        }),
  };
});
