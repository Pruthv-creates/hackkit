import chalk from "chalk";
import { execa } from "execa";
import { COMPONENT_REGISTRY } from "../../../../lib/registry";
import path from "path";
import fs from "fs-extra";

export async function add(moduleId: string) {
  const module = COMPONENT_REGISTRY.find((m) => m.id === moduleId);

  if (!module) {
    console.error(chalk.red(`❌ Module "${moduleId}" not found in registry.`));
    process.exit(1);
  }

  console.log(chalk.blue(`📦 Adding ${chalk.bold(module.name)}...`));

  const configPath = path.join(process.cwd(), "hackkit.json");
  if (!(await fs.pathExists(configPath))) {
    console.error(chalk.red("❌ hackkit.json not found. Please run 'npx hackkit init' first."));
    process.exit(1);
  }

  const config = await fs.readJSON(configPath);
  const targetDir = path.join(process.cwd(), config.componentsPath, module.name);
  
  // Determine source base path
  const UI_SRC = path.join(process.cwd(), "packages/ui/src");
  let sourceBaseDir = "";
  
  if (module.category === "Base UI") {
    sourceBaseDir = path.join(UI_SRC, "components", module.name);
  } else {
    // For Features, Real-time, etc. they are usually in features/
    sourceBaseDir = path.join(UI_SRC, "features", module.name);
  }

  // Fallback check if it doesn't exist in either
  if (!(await fs.pathExists(sourceBaseDir))) {
     // Try other common locations or just check directory existence
     const altFeaturePath = path.join(UI_SRC, "features", module.id.charAt(0).toUpperCase() + module.id.slice(1));
     if (await fs.pathExists(altFeaturePath)) sourceBaseDir = altFeaturePath;
  }

  console.log(chalk.dim(`  Source: ${sourceBaseDir}`));
  console.log(chalk.dim(`  Target: ${targetDir}`));

  await fs.ensureDir(targetDir);

  // Copy files based on modularStructure
  for (const file of module.modularStructure) {
    // Some paths in registry might be absolute or relative to project root
    // For simplicity in this CLI, we'll try to resolve them
    let srcFile = path.join(sourceBaseDir, file.path);
    
    // Check if the path is already absolute or relative to project root (like scraper-service)
    if (file.path.startsWith("scraper-service")) {
        srcFile = path.join(process.cwd(), file.path);
    } else if (file.path.startsWith("lib/")) {
        srcFile = path.join(process.cwd(), file.path);
    }

    const destFile = path.join(targetDir, file.path);

    if (await fs.pathExists(srcFile)) {
      await fs.ensureDir(path.dirname(destFile));
      await fs.copy(srcFile, destFile);
      console.log(chalk.green(`  ✅ Added ${file.name}`));
    } else {
      console.warn(chalk.yellow(`  ⚠️  File ${file.name} not found at ${srcFile}`));
    }
  }

  // Detect and Install Dependencies (Mock logic - in a real app we'd parse imports or have a deps field)
  // For this demo, we'll look for keywords
  const depsToInstall: string[] = [];
  if (module.id.includes("chat") || module.id.includes("editor") || module.id.includes("cursor")) {
    depsToInstall.push("@supabase/supabase-js");
  }
  if (module.id.includes("comms") || module.id.includes("voice")) {
    depsToInstall.push("lucide-react", "framer-motion");
  }

  if (depsToInstall.length > 0) {
    console.log(chalk.cyan(`\n🛠  Installing dependencies: ${depsToInstall.join(", ")}...`));
    try {
      await execa("npm", ["install", ...depsToInstall], { stdio: "inherit" });
    } catch (e) {
      console.error(chalk.red("❌ Failed to install dependencies."));
    }
  }

  console.log(chalk.bold.green(`\n✨ Successfully added ${module.name} to your project!`));
  console.log(chalk.white(`Import it using:`));
  console.log(chalk.cyan(`import { ${module.name} } from "@/components/hackkit/${module.name}";`));
}
