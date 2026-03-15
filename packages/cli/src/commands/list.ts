import chalk from "chalk";
import { COMPONENT_REGISTRY } from "../../../../lib/registry";

export async function list() {
  console.log(chalk.bold.blue("\n📦 Available Hackathon Kit Modules:\n"));
  
  // Group by category
  const categories: Record<string, any[]> = {};
  
  COMPONENT_REGISTRY.forEach(item => {
    if (!categories[item.category]) {
      categories[item.category] = [];
    }
    categories[item.category].push(item);
  });

  Object.keys(categories).forEach(category => {
    console.log(chalk.bold.magenta(`--- ${category} ---`));
    categories[category].forEach(item => {
      console.log(`${chalk.green("•")} ${chalk.bold(item.id.padEnd(20))} ${chalk.dim(item.name)}`);
      console.log(`  ${chalk.gray(item.description)}`);
    });
    console.log("");
  });

  console.log(chalk.cyan("Usage: npx hackkit add <module-id>"));
}
