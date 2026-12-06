import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The playground app. The npm package is built by vite.lib.config.js into dist/; the demo goes to dist-demo/.
export default defineConfig({
	plugins: [react()],
	build: {
		outDir: 'dist-demo',
	},
})
