const fetch = require('node-fetch');

async function testWordPress() {
    const urls = [
        'http://wp-headless-test.local',
        'http://wp-headless-test.local/graphql',
        'http://127.0.0.1',
        'http://localhost'
    ];

    for (const url of urls) {
        try {
            console.log(\n🔍 Testing: \);
            const response = await fetch(url, { 
                method: 'HEAD',
                timeout: 5000 
            });
            console.log(✅ Status: \ \);
        } catch (error) {
            console.log(❌ Error: \);
        }
    }
    
    // Test GraphQL specifically
    console.log('\n🔍 Testing GraphQL endpoint...');
    try {
        const response = await fetch('http://wp-headless-test.local/graphql', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                query: '{ posts { nodes { title } } }'
            }),
            timeout: 5000
        });
        
        const data = await response.json();
        if (data.data) {
            console.log('✅ GraphQL successful!');
            console.log('Posts found:', data.data.posts.nodes.length);
        } else {
            console.log('❌ GraphQL returned:', data);
        }
    } catch (error) {
        console.log('❌ GraphQL error:', error.message);
    }
}

testWordPress();
