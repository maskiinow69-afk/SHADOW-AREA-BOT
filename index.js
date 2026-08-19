const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder
} = require("discord.js");

const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

if (!TOKEN || !CLIENT_ID) {
  console.error("❌ TOKEN ama CLIENT_ID lama helin Environment Variables.");
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Hubi bot-ka"),

  new SlashCommandBuilder()
    .setName("server")
    .setDescription("Arag xogta server-ka"),

  new SlashCommandBuilder()
    .setName("user")
    .setDescription("Arag xogta user-ka"),

  new SlashCommandBuilder()
    .setName("say")
    .setDescription("Bot-ku fariin ha diro")
    .addStringOption(option =>
      option
        .setName("message")
        .setDescription("Fariinta")
        .setRequired(true)
    )
].map(command => command.toJSON());

const rest = new REST({ version: "10" }).setToken(TOKEN);

client.once("ready", async () => {
  console.log(`✅ ${client.user.tag} waa ONLINE!`);

  try {
    await rest.put(
      Routes.applicationCommands(CLIENT_ID),
      { body: commands }
    );

    console.log("✅ Slash commands waa la register gareeyay.");
  } catch (error) {
    console.error("❌ Command registration error:", error);
  }
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply(`🏓 Pong! ${client.ws.ping}ms`);
  }

  if (interaction.commandName === "server") {
    await interaction.reply(
      `📊 **Server:** ${interaction.guild.name}\n` +
      `👥 **Members:** ${interaction.guild.memberCount}`
    );
  }

  if (interaction.commandName === "user") {
    await interaction.reply(
      `👤 **User:** ${interaction.user.tag}\n` +
      `🆔 **ID:** ${interaction.user.id}`
    );
  }

  if (interaction.commandName === "say") {
    const message = interaction.options.getString("message");

    await interaction.reply({
      content: message,
      allowedMentions: { parse: [] }
    });
  }
});

client.login(TOKEN);
