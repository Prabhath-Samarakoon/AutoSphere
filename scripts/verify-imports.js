const fs = require('fs');
const path = require('path');

function checkImports(dir) {
    let broken = [];
    function walk(currentDir) {
        const files = fs.readdirSync(currentDir);
        for (const file of files) {
            const fullPath = path.join(currentDir, file);
            if (fs.statSync(fullPath).isDirectory()) {
                walk(fullPath);
            } else if (fullPath.endsWith('.js')) {
                const content = fs.readFileSync(fullPath, 'utf8');
                const importRegex = /import\s+.*?\s+from\s+['"]([^'"]+)['"]/g;
                let match;
                while ((match = importRegex.exec(content)) !== null) {
                    const importPath = match[1];
                    if (importPath.startsWith('.')) {
                        const resolvedPath = path.resolve(currentDir, importPath);
                        const possiblePaths = [
                            resolvedPath,
                            resolvedPath + '.js',
                            path.join(resolvedPath, 'index.js'),
                        ];
                        
                        let exists = false;
                        for (const p of possiblePaths) {
                            if (fs.existsSync(p)) {
                                exists = true;
                                break;
                            }
                        }
                        
                        // Check if it's an image
                        if (importPath.endsWith('.png') || importPath.endsWith('.jpg') || importPath.endsWith('.jpeg')) {
                            if (fs.existsSync(resolvedPath)) {
                                exists = true;
                            }
                        }

                        if (!exists) {
                            broken.push({ file: fullPath, importPath, resolvedPath });
                        }
                    }
                }
            }
        }
    }
    walk(dir);
    return broken;
}

const result = checkImports(path.join(__dirname, '..', 'src'));
if (result.length > 0) {
    console.log("Broken imports found:");
    console.log(JSON.stringify(result, null, 2));
} else {
    console.log("All imports are valid!");
}
