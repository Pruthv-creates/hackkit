#!/usr/bin/env node
import { Command } from "commander";
import chalk from "chalk";
import { init } from "./commands/init";
import { add } from "./commands/add";
import { list } from "./commands/list";
import { inspect } from "./commands/inspect";

const program = new Command();

program
  .name("hackkit")
  .description("CLI to manage Hackathon Kit modular components")
  .version("1.0.0");

program
  .command("init")
  .description("Initialize hackkit configuration in your project")
  .action(init);

program
  .command("add")
  .description("Add a modular component to your project")
  .argument("<module>", "The ID of the module to add")
  .action(add);

program
  .command("list")
  .description("List all available modular components")
  .action(list);

program
  .command("inspect")
  .description("Inspect a module's details and requirements")
  .argument("<module>", "The ID of the module to inspect")
  .action(inspect);

program.parse();
