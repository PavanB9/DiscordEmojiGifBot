import "dotenv/config";
import http from "node:http";
import {
  Client,
  Events,
  GatewayIntentBits,
  PermissionFlagsBits
} from "discord.js";
import { COOLDOWN_MS, DEFAULT_DELAY_MS, getAnimation } from "./animations.js";

const { DISCORD_TOKEN, PORT = "3000" } = process.env;

if (!DISCORD_TOKEN) {
  console.error("Missing DISCORD_TOKEN. Add it to your environment variables.");
  process.exit(1);
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const cooldowns = new Map();

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getRemainingCooldown(userId) {
  const now = Date.now();
  const readyAt = cooldowns.get(userId) ?? 0;
  return Math.max(0, readyAt - now);
}

function setCooldown(userId) {
  cooldowns.set(userId, Date.now() + COOLDOWN_MS);
}

function userCanUseChannel(interaction) {
  if (!interaction.inGuild()) {
    return true;
  }

  const permissions = interaction.appPermissions;
  return (
    permissions?.has(PermissionFlagsBits.SendMessages) &&
    permissions?.has(PermissionFlagsBits.ViewChannel)
  );
}

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}.`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand() || interaction.commandName !== "animate") {
    return;
  }

  if (!userCanUseChannel(interaction)) {
    await interaction.reply({
      content: "I need permission to view this channel and send messages here.",
      ephemeral: true
    });
    return;
  }

  const remaining = getRemainingCooldown(interaction.user.id);
  if (remaining > 0) {
    await interaction.reply({
      content: `Slow down a tiny bit. Try again in ${Math.ceil(remaining / 1000)}s.`,
      ephemeral: true
    });
    return;
  }

  const mood = interaction.options.getString("mood") ?? "smile";
  const animation = getAnimation(mood);
  setCooldown(interaction.user.id);

  try {
    await interaction.reply(animation.frames[0]);

    for (const frame of animation.frames.slice(1)) {
      await sleep(DEFAULT_DELAY_MS);
      await interaction.editReply(frame);
    }
  } catch (error) {
    console.error("Failed to run /animate:");
    console.error(error);

    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({
        content: "Something went wrong while animating that emoji.",
        ephemeral: true
      });
    }
  }
});

client.on(Events.Error, (error) => {
  console.error("Discord client error:");
  console.error(error);
});

const server = http.createServer((request, response) => {
  if (request.url === "/health") {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ ok: true, bot: client.user?.tag ?? null }));
    return;
  }

  response.writeHead(200, { "content-type": "text/plain" });
  response.end("Emoji animation Discord bot is running.\n");
});

server.listen(Number(PORT), () => {
  console.log(`Health server listening on port ${PORT}.`);
});

await client.login(DISCORD_TOKEN);
