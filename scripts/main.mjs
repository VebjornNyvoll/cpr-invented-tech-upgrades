const MODULE_ID = "cpr-invented-tech-upgrades";
const PACK_NAME = "invented-tech-upgrades";

/**
 * Initialize module - register settings, hooks, and configuration.
 */
Hooks.once("init", () => {
  console.log(`${MODULE_ID} | Initializing`);

  game.settings.register(MODULE_ID, "enabled", {
    name: game.i18n.localize(`${MODULE_ID}.settings.enabled`),
    hint: game.i18n.localize(`${MODULE_ID}.settings.enabledHint`),
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register(MODULE_ID, "compendiumPopulated", {
    scope: "world",
    config: false,
    type: Boolean,
    default: false,
  });
});

/**
 * Module ready - world data is loaded, safe to access actors/items.
 * On first load, populates the compendium with all 18 Invented Tech Upgrades.
 */
Hooks.once("ready", async () => {
  if (!game.settings.get(MODULE_ID, "enabled")) return;
  console.log(`${MODULE_ID} | Ready`);

  await populateCompendium();
});

/**
 * Populate the module compendium if it hasn't been populated yet.
 */
async function populateCompendium() {
  if (game.settings.get(MODULE_ID, "compendiumPopulated")) return;

  const pack = game.packs.get(`${MODULE_ID}.${PACK_NAME}`);
  if (!pack) {
    console.warn(`${MODULE_ID} | Compendium pack "${PACK_NAME}" not found.`);
    return;
  }

  // If already has items, mark as populated and skip
  const index = await pack.getIndex();
  if (index.size > 0) {
    await game.settings.set(MODULE_ID, "compendiumPopulated", true);
    return;
  }

  console.log(`${MODULE_ID} | Populating compendium with Invented Tech Upgrades...`);

  const { UPGRADES } = await import("./upgrade-data.mjs");

  // Unlock pack for writing
  const wasLocked = pack.locked;
  if (wasLocked) await pack.configure({ locked: false });

  try {
    await Item.createDocuments(UPGRADES, { pack: pack.collection });
    await game.settings.set(MODULE_ID, "compendiumPopulated", true);
    ui.notifications.info(
      `${MODULE_ID} | Compendium populated with ${UPGRADES.length} Invented Tech Upgrades.`
    );
    console.log(`${MODULE_ID} | Successfully created ${UPGRADES.length} items in compendium.`);
  } catch (err) {
    console.error(`${MODULE_ID} | Failed to populate compendium:`, err);
    ui.notifications.error(`${MODULE_ID} | Failed to populate compendium. Check the console for details.`);
  }

  // Re-lock if it was locked before
  if (wasLocked) await pack.configure({ locked: true });
}
