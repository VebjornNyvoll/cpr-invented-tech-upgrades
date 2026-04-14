const MODULE_ID = "cpr-invented-tech-upgrades";
const ITEMS_PACK = "invented-tech-upgrades";
const JOURNALS_PACK = "invented-tech-upgrades-journals";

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
    type: Number,
    default: 0,
  });
});

/**
 * Module ready - world data is loaded, safe to access actors/items.
 * On first load, populates the compendiums.
 */
Hooks.once("ready", async () => {
  if (!game.settings.get(MODULE_ID, "enabled")) return;
  console.log(`${MODULE_ID} | Ready`);

  await populateCompendiums();
});

/**
 * Populate a single compendium pack if it's empty.
 * @returns {number} Number of documents created.
 */
async function populatePack(packKey, data, documentClass) {
  const pack = game.packs.get(`${MODULE_ID}.${packKey}`);
  if (!pack) {
    console.warn(`${MODULE_ID} | Pack "${packKey}" not found.`);
    return 0;
  }

  const index = await pack.getIndex();
  if (index.size > 0) return 0;

  const wasLocked = pack.locked;
  if (wasLocked) await pack.configure({ locked: false });

  try {
    await documentClass.createDocuments(data, { pack: pack.collection });
    console.log(`${MODULE_ID} | Created ${data.length} documents in "${packKey}".`);
    return data.length;
  } catch (err) {
    console.error(`${MODULE_ID} | Failed to populate "${packKey}":`, err);
    return 0;
  } finally {
    if (wasLocked) await pack.configure({ locked: true });
  }
}

/**
 * Populate all module compendiums if they haven't been populated yet.
 * Uses a version number so we can re-populate if new content is added.
 */
async function populateCompendiums() {
  const CURRENT_VERSION = 1;
  if (game.settings.get(MODULE_ID, "compendiumPopulated") >= CURRENT_VERSION) return;

  console.log(`${MODULE_ID} | Populating compendiums...`);

  const [{ UPGRADES }, { JOURNAL_ENTRIES }] = await Promise.all([
    import("./upgrade-data.mjs"),
    import("./journal-data.mjs"),
  ]);

  const [itemCount, journalCount] = await Promise.all([
    populatePack(ITEMS_PACK, UPGRADES, Item),
    populatePack(JOURNALS_PACK, JOURNAL_ENTRIES, JournalEntry),
  ]);

  const total = itemCount + journalCount;
  if (total > 0) {
    ui.notifications.info(`Invented Tech Upgrades | Populated ${itemCount} items and ${journalCount} journal(s).`);
  }

  await game.settings.set(MODULE_ID, "compendiumPopulated", CURRENT_VERSION);
}
