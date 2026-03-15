import chalk from "chalk";
import { execa } from "execa";
import path from "path";
import fs from "fs-extra";
import fetch from "node-fetch";
import AdmZip from "adm-zip";
import { fetchRegistry, RemoteModule } from "../utils/registry";

const REPO_ZIP_URL = "https://github.com/Pruthv-creates/hackathon-starter-kit/archive/refs/heads/main.zip";
const TEMP_DIR = path.join(process.cwd(), ".hackkit-tmp");

export async function add(moduleId: string) {
  const configPath = path.join(process.cwd(), "hackkit.json");
  if (!(await fs.pathExists(configPath))) {
    console.error(chalk.red("❌ hackkit.json not found. Please run 'npx hackkit init' first."));
    process.exit(1);
  }

  const config = await fs.readJSON(configPath);
  const modules = await fetchRegistry(config.registryUri);

  const module = modules.find((m) => m.id === moduleId);
  if (!module) {
    console.error(chalk.red(`❌ Module "${moduleId}" not found.`));
    return;
  }

  console.log(chalk.blue(`🚀 Installing ${chalk.bold(module.name)} from GitHub...`));

  try {
    // 1. Download Repo Zip
    console.log(chalk.dim("  ⬇️  Downloading repository..."));
    const response = await fetch(REPO_ZIP_URL);
    if (!response.ok) throw new Error(`Download failed: ${response.statusText}`);
    const buffer = await response.buffer();

    // 2. Extract to temp
    await fs.ensureDir(TEMP_DIR);
    const zip = new AdmZip(buffer);
    zip.extractAllTo(TEMP_DIR, true);

    const extractedRoot = path.join(TEMP_DIR, "hackathon-starter-kit-main");
    const moduleSourcePath = path.join(extractedRoot, module.path);

    if (!(await fs.pathExists(moduleSourcePath))) {
      throw new Error(`Module path ${module.path} not found in repository.`);
    }

    // 3. Selective Copying (Components vs Hooks)
    console.log(chalk.dim("  📂 Distributing files..."));
    const componentsTarget = path.join(process.cwd(), "components", "hackkit", module.name);
    const hooksTarget = path.join(process.cwd(), "hooks", "hackkit");

    await fs.ensureDir(componentsTarget);
    await fs.ensureDir(hooksTarget);

    const files = await fs.readdir(moduleSourcePath, { recursive: true }) as string[];

    for (const relativeFile of files) {
      const srcPath = path.join(moduleSourcePath, relativeFile);
      const stat = await fs.stat(srcPath);

      if (stat.isDirectory()) continue;

      // Logic: If file is in a 'hooks' folder, copy to /hooks/hackkit
      if (relativeFile.includes("hooks/") || relativeFile.startsWith("use") || relativeFile.endsWith(".ts") && !relativeFile.endsWith(".tsx")) {
        const destPath = path.join(hooksTarget, path.basename(relativeFile));
        await fs.copy(srcPath, destPath);
        console.log(chalk.green(`    ✅ Hook: ${path.basename(relativeFile)}`));
      } else {
        // Otherwise copy to /components/hackkit/Module
        const destPath = path.join(componentsTarget, relativeFile);
        await fs.ensureDir(path.dirname(destPath));
        await fs.copy(srcPath, destPath);
        console.log(chalk.green(`    ✅ Component: ${relativeFile}`));
      }
    }

    // 4. Install Dependencies
    const deps = module.dependencies || [];
    if (deps.length > 0) {
      console.log(chalk.cyan(`\n🛠  Installing dependencies: ${deps.join(", ")}...`));
      await execa("npm", ["install", ...deps], { stdio: "inherit" });
    }

    console.log(chalk.bold.green(`\n✨ Successfully installed ${module.name}!`));

  } catch (error: any) {
    console.error(chalk.red(`❌ Installation failed: ${error.message}`));
  } finally {
    // Cleanup
    await fs.remove(TEMP_DIR);
  }
}
