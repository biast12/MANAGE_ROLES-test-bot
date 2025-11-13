require('dotenv').config();
const { Client, GatewayIntentBits, PermissionFlagsBits, ChannelType, MessageFlags } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds
    ]
});

client.on('clientReady', () => {
    console.log(`Logged in as ${client.user.tag}!`);
});

client.on('interactionCreate', async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'createchannel') {
        const channelName = interaction.options.getString('name');

        try {
            // Create a text channel with permission overwrites
            const channel = await interaction.guild.channels.create({
                name: channelName,
                type: ChannelType.GuildText,
                permissionOverwrites: [
                    {
                        id: interaction.user.id, // Give the command user manage permissions
                        allow: [PermissionFlagsBits.ManageRoles]
                    },
                    {
                        id: interaction.guild.roles.everyone.id, // Deny everyone else
                        deny: [PermissionFlagsBits.ManageRoles]
                    }
                ]
            });

            await interaction.reply({
                content: `Channel ${channel} created successfully!`,
                flags: MessageFlags.Ephemeral
            });
        } catch (error) {
            console.error('Error creating channel:', error);
            await interaction.reply({
                content: `message: ${error.message}\ncode: ${error.code}`,
                flags: MessageFlags.Ephemeral
            });
        }
    }
});

client.login(process.env.DISCORD_TOKEN);
