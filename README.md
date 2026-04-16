# Invented Tech Upgrades

A [Foundry VTT](https://foundryvtt.com/) module for the [Cyberpunk Red](https://rtalsoriangames.com/cyberpunk/) system that implements the official **Invented Tech Upgrades** DLC (v1.1, March 2026) by R. Talsorian Games.

This module adds all 18 Invented Tech Upgrades as ready-to-use compendium items, along with a reference journal covering the TUp Thermometer pricing guide, upgrade purchasing rules, and NPC Tech profiles.

## What's Included

### Compendium: Invented Tech Upgrades (18 Items)

Each upgrade is a fully-structured `itemUpgrade` item that can be dragged onto character sheets or into inventories. All items include the upgrade's mechanical effects, DV, costs, thermometer rating, and installation requirements.

| NPC Tech | Specialty | Upgrades |
|----------|-----------|----------|
| **Android Ace** | Cyberware (Cyborg Station, Kabuki) | Double Chip, Foundational Tuning, Rocket Runner |
| **Jack Sawyer** | Weapons | Combined Underbarrel, Counterweight System, Optimized Popup |
| **Lotos** | Netrunning / Cyberdecks | Function Driver, Netsuit Insulation, Super Slide |
| **Never Naughty Nedd** | Weapontech (Playland by the Sea) | Experimental Load, Stun Bunny, Vorpal Coating |
| **Troy Gordon** | Vehicles (Reclamation Zone) | Flashbulb Beacon, MetalGear Coating, Self-Driving Vehicle |
| **Tweak** | Repair & Upgrades (Byte & Switch, North Heywood) | Calibrated Medscanner, Shredding Ax, Superscanner |

Upgrades with clear numerical effects (MetalGear Coating, Experimental Load) have their modifiers pre-configured in the CPR data model.

### Compendium: Reference Journal

A journal entry with three pages:

- **TUp Thermometer** -- The full pricing guide for Invented Upgrades, from Mild (100eb) to Diablo (5,000eb+), with example effects at each heat level.
- **Buying an Upgrade** -- Rules for Cost #1, Cost #2, installation options (hire-a-Tech vs. buy-a-kit), and NPC labor fees.
- **NPC Techs** -- Profiles for all six Techs with their locations, specialties, and upgrade summaries.

## How It Works

On first activation in a world, the module automatically populates both compendium packs with the upgrade items and journal entries. A world-level setting tracks whether this has been done, so it only runs once.

After population, the compendiums work like any other Foundry compendium:

- **Browse** them from the Compendium tab in the sidebar
- **Drag & drop** items onto character sheets to add upgrades to a character's inventory
- **Import** individual items or the entire pack into the world's Items directory

The module does not modify any existing system behavior, items, or actors. It only adds new compendium content.

## Requirements

- Foundry VTT v12 or v13
- [Cyberpunk Red Core](https://foundryvtt.com/packages/cyberpunk-red-core) system (v0.89.1+)

## Installation

### Manual Installation

1. In Foundry VTT, go to **Settings > Add-on Modules > Install Module**
2. Paste this manifest URL:
   ```
   https://github.com/VebjornNyvoll/cpr-invented-tech-upgrades/releases/latest/download/module.json
   ```
3. Click **Install**
4. Enable the module in your world under **Settings > Manage Modules**

### Development Installation

1. Clone this repo into your Foundry `Data/modules/` directory:
   ```bash
   cd /path/to/foundry/Data/modules
   git clone https://github.com/VebjornNyvoll/cpr-invented-tech-upgrades.git
   ```
2. Restart Foundry and enable the module in your world

## Project Structure

```
cpr-invented-tech-upgrades/
├── module.json              # Module manifest
├── scripts/
│   ├── main.mjs             # Entry point -- settings, compendium population
│   ├── upgrade-data.mjs     # All 18 upgrade item definitions
│   └── journal-data.mjs     # Reference journal content
├── styles/
│   └── module.css            # Module styles (empty, for future use)
├── languages/
│   └── en.json               # English localization strings
├── templates/                # Handlebars templates (empty, for future use)
├── packs/                    # Compendium data (populated at runtime)
├── .github/workflows/
│   └── release.yml           # GitHub Actions release pipeline
└── IMAGE_PROMPTS.md          # AI image generation prompts for custom icons
```

## Customization

### Custom Icons

The module ships with generic Foundry icons. To add custom icons:

1. Generate or create icon images (see `IMAGE_PROMPTS.md` for AI generation prompts)
2. Place them in an `icons/` directory in the module folder
3. Update the `img` field for each upgrade in `scripts/upgrade-data.mjs`
4. Re-enable the module (or delete the compendium pack and toggle the `compendiumPopulated` setting to re-populate)

### Modifying Upgrades

Edit `scripts/upgrade-data.mjs` to change item descriptions, prices, modifiers, or other fields. To re-populate the compendium after changes:

1. Delete the existing compendium pack from the Foundry UI
2. Set the `compendiumPopulated` setting to `0` (via the browser console: `game.settings.set("cpr-invented-tech-upgrades", "compendiumPopulated", 0)`)
3. Reload the world

## Release

1. Update `version` in `module.json`
2. Commit and push
3. Create a GitHub Release with a tag matching the version (e.g., `v1.0.0`)
4. The GitHub Actions workflow automatically builds and attaches `module.json` and `module.zip` to the release

## License

This module is a fan-made implementation for use with the official Cyberpunk Red DLC content. Cyberpunk is a registered trademark of CD Projekt Red S.A. The Invented Tech Upgrades DLC is published by R. Talsorian Games.
