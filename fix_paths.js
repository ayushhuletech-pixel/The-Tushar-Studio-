const fs = require('fs');

try {
    let html = fs.readFileSync('index.html', 'utf8');

    html = html.replace(/src="([^"]+\.(png|jpg|jpeg))"/gi, (match, p1) => {
        // decode first
        const decoded = decodeURIComponent(p1);
        // encode again carefully (encodeURI handles spaces, but leaves / intact)
        const encoded = encodeURI(decoded);
        return `src="${encoded}"`;
    });

    fs.writeFileSync('index.html', html, 'utf8');
    console.log("SUCCESS");
} catch(e) {
    console.error(e);
}
