const CDP = require('chrome-remote-interface');
let retries = 0;

function connect() {
    CDP(async (client) => {
        const { Runtime } = client;
        await Runtime.enable();

        // Shopify error highlighting
        Runtime.exceptionThrown(({ exceptionDetails }) => {
            const msg = exceptionDetails.exception?.description || 
                       exceptionDetails.text;
            console.error(`\x1b[31m[SHOPIFY ERROR]\x1b[0m ${msg}`);
        });

        // Filter Shopify noise
        const shopifyIgnored = [
            'GET https://monorail-edge.shopifysvc.com',
            'GET https://cdn.shopify.com/shopifycloud',
            'GET https://shopify.com',
            'GET http://127.0.0.1:9292/online_store_framework'
        ];

        Runtime.consoleAPICalled(({ type, args }) => {
            const message = args
                .map(arg => arg.value ?? arg.description ?? JSON.stringify(arg))
                .join(' ');
            
            if (shopifyIgnored.some(ignore => message.includes(ignore))) return;
            
            const colors = {
                log: '\x1b[37m',
                warning: '\x1b[33m',
                error: '\x1b[31m',
                info: '\x1b[36m'
            };
            const color = colors[type] || '\x1b[37m';
            console.log(`${color}[${type.toUpperCase().padEnd(7)}]\x1b[0m ${message}`);
        });

        console.log('\x1b[32m✅ Chrome console mirrored to terminal. Press Ctrl+C to exit.\x1b[0m');
    }).on('error', (err) => {
        if (retries < 15) {
            retries++;
            console.error(`\x1b[33m⚠️  Connection attempt ${retries}/15 failed...\x1b[0m`);
            setTimeout(connect, 2000);
        } else {
            console.error('\x1b[31m❌ Failed to connect after 15 attempts. Is Chrome running with --remote-debugging-port=9222?\x1b[0m');
            process.exit(1);
        }
    });
}

connect();
