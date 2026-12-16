import { defineConfig } from 'vitest/config';

export default defineConfig({
    // Source files are .js but contain JSX, matching the esbuild build.
    oxc: {
        include: /\.jsx?$/,
        exclude: /node_modules/,
        lang: 'jsx',
        jsx: { runtime: 'automatic' }
    },
    test: {
        globals: true,
        environment: 'node',
        coverage: {
            provider: 'v8',
            include: ['src/**/*.{js,jsx}'],
            exclude: ['**/vendor/**']
        },
        projects: [
            {
                extends: true,
                test: { name: 'unit', include: ['src/**/*.test.js'] }
            },
            {
                extends: true,
                test: {
                    name: 'e2e',
                    include: ['tests/**/*.test.js'],
                    testTimeout: 30000,
                    hookTimeout: 30000,
                    // Run after the unit tests: launching Electron alongside
                    // them slows the canvas tests past their 5s timeout.
                    sequence: { groupOrder: 1 }
                }
            },
            {
                // Writes example PNGs to tests/filterExamples; not a test suite.
                extends: true,
                test: { name: 'examples', include: ['src/**/*.example.js'] }
            }
        ]
    }
});
