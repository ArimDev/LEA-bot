import { ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, EmbedBuilder, InteractionType, ModalBuilder, TextInputBuilder, TextInputStyle, time } from "discord.js";
import fs from "fs";
import path from "path";
import { checkPermission, checkDB, checkEVENT, getDB, getServer } from "../../functions/db.js";
import { dcLog, simpleLog } from "../../functions/logSystem.js";

export default async function run(bot, i) {
    if (!(checkDB(i.fields.getTextInputValue("id"), i))) return i.reply({ content: "> 🛑 <@" + i.fields.getTextInputValue("id") + "> **není v DB.**", ephemeral: true });
    const gotDB = getDB(i.fields.getTextInputValue("id"));
    if (!bot.LEA.g[gotDB.guildName].includes(i.guild.id)) return i.reply({ content: `> 🛑 **<@${i.fields.getTextInputValue("id")}> je členem \`${gotDB.guildName}\`!** (Nemůžeš ho upravit)`, ephemeral: true });
    if (!checkPermission(i.member, gotDB.data.rank, i.guild.id)) return i.reply({ content: "> 🛑 **Nemůžeš upravovat jiného officera se stejnou nebo vyšší hodností.**", ephemeral: true });
    if (!checkPermission(i.member, i.fields.getTextInputValue("rank"), i.guild.id)) return i.reply({ content: "> 🛑 **Nemůžeš nastavit jinému officerovi stejnou nebo vyšší hodnost.**", ephemeral: true });

    let SAND = false;
    if (i.guild.id === "1342063021811433514") SAND = true;

    let member;
    try { member = await i.guild.members.fetch(i.fields.getTextInputValue("id")); }
    catch {
        return await i.editReply({
            content: "> 🛑 <@" + i.fields.getTextInputValue("id") + "> **není v DB.**",
            ephemeral: true
        });
    }

    const visible = i.customId.includes("_") ? (/true/).test(i.customId.split("_")[1]) : false;

    let content, oldRolesIDs, rolesIDs, tagID, gotNick = true, gotRole = true, newRank = i.fields.getTextInputValue("rank");
    if (i.guild.id === "1510304641135673384") { //LSPD
        content = JSON.parse(fs.readFileSync((path.resolve("./db/LSPD") + "/" + i.fields.getTextInputValue("id") + ".json"), "utf-8"));
        let folderExists = true;
        try { if (!(await i.guild.channels.fetch(content.folder))) folderExists = false; }
        catch { folderExists = false; }
        if (!folderExists) return i.reply({ content: "> 🛑 **Nebyla nalezena složka <@" + i.fields.getTextInputValue("id") + ">!**", ephemeral: true });

        if (newRank !== content.rank) {
            if (newRank === "Chief of Police") rolesIDs = ["1510304641202782381", "1510304641194266860"], tagID = "1394017573586341898";
            else if (newRank === "Assistant Chief of Police") rolesIDs = ["1510304641202782380", "1510304641194266860"], tagID = "1394017573586341898";
            else if (newRank === "Deputy Chief of Police") rolesIDs = ["1510304641194266866", "1510304641194266860"], tagID = "1394017573586341898";
            else if (newRank === "Commander") rolesIDs = ["1510304641194266865", "1510304641194266860"], tagID = "1394017573586341898";
            else if (newRank === "Captain") rolesIDs = ["1510304641194266863", "1510304641194266860"], tagID = "1394017573586341898";
            else if (newRank === "Lieutenant") rolesIDs = ["1510304641194266862", "1510304641194266860"], tagID = "1394017573586341898";
            else if (newRank === "Sergeant II") rolesIDs = ["1535022074681360477", "1510304641194266857"], tagID = "1394017606662619297";
            else if (newRank === "Sergeant") rolesIDs = ["1510304641194266858", "1510304641194266857"], tagID = "1394017606662619297";
            else if (newRank === "Police Officer III+I") rolesIDs = ["1517180950793158859"], tagID = "1394017661620584578";
            else if (newRank === "Police Officer III") rolesIDs = ["1510304641181814914"], tagID = "1394017679207170059";
            else if (newRank === "Police Officer II") rolesIDs = ["1510304641181814913"], tagID = "1394017698236862466";
            else if (newRank === "Police Officer I") rolesIDs = ["1510304641181814912"], tagID = "1394017709552832612";
            else if (newRank === "Cadet") rolesIDs = ["1510304641181814910"], tagID = "1394017721641074810";
            else rolesIDs = false, tagID = false;
            if (!rolesIDs) return i.reply({ content: `> 🛑 **Neznámá hodnost... (\`${newRank}\`)**`, ephemeral: true });

            if (content.rank === "Chief of Police") oldRolesIDs = ["1510304641202782381", "1510304641194266860"];
            else if (content.rank === "Assistant Chief of Police") oldRolesIDs = ["1510304641202782380", "1510304641194266860"];
            else if (content.rank === "Deputy Chief of Police") oldRolesIDs = ["1510304641194266866", "1510304641194266860"];
            else if (content.rank === "Commander") oldRolesIDs = ["1510304641194266865", "1510304641194266860"];
            else if (content.rank === "Captain") oldRolesIDs = ["1510304641194266863", "1510304641194266860"];
            else if (content.rank === "Lieutenant") oldRolesIDs = ["1510304641194266862", "1510304641194266860"];
            else if (content.rank === "Sergeant II") oldRolesIDs = ["1535022074681360477", "1510304641194266857"];
            else if (content.rank === "Sergeant") oldRolesIDs = ["1510304641194266858", "1510304641194266857"];
            else if (content.rank === "Police Officer III+I") oldRolesIDs = ["1517180950793158859"];
            else if (content.rank === "Police Officer III") oldRolesIDs = ["1510304641181814914"];
            else if (content.rank === "Police Officer II") oldRolesIDs = ["1510304641181814913"];
            else if (content.rank === "Police Officer I") oldRolesIDs = ["1510304641181814912"];
            else if (content.rank === "Cadet") oldRolesIDs = ["1510304641181814910"];
        }
    } else if (bot.LEA.g.LSSD.includes(i.guild.id)) { //LSSD
        content = JSON.parse(fs.readFileSync((path.resolve("./db/LSSD") + "/" + i.fields.getTextInputValue("id") + ".json"), "utf-8"));
        let folderExists = true;
        try { if (!(await i.guild.channels.fetch(content.folder))) folderExists = false; }
        catch { folderExists = false; }
        if (!folderExists) return i.reply({ content: "> 🛑 **Nebyla nalezena složka <@" + i.fields.getTextInputValue("id") + ">!**", ephemeral: true });

        if (newRank !== content.rank) {
            if (newRank === "Sheriff") rolesIDs = ["1557478893290655812", "1557478893248843923", "1557478893290655806"];
            else if (newRank === "Undersheriff") rolesIDs = ["1557478893290655810", "1557478893248843923", "1557478893290655806"];
            else if (newRank === "Assistant Sheriff") rolesIDs = ["1557478893290655809", "1557478893248843923", "1557478893290655806"];
            else if (newRank === "Division Chief") rolesIDs = ["1557478893290655808", "1557478893248843923", "1557478893290655806"];
            else if (newRank === "Area Commander") rolesIDs = ["1557478893290655807", "1557478893248843923", "1557478893290655806"];
            else if (newRank === "Captain") rolesIDs = ["1557478893248843926", "1557478893248843923", "1557478893248843924"];
            else if (newRank === "Lieutenant") rolesIDs = ["1557478893248843925", "1557478893248843923", "1557478893248843924"];
            else if (newRank === "Master Sergeant") rolesIDs = ["1557478893248843922", "1557478893248843920"];
            else if (newRank === "Sergeant") rolesIDs = ["1557478893248843921", "1557478893248843920"];
            else if (newRank === "Deputy III+1") rolesIDs = ["1557478893248843919"];
            else if (newRank === "Deputy III") rolesIDs = ["1557478893248843918"];
            else if (newRank === "Deputy II") rolesIDs = ["1557478893248843917"];
            else if (newRank === "Deputy I") rolesIDs = ["1557478893202440272"];
            else if (newRank === "Deputy Trainee") rolesIDs = ["1557478893202440271"];
            else rolesIDs = false, tagID = false;
            if (!rolesIDs) return i.reply({ content: `> 🛑 **Neznámá hodnost... (\`${newRank}\`)**`, ephemeral: true });

            if (content.rank === "Sheriff") oldRolesIDs = ["1557478893290655812", "1557478893248843923", "1557478893290655806"];
            else if (content.rank === "Undersheriff") oldRolesIDs = ["1557478893290655810", "1557478893248843923", "1557478893290655806"];
            else if (content.rank === "Assistant Sheriff") oldRolesIDs = ["1557478893290655809", "1557478893248843923", "1557478893290655806"];
            else if (content.rank === "Division Chief") oldRolesIDs = ["1557478893290655808", "1557478893248843923", "1557478893290655806"];
            else if (content.rank === "Area Commander") oldRolesIDs = ["1557478893290655807", "1557478893248843923", "1557478893290655806"];
            else if (content.rank === "Captain") oldRolesIDs = ["1557478893248843926", "1557478893248843923", "1557478893248843924"];
            else if (content.rank === "Lieutenant") oldRolesIDs = ["1557478893248843925", "1557478893248843923", "1557478893248843924"];
            else if (content.rank === "Master Sergeant") oldRolesIDs = ["1557478893248843922", "1557478893248843920"];
            else if (content.rank === "Sergeant") oldRolesIDs = ["1557478893248843921", "1557478893248843920"];
            else if (content.rank === "Deputy III+1") oldRolesIDs = ["1557478893248843919"];
            else if (content.rank === "Deputy III") oldRolesIDs = ["1557478893248843918"];
            else if (content.rank === "Deputy II") oldRolesIDs = ["1557478893248843917"];
            else if (content.rank === "Deputy I") oldRolesIDs = ["1557478893202440272"];
            else if (content.rank === "Deputy Trainee") oldRolesIDs = ["1557478893202440271"];
        }
    } else if (i.guild.id === "xxx" /* MISSING ID */) { //SAHP
        content = JSON.parse(fs.readFileSync((path.resolve("./db/SAHP") + "/" + i.fields.getTextInputValue("id") + ".json"), "utf-8"));
        let folderExists = true;
        try { if (!(await i.guild.channels.fetch(content.folder))) folderExists = false; }
        catch { folderExists = false; }
        if (!folderExists) return i.reply({ content: "> 🛑 **Nebyla nalezena složka <@" + i.fields.getTextInputValue("id") + ">!**", ephemeral: true });

        if (newRank !== content.rank) {
            if (newRank === "Commissioner") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Deputy Commissioner") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Assistant Commissioner") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Chief of Police") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Assistant Chief of Police") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Captain") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Lieutenant") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Sergeant II") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Sergeant I") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Senior Trooper") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Trooper III") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Trooper II") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Trooper I") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else if (newRank === "Trooper Trainee") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */;
            else rolesIDs = false, tagID = false;

            if (!rolesIDs) return i.reply({ content: `> 🛑 **Neznámá hodnost... (\`${newRank}\`)**`, ephemeral: true });

            if (content.rank === "Commissioner") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Deputy Commissioner") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Assistant Commissioner") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Chief of Police") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Assistant Chief of Police") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Captain") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Lieutenant") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Sergeant II") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Sergeant I") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Senior Trooper") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Trooper III") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Trooper II") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Trooper I") oldRolesIDs = [/* MISSING IDs */];
            else if (content.rank === "Trooper Trainee") oldRolesIDs = [/* MISSING IDs */];
        }
    } else if (i.guild.id === "1342063021811433514") { //SAND
        content = JSON.parse(fs.readFileSync((path.resolve("./db/SAND") + "/" + i.fields.getTextInputValue("id") + ".json"), "utf-8"));
        let folderExists = true;
        try { if (!(await i.guild.channels.fetch(content.folder))) folderExists = false; }
        catch { folderExists = false; }
        if (!folderExists) return i.reply({ content: "> 🛑 **Nebyla nalezena složka <@" + i.fields.getTextInputValue("id") + ">!**", ephemeral: true });

        if (newRank !== content.rank) {
            if (newRank === "General") rolesIDs = ["1342063021991661576"], tagID = false;
            else if (newRank === "Lieutenant General") rolesIDs = ["1342063021991661575"], tagID = false;
            else if (newRank === "Major General") rolesIDs = ["1342063021991661574"], tagID = false;
            else if (newRank === "Brigadier General") rolesIDs = ["1454204899528278138"], tagID = false;
            else if (newRank === "Lieutenant Colonel") rolesIDs = ["1342063021991661575"], tagID = false;
            else if (newRank === "Colonel") rolesIDs = ["1342063021991661571"], tagID = false;
            else if (newRank === "Major") rolesIDs = ["1342063021991661569"], tagID = false;
            else if (newRank === "Captain") rolesIDs = ["1342063021991661568"], tagID = false;
            else if (newRank === "Sergeant Major") rolesIDs = ["1342063021912100934"], tagID = false;
            else if (newRank === "Sergeant") rolesIDs = ["1342063021912100933"], tagID = false;
            else if (newRank === "Corporal") rolesIDs = ["1342063021912100926"], tagID = false;
            else if (newRank === "Private First Class") rolesIDs = ["1342063021912100925"], tagID = false;
            else if (newRank === "Private") rolesIDs = ["1342063021857443899"], tagID = false;
            else rolesIDs = false, tagID = false;

            if (!rolesIDs) return i.reply({ content: `> 🛑 **Neznámá hodnost... (\`${newRank}\`)**`, ephemeral: true });

            if (content.rank === "General") oldRolesIDs = ["1342063021991661576"], tagID = false;
            else if (content.rank === "Lieutenant General") oldRolesIDs = ["1342063021991661575"], tagID = false;
            else if (content.rank === "Major General") oldRolesIDs = ["1342063021991661574"], tagID = false;
            else if (content.rank === "Brigadier General") oldRolesIDs = ["1454204899528278138"], tagID = false;
            else if (content.rank === "Lieutenant Colonel") rolesIDs = ["1342063021991661575"], tagID = false;
            else if (content.rank === "Colonel") oldRolesIDs = ["1342063021991661571"], tagID = false;
            else if (content.rank === "Major") oldRolesIDs = ["1342063021991661569"], tagID = false;
            else if (content.rank === "Captain") oldRolesIDs = ["1342063021991661568"], tagID = false;
            else if (content.rank === "Sergeant Major") oldRolesIDs = ["1342063021912100934"], tagID = false;
            else if (content.rank === "Sergeant") oldRolesIDs = ["1342063021912100933"], tagID = false;
            else if (content.rank === "Corporal") oldRolesIDs = ["1342063021912100926"], tagID = false;
            else if (content.rank === "Private First Class") oldRolesIDs = ["1342063021912100925"], tagID = false;
            else if (content.rank === "Private") oldRolesIDs = ["1342063021857443899"], tagID = false;
        }
    } else if (i.guild.id === "xxx" /* MISSING ID */) { //SASP
        content = JSON.parse(fs.readFileSync((path.resolve("./db/LSSD") + "/" + i.fields.getTextInputValue("id") + ".json"), "utf-8"));
        let folderExists = true;
        try { if (!(await i.guild.channels.fetch(content.folder))) folderExists = false; }
        catch { folderExists = false; }
        if (!folderExists) return i.reply({ content: "> 🛑 **Nebyla nalezena složka <@" + i.fields.getTextInputValue("id") + ">!**", ephemeral: true });

        if (newRank !== content.rank) {
            if (newRank === "Commissioner") rolesIDs = ["1557478893290655812"], tagID = false;
            else if (newRank === "Deputy Commissioner") rolesIDs = ["1557478893290655810"], tagID = false;
            else if (newRank === "Assistant Commissioner") rolesIDs = ["1557478893290655809"], tagID = false;
            else if (newRank === "Division Chief") rolesIDs = ["1557478893290655808"], tagID = false;
            else if (newRank === "Major") rolesIDs = ["1557478893290655807"], tagID = false;
            else if (newRank === "Captain") rolesIDs = ["1557478893248843926"], tagID = false;
            else if (newRank === "Lieutenant") rolesIDs = ["1557478893248843925"], tagID = false;
            else if (newRank === "First Sergeant") rolesIDs = ["1557478893248843922"], tagID = false;
            else if (newRank === "Sergeant") rolesIDs = ["1557478893248843921"], tagID = false;
            else if (newRank === "Trooper IV") rolesIDs = ["1557478893248843919"], tagID = false;
            else if (newRank === "Trooper III") rolesIDs = ["1557478893248843918"], tagID = false;
            else if (newRank === "Trooper II") rolesIDs = ["1557478893248843917"], tagID = false;
            else if (newRank === "Trooper I") rolesIDs = ["1557478893202440272"], tagID = false;
            else if (newRank === "Trooper Trainee") rolesIDs = ["1557478893202440271"], tagID = false;
            else rolesIDs = false, tagID = false;

            if (content.rank === "Commissioner") oldRolesIDs = ["1557478893290655812"];
            else if (content.rank === "Deputy Commissioner") oldRolesIDs = ["1557478893290655810"];
            else if (content.rank === "Assistant Commissioner") oldRolesIDs = ["1557478893290655809"];
            else if (content.rank === "Division Chief") oldRolesIDs = ["1557478893290655808"];
            else if (content.rank === "Major") oldRolesIDs = ["1557478893290655807"];
            else if (content.rank === "Captain") oldRolesIDs = ["1557478893248843926"];
            else if (content.rank === "Lieutenant") oldRolesIDs = ["1557478893248843925"];
            else if (content.rank === "First Sergeant") oldRolesIDs = ["1557478893248843922"];
            else if (content.rank === "Sergeant") oldRolesIDs = ["1557478893248843921"];
            else if (content.rank === "Trooper IV") oldRolesIDs = ["1557478893248843919"];
            else if (content.rank === "Trooper III") oldRolesIDs = ["1557478893248843918"];
            else if (content.rank === "Trooper II") oldRolesIDs = ["1557478893248843917"];
            else if (content.rank === "Trooper I") oldRolesIDs = ["1557478893202440272"];
            else if (content.rank === "Trooper Trainee") oldRolesIDs = ["1557478893202440271"];

            if (!rolesIDs || !oldRolesIDs) return i.reply({ content: `> 🛑 **Neznámá hodnost... (\`${newRank}\`)**`, ephemeral: true });
        }
    }

    await i.deferReply({ ephemeral: !visible });

    let changed = { name: false, badge: false, radio: false, rank: false },
        old = { name: content.name, badge: content.badge, radio: content.radio, rank: content.rank };
    if (i.fields.getTextInputValue("name") !== content.name) changed.name = true;
    if (!SAND && parseInt(i.fields.getTextInputValue("badge")) !== content.badge) changed.badge = true;
    if (i.fields.getTextInputValue("call") !== content.radio) changed.radio = true;
    if (i.fields.getTextInputValue("rank") !== content.rank) changed.rank = true;

    await dcLog(bot, i.guild.id, i.member,
        {
            title: "Úprava v DB",
            description:
                `**<@${i.user.id}> upravil(a) <@${i.fields.getTextInputValue("id")}> v DB.**`
                + "\n" + (changed.name ? `> **Jméno:** \`${old.name}\` -> \`${i.fields.getTextInputValue("name")}\`` : `> **Jméno:** \`${content.name}\``)
                + "\n" + (changed.rank ? `> **Hodnost:** \`${old.rank}\` -> \`${i.fields.getTextInputValue("rank")}\`` : `> **Hodnost:** \`${content.rank}\``)
                + "\n" + (changed.radio ? `> **Volačka:** \`${old.radio}\` -> \`${i.fields.getTextInputValue("call")}\`` : `> **Volačka:** \`${content.radio}\``)
                + (!SAND ? ("\n" + (changed.badge ? `> **Odznak:** \`${old.badge}\` -> \`${i.fields.getTextInputValue("badge")}\`` : `> **Odznak:** \`${content.badge}\``)) : ""),
            color: "#fcba03"
        }
    );

    console.log(" < [DB/Edit] >  " + i.member.displayName + ` upravil(a) [${content.radio}] ${content.name} na [${i.fields.getTextInputValue("call")}] ${i.fields.getTextInputValue("name")} (${i.fields.getTextInputValue("rank")})`);

    if (changed.name) content.name = i.fields.getTextInputValue("name");
    if (changed.badge) content.badge = parseInt(i.fields.getTextInputValue("badge"));
    if (changed.radio) content.radio = i.fields.getTextInputValue("call");
    if (changed.rank) content.rank = i.fields.getTextInputValue("rank");

    let workersPath;
    if (bot.LEA.g.LSPD.includes(i.guild.id)) workersPath = (path.resolve("./db/LSPD") + "/" + i.fields.getTextInputValue("id") + ".json");
    else if (bot.LEA.g.LSSD.includes(i.guild.id)) workersPath = (path.resolve("./db/LSSD") + "/" + i.fields.getTextInputValue("id") + ".json");
    else if (bot.LEA.g.SAHP.includes(i.guild.id)) workersPath = (path.resolve("./db/SAHP") + "/" + i.fields.getTextInputValue("id") + ".json");
    else if (bot.LEA.g.SAND.includes(i.guild.id)) workersPath = (path.resolve("./db/SAND") + "/" + i.fields.getTextInputValue("id") + ".json");
    else if (bot.LEA.g.SASP.includes(i.guild.id)) workersPath = (path.resolve("./db/SASP") + "/" + i.fields.getTextInputValue("id") + ".json");

    fs.writeFileSync(
        workersPath,
        JSON.stringify(content, null, 4)
    );

    if (changed.name || changed.radio) try { await member.setNickname(`[${content.radio}] ${content.name}`); } catch { gotNick = false; }
    if (changed.rank) try { await member.roles.remove(oldRolesIDs); } catch { gotRole = false; }
    if (changed.rank) try { await member.roles.add(rolesIDs); } catch { gotRole = false; }

    if (content.folder) {
        const folder = await i.guild.channels.fetch(content.folder);

        if (folder.archived) folder.setArchived(false, "otevření složky z neaktivity");
        const start = await folder.fetchStarterMessage({ force: true });

        if (changed.rank && tagID) await folder.setAppliedTags([tagID]);

        if (start) {
            const rankUpDateArr = content.rankups[content.rankups.length - 1].date.split(". ");
            const rankUpDate = new Date(rankUpDateArr[1] + "/" + rankUpDateArr[0] + "/" + rankUpDateArr[2]);

            const workerEmbed = new EmbedBuilder()
                .setAuthor({ name: `[${content.radio}] ${content.name}`, iconURL: member.displayAvatarURL() })
                .setDescription(
                    `> **App:** <@${i.fields.getTextInputValue("id")}>`
                    + `\n> **Jméno:** \`${content.name}\``
                    + `\n> **Hodnost:** ${rolesIDs ? `<@&${rolesIDs[0]}>` : `\`${content.rank}\``}`
                    + (!SAND ? `\n> **Odznak:** \`${content.badge}\`` : "")
                    + `\n> **Volačka:** \`${content.radio}\``
                    + "\n\n"
                    + `\n> **Hodin:** \`${Math.round((content.hours + Number.EPSILON) * 100) / 100}\``
                    + `\n> **Omluvenek:** \`${content.apologies.filter(a => !a.removed).length}\``
                    + `\n> **Povýšení:** ${time(rankUpDate, "R")}`
                )
                .setThumbnail(getServer(i.guild.id).footer.iconURL)
                .setColor(getServer(i.guild.id).color)
                .setFooter(getServer(i.guild.id).footer);
            const row = new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder()
                        .setCustomId("summary_" + i.fields.getTextInputValue("id"))
                        .setStyle(ButtonStyle.Success)
                        .setLabel("Souhrn")
                        .setEmoji("📑"),
                );
            await start.edit({ message: `<@${i.fields.getTextInputValue("id")}>`, embeds: [workerEmbed], components: [row] });
        }

        const rankup2Embed = new EmbedBuilder()
            .setTitle("Úprava!")
            .setDescription(
                (changed.name ? `> **Jméno:** \`${old.name}\` -> \`${content.name}\`` : `> **Jméno:** \`${content.name}\``)
                + "\n" + (changed.rank ? `> **Hodnost:** \`${old.rank}\` -> **__\`${content.rank}\`__**` : `> **Hodnost:** \`${content.rank}\``)
                + "\n" + (changed.radio ? `> **Volačka:** \`${old.radio}\` -> **__\`${content.radio}\`__**` : `> **Volačka:** \`${content.radio}\``)
                + "\n" + (changed.badge ? `> **Odznak:** \`${old.badge}\` -> **__\`${content.badge}\`__**` : `> **Odznak:** \`${content.badge}\``)
            )
            .setColor(getServer(i.guild.id).color)
            .setFooter(getServer(i.guild.id).footer);
        await folder.send({ content: `<@${i.fields.getTextInputValue("id")}>` + (start ? "" : `<@${bot.LEA.o}>`), embeds: [rankup2Embed] });
        if (changed.name || changed.radio) await folder.setName(`[${i.fields.getTextInputValue("call")}] ${content.name}`);

        const rankupEmbed = new EmbedBuilder()
            .setTitle("Úspěch")
            .setDescription(
                `<@${i.fields.getTextInputValue("id")}> byl(a) upravena(a)!`)
            .setColor(getServer(i.guild.id).color)
            .setFooter(getServer(i.guild.id).footer);

        await i.editReply({ embeds: [rankupEmbed], ephemeral: !visible });
    }

}