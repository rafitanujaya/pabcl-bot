import "dotenv/config";
import {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
} from "discord.js";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
});

client.once("ready", () => {
  console.log(`🤖 Bot online sebagai ${client.user.tag}`);
});

client.on("guildMemberAdd", async (member) => {
  try {
    const channel = member.guild.channels.cache.get(
      process.env.WELCOME_CHANNEL_ID
    );

    if (!channel) return;

    const embed = new EmbedBuilder()
      .setColor("#00BFFF")
      .setTitle("🎉 Welcome to PABCL")
      .setDescription(
        `Halo ${member} 👋\n\n` +
        `Selamat datang di **PABCL** 🚀\n\n` +
        `📌 Ambil role di **#role**\n` +
        `📖 Baca rules di **#rules**\n` +
        `📚 Cek dokumentasi di **#documentation**`
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
      .addFields(
        { name: "👤 Username", value: member.user.tag, inline: true },
        { name: "🆔 ID", value: member.id, inline: true }
      )
      .setFooter({
        text: "PABCL • Tech Non-Profit Community",
      })
      .setTimestamp();

    await channel.send({ embeds: [embed] });
  } catch (err) {
    console.error("❌ Welcome error:", err);
  }
});

client.login(process.env.DISCORD_TOKEN);
