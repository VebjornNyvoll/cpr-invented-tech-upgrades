# Image Generation Prompts

Prompts for generating icons for each Invented Tech Upgrade. Target output: square SVG or PNG, 200x200px minimum, transparent background, cyberpunk aesthetic with neon accents on dark backgrounds.

**Style guidance:** Flat icon style, clean lines, cyberpunk/sci-fi aesthetic. Color palette: dark grays/blacks with neon cyan, magenta, and orange accents. Should match the Cyberpunk Red system icon style (simple, recognizable silhouettes).

---

## Android Ace (Cyberware Specialist)

### Double Chip
`Cyberpunk flat icon: two microchips overlapping at an angle, fused together with glowing cyan solder traces connecting them. Neon cyan glow emanating from the junction point. Dark background, transparent edges. Clean vector style.`

**Filename:** `double_chip.svg`

### Foundational Tuning
`Cyberpunk flat icon: a chrome cyberarm cross-section showing internal circuitry being fine-tuned with a precision tool, small glowing calibration markers along the components. Soft cyan pulse emanating from the tuned area. Dark background, transparent edges. Clean vector style.`

**Filename:** `foundational_tuning.svg`

### Rocket Runner
`Cyberpunk flat icon: a cybernetic foot/skate with small jet thrusters on the heel emitting orange flame trails. Speed lines trailing behind. Metallic chrome body with neon orange exhaust glow. Dark background, transparent edges. Clean vector style.`

**Filename:** `rocket_runner.svg`

---

## Jack Sawyer (Weaponsmith)

### Combined Underbarrel
`Cyberpunk flat icon: two underbarrel attachments (a grenade launcher and a shotgun barrel) merged into a single compact unit, mounted beneath a rifle silhouette. Metallic gray with magenta highlight lines on the attachment seams. Dark background, transparent edges. Clean vector style.`

**Filename:** `combined_underbarrel.svg`

### Counterweight System
`Cyberpunk flat icon: a heavy weapon with a sleek counterweight mechanism attached to the stock and barrel, balanced on a fulcrum point. Glowing cyan balance indicators. Metallic body with weight distribution arrows. Dark background, transparent edges. Clean vector style.`

**Filename:** `counterweight_system.svg`

### Optimized Popup
`Cyberpunk flat icon: a cybernetic arm shown partially open, revealing a compact popup weapon sliding out of a hidden compartment. The arm's internals are rearranged and optimized with glowing circuit traces. Neon cyan highlights on the weapon bay. Dark background, transparent edges. Clean vector style.`

**Filename:** `optimized_popup.svg`

---

## Lotos (Netrunner/Tech)

### Function Driver
`Cyberpunk flat icon: a cyberdeck with an extra glowing program slot materialized above it as a holographic extension, containing a spinning program cube. Elegant curved lines. Neon magenta and cyan gradients. Dark background, transparent edges. Clean vector style.`

**Filename:** `function_driver.svg`

### Netsuit Insulation
`Cyberpunk flat icon: a sleek bodyweight suit silhouette with visible insulation layers and heat-dissipation patterns woven into the fabric. Shield-like glow around the suit. Fire/electricity symbols being deflected. Neon cyan insulation lines. Dark background, transparent edges. Clean vector style.`

**Filename:** `netsuit_insulation.svg`

### Super Slide
`Cyberpunk flat icon: a glowing program icon (diamond/crystal shape) with twin motion blur trails showing it sliding rapidly in two directions. Speed afterimages. Neon cyan and white motion effects. Dark background, transparent edges. Clean vector style.`

**Filename:** `super_slide.svg`

---

## Never Naughty Nedd (Weapontech/Movie Buff)

### Experimental Load
`Cyberpunk flat icon: a bullet cartridge split open showing two different colored payload compounds swirling together inside. One half glows orange (incendiary), the other cyan (armor-piercing). Hazard warning marks on the casing. Dark background, transparent edges. Clean vector style.`

**Filename:** `experimental_load.svg`

### Stun Bunny
`Cyberpunk flat icon: a handgun with visible modifications - microwave emitter dish and stun prongs integrated into the barrel assembly. Small battery pack attached underneath with a charge indicator. Neon orange electricity arcs. Dark background, transparent edges. Clean vector style.`

**Filename:** `stun_bunny.svg`

### Vorpal Coating
`Cyberpunk flat icon: a combat blade with a shimmering, razor-sharp molecular coating visible along its edge, emitting a faint crimson glow. The blade appears to vibrate or hum with lethal energy. Neon red edge glow. Dark background, transparent edges. Clean vector style.`

**Filename:** `vorpal_coating.svg`

---

## Troy Gordon (Vehicle Tech)

### Flashbulb Beacon
`Cyberpunk flat icon: a roof-mounted spotlight/beacon on a vehicle silhouette, emitting an intense white-yellow flash burst. Concentric light rings expanding outward. Mounted on armored housing. Dark background, transparent edges. Clean vector style.`

**Filename:** `flashbulb_beacon.svg`

### MetalGear Coating
`Cyberpunk flat icon: layered armor plates being applied to a vehicle chassis cross-section, with a thick additional metallic coating visible as an extra shell. Weight/heaviness visual cues. Neon cyan highlight on the coating layer. Dark background, transparent edges. Clean vector style.`

**Filename:** `metalgear_coating.svg`

### Self-Driving Vehicle
`Cyberpunk flat icon: a vehicle dashboard with an AI brain/chip icon displayed on the center console, sensor sweep lines emanating from the vehicle in a radar pattern. Steering wheel with a glowing "auto" indicator. Neon cyan AI glow. Dark background, transparent edges. Clean vector style.`

**Filename:** `self_driving_vehicle.svg`

---

## Tweak (Repair/Upgrade Specialist)

### Calibrated Medscanner
`Cyberpunk flat icon: a handheld medical scanner device with enhanced sensor array and precision targeting reticle, displaying a body scan hologram with highlighted injury points. Green/cyan medical cross accent. Dark background, transparent edges. Clean vector style.`

**Filename:** `calibrated_medscanner.svg`

### Shredding Ax
`Cyberpunk flat icon: an electric guitar with a reinforced body and a sharpened blade edge along one side, sparks flying from the blade edge while musical notes emanate from the other side. Neon magenta and orange. Dark background, transparent edges. Clean vector style.`

**Filename:** `shredding_ax.svg`

### Superscanner
`Cyberpunk flat icon: a tech scanner device with an enhanced display showing a targeting overlay identifying specific cyberware components on a silhouette. Crosshair/targeting reticle overlay. Neon cyan scan lines. Dark background, transparent edges. Clean vector style.`

**Filename:** `superscanner.svg`

---

## Usage

Once generated, place all icons in `icons/` within the module directory. Then update the `img` field for each upgrade in `scripts/upgrade-data.mjs` to reference the new path, e.g.:

```javascript
img: "modules/cpr-invented-tech-upgrades/icons/double_chip.svg"
```
