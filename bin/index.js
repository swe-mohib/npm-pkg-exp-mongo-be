#!/usr/bin/env node
import chalk from 'chalk';
import inquirer from 'inquirer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import generateProject from '../lib/generator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pkgJson = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../package.json'), 'utf8'));

async function main() {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.includes('-h')) {
    console.log(chalk.cyan.bold('\n⚡ exp-mongo-be — Express + MongoDB Backend Generator\n'));
    console.log(chalk.bold('Usage:'));
    console.log(chalk.cyan('  npx @immohib/exp-mongo-be [project-name]\n'));
    console.log(chalk.bold('Options:'));
    console.log('  -h, --help     Show help information');
    console.log('  -v, --version  Show version number\n');
    process.exit(0);
  }

  if (args.includes('--version') || args.includes('-v')) {
    console.log(`v${pkgJson.version}`);
    process.exit(0);
  }

  console.log(chalk.cyan.bold('\n⚡ exp-mongo-be — Express + MongoDB Backend Generator\n'));

  const cliProjectName = args[0] && !args[0].startsWith('-') ? args[0] : null;

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'projectName',
      message: 'Project name:',
      default: cliProjectName || 'my-express-app',
      validate: (input) => (input && input.trim().length > 0 ? true : 'Project name cannot be empty'),
    },
    {
      type: 'number',
      name: 'port',
      message: 'Server port:',
      default: 5000,
      validate: (input) => {
        const num = Number(input);
        return !isNaN(num) && num >= 1 && num <= 65535 ? true : 'Please enter a valid port number (1-65535)';
      },
    },
    {
      type: 'input',
      name: 'description',
      message: 'Project description:',
      default: 'A scalable Express + MongoDB backend',
    },
  ]);

  try {
    await generateProject(answers);

    const isCurrentDir = answers.projectName === '.' || answers.projectName === './';
    const displayFolder = isCurrentDir ? path.basename(process.cwd()) : answers.projectName;

    console.log(`\n${chalk.green('✅ Project created successfully!')}\n`);
    console.log(chalk.bold('Next steps:'));
    if (!isCurrentDir) {
      console.log(chalk.cyan(`  cd ${displayFolder}`));
    }
    console.log(chalk.cyan('  cp .env.example .env') + chalk.dim('   (then configure your MongoDB URI & secrets)'));
    console.log(chalk.cyan('  npm run dev\n'));
    console.log(chalk.bold('Or with Docker:'));
    console.log(chalk.cyan('  docker-compose up\n'));
  } catch (error) {
    console.error(chalk.red('\n❌ Error creating project:'));
    console.error(chalk.red(error.message));
    process.exit(1);
  }
}

main();

