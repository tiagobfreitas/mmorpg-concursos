#!/usr/bin/env node

/**
 * 🔍 VALIDADOR DE SETUP
 * Verifica se tudo está configurado corretamente
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Cores para output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

const log = {
  success: (msg) => console.log(`${colors.green}✅ ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}❌ ${msg}${colors.reset}`),
  warning: (msg) => console.log(`${colors.yellow}⚠️  ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.blue}ℹ️  ${msg}${colors.reset}`)
};

let errors = 0;
let warnings = 0;

console.log('\n🔍 VALIDANDO SETUP DO MMORPG EDUCACIONAL\n');
console.log('='.repeat(50));
console.log('\n');

// 1. Verificar Node.js
console.log('📦 Verificando Node.js...');
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion >= 18) {
  log.success(`Node.js ${nodeVersion} instalado`);
} else {
  log.error(`Node.js ${nodeVersion} - versão mínima: 18.x`);
  errors++;
}

// 2. Verificar arquivos essenciais
console.log('\n📁 Verificando arquivos essenciais...');

const requiredFiles = [
  'package.json',
  '.env.example',
  'server/index.ts',
  'server/package.json',
  'game/scenes/WorldScene.ts',
  'components/game/GameWorld.tsx',
  'GUIA-INTEGRACAO-MMORPG.md'
];

requiredFiles.forEach(file => {
  const filePath = path.join(rootDir, file);
  if (fs.existsSync(filePath)) {
    log.success(file);
  } else {
    log.error(`${file} não encontrado`);
    errors++;
  }
});

// 3. Verificar .env
console.log('\n⚙️  Verificando configurações...');

const envPath = path.join(rootDir, '.env');
if (fs.existsSync(envPath)) {
  log.success('.env existe');
  
  const envContent = fs.readFileSync(envPath, 'utf-8');
  
  // Verificar variáveis críticas
  const criticalVars = [
    'VITE_COLYSEUS_URL',
    'PORT'
  ];
  
  criticalVars.forEach(varName => {
    if (envContent.includes(varName)) {
      log.success(`${varName} configurado`);
    } else {
      log.warning(`${varName} não encontrado no .env`);
      warnings++;
    }
  });
} else {
  log.warning('.env não existe - copie de .env.example');
  warnings++;
}

// 4. Verificar node_modules
console.log('\n📦 Verificando dependências...');

const nodeModulesPath = path.join(rootDir, 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
  log.success('node_modules/ instalado');
  
  // Verificar pacotes essenciais
  const essentialPackages = ['phaser', 'colyseus.js', 'react'];
  
  essentialPackages.forEach(pkg => {
    const pkgPath = path.join(nodeModulesPath, pkg);
    if (fs.existsSync(pkgPath)) {
      log.success(`${pkg} instalado`);
    } else {
      log.error(`${pkg} NÃO instalado - rode: npm install`);
      errors++;
    }
  });
} else {
  log.error('node_modules/ não encontrado - rode: npm install');
  errors++;
}

// 5. Verificar server/node_modules
console.log('\n🖥️  Verificando servidor...');

const serverNodeModules = path.join(rootDir, 'server', 'node_modules');
if (fs.existsSync(serverNodeModules)) {
  log.success('server/node_modules/ instalado');
} else {
  log.error('server/node_modules/ não encontrado - rode: cd server && npm install');
  errors++;
}

// 6. Verificar estrutura de assets
console.log('\n🎨 Verificando estrutura de assets...');

const assetDirs = [
  'public/assets/tilesets',
  'public/assets/maps',
  'public/assets/characters',
  'public/assets/npcs',
  'public/assets/ui',
  'public/assets/sounds'
];

assetDirs.forEach(dir => {
  const dirPath = path.join(rootDir, dir);
  if (fs.existsSync(dirPath)) {
    const files = fs.readdirSync(dirPath);
    if (files.length > 0) {
      log.success(`${dir}/ (${files.length} arquivos)`);
    } else {
      log.warning(`${dir}/ vazio - adicione assets`);
      warnings++;
    }
  } else {
    log.warning(`${dir}/ não existe - será criado automaticamente`);
    warnings++;
  }
});

// 7. Verificar portas disponíveis
console.log('\n🔌 Verificando portas...');

log.info('Porta 2567 (Colyseus): Verifique manualmente se está livre');
log.info('Porta 5173 (Vite): Verifique manualmente se está livre');

// 8. Resumo
console.log('\n' + '='.repeat(50));
console.log('\n📊 RESUMO DA VALIDAÇÃO\n');

if (errors === 0 && warnings === 0) {
  log.success('✨ TUDO PERFEITO! Setup completo e funcional!');
  console.log('\n🚀 Próximo passo:');
  console.log('   1. npm run dev:server (Terminal 1)');
  console.log('   2. npm run dev (Terminal 2)');
  console.log('   3. Abra: http://localhost:5173');
} else {
  if (errors > 0) {
    log.error(`${errors} erro(s) encontrado(s)`);
  }
  if (warnings > 0) {
    log.warning(`${warnings} aviso(s) encontrado(s)`);
  }
  
  console.log('\n🔧 Ações corretivas:');
  
  if (errors > 0) {
    console.log('\n   ERROS CRÍTICOS (corrija primeiro):');
    console.log('   - npm install (raiz)');
    console.log('   - cd server && npm install');
    console.log('   - Copie .env.example para .env');
  }
  
  if (warnings > 0) {
    console.log('\n   AVISOS (não bloqueiam o uso):');
    console.log('   - Adicione assets em public/assets/');
    console.log('   - Configure .env se necessário');
  }
}

console.log('\n' + '='.repeat(50));
console.log('');

// Exit code
process.exit(errors > 0 ? 1 : 0);
