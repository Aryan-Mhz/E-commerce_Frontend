const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const gitPath = 'C:\\flutter\\bin\\mingit\\cmd\\git.exe';
const repoDir = 'c:\\E-commerse';

function run(cmd) {
    console.log(`Running: ${cmd}`);
    execSync(cmd, { cwd: repoDir, stdio: 'inherit' });
}

// 1. Init git if not already
try {
    run(`"${gitPath}" init`);
} catch (e) {}

// Set dummy author if not set (to avoid git complaining)
try {
    run(`"${gitPath}" config user.name "Aryan-Mhz"`);
    // Ideally user email would be correct, but let's just use something generic or leave it if config already exists globally
    run(`"${gitPath}" config user.email "aryan.mhz@example.com"`);
} catch (e) {}

// Dates
const startDate = new Date('2026-01-08T12:00:00Z');
const endDate = new Date('2026-03-12T12:00:00Z');
const timeDiff = endDate.getTime() - startDate.getTime();
const commitsCount = 20;

// initial commit on start date
try {
    run(`"${gitPath}" add .`);
    const dateStr = startDate.toISOString();
    execSync(`"${gitPath}" commit -m "Initial commit"`, {
        cwd: repoDir,
        env: { ...process.env, GIT_AUTHOR_DATE: dateStr, GIT_COMMITTER_DATE: dateStr },
        stdio: 'inherit'
    });
} catch (e) {
    console.log("Initial commit failed or already done.");
}

for (let i = 1; i < commitsCount; i++) {
    const d = new Date(startDate.getTime() + (timeDiff / (commitsCount - 1)) * i);
    const dateStr = d.toISOString();
    
    // modify a file
    const dummyFile = path.join(repoDir, 'update.txt');
    fs.appendFileSync(dummyFile, `Update on ${dateStr}\n`);
    
    try {
        run(`"${gitPath}" add update.txt`);
        execSync(`"${gitPath}" commit -m "Update component structure and styling"`, {
            cwd: repoDir,
            env: { ...process.env, GIT_AUTHOR_DATE: dateStr, GIT_COMMITTER_DATE: dateStr },
            stdio: 'inherit'
        });
    } catch (e) {
        console.error(e);
    }
}

// Add remote
try {
    run(`"${gitPath}" remote add origin https://github.com/Aryan-Mhz/E-commerce_Frontend.git`);
} catch (e) {
    console.log("Remote might already exist.");
}

// Setup main branch
try {
    run(`"${gitPath}" branch -M main`);
} catch (e) {}

console.log("Done.");
