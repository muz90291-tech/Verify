const { ActivityType } = require('discord.js');

module.exports = {
  name: 'ready',
  once: true,
  execute(client) {
    console.log(`✅ Logged in as ${client.user.tag}`);
    const statusText = process.env.BOT_STATUS || 'Nostang | /help';
    client.user.setPresence({
      activities: [{ name: statusText, type: ActivityType.Watching }],
      status: 'online',
    });
  },
};
