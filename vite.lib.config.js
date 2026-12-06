import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// Library mode strips `import './X.css'` from the JS and emits the CSS on its own, which would make users import
// it by hand. Every module is kept as its own file, and this writes each one's CSS import back in, so importing a
// component is enough for its styles to load.
function keepCssImports() {
	return {
		name: 'keep-css-imports',
		// Vite only fills in importedCss for each module in its own generateBundle, so this has to run after it.
		enforce: 'post',
		generateBundle(options, bundle) {
			for (const chunk of Object.values(bundle)) {
				if (chunk.type !== 'chunk') {
					continue;
				}
				// Vite leaves a `/* empty css */` comment where each CSS import used to be.
				chunk.code = chunk.code.replace(/^\/\* empty css\s*\*\/\n/gm, '');
				if (!chunk.viteMetadata?.importedCss.size) {
					continue;
				}
				const chunkDir = path.posix.dirname(chunk.fileName);
				const imports = [...chunk.viteMetadata.importedCss].map((cssFile) => {
					const relative = path.posix.relative(chunkDir, cssFile);
					const specifier = relative.startsWith('.') ? relative : `./${relative}`;
					return `import '${specifier}';\n`;
				});
				chunk.code = imports.join('') + chunk.code;
			}
		},
	};
}

export default defineConfig({
	plugins: [react(), keepCssImports()],
	build: {
		outDir: 'dist',
		emptyOutDir: true,
		copyPublicDir: false,
		cssCodeSplit: true,
		lib: {
			entry: {
				index: 'src/index.js',
				reset: 'src/styles/reset.css',
			},
			formats: ['es'],
		},
		rollupOptions: {
			external: ['react', 'react-dom', 'react/jsx-runtime'],
			output: {
				preserveModules: true,
				preserveModulesRoot: 'src',
				entryFileNames: '[name].js',
				assetFileNames: '[name][extname]',
			},
		},
	},
});
