export default {
    build: {
        outDir: './public',
        emptyOutDir: true,
        rollupOptions: {
            external: [
                'three',
                'three/examples/jsm/loaders/GLTFLoader.js',
                'three/examples/jsm/controls/OrbitControls.js',
            ]
        }
    },
};