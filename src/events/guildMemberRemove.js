import { EmbedBuilder } from "discord.js";

export default async function (_, member) {
    if (member.guild.id !== "1557478892774625282") return;

    const channel = await member.guild.channels.fetch("1557478893957546039");
    const leaveEmbed = new EmbedBuilder()
        .setAuthor({ name: member.user.tag, iconURL: member.user.displayAvatarURL() })
        .setDescription(`<@${member.user.id}> se odpojil(a) ze serveru.`)
        .setFooter({ text: `ID: ${member.user.id}`, iconURL: member.guild.iconURL() })
        .setTimestamp()
        .setColor("Red");

    await channel.send({ embeds: [leaveEmbed] });
}
