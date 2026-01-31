import fs from 'fs';
import path from 'path';

function walk(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (file !== 'node_modules' && file !== '.git') {
                walk(fullPath);
            }
        } else if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.css') || file.endsWith('.html') || file.endsWith('.js')) {
            const content = fs.readFileSync(fullPath, 'utf8');
            const fixed = content.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
            if (content !== fixed) {
                console.log(`Fixing: ${fullPath}`);
                fs.writeFileSync(fullPath, fixed, 'utf8');
            }
        }
    });
}

walk('.');
console.log('Done standardizing line endings.');
