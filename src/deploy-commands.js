import "dotenv/config";
import { REST, Routes } from "discord.js";
import { commands } from "./command-data.js";

const { DISCORD_TOKEN, CLIENT_ID, GUILD_ID } = process.env;

if (!DISCORD_TOKEN || !CLIENT_ID || !GUILD_ID) {
  console.error(
    "Missing required environment variables. Set DISCORD_TOKEN, CLIENT_ID, and GUILD_ID."
  );
  process.exit(1);
}

const rest = new REST({ version: "10" }).setToken(DISCORD_TOKEN);

try {
  console.log(`Registering ${commands.length} guild slash command(s)...`);
  await rest.put(Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID), {
    body: commands
  });
  console.log("Slash commands registered.");
} catch (error) {
  console.error("Failed to register slash commands:");
  console.error(error);
  process.exit(1);
}
