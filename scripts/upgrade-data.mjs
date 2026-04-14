/**
 * Invented Tech Upgrades – Item data for all 18 Tech Upgrades.
 * Source: RTG CPR DLC – Invented Tech Upgrades v1.1 (March 2026)
 */

const SOURCE_BOOK = "Invented Tech Upgrades";

/**
 * Default modifier block matching the CPR itemUpgrade schema.
 */
function defaultModifiers() {
  return {
    secondaryWeapon: { configured: false },
    attackmod: { type: "modifier", value: null, isSituational: false, onByDefault: false },
    damage: { type: "modifier", value: null, isSituational: false, onByDefault: false },
    rof: { type: "modifier", value: null, isSituational: false, onByDefault: false },
    magazine: { type: "modifier", value: null, isSituational: false, onByDefault: false },
    sdp: { isSituational: false, onByDefault: false, value: null },
    seats: { isSituational: false, onByDefault: false, value: null },
    speedCombat: { isSituational: false, onByDefault: false, value: null },
    slots: { isSituational: false, onByDefault: false, value: null },
    bodySp: { isSituational: false, onByDefault: false, value: null },
    headSp: { isSituational: false, onByDefault: false, value: null },
    shieldHp: { type: "modifier", value: null, isSituational: false, onByDefault: false },
    "Wardrobe & Style": { isSituational: false, onByDefault: false, value: null },
    cool: { isSituational: false, onByDefault: false, value: null },
  };
}

/**
 * Build a full itemUpgrade system data object.
 */
function buildUpgrade({ name, page, price, upgradeType, description, img = "icons/svg/upgrade.svg", modifierOverrides = {}, size = 1, isElectronic = false }) {
  const mods = defaultModifiers();
  for (const [key, val] of Object.entries(modifierOverrides)) {
    mods[key] = { ...mods[key], ...val };
  }

  return {
    name,
    type: "itemUpgrade",
    img,
    system: {
      description: { value: description },
      source: { book: SOURCE_BOOK, page },
      price: { market: price },
      type: upgradeType,
      installLocation: "mall",
      size,
      isElectronic,
      providesHardening: false,
      brand: "",
      concealable: { concealable: false, isConcealed: false },
      favorite: false,
      revealed: true,
      usage: "toggled",
      modifiers: mods,
      installedItems: {
        allowed: false,
        allowedTypes: ["itemUpgrade"],
        list: [],
        slots: 0,
        usedSlots: 0,
      },
      // Attackable defaults (not used for most upgrades)
      weaponType: "",
      weaponSkill: "",
      fireModes: { autoFire: 0, suppressiveFire: false },
      damage: "1d6",
      rof: 1,
      dvTable: "",
      isRanged: false,
      unarmedAutomaticCalculation: true,
      attackmod: 0,
      critFailEffect: "jammed",
      canIgnoreArmor: false,
      ignoreArmorPercent: 0,
      ignoreBelowSP: 0,
      handsReq: 0,
      // Loadable defaults
      usesType: "magazine",
      magazine: { value: 0, max: 0, ammoData: null },
      ammoVariety: [],
    },
  };
}

// ─── Android Ace ────────────────────────────────────────────

const doubleChip = buildUpgrade({
  name: "Double Chip",
  page: 5,
  price: 1000,
  upgradeType: "cyberware",
  description: `
<p><em>Inventor: Android Ace (Cyborg Station, Kabuki)</em></p>
<p><strong>Upgrade DV:</strong> 24 &bull; <strong>Cost #1:</strong> Cost of most expensive component Skill Chip &bull; <strong>Cost #2:</strong> 1,000eb</p>
<p><strong>Thermometer:</strong> Hot &ndash; Increases Skills in a manner that does not stack with existing Skill increases.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Combines two Skill Chips into a single item with a Humanity Loss of 7 (2d6). When slotted into a Chipware Socket, the user gains the benefit of both component Skill Chips. If both component Skill Chips are for the same Skill, the user gains that Skill at +4 instead of +3. The two component Skill Chips must be acquired separately before being combined.</p>
  `.trim(),
});

const foundationalTuning = buildUpgrade({
  name: "Foundational Tuning",
  page: 5,
  price: 1000,
  upgradeType: "cyberware",
  description: `
<p><em>Inventor: Android Ace (Cyborg Station, Kabuki)</em></p>
<p><strong>Upgrade DV:</strong> 24 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 1,000eb</p>
<p><strong>Thermometer:</strong> Hot &ndash; Lessens the danger of a dangerous game mechanic (such as addiction).</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Can be installed into any non-borgware cyberware that has Option Slots or accepts Cyberfingers. The Humanity Depression (the amount Maximum Humanity is reduced by for the purposes of regaining Humanity) of all options installed in cyberware with Foundational Tuning is reduced by 1.</p>
  `.trim(),
});

const rocketRunner = buildUpgrade({
  name: "Rocket Runner",
  page: 5,
  price: 500,
  upgradeType: "cyberware",
  description: `
<p><em>Inventor: Android Ace (Cyborg Station, Kabuki)</em></p>
<p><strong>Upgrade DV:</strong> 24 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 500eb</p>
<p><strong>Thermometer:</strong> Hot &ndash; Increases MOVE by 1. Doesn't stack with any other MOVE increases. GM halved Cost #2 because two are required.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed in a Skate Foot. Increases MOVE by 1 for Move Actions when paired in two separate Skate Feet installed in two separate Cyberlegs. Each Rocket Runner must be purchased and installed separately. Cannot be installed in cyberware-equivalent gear like Cyberchairs.</p>
  `.trim(),
});

// ─── Jack Sawyer ────────────────────────────────────────────

const combinedUnderbarrel = buildUpgrade({
  name: "Combined Underbarrel",
  page: 6,
  price: 500,
  upgradeType: "weapon",
  description: `
<p><em>Inventor: Jack Sawyer</em></p>
<p><strong>Upgrade DV:</strong> 21 &bull; <strong>Cost #1:</strong> Cost of most expensive component attachment &bull; <strong>Cost #2:</strong> 500eb</p>
<p><strong>Thermometer:</strong> Medium &ndash; Combines two less powerful items into a single item.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Combines two Underbarrel Attachments into a single item. The new item takes up the same attachment slots as the component with the highest slot cost. When using the Combined Underbarrel, the user chooses which component function to deploy. Ammunition (if any) for each function must be purchased and loaded separately. Can only be installed in a firearm capable of accepting both component Underbarrel Attachments. The two components must be acquired separately before being combined.</p>
  `.trim(),
});

const counterweightSystem = buildUpgrade({
  name: "Counterweight System",
  page: 6,
  price: 500,
  upgradeType: "weapon",
  description: `
<p><em>Inventor: Jack Sawyer</em></p>
<p><strong>Upgrade DV:</strong> 21 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 500eb</p>
<p><strong>Thermometer:</strong> Medium &ndash; Weapon upgrade that reduces but does not fully remove one of a weapon's downsides.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed on a weapon. The Counterweight System lowers any BODY requirement to wield or utilize a weapon or a weapon's functions by 3.</p>
  `.trim(),
});

const optimizedPopup = buildUpgrade({
  name: "Optimized Popup",
  page: 6,
  price: 1000,
  upgradeType: "cyberware",
  description: `
<p><em>Inventor: Jack Sawyer</em></p>
<p><strong>Upgrade DV:</strong> 24 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 1,000eb</p>
<p><strong>Thermometer:</strong> Hot &ndash; Improves the existing slots on an item by two with an additional downside (GM decided reducing slots an item occupies was equivalent cost).</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed on a Cyberarm. Rebuilds a Cyberarm so it can accept a single ranged popup weapon without it costing any Option Slots. The popup weapon must be purchased separately and cannot be fitted with any attachments that take weapon Option Slots except for a Smartgun Link. Its Humanity Loss is unchanged. Cannot be installed in cyberware-equivalent gear like a Battleglove.</p>
  `.trim(),
});

// ─── Lotos ──────────────────────────────────────────────────

const functionDriver = buildUpgrade({
  name: "Function Driver",
  page: 6,
  price: 500,
  upgradeType: "cyberdeck",
  isElectronic: true,
  description: `
<p><em>Inventor: Lotos</em></p>
<p><strong>Upgrade DV:</strong> 17 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 500eb</p>
<p><strong>Thermometer:</strong> Medium &ndash; Unique concept, priced by GM decision based on existing cyberdecks.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed on a cyberdeck. Upgrades a cyberdeck, allowing it to install a single 1-slot, non-Black ICE program without it costing a slot. While installed, this program can be derezzed, but it cannot be destroyed by a program effect. The program benefiting from Function Driver must be acquired separately.</p>
  `.trim(),
});

const netsuitInsulation = buildUpgrade({
  name: "Netsuit Insulation",
  page: 7,
  price: 500,
  upgradeType: "armor",
  description: `
<p><em>Inventor: Lotos</em></p>
<p><strong>Upgrade DV:</strong> 21 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 500eb</p>
<p><strong>Thermometer:</strong> Medium &ndash; Situational defensive upgrade.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed on a Bodyweight Suit or similar armor. Provides the user with the benefits of Insulated Wiring (see CP:R p. 208). This benefit does not take up the suit's Hardware-only Option Slot.</p>
  `.trim(),
});

const superSlide = buildUpgrade({
  name: "Super Slide",
  page: 7,
  price: 1000,
  upgradeType: "program",
  isElectronic: true,
  description: `
<p><em>Inventor: Lotos</em></p>
<p><strong>Upgrade DV:</strong> 24 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 1,000eb</p>
<p><strong>Thermometer:</strong> Hot &ndash; Universally useful defensive upgrade.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed on a Speedy Gonzalvez or Worm Program. When the program upgraded with Super Slide is activated, the user can Slide twice per Turn.</p>
  `.trim(),
});

// ─── Never Naughty Nedd ─────────────────────────────────────

const experimentalLoad = buildUpgrade({
  name: "Experimental Load",
  page: 7,
  price: 500,
  upgradeType: "ammo",
  description: `
<p><em>Inventor: Never Naughty Nedd (GunMart Museum of Movie Weapons, Playland by the Sea)</em></p>
<p><strong>Upgrade DV:</strong> 21 &bull; <strong>Cost #1:</strong> Cost of most expensive component ammo &bull; <strong>Cost #2:</strong> 500eb</p>
<p><strong>Thermometer:</strong> Medium &ndash; Unique concept, priced by GM decision.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Combines two types of non-smart, non-explosive ammo into a single item. Due to the overloaded nature of the ammunition, the user takes a &minus;4 to Attack Checks made with it. Targets hit suffer the effects of both component ammo types. Any weapon loading an Experimental Load must be capable of shooting both component ammo types. Grenade and rocket ammunition cannot be modified. Cost is per set of 10.</p>
  `.trim(),
  modifierOverrides: {
    attackmod: { type: "modifier", value: -4, isSituational: false, onByDefault: true },
  },
});

const stunBunny = buildUpgrade({
  name: "Stun Bunny",
  page: 7,
  price: 1000,
  upgradeType: "weapon",
  description: `
<p><em>Inventor: Never Naughty Nedd (GunMart Museum of Movie Weapons, Playland by the Sea)</em></p>
<p><strong>Upgrade DV:</strong> 21 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 1,000eb</p>
<p><strong>Thermometer:</strong> Hot &ndash; Combines the benefit of two Medium/Mild Invented upgrades in a single upgrade with an added downside.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed in a firearm. In addition to its normal function, the firearm can now be used as either a Microwaver (CP:R p. 348) or Stun Gun (CP:R p. 349). Attack Checks are made with the Skill appropriate for the base weapon, but use the Pistols Range Table. The Microwaver and Stun Gun modes draw power from the same 8-shot capacity, easily rechargeable (1 hour) battery pack. Extra battery packs are 50eb (Costly).</p>
  `.trim(),
});

const vorpalCoating = buildUpgrade({
  name: "Vorpal Coating",
  page: 8,
  price: 1000,
  upgradeType: "weapon",
  description: `
<p><em>Inventor: Never Naughty Nedd (GunMart Museum of Movie Weapons, Playland by the Sea)</em></p>
<p><strong>Upgrade DV:</strong> 24 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 1,000eb</p>
<p><strong>Thermometer:</strong> Hot &ndash; Straightforward offensive upgrade with a downside that improves a weapon's power to the level of a 5,000eb weapon.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed on a bladed Melee Weapon. When this weapon inflicts a random Critical Injury, the user rolls twice on the appropriate Critical Injury table and keeps their favored result for the victim to suffer.</p>
  `.trim(),
});

// ─── Troy Gordon ────────────────────────────────────────────

const flashbulbBeacon = buildUpgrade({
  name: "Flashbulb Beacon",
  page: 8,
  price: 500,
  upgradeType: "vehicle",
  description: `
<p><em>Inventor: Troy Gordon (Reclamation Zone garage)</em></p>
<p><strong>Upgrade DV:</strong> 21 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 500eb</p>
<p><strong>Thermometer:</strong> Medium &ndash; Situational weapon upgrade equivalent to adding an Underbarrel to a weapon.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed in a Heavy Chassis Vehicle Upgrade. As an Action, the user can force a target with functional meat eyes or cyberoptics within 50 m/yds to make a DV15 Resist Torture/Drugs Check. No Check is required for this Action. If the target fails, they suffer the Damaged Eye Critical Injury for 1 minute. Sufficient protection (e.g., Anti-Dazzle Cybereye option) protects against this effect. Can be operated by the driver or front passenger.</p>
  `.trim(),
});

const metalGearCoating = buildUpgrade({
  name: "MetalGear\u00AE Coating",
  page: 8,
  price: 1000,
  upgradeType: "vehicle",
  description: `
<p><em>Inventor: Troy Gordon (Reclamation Zone garage)</em></p>
<p><strong>Upgrade DV:</strong> 24 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 1,000eb</p>
<p><strong>Thermometer:</strong> Hot &ndash; Universally useful defensive upgrade with a required downside to keep Cost #2 down.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed in Armored Chassis Vehicle Upgrade. The vehicle's Speed (Combat) is reduced by 5 MOVE. The SP rating of the Armored Chassis is increased by +3.</p>
  `.trim(),
  modifierOverrides: {
    bodySp: { isSituational: false, onByDefault: true, value: 3 },
    speedCombat: { isSituational: false, onByDefault: true, value: -5 },
  },
});

const selfDrivingVehicle = buildUpgrade({
  name: "Self-Driving Vehicle",
  page: 8,
  price: 1000,
  upgradeType: "vehicle",
  isElectronic: true,
  description: `
<p><em>Inventor: Troy Gordon (Reclamation Zone garage)</em></p>
<p><strong>Upgrade DV:</strong> 24 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 1,000eb</p>
<p><strong>Thermometer:</strong> Hot &ndash; Unique concept, priced by GM decision (equivalent to adding an Imp Demon to a NET Architecture).</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed in a Communications Center Vehicle Upgrade. The onboard Agent's SAAI is now capable of operating the vehicle on its own. When doing so, it has an effective Skill Base of 10.</p>
  `.trim(),
});

// ─── Tweak ──────────────────────────────────────────────────

const calibratedMedscanner = buildUpgrade({
  name: "Calibrated Medscanner",
  page: 9,
  price: 500,
  upgradeType: "gear",
  description: `
<p><em>Inventor: Tweak (Byte &amp; Switch, North Heywood)</em></p>
<p><strong>Upgrade DV:</strong> 21 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 500eb</p>
<p><strong>Thermometer:</strong> Medium &ndash; Situational defensive upgrade.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed in a Medscanner. When using a Calibrated Medscanner to guide the injection of Speedheal into a patient, treat the patient's BODY as +3 for the purposes of recovering HP.</p>
  `.trim(),
});

const shreddingAx = buildUpgrade({
  name: "Shredding Ax",
  page: 9,
  price: 100,
  upgradeType: "gear",
  description: `
<p><em>Inventor: Tweak (Byte &amp; Switch, North Heywood)</em></p>
<p><strong>Upgrade DV:</strong> 17 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 100eb</p>
<p><strong>Thermometer:</strong> Mild &ndash; Upgrade that provides flavor or a minor situational benefit.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Reinforces and adds a sharp edge to an electric guitar, keytaur, or similar instrument. The item is now both a musical instrument and a Heavy Melee Weapon. If added to a KillStrom Power Chord (see Hope Reborn+ DLC), it functions as a Very Heavy Melee Weapon instead.</p>
  `.trim(),
});

const superscanner = buildUpgrade({
  name: "Superscanner",
  page: 9,
  price: 500,
  upgradeType: "gear",
  description: `
<p><em>Inventor: Tweak (Byte &amp; Switch, North Heywood)</em></p>
<p><strong>Upgrade DV:</strong> 21 &bull; <strong>Cost #1:</strong> Cost of item being upgraded &bull; <strong>Cost #2:</strong> 500eb</p>
<p><strong>Thermometer:</strong> Medium &ndash; Situational weapon upgrade that improves a weapon's flexibility in combat.</p>
<hr/>
<p><strong>Invented Tech Upgrade.</strong> Must be installed in a Techscanner. An attacker can use a Superscanner to guide a Microwaver or similar weapon as part of an Attack Check against a single target. This Attack Check is made with a &minus;4 penalty. If the attack is successful, the user chooses which cyberware is disabled on the target, not the GM. Only non-foundational cyberware can be disabled in this way.</p>
  `.trim(),
});

/**
 * All 18 Invented Tech Upgrades, grouped by inventor.
 */
export const UPGRADES = [
  // Android Ace
  doubleChip,
  foundationalTuning,
  rocketRunner,
  // Jack Sawyer
  combinedUnderbarrel,
  counterweightSystem,
  optimizedPopup,
  // Lotos
  functionDriver,
  netsuitInsulation,
  superSlide,
  // Never Naughty Nedd
  experimentalLoad,
  stunBunny,
  vorpalCoating,
  // Troy Gordon
  flashbulbBeacon,
  metalGearCoating,
  selfDrivingVehicle,
  // Tweak
  calibratedMedscanner,
  shreddingAx,
  superscanner,
];
