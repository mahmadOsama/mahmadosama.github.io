const terminalLines = Array.from(document.querySelectorAll('.portrait-code span'));
const terminalScenes = [
  ['$ npm install react', 'added 3 packages', '$ npm run build', '✓ compiled successfully', '$ npm run dev', 'ready → localhost:3000'],
  ['$ npm install next', 'dependencies installed', '$ npm install typescript', 'type checking enabled', '$ npm run build', '✓ production build ready'],
  ['$ whoami', 'Mohammad Osama Ibrahim', '$ cat focus.txt', 'Full-stack web development', '$ cat availability.txt', 'Open to junior roles'],
  ['$ create-app --fullstack', 'Building clean interfaces', '> connect backend', 'Reliable application logic', '> ship together', 'Ready to build with your team']
];
let terminalSceneIndex = 0;
let terminalLineIndex = 0;
let terminalCharacterIndex = 0;

function resetTerminal() {
  for (const line of terminalLines) {
    line.textContent = '';
    line.classList.remove('is-current');
  }
  terminalLineIndex = 0;
  terminalCharacterIndex = 0;
  typeTerminal();
}

function typeTerminal() {
  const line = terminalLines[terminalLineIndex];
  const message = terminalScenes[terminalSceneIndex][terminalLineIndex];
  line.classList.add('is-current');
  line.textContent = message.slice(0, ++terminalCharacterIndex);
  if (terminalCharacterIndex < message.length) {
    setTimeout(typeTerminal, 65);
    return;
  }
  line.classList.remove('is-current');
  terminalCharacterIndex = 0;
  terminalLineIndex += 1;
  if (terminalLineIndex === terminalLines.length) {
    setTimeout(() => {
      terminalSceneIndex = (terminalSceneIndex + 1) % terminalScenes.length;
      resetTerminal();
    }, 2400);
    return;
  }
  if (terminalLineIndex === 1 && message.includes('npm install')) {
    const progress = document.createElement('i');
    progress.className = 'terminal-install-progress';
    line.after(progress);
    setTimeout(() => {
      progress.remove();
      typeTerminal();
    }, 1200);
    return;
  }
  setTimeout(typeTerminal, 450);
}

resetTerminal();
