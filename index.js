const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  REST,
  Routes,
  SlashCommandBuilder
} = require("discord.js");

const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// Slash command
const commands = [
  new SlashCommandBuilder()
    .setName("officiallinks")
    .setDescription("Show SHADOW AREA official links")
].map(command => command.toJSON());

// Register command
const rest = new REST({ version: "10" }).setToken(TOKEN);

(async () => {
  try {
    await rest.put(
      Routes.applicationCommands(CLIENT_ID),
      { body: commands }
    );

    console.log("Command registered!");
  } catch (error) {
    console.error(error);
  }
})();

// Bot online
client.once("ready", () => {
  console.log(`${client.user.tag} is ONLINE!`);
});

// Command response
client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "officiallinks") {

    const embed = new EmbedBuilder()
      .setTitle("🔗 OFFICIAL LINKS")
      .setDescription(
        "Welcome to **SHADOW AREA**!\n\n" +
        "🔗 Official links-ka hoose ka hel."
      )
      .setColor(0xE00000)
      .setFooter({
        text: "SHADOW AREA • OFFICIAL"
      });

    const buttons = new ActionRowBuilder().addComponents(

      new ButtonBuilder()
        .setLabel("TikTok")
        .setStyle(ButtonStyle.Link)
        .setURL("https://www.tiktok.com/"),

      new ButtonBuilder()
        .setLabel("YouTube")
        .setStyle(ButtonStyle.Link)
        .setURL("https://www.youtube.com/"),

      new ButtonBuilder()
        .setLabel("Facebook")
        .setStyle(ButtonStyle.Link)
        .setURL("https://www.facebook.com/")
    );

    await interaction.reply({
      embeds: [embed],
      components: [buttons]
    });
  }
});

client.login(TOKEN);
