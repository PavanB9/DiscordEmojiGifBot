# Emoji Animate Discord Bot

A small Discord bot that makes a fake animated emoji effect by sending one emoji and editing that same reply through a short sequence of frames.

It uses slash commands only, so it does not need Discord's privileged Message Content intent.

## Commands

`/animate`

Options:

- `mood`: optional animation style. Choices are `Smile`, `Hype`, `Sleepy`, and `Panic`.

Default animation:

```text
🙂 -> 😮 -> 😲 -> 😳 -> 🙂
```

## Requirements

- Node.js 20 or newer
- A Discord application and bot token
- Permission to add bots to your Discord server

## Local Setup

All dependency downloads stay inside this project folder. Do not use `npm install -g` for this bot.

1. Install dependencies:

   ```bash
   npm install
   ```

   This creates a local `node_modules/` folder, which is ignored by git.

2. Copy the environment example:

   ```bash
   cp .env.example .env
   ```

   On PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Fill in `.env`:

   ```text
   DISCORD_TOKEN=your_bot_token
   CLIENT_ID=your_application_id
   GUILD_ID=your_discord_server_id
   PORT=3000
   ```

4. Register the slash command to your server:

   ```bash
   npm run deploy-commands
   ```

5. Start the bot:

   ```bash
   npm start
   ```

## Discord Setup

1. Open the [Discord Developer Portal](https://discord.com/developers/applications).
2. Create an application.
3. Go to **Bot** and reset/copy your token.
4. Keep the token secret. Never commit `.env`, paste the token in Discord, or share it in screenshots.
5. Go to **OAuth2** -> **URL Generator**.
6. Select scopes:
   - `bot`
   - `applications.commands`
7. Select bot permissions:
   - `View Channels`
   - `Send Messages`
   - `Use Slash Commands`
8. Open the generated URL and add the bot to your server.

## Safe Free Deployment

### Recommended: Koyeb

Koyeb has a free instance size that is enough for a small Discord bot.

1. Push this project to a private or public GitHub repo.
2. Create a Koyeb account.
3. Create a new service from your GitHub repo.
4. Use these settings:
   - Runtime: Node.js
   - Build command: `npm install`
   - Start command: `npm start`
   - Port: `3000`
5. Add environment variables in Koyeb:
   - `DISCORD_TOKEN`
   - `CLIENT_ID`
   - `GUILD_ID`
6. Deploy the service.
7. Run `npm run deploy-commands` locally once, or use Koyeb's console if available.

The bot includes a tiny health server, so hosts that expect a web port can see that the app is alive.

### Render Note

Render free web services can work for testing, but free services may spin down after idle time. That can make a Discord bot disconnect until the service wakes up again. Koyeb or a small VM is usually better for a bot that should stay online.

## Security Notes

- `.env` is ignored by git.
- The bot token is loaded only from environment variables.
- The bot uses only the `Guilds` gateway intent.
- No Message Content intent is needed.
- The `/animate` command has a 5 second cooldown per user.
- Animations are short to avoid spammy behavior and reduce rate-limit risk.

## Customize Animations

Edit `src/animations.js`:

```js
export const animations = {
  smile: {
    label: "Smile",
    frames: ["🙂", "😮", "😲", "😳", "🙂"]
  }
};
```

For custom server emojis, use the Discord emoji format:

```text
<:emoji_name:emoji_id>
```

Example:

```js
frames: ["<:smile1:123>", "<:surprise:456>", "<:shock:789>"]
```
