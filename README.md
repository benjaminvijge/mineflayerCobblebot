# Minecraft AFK Cobblestone Miner Bot

A lightweight, automated Minecraft AFK bot built with **Mineflayer** and **Node.js**. This bot is designed to join a local LAN server (compatible with mods like the *Essential Mod*) and automatically mine cobblestone from a generator continuously without utilizing your main client player.

## 🚀 Features
* **Auto-Mining:** Continuously looks at the block right in front of its face and breaks cobblestone as soon as it spawns.
* **Auto-Tool Management:** Automatically detects, equips, and cycles through stacks of `Stone Pickaxes` from its inventory.
* **Durability Warnings:** Alerts players in the in-game chat when a pickaxe is running low on durability or when the tool supply is completely empty.
* **Inventory Control:** Can drop all collected cobblestone on command so hoppers or players can collect the resources.
* **Essential Mod & LAN Compatible:** Connects seamlessly through local offline/LAN publishing modes.

## 📋 Requirements
* [Node.js](https://nodejs.org/) (Version 16 or higher recommended)
* A Minecraft client running on Java Edition

## 🛠️ Installation & Setup

1. **Clone or download** this repository to your computer.
2. Open your terminal/command prompt inside the project folder and install Mineflayer:
   ```bash
   npm install mineflayer
