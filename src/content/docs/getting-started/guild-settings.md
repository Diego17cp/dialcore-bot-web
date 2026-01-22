---
title: Server Settings
description: Configure Dialcore Bot settings for your entire Discord server, including language preferences and module availability.
---

Server settings allow you to customize Dialcore Bot's behavior across your entire Discord server (guild). These settings ensure the bot aligns with your community's needs and preferences.

## Accessing Server Settings

Use the `/settings guild` command in any channel where Dialcore has access. This command is restricted to users with server management permissions (e.g., Server Owner or Manage Server role).

- **Command**: `/settings guild`
- **Permissions Required**: Manage Server

## Available Options

### Language Selection
Choose the preferred language for Dialcore's responses and commands in your server. This helps make the bot more accessible for international communities.

- **Options**: English, Spanish (more languages coming soon).
- **Note**: This feature is not yet functional but will be available in future updates.

### Disable Modules
Control which modules are active in your server. Disabling a module prevents users from using its commands, helping you tailor Dialcore to your server's focus.

- **Learning Module**: Disable to remove learning tracking features.
- **Pomodoro Module**: Disable to turn off focus timers.
- **Dev Module**: Disable to hide developer-related GitHub tools.
- **Todo Tasks Module**: Always active – this module cannot be disabled as it's essential for basic task management across servers.

To disable a module, select it from the `/settings guild` menu and confirm. Users will no longer see or use those commands in your server.

## Tips

- Changes apply immediately to all channels.
- Only administrators can modify server settings.
- If you need help, use `/help` or join our [Discord Community](#).

For user-specific settings, check out [User Settings](/getting-started/user-settings).