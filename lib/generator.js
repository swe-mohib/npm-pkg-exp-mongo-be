import fs from 'fs-extra';
import path from 'path';
import ejs from 'ejs';
import ora from 'ora';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default async function generateProject(options) {
  const rawProjectName = (options.projectName || 'my-express-app').trim();
  const isCurrentDir = rawProjectName === '.' || rawProjectName === './' || rawProjectName === '.\\';
  const targetDir = isCurrentDir ? process.cwd() : path.resolve(process.cwd(), rawProjectName);
  const templateDir = path.resolve(__dirname, '../template');

  // Resolved clean project name for package.json and DB name
  const effectiveProjectName = isCurrentDir
    ? path.basename(process.cwd()).toLowerCase().replace(/[^a-zA-Z0-9_-]/g, '-')
    : path.basename(targetDir).toLowerCase().replace(/[^a-zA-Z0-9_-]/g, '-');

  const renderData = {
    ...options,
    projectName: effectiveProjectName,
  };

  if (!isCurrentDir && fs.existsSync(targetDir) && fs.readdirSync(targetDir).length > 0) {
    throw new Error(`Target directory "${rawProjectName}" already exists and is not empty.`);
  }

  const spinner = ora('Creating project structure...').start();

  function processDirectory(currentDir, relativePath = '') {
    const items = fs.readdirSync(currentDir);

    for (const item of items) {
      const sourcePath = path.join(currentDir, item);
      let targetItem = item;

      // Strip .ejs extension first (before dotfile rename check)
      const isEjs = targetItem.endsWith('.ejs');
      if (isEjs) {
        targetItem = targetItem.slice(0, -4);
      }

      // Handle dotfiles (npm ignores .gitignore in published packages)
      if (targetItem.startsWith('_')) {
        targetItem = '.' + targetItem.slice(1);
      }

      const targetPath = path.join(targetDir, relativePath, targetItem);

      if (fs.statSync(sourcePath).isDirectory()) {
        fs.ensureDirSync(targetPath);
        processDirectory(sourcePath, path.join(relativePath, targetItem));
      } else {
        if (isEjs) {
          const content = fs.readFileSync(sourcePath, 'utf8');
          const rendered = ejs.render(content, renderData);
          fs.writeFileSync(targetPath, rendered);
        } else {
          fs.copySync(sourcePath, targetPath);
        }
      }
    }
  }

  try {
    fs.ensureDirSync(targetDir);

    if (fs.existsSync(templateDir)) {
      processDirectory(templateDir);
    } else {
      spinner.warn('Template directory not found, skipping template files...');
    }

    spinner.succeed('Project structure created.');

    const installSpinner = ora('Installing dependencies...').start();
    try {
      execSync('npm install', { cwd: targetDir, stdio: 'pipe', windowsHide: true });
      installSpinner.succeed('Dependencies installed.');
    } catch (installErr) {
      installSpinner.warn('Failed to install dependencies automatically. You can run npm install manually.');
    }

    return targetDir;
  } catch (error) {
    if (spinner.isSpinning) spinner.fail('Failed to create project structure.');
    throw error;
  }
}
