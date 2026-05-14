import { SlashCommandBuilder } from "discord.js";
import { animationChoices } from "./animations.js";

export const animateCommand = new SlashCommandBuilder()
  .setName("animate")
  .setDescription("Send an emoji, then edit it through a short fake animation.")
  .addStringOption((option) =>
    option
      .setName("mood")
      .setDescription("Pick an animation style.")
      .setRequired(false)
      .addChoices(...animationChoices())
  );

export const commands = [animateCommand.toJSON()];
