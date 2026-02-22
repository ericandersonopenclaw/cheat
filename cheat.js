#!/usr/bin/env node
/**
 * cheat - Quick command cheat sheet manager
 * Usage: cheat <command> [option]
 */

const fs = require('fs');
const path = require('path');
const CHEAT_DIR = path.join(process.env.HOME || process.env.USERPROFILE, '.cheat');

function ensureDir() {
  if (!fs.existsSync(CHEAT_DIR)) fs.mkdirSync(CHEAT_DIR, { recursive: true });
}

const args = process.argv.slice(2);
const cmd = args[0];
const option = args[1];

if (!cmd || cmd === '--help' || cmd === '-h') {
  console.log(`cheat 🦞 - Command cheat sheet manager

Usage: cheat <command> [options]

Commands:
  cheat list              List all cheatsheets
  cheat <name>            Show cheat sheet
  cheat add <name> <cmd>  Add new cheat
  cheat rm <name>        Delete cheat

Examples:
  cheat list
  cheat git
  cheat add git "git status"
  cheat rm git
`);
  process.exit(0);
}

ensureDir();

if (cmd === 'list' || cmd === 'ls') {
  const files = fs.readdirSync(CHEAT_DIR).filter(f => f.endsWith('.txt'));
  if (files.length === 0) {
    console.log('📝 No cheats yet. Add one: cheat add <name> <command>');
    return;
  }
  console.log('📋 Available cheat sheets:\n');
  files.forEach(f => console.log(`  ${f.replace('.txt', '')}`));
  return;
}

if (cmd === 'add') {
  if (!option) {
    console.log('Usage: cheat add <name> <command>');
    process.exit(1);
  }
  // Get the rest of args as the command
  const name = option;
  const command = args.slice(2).join(' ');
  const filepath = path.join(CHEAT_DIR, `${name}.txt`);
  fs.writeFileSync(filepath, command);
  console.log(`✅ Added: ${name}`);
  return;
}

if (cmd === 'rm' || cmd === 'delete') {
  if (!option) {
    console.log('Usage: cheat rm <name>');
    process.exit(1);
  }
  const filepath = path.join(CHEAT_DIR, `${option}.txt`);
  if (!fs.existsSync(filepath)) {
    console.log(`❌ "${option}" not found`);
    return;
  }
  fs.unlinkSync(filepath);
  console.log(`🗑️  Deleted: ${option}`);
  return;
}

// Show a cheat
const filepath = path.join(CHEAT_DIR, `${cmd}.txt`);
if (!fs.existsSync(filepath)) {
  console.log(`❌ "${cmd}" not found. Add it: cheat add ${cmd} "<command>"`);
  process.exit(1);
}
console.log(fs.readFileSync(filepath, 'utf8'));
