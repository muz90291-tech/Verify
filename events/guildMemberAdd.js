const { getGuildConfig } = require('../utils/db');

module.exports = {
  name: 'guildMemberAdd',
  async execute(member) {
    try {
      const config = getGuildConfig(member.guild.id);
      if (!config.autoroleId) return;

      const role = member.guild.roles.cache.get(config.autoroleId);
      if (!role) return;

      await member.roles.add(role).catch((err) => {
        console.error(`Autorole assign failed in ${member.guild.name}:`, err.message);
      });
    } catch (err) {
      console.error('guildMemberAdd error:', err);
    }
  },
};
