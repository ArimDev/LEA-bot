import { EmbedBuilder } from "discord.js";

export default async function (_, member) {
    if (member.guild.id !== "1557478892774625282") return;

    const channel = await member.guild.channels.fetch("1557478893957546039");
    const joinEmbed = new EmbedBuilder()
        .setAuthor({ name: member.user.tag, iconURL: member.user.displayAvatarURL() })
        .setDescription(`<@${member.user.id}> se připojil(a) jako ${member.guild.memberCount}. člen.`)
        .setFooter({ text: `ID: ${member.user.id}`, iconURL: member.guild.iconURL() })
        .setTimestamp()
        .setColor("Green");

    await channel.send({ embeds: [joinEmbed] });
}
