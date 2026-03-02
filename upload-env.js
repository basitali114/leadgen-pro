const { execSync } = require('child_process');
const fs = require('fs');

const env = fs.readFileSync('.env.local', 'utf8');
const lines = env.split('\n').filter(l => l && !l.startsWith('#') && l.includes('='));

const environments = ['production', 'preview', 'development'];

for (let line of lines) {
    const idx = line.indexOf('=');
    const key = line.substring(0, idx).trim();
    const val = line.substring(idx + 1).trim();

    if (key && val) {
        console.log(`Processing ${key}...`);

        // Remove existing keys first
        try {
            execSync(`npx vercel env rm ${key} production preview development -y`, { stdio: 'ignore' });
        } catch (e) { /* ignore */ }

        for (let targetEnv of environments) {
            try {
                execSync(`npx vercel env add ${key} ${targetEnv}`, { input: val });
                console.log(`  Added ${key} to ${targetEnv}`);
            } catch (e) {
                console.error(`  Failed to add ${key} to ${targetEnv}`);
            }
        }
    }
}
console.log("Done adding env variables.");
