# Invented Tech Upgrades

Implements the Invented Tech Upgrades DLC for Cyberpunk Red, featuring 18 Tech Upgrades from 6 NPC Techs including Android Ace, Jack Sawyer, Lotos, Never Naughty Nedd, Troy Gordon, and Tweak.

## Installation

### Foundry Module Browser
Search for "Invented Tech Upgrades" in the Foundry VTT module browser.

### Manual Installation
1. In Foundry VTT, go to Settings > Add-on Modules > Install Module
2. Paste this manifest URL: `https://github.com/VebjornNyvoll/cpr-invented-tech-upgrades/releases/latest/download/module.json`
3. Click Install

## Development

1. Clone this repo into your Foundry `Data/modules/` directory
2. Restart Foundry and enable the module in your world

## Release

1. Update `version` in `module.json`
2. Commit and push
3. Create a GitHub Release with a tag matching the version (e.g., `v1.0.0`)
4. The GitHub Actions workflow will build and attach the module zip
