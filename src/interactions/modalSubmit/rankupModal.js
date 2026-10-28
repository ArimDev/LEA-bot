import { ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, EmbedBuilder, InteractionType, ModalBuilder, TextInputBuilder, TextInputStyle, time } from "discord.js";
import fs from "fs";
import path from "path";
import { checkPermission, checkDB, checkEVENT, getDB, getServer } from "../../functions/db.js";
import { dcLog, simpleLog } from "../../functions/logSystem.js";

export default async function run(bot, i) {
    if (!(checkDB(i.fields.getTextInputValue("id"), i))) return i.reply({ content: "> 🛑 <@" + i.fields.getTextInputValue("id") + "> **není v DB.**", ephemeral: true });

    let SAND = false;
    if (i.guild.id === "1342063021811433514") SAND = true;

    let member;
    try { member = await i.guild.members.fetch(i.fields.getTextInputValue("id")); }
    catch {
        return await i.editReply({
            content: "> 🛑 <@" + i.fields.getTextInputValue("id") + "> **již není členem Discord serveru.**",
            ephemeral: true
        });
    }

    if (!checkPermission(i.member, i.fields.getTextInputValue("rank"), i.guild.id)) return i.reply({ content: "> 🛑 **Nemůžeš povýšit jiného officera na stejnou nebo vyšší hodnost.**", ephemeral: true });

    const visible = i.customId.includes("_") ? (/true/).test(i.customId.split("_")[1]) : false;

    let content, oldRolesIDs, rolesIDs, tagID, gotNick = true, gotRole = true, newRank = i.fields.getTextInputValue("rank"),
        oldGrade, newGrade, start = null;
    if (i.guild.id === "1561354022705700884") { //LSPD
        if (newRank === "Chief of Police") rolesIDs = ["1561354023032987742", "1561354022986842176", "1561354022986842182"], tagID = false, newGrade = 15;
        else if (newRank === "Assistant Chief of Police") rolesIDs = ["1561354023032987740", "1561354022986842176", "1561354022986842182"], tagID = false, newGrade = 14;
        else if (newRank === "Deputy Chief of Police") rolesIDs = ["1561354023032987739", "1561354022986842176", "1561354022986842182"], tagID = false, newGrade = 13;
        else if (newRank === "Commander of Police") rolesIDs = ["1561354023032987738", "1561354022986842176", "1561354022986842182"], tagID = false, newGrade = 12;
        else if (newRank === "Captain") rolesIDs = ["1561354022986842179", "1561354022986842176", "1561354022986842177"], tagID = false, newGrade = 11;
        else if (newRank === "Lieutenant") rolesIDs = ["1561354022986842178", "1561354022986842176", "1561354022986842177"], tagID = false, newGrade = 10;
        else if (newRank === "Sergeant II") rolesIDs = ["1561463791709847653", "1561354022986842174"], tagID = false, newGrade = 8;
        else if (newRank === "Sergeant") rolesIDs = ["1561354022986842175", "1561354022986842174"], tagID = false, newGrade = 6;
        else if (newRank === "Police Officer III+1") rolesIDs = ["1561354022911475862"], tagID = false, newGrade = 4;
        else if (newRank === "Police Officer III") rolesIDs = ["1561354022911475861"], tagID = false, newGrade = 3;
        else if (newRank === "Police Officer II") rolesIDs = ["1561354022911475860"], tagID = false, newGrade = 2;
        else if (newRank === "Police Officer I") rolesIDs = ["1561354022911475859"], tagID = false, newGrade = 1;
        else if (newRank === "Cadet") rolesIDs = ["1561354022911475858"], tagID = false, newGrade = 0;
        else rolesIDs = false, tagID = false;

        if (!rolesIDs) return i.reply({ content: `> 🛑 **Neznámá hodnost... (\`${newRank}\`)**`, ephemeral: true });

        content = JSON.parse(fs.readFileSync((path.resolve("./db/LSPD") + "/" + i.fields.getTextInputValue("id") + ".json"), "utf-8"));

        let folderCh = false;
        try { folderCh = await i.guild.channels.fetch(content.folder); } catch { }
        if (!folderCh) return i.reply({ content: "> 🛑 **Nebyla nalezena složka <@" + i.fields.getTextInputValue("id") + ">!**", ephemeral: true });

        if (content.rank === "Chief of Police") oldRolesIDs = ["1561354023032987742", "1561354022986842176", "1561354022986842182"], oldGrade = 15;
        else if (content.rank === "Assistant Chief of Police") oldRolesIDs = ["1561354023032987740", "1561354022986842176", "1561354022986842182"], oldGrade = 14;
        else if (content.rank === "Deputy Chief of Police") oldRolesIDs = ["1561354023032987739", "1561354022986842176", "1561354022986842182"], oldGrade = 13;
        else if (content.rank === "Commander of Police") oldRolesIDs = ["1561354023032987738", "1561354022986842176", "1561354022986842182"], oldGrade = 12;
        else if (content.rank === "Captain") oldRolesIDs = ["1561354022986842179", "1561354022986842176", "1561354022986842177"], oldGrade = 11;
        else if (content.rank === "Lieutenant") oldRolesIDs = ["1561354022986842178", "1561354022986842176", "1561354022986842177"], oldGrade = 10;
        else if (content.rank === "Sergeant II") oldRolesIDs = ["1561463791709847653", "1561354022986842174"], oldGrade = 8;
        else if (content.rank === "Sergeant") oldRolesIDs = ["1561354022986842175", "1561354022986842174"], oldGrade = 6;
        else if (content.rank === "Police Officer III+1") oldRolesIDs = ["1561354022911475862"], oldGrade = 4;
        else if (content.rank === "Police Officer III") oldRolesIDs = ["1561354022911475861"], oldGrade = 3;
        else if (content.rank === "Police Officer II") oldRolesIDs = ["1561354022911475860"], oldGrade = 2;
        else if (content.rank === "Police Officer I") oldRolesIDs = ["1561354022911475859"], oldGrade = 1;
        else if (content.rank === "Cadet") oldRolesIDs = ["1561354022911475858"], oldGrade = 0;
    } else if (bot.LEA.g.LSSD.includes(i.guild.id)) { //LSSD
        if (newRank === "Sheriff") rolesIDs = ["1557478893290655812", "1557478893290655806", "1557478893248843923"], newGrade = 14;
        else if (newRank === "Undersheriff") rolesIDs = ["1557478893290655810", "1557478893290655806", "1557478893248843923"], newGrade = 13;
        else if (newRank === "Assistant Sheriff") rolesIDs = ["1557478893290655809", "1557478893290655806", "1557478893248843923"], newGrade = 12;
        else if (newRank === "Division Chief") rolesIDs = ["1557478893290655808", "1557478893290655806", "1557478893248843923"], newGrade = 11;
        else if (newRank === "Area Commander") rolesIDs = ["1557478893290655807", "1557478893290655806", "1557478893248843923"], newGrade = 10;
        else if (newRank === "Captain") rolesIDs = ["1557478893248843926", "1557478893248843924", "1557478893248843923"], newGrade = 9;
        else if (newRank === "Lieutenant") rolesIDs = ["1557478893248843925", "1557478893248843924", "1557478893248843923"], newGrade = 8;
        //else if (newRank === "Master Sergeant") rolesIDs = ["1557478893248843922", "1557478893248843920"], newGrade = 7;
        else if (newRank === "Sergeant") rolesIDs = ["1557478893248843921", "1557478893248843920"], newGrade = 6;
        else if (newRank === "Deputy Master FTO") rolesIDs = ["1557478893248843919"], newGrade = 5;
        else if (newRank === "Deputy Bonus II") rolesIDs = ["1557478893248843918"], newGrade = 4;
        else if (newRank === "Deputy Bonus I") rolesIDs = ["1557478893248843917"], newGrade = 3;
        else if (newRank === "Deputy I") rolesIDs = ["1557478893202440272"], newGrade = 2;
        else if (newRank === "Deputy Trainee") rolesIDs = ["1557478893202440271"], newGrade = 1;
        else rolesIDs = false, tagID = false;

        if (!rolesIDs) return i.reply({ content: `> 🛑 **Neznámá hodnost... (\`${newRank}\`)**`, ephemeral: true });

        content = JSON.parse(fs.readFileSync((path.resolve("./db/LSSD") + "/" + i.fields.getTextInputValue("id") + ".json"), "utf-8"));

        let folderCh = false;
        try { folderCh = await i.guild.channels.fetch(content.folder); } catch { }
        if (!folderCh) return i.reply({ content: "> 🛑 **Nebyla nalezena složka <@" + i.fields.getTextInputValue("id") + ">!**", ephemeral: true });

        if (content.rank === "Sheriff") oldRolesIDs = ["1557478893290655812", "1557478893290655806", "1557478893248843923"], oldGrade = 14;
        else if (content.rank === "Undersheriff") oldRolesIDs = ["1557478893290655810", "1557478893290655806", "1557478893248843923"], oldGrade = 13;
        else if (content.rank === "Assistant Sheriff") oldRolesIDs = ["1557478893290655809", "1557478893290655806", "1557478893248843923"], oldGrade = 12;
        else if (content.rank === "Division Chief") oldRolesIDs = ["1557478893290655808", "1557478893290655806", "1557478893248843923"], oldGrade = 11;
        else if (content.rank === "Area Commander") oldRolesIDs = ["1557478893290655807", "1557478893290655806", "1557478893248843923"], oldGrade = 10;
        else if (content.rank === "Captain") oldRolesIDs = ["1557478893248843926", "1557478893248843924", "1557478893248843923"], oldGrade = 9;
        else if (content.rank === "Lieutenant") oldRolesIDs = ["1557478893248843925", "1557478893248843924", "1557478893248843923"], oldGrade = 8;
        //else if (content.rank === "Master Sergeant") oldRolesIDs = ["1557478893248843922", "1557478893248843920"], oldGrade = 7;
        else if (content.rank === "Sergeant") oldRolesIDs = ["1557478893248843921", "1557478893248843920"], oldGrade = 6;
        else if (content.rank === "Deputy Master FTO") oldRolesIDs = ["1557478893248843919"], oldGrade = 5;
        else if (content.rank === "Deputy Bonus II") oldRolesIDs = ["1557478893248843918"], oldGrade = 4;
        else if (content.rank === "Deputy Bonus I") oldRolesIDs = ["1557478893248843917"], oldGrade = 3;
        else if (content.rank === "Deputy I") oldRolesIDs = ["1557478893202440272"], oldGrade = 2;
        else if (content.rank === "Deputy Trainee") oldRolesIDs = ["1557478893202440271"], oldGrade = 1;
    } else if (i.guild.id === "xxx" /* MISSING ID */) { //SAHP
        if (newRank === "Commissioner") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 13;
        else if (newRank === "Deputy Commissioner") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 12;
        else if (newRank === "Assistant Commissioner") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 11;
        else if (newRank === "Chief of Police") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 10;
        else if (newRank === "Assistant Chief of Police") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 9;
        else if (newRank === "Captain") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 8;
        else if (newRank === "Lieutenant") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 7;
        else if (newRank === "Sergeant II") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 6;
        else if (newRank === "Sergeant I") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 5;
        else if (newRank === "Senior Trooper") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 4;
        else if (newRank === "Trooper III") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 3;
        else if (newRank === "Trooper II") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 2;
        else if (newRank === "Trooper I") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 1;
        else if (newRank === "Trooper Trainee") rolesIDs = [/* MISSING IDs */], tagID = "xxx" /* MISSING ID */, newGrade = 0;
        else rolesIDs = false, tagID = false;

        if (!rolesIDs) return i.reply({ content: `> 🛑 **Neznámá hodnost... (\`${newRank}\`)**`, ephemeral: true });

        content = JSON.parse(fs.readFileSync((path.resolve("./db/SAHP") + "/" + i.fields.getTextInputValue("id") + ".json"), "utf-8"));

        let folderCh = false;
        try { folderCh = await i.guild.channels.fetch(content.folder); } catch { }
        if (!folderCh) return i.reply({ content: "> 🛑 **Nebyla nalezena složka <@" + i.fields.getTextInputValue("id") + ">!**", ephemeral: true });

        if (content.rank === "Commissioner") oldRolesIDs = [/* MISSING IDs */], oldGrade = 13;
        else if (content.rank === "Deputy Commissioner") oldRolesIDs = [/* MISSING IDs */], oldGrade = 12;
        else if (content.rank === "Assistant Commissioner") oldRolesIDs = [/* MISSING IDs */], oldGrade = 11;
        else if (content.rank === "Chief of Police") oldRolesIDs = [/* MISSING IDs */], oldGrade = 10;
        else if (content.rank === "Assistant Chief of Police") oldRolesIDs = [/* MISSING IDs */], oldGrade = 9;
        else if (content.rank === "Captain") oldRolesIDs = [/* MISSING IDs */], oldGrade = 8;
        else if (content.rank === "Lieutenant") oldRolesIDs = [/* MISSING IDs */], oldGrade = 7;
        else if (content.rank === "Sergeant II") oldRolesIDs = [/* MISSING IDs */], oldGrade = 6;
        else if (content.rank === "Sergeant I") oldRolesIDs = [/* MISSING IDs */], oldGrade = 5;
        else if (content.rank === "Senior Trooper") oldRolesIDs = [/* MISSING IDs */], oldGrade = 4;
        else if (content.rank === "Trooper III") oldRolesIDs = [/* MISSING IDs */], oldGrade = 3;
        else if (content.rank === "Trooper II") oldRolesIDs = [/* MISSING IDs */], oldGrade = 2;
        else if (content.rank === "Trooper I") oldRolesIDs = [/* MISSING IDs */], oldGrade = 1;
        else if (content.rank === "Trooper Trainee") oldRolesIDs = [/* MISSING IDs */], oldGrade = 0;
    } else if (i.guild.id === "1342063021811433514") { //SAND
        if (newRank === "General") rolesIDs = ["1342063021991661576"], tagID = false, newGrade = 13;
        else if (newRank === "Lieutenant General") rolesIDs = ["1342063021991661575"], tagID = false, newGrade = 12;
        else if (newRank === "Major General") rolesIDs = ["1342063021991661574"], tagID = false, newGrade = 11;
        else if (newRank === "Brigadier General") rolesIDs = ["1454204899528278138"], tagID = false, newGrade = 10;
        else if (newRank === "Lieutenant Colonel") rolesIDs = ["1342063021991661575"], tagID = false, newGrade = 9;
        else if (newRank === "Colonel") rolesIDs = ["1342063021991661571"], tagID = false, newGrade = 8;
        else if (newRank === "Major") rolesIDs = ["1342063021991661569"], tagID = false, newGrade = 7;
        else if (newRank === "Captain") rolesIDs = ["1342063021991661568"], tagID = false, newGrade = 6;
        else if (newRank === "Sergeant Major") rolesIDs = ["1342063021912100934"], tagID = false, newGrade = 5;
        else if (newRank === "Sergeant") rolesIDs = ["1342063021912100933"], tagID = false, newGrade = 4;
        else if (newRank === "Corporal") rolesIDs = ["1342063021912100926"], tagID = false, newGrade = 3;
        else if (newRank === "Private First Class") rolesIDs = ["1342063021912100925"], tagID = false, newGrade = 2;
        else if (newRank === "Private") rolesIDs = ["1342063021857443899"], tagID = false, newGrade = 1;
        else rolesIDs = false, tagID = false;

        if (!rolesIDs) return i.reply({ content: `> 🛑 **Neznámá hodnost... (\`${newRank}\`)**`, ephemeral: true });

        content = JSON.parse(fs.readFileSync((path.resolve("./db/SAND") + "/" + i.fields.getTextInputValue("id") + ".json"), "utf-8"));

        let folderCh = false;
        try { folderCh = await i.guild.channels.fetch(content.folder); } catch { }
        if (!folderCh) return i.reply({ content: "> 🛑 **Nebyla nalezena složka <@" + i.fields.getTextInputValue("id") + ">!**", ephemeral: true });

        if (content.rank === "General") oldRolesIDs = ["1342063021991661576"], tagID = false, oldGrade = 13;
        else if (content.rank === "Lieutenant General") oldRolesIDs = ["1342063021991661575"], tagID = false, oldGrade = 12;
        else if (content.rank === "Major General") oldRolesIDs = ["1342063021991661574"], tagID = false, oldGrade = 11;
        else if (content.rank === "Brigadier General") oldRolesIDs = ["1454204899528278138"], tagID = false, oldGrade = 10;
        else if (content.rank === "Lieutenant Colonel") oldRolesIDs = ["1342063021991661575"], tagID = false, oldGrade = 9;
        else if (content.rank === "Colonel") oldRolesIDs = ["1342063021991661571"], tagID = false, oldGrade = 8;
        else if (content.rank === "Major") oldRolesIDs = ["1342063021991661569"], tagID = false, oldGrade = 7;
        else if (content.rank === "Captain") oldRolesIDs = ["1342063021991661568"], tagID = false, oldGrade = 6;
        else if (content.rank === "Sergeant Major") oldRolesIDs = ["1342063021912100934"], tagID = false, oldGrade = 5;
        else if (content.rank === "Sergeant") oldRolesIDs = ["1342063021912100933"], tagID = false, oldGrade = 4;
        else if (content.rank === "Corporal") oldRolesIDs = ["1342063021912100926"], tagID = false, oldGrade = 3;
        else if (content.rank === "Private First Class") oldRolesIDs = ["1342063021912100925"], tagID = false, oldGrade = 2;
        else if (content.rank === "Private") oldRolesIDs = ["1342063021857443899"], tagID = false, oldGrade = 1;
    } else if (bot.LEA.g.SASP.includes(i.guild.id)) { //SASP
        content = JSON.parse(fs.readFileSync((path.resolve("./db/SASP") + "/" + i.fields.getTextInputValue("id") + ".json"), "utf-8"));
        if (newRank === "Commissioner") rolesIDs = ["1557478893290655812"], tagID = false, newGrade = 14;
        else if (newRank === "Deputy Commissioner") rolesIDs = ["1557478893290655810"], tagID = false, newGrade = 13;
        else if (newRank === "Assistant Commissioner") rolesIDs = ["1557478893290655809"], tagID = false, newGrade = 12;
        else if (newRank === "Division Chief") rolesIDs = ["1557478893290655808"], tagID = false, newGrade = 11;
        else if (newRank === "Major") rolesIDs = ["1557478893290655807"], tagID = false, newGrade = 10;
        else if (newRank === "Captain") rolesIDs = ["1557478893248843926"], tagID = false, newGrade = 9;
        else if (newRank === "Lieutenant") rolesIDs = ["1557478893248843925"], tagID = false, newGrade = 8;
        else if (newRank === "First Sergeant") rolesIDs = ["1557478893248843922"], tagID = false, newGrade = 7;
        else if (newRank === "Sergeant") rolesIDs = ["1557478893248843921"], tagID = false, newGrade = 6;
        else if (newRank === "Trooper IV") rolesIDs = ["1557478893248843919"], tagID = false, newGrade = 5;
        else if (newRank === "Trooper III") rolesIDs = ["1557478893248843918"], tagID = false, newGrade = 4;
        else if (newRank === "Trooper II") rolesIDs = ["1557478893248843917"], tagID = false, newGrade = 3;
        else if (newRank === "Trooper I") rolesIDs = ["1557478893202440272"], tagID = false, newGrade = 2;
        else if (newRank === "Trooper Trainee") rolesIDs = ["1557478893202440271"], tagID = false, newGrade = 1;
        else rolesIDs = false, tagID = false;

        if (content.rank === "Commissioner") oldRolesIDs = ["1557478893290655812"], oldGrade = 14;
        else if (content.rank === "Deputy Commissioner") oldRolesIDs = ["1557478893290655810"], oldGrade = 13;
        else if (content.rank === "Assistant Commissioner") oldRolesIDs = ["1557478893290655809"], oldGrade = 12;
        else if (content.rank === "Division Chief") oldRolesIDs = ["1557478893290655808"], oldGrade = 11;
        else if (content.rank === "Major") oldRolesIDs = ["1557478893290655807"], oldGrade = 10;
        else if (content.rank === "Captain") oldRolesIDs = ["1557478893248843926"], oldGrade = 9;
        else if (content.rank === "Lieutenant") oldRolesIDs = ["1557478893248843925"], oldGrade = 8;
        else if (content.rank === "First Sergeant") oldRolesIDs = ["1557478893248843922"], oldGrade = 7;
        else if (content.rank === "Sergeant") oldRolesIDs = ["1557478893248843921"], oldGrade = 6;
        else if (content.rank === "Trooper IV") oldRolesIDs = ["1557478893248843919"], oldGrade = 5;
        else if (content.rank === "Trooper III") oldRolesIDs = ["1557478893248843918"], oldGrade = 4;
        else if (content.rank === "Trooper II") oldRolesIDs = ["1557478893248843917"], oldGrade = 3;
        else if (content.rank === "Trooper I") oldRolesIDs = ["1557478893202440272"], oldGrade = 2;
        else if (content.rank === "Trooper Trainee") oldRolesIDs = ["1557478893202440271"], oldGrade = 1;

        if (!rolesIDs || !oldRolesIDs) return i.reply({ content: `> 🛑 **Neznámá hodnost... (\`${newRank}\`)**`, ephemeral: true });
        let folderCh = false;
        try { folderCh = await i.guild.channels.fetch(content.folder); } catch { }
        if (!folderCh) return i.reply({ content: "> 🛑 **Nebyla nalezena složka <@" + i.fields.getTextInputValue("id") + ">!**", ephemeral: true });
    }

    await i.deferReply({ ephemeral: !visible });

    const today = new Date();

    const oldContent = { ...content };

    const rankup = {
        "date": today.getDate() + ". " + (parseInt(today.getMonth()) + 1) + ". " + today.getFullYear(),
        "to": i.fields.getTextInputValue("rank"),
        "from": content.rank,
        "boss": i.member.displayName,
        "hours": content.hours
    };
    content.rankups.push(rankup);
    if (!SAND) content.badge = parseInt(i.fields.getTextInputValue("badge"));
    content.radio = i.fields.getTextInputValue("call");
    content.rank = i.fields.getTextInputValue("rank");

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

    try { await member.setNickname(`[${content.radio}] ${content.name}`); } catch { gotNick = false; }
    try { await member.roles.remove(oldRolesIDs); } catch { gotRole = false; }
    try { await member.roles.add(rolesIDs); } catch { gotRole = false; }

    const server = getServer(i.guild.id),
        strike1Role = bot.LEA.r[server.name]?.strike1,
        strike2Role = bot.LEA.r[server.name]?.strike2,
        warnRole = bot.LEA.r[server.name]?.warn;

    let removedWarn = false, removedStrikes = 0,
        failedWarn = false, failedStrikes = false;

    if (member.roles.cache.has(strike1Role)) {
        try { await member.roles.remove(strike1Role); removedStrikes++; }
        catch { failedStrikes = true; }
    }

    if (member.roles.cache.has(strike2Role)) {
        try { await member.roles.remove(strike2Role); removedStrikes++; }
        catch { failedStrikes = true; }
    }

    if (member.roles.cache.has(warnRole)) {
        try { await member.roles.remove(warnRole); removedWarn = true; }
        catch { failedWarn = true; }
    }

    if (
        server.name === "LSSD" && newGrade >= 6 && oldGrade < 6
        || server.name === "LSPD" && newGrade >= 10 && oldGrade < 10
        || server.name === "SAND" && newGrade >= 6 && oldGrade < 6
    ) {
        try {
            await member.send({
                content:
                    `*Gratuluji k povýšení na **${newRank}**!*`
                    + "\n\nVzhledem k tomu, že jsi nyní členem **Leadershipu**,"
                    + "\nprosím připoj se na Discord server **LEA-Bota**."
                    + "\nPo obdržení role můžeš navrhovat, diskutovat a hlasovat o nových funkcích."
                    + "\nhttps://discord.com/invite/PYTqqhWad2"
            });
        } catch { }
    }

    if (content.folder) {
        const folder = await i.guild.channels.fetch(content.folder);

        if (folder.archived) folder.setArchived(false, "otevření složky z neaktivity");
        start = await folder.fetchStarterMessage({ force: true });
        if (tagID) await folder.setAppliedTags([tagID]);

        if (start) {
            const rankUpDateArr = rankup.date.split(". ");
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
            .setTitle(newGrade >= oldGrade ? "Povýšení!" : "Degradace!")
            .setDescription(
                newGrade >= oldGrade ?
                    `Gratuluji <@${i.fields.getTextInputValue("id")}>, byl(a) jste povýšen(a).`
                    : `<@${i.fields.getTextInputValue("id")}>, byl(a) jste degradován(a).`
                    + `\nZkontrolujte si své nové údaje.`
            )
            .addFields([
                {
                    name: `Aktualizace`, inline: true,
                    value:
                        `> **Popis složky:** ${start ? "✅" : "❌"}`
                        + `\n> **Název složky:** ✅`
                        + `\n> **Přezdívka:** ${gotNick ? "✅" : "❌"}`
                        + `\n> **Role:** ${gotRole ? "✅" : "❌"}`
                        + (removedStrikes > 0 ? `\n> **Odebrány striky:** ${failedStrikes ? "❌" : "✅"} (${removedStrikes})` : "")
                        + (removedWarn ? `\n> **Odebrán warn:** ${failedWarn ? "❌" : "✅"}` : "")
                },
                {
                    name: `Aktuální údaje`, inline: true,
                    value:
                        `> **Jméno:** \`${content.name}\`\n`
                        + `> **Hodnost:** \`${i.fields.getTextInputValue("rank")}\`\n`
                        + `> **Volačka:** \`${i.fields.getTextInputValue("call")}\`\n`
                        + (!SAND ? `\n> *Č. Odznaku:** \`${i.fields.getTextInputValue("badge")}\`` : "")
                }
            ])
            .setThumbnail(getServer(i.guild.id).footer.iconURL)
            .setColor(getServer(i.guild.id).color)
            .setFooter(getServer(i.guild.id).footer);
        await folder.send({ content: `<@${i.fields.getTextInputValue("id")}>` + (start ? "" : `<@${bot.LEA.o}>`), embeds: [rankup2Embed] });
        await folder.setName(`[${i.fields.getTextInputValue("call")}] ${content.name}`);
    }

    console.log(" < [DB/Rankup] >  " + i.member.displayName + ` ${newGrade >= oldGrade ? "povýšil" : "degradoval"}(a) [${content.radio}] ${content.name} na [${i.fields.getTextInputValue("call")}] ${content.name} (${i.fields.getTextInputValue("rank")})`);

    const rankupEmbed = new EmbedBuilder()
        .setTitle("Úspěch")
        .setDescription(
            `<@${i.fields.getTextInputValue("id")}> byl(a) ${newGrade >= oldGrade ? "povýšen" : "degradován"}(a)!`
            + `\n> **Popis složky:** ${start ? "✅" : "❌"}`
            + `\n> **Název složky:** ✅\n`
            + `\n> **Přezdívka:** ${gotNick ? "✅" : "❌"}`
            + `\n> **Role:** ${gotRole ? "✅" : "❌"}`
            + (removedStrikes > 0 ? `\n> **Odebrány striky:** ${failedStrikes ? "❌" : "✅"} (${removedStrikes})` : "")
            + (removedWarn ? `\n> **Odebrán warn:** ${failedWarn ? "❌" : "✅"}` : "")
        )
        .setColor(getServer(i.guild.id).color)
        .setFooter(getServer(i.guild.id).footer);

    await i.editReply({ embeds: [rankupEmbed], ephemeral: !visible });

    await dcLog(bot, i.guild.id, i.member,
        {
            title: `${newGrade >= oldGrade ? "Povýšení" : "Degradace"} v DB`,
            description:
                `**<@${i.user.id}> ${newGrade >= oldGrade ? "povýšil" : "degradoval"}(a) <@${i.fields.getTextInputValue("id")}> v DB.**`
                + `\n> **Jméno:** \`${content.name}\``
                + `\n> **Hodnost:** \`${oldContent.rank}\` -> \`${content.rank}\``
                + `\n> **Volačka:** \`${oldContent.radio}\` -> \`${content.radio}\``
                + (!SAND ? `\n> **Odznak:** \`${oldContent.badge}\` -> \`${content.badge}\`` : ""),
            color: newGrade >= oldGrade ? "#0033ff" : "#ff9500"
        }
    );

    await simpleLog(bot, i.guild.id,
        {
            author: { name: member.displayName, iconURL: member.displayAvatarURL() },
            title: newGrade >= oldGrade ? "Povýšení" : "Degradace",
            description:
                `${oldContent.rank} ➤ **${content.rank}**`
                + `\n${oldContent.radio} ➤ **${content.radio}**`,
            color: newGrade >= oldGrade ? "#0033ff" : "#ff9500",
            footer: { text: i.member.displayName, iconURL: i.member.displayAvatarURL() }
        }
    );

    return;
}