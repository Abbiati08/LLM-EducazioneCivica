import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import {viteSingleFile} from 'vite-plugin-singlefile';
// Il sito compilato finisce in docs/ (un solo file index.html), pronto per GitHub Pages
export default defineConfig({plugins:[react(),viteSingleFile()],build:{outDir:'docs',emptyOutDir:true,chunkSizeWarningLimit:5000}});
