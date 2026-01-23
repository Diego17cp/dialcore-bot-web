// @ts-check
import { defineConfig, envField } from "astro/config";
import starlight from "@astrojs/starlight";

import tailwindcss from "@tailwindcss/vite";

import robotsTxt from "astro-robots-txt";

// https://astro.build/config
export default defineConfig({
    env: {
        schema: {
            PUBLIC_DISCORD_INVITE_LINK: envField.string({
                context: "client",
                access: "public",
            })
        }
    },
	site: "https://dialcore.vercel.app",
    integrations: [starlight({
        title: "Dialcore Bot Documentation - Your community’s productivity companion",
        description: "Dialcore is a productivity bot for Discord that helps communities manage Pomodoro sessions, learning activities, and more.",
        favicon: "/logo.svg",
        logo: {
            light: "./src/assets/light-logo.png",
            dark: "./src/assets/dark-logo.png",
            alt: "Dialcore Bot Logo",
            replacesTitle: true
        },
        social: [
            {
                icon: "github",
                label: "GitHub",
                href: "https://github.com/Diego17cp/dialcore-bot",
            },
            {
                icon: "discord",
                label: "Discord",
                href: "https://discord.com/oauth2/authorize?client_id=1461562045727117352",
            }
        ],
        sidebar: [
            {
                label: "Start Here",
                items: [
                    { label: "Getting Started", slug: "getting-started/starting" },
                    { label: "Server Setting", slug: "getting-started/guild-settings" },
                    { label: "User Setting", slug: "getting-started/user-settings" },
                ]
            },
            {
                label: "Features",
                items: [
                    { label: "Learning Module", slug: "modules/learning" },
                    { label: "Pomodoro Module", slug: "modules/pomodoro" },
                    { label: "Dev Module", slug: "modules/dev" },
                    { label: "Todo Tasks Module", slug: "modules/todo" },
                ]
            },
            {
                label: "Guides",
                items: [
                    { label: "Learning Guide", items: [
                        { label: "Working with topics", slug: "guides/learning/working-with-topics" },
                        { label: "Working with sections", slug: "guides/learning/working-with-sections" },
                        { label: "Working with pages", slug: "guides/learning/working-with-pages" },
                        { label: "Working with reviews", slug: "guides/learning/working-with-reviews" }
                    ] },
                    { label: "Pomodoro Guide", slug: "guides/pomodoro" },
                    { label: "Dev Guide", slug: "guides/dev" },
                    { label: "Todo Tasks Guide", slug: "guides/todos" },
                ],
            },
        ],
        customCss: [
            './src/styles/custom.css',
            '@fontsource/onest/400.css',
            '@fontsource/onest/600.css',
            '@fontsource/onest/800.css',
        ]
		}), robotsTxt()],

    vite: {
        plugins: [tailwindcss()],
    },
});