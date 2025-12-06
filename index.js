// index.js
const { Client, GatewayIntentBits, Partials, Events, ActivityType } = require('discord.js');
const config = require('./config.json');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
  ],
  partials: [Partials.GuildMember, Partials.User],
});

const WELCOME_CHANNEL_ID = config.welcomeChannelId;

// --------------------------------------------------
//  ★ DÖNÜŞÜMLÜ DURUMLAR
// --------------------------------------------------
const statuses = [
  "Developed By Wox",
  "Matrix Software"
];

let index = 0;

client.once(Events.ClientReady, () => {
  console.log(`Bot hazır! Giriş yapan bot: ${client.user.tag}`);

  // Durum döngüsü
  setInterval(() => {
    client.user.setPresence({
      activities: [{
        name: statuses[index],
        type: ActivityType.Playing
      }],
      status: "online"
    });

    index = (index + 1) % statuses.length;
  }, 10000); // 10 saniyede bir değişir
});

// --------------------------------------------------
//  ★ HOŞGELDİN MESAJI
// --------------------------------------------------
client.on(Events.GuildMemberAdd, async (member) => {
  try {
    const channel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);
    if (!channel) return;

    await channel.send({
      content: `Hoşgeldin **${member.toString()}**! Sen geldikten sonra **${member.guild.memberCount}** kişi olduk!`
    });
  } catch (err) {
    console.error('GuildMemberAdd hatası:', err);
  }
});

// --------------------------------------------------
//  ★ AYRILMA MESAJI
// --------------------------------------------------
client.on(Events.GuildMemberRemove, async (member) => {
  try {
    const channel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);
    if (!channel) return;

    const mention = `<@${member.id}>`;
    const name = member.user?.tag ?? "Bilinmeyen Kullanıcı";

    await channel.send({
      content: `Görüşürüz **${mention}** **(${name})**. Sen gittikten sonra **${member.guild.memberCount}** kişi kaldık.`
    });
  } catch (err) {
    console.error('GuildMemberRemove hatası:', err);
  }
});

client.login(config.token);
