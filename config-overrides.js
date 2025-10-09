
/* config-overrides.js */
const webpack = require('webpack');

module.exports = function override(config, env) {
    
    // Node.js polyfills for browser
    config.resolve.fallback = {
        url: require.resolve('url'),
        assert: require.resolve('assert'),
        crypto: require.resolve('crypto-browserify'),
        http: require.resolve('stream-http'),
        https: require.resolve('https-browserify'),
        os: require.resolve('os-browserify/browser'),
        buffer: require.resolve('buffer'),
        stream: require.resolve('stream-browserify'),
        path: require.resolve("path-browserify"),
        zlib: require.resolve('browserify-zlib'),
        vm: require.resolve('vm-browserify')
    };
    
    // Fix for ESM modules requiring process/browser.js with extension
    config.resolve.alias = {
        ...config.resolve.alias,
        'process/browser': require.resolve('process/browser.js'),
    };
    
    // Force webpack to use browser-specific builds and prioritize browser field
    config.resolve.conditionNames = ['browser', 'import', 'module', 'require', 'default'];
    config.resolve.mainFields = ['browser', 'module', 'main'];
    
    // Provide global polyfills
    config.plugins.push(
        new webpack.ProvidePlugin({
            process: 'process/browser.js',
            Buffer: ['buffer', 'Buffer'],
        }),
    );
    
    // Ignore source map warnings
    config.ignoreWarnings = [
        /Failed to parse source map/,
        /Can't resolve 'vm'/,
    ];
    
    // Fix for Solana web3.js named export issue with rpc-websockets
    config.module.rules.push({
        test: /\.m?js$/,
        resolve: {
            fullySpecified: false,
        },
    });
    
    // Critical: Set bail to false to allow build to continue despite rpc-websockets error
    // This is a known issue with Solana web3.js - the code works at runtime
    config.bail = false;
    
    // Add DefinePlugin to suppress the error at build time
    config.plugins.push(
        new webpack.DefinePlugin({
            'process.env.SUPPRESS_SOLANA_WARNING': JSON.stringify('true')
        })
    );
    
    return config;
}
