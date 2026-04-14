/**
 * Journal entry data for the Invented Tech Upgrades reference material.
 * Source: RTG CPR DLC – Invented Tech Upgrades v1.1 (March 2026)
 */

export const JOURNAL_ENTRIES = [
  {
    name: "Invented Tech Upgrades Reference",
    pages: [
      {
        name: "TUp Thermometer",
        type: "text",
        title: { show: true, level: 1 },
        text: {
          content: `
<p>The <strong>TUp Thermometer</strong> helps GMs figure out the material cost (Cost #2) of an Invented Upgrade. Cost #1 should remain the cost of the item being Upgraded. This guide can't cover every possible flavor of invention. Don't be afraid to compare, contrast, and trust your gut.</p>

<table>
<thead>
<tr><th>Heat / Cost</th><th>Example Effects</th></tr>
</thead>
<tbody>
<tr>
<td><strong>Diablo</strong><br/>5,000eb+<br/><em>(Super Luxury)</em></td>
<td>
<ul>
<li>Similar in effect to another Super Luxury item.</li>
<li>Anything that improves a STAT (except MOVE).</li>
<li>Increased ROF with a manageable downside.</li>
</ul>
</td>
</tr>
<tr>
<td><strong>Extra Hot</strong><br/>5,000eb<br/><em>(Luxury)</em></td>
<td>
<ul>
<li>Increases ROF with significant downsides.</li>
<li>Upgrade that partially simulates or grants a Role Ability.</li>
<li>Upgrade that reproduces an effect found only in Borgware.</li>
</ul>
</td>
</tr>
<tr>
<td><strong>Hot</strong><br/>1,000eb<br/><em>(Very Expensive)</em></td>
<td>
<ul>
<li>Increases Skills in a manner that stacks with existing Skill increases.</li>
<li>Increases MOVE by 1. Doesn't stack with any other MOVE increases.</li>
<li>Lessens the danger of a dangerous game mechanic (such as addiction).</li>
<li>Universally useful defensive upgrade or straightforward offensive upgrade with a downside that improves a weapon's power to the level of a 5,000eb weapon.</li>
<li>Combines the benefit of two Medium/Mild Invented upgrades in a single upgrade with an added downside.</li>
<li>Improves the existing slots on an item by two with an additional downside.</li>
</ul>
</td>
</tr>
<tr>
<td><strong>Medium</strong><br/>500eb<br/><em>(Expensive)</em></td>
<td>
<ul>
<li>Situational defensive upgrade.</li>
<li>Improves Skills in a manner that does not stack with existing Skill increases.</li>
<li>Primarily economic upgrades, such as lowering repair time or ammo consumption.</li>
<li>Straightforward offensive upgrade that improves a weapon's power to the level of a 1,000eb weapon.</li>
<li>Situational weapon upgrade that improves versatility (concealment, range, underbarrel effect).</li>
<li>Weapon upgrade that improves capacity where reduced capacity is not its main downside.</li>
<li>Weapon upgrade that reduces but does not fully remove one of a weapon's downsides.</li>
<li>Give an Exotic weapon without attachment slots two attachment slots.</li>
<li>Combines two less powerful items into a single item.</li>
</ul>
</td>
</tr>
<tr>
<td><strong>Mild</strong><br/>100eb<br/><em>(Premium)</em></td>
<td>
<ul>
<li>Upgrade that provides flavor or a minor situational benefit.</li>
<li>Upgrade that provides a benefit to fashion or fashion-related.</li>
<li>Skill Upgrade useful in a specific situation unlikely ever to reoccur.</li>
</ul>
</td>
</tr>
</tbody>
</table>
          `.trim(),
          format: 1,
        },
      },
      {
        name: "Buying an Upgrade",
        type: "text",
        title: { show: true, level: 1 },
        text: {
          content: `
<p>There are two costs involved in installing an Invented Upgrade into an item:</p>
<ul>
<li><strong>Cost #1</strong> is the same cost for all Upgrades: purchasing materials equal to the cost of the item being upgraded.</li>
<li><strong>Cost #2</strong> is unique to Invented Upgrades: materials equal to the cost assigned by the GM when the Upgrade was invented.</li>
</ul>

<h2>Installation Options</h2>
<p><strong>Option A &ndash; Hire the Tech:</strong> Drop off your item, wait the requisite amount of time (see CP:R p. 149), tender payment, and pick up your newly upgraded piece of kit. GMs should assume the NPC Tech automatically succeeds at installation unless it improves the story.</p>
<p><strong>Option B &ndash; Buy a Kit:</strong> Pay Cost #2, take the kit home, and have your Crew's Tech install it while paying Cost #1. If they succeed, they understand the upgrade and can install it in other items going forward.</p>

<h2>Labor Fees</h2>
<p>NPC Techs charge <strong>50% of the total cost (Cost #1 + Cost #2)</strong> as a labor fee, on top of material costs. This applies regardless of Fixer discounts or scavenging savings. Some Techs might set minimums at the GM's discretion.</p>
          `.trim(),
          format: 1,
        },
      },
      {
        name: "NPC Techs",
        type: "text",
        title: { show: true, level: 1 },
        text: {
          content: `
<h2>Android Ace</h2>
<p>Owner of Cyborg Station in Kabuki. Specializes in upgrading cyberware beyond baseline specs. Connected to the Tyger Claws.</p>
<ul>
<li><strong>Double Chip</strong> (DV24, Cost #2: 1,000eb) &ndash; Combines two Skill Chips into one.</li>
<li><strong>Foundational Tuning</strong> (DV24, Cost #2: 1,000eb) &ndash; Reduces Humanity Depression of installed options by 1.</li>
<li><strong>Rocket Runner</strong> (DV24, Cost #2: 500eb) &ndash; Increases MOVE by 1 via Skate Foot jet boosters (requires pair).</li>
</ul>

<h2>Jack Sawyer</h2>
<p>Up-and-coming weaponsmith assisting Faisal. Top pool player at Greta's. Rumored to be dating Marie-Louise Malour.</p>
<ul>
<li><strong>Combined Underbarrel</strong> (DV21, Cost #2: 500eb) &ndash; Fuses two underbarrel attachments into one.</li>
<li><strong>Counterweight System</strong> (DV21, Cost #2: 500eb) &ndash; Lowers weapon BODY requirement by 3.</li>
<li><strong>Optimized Popup</strong> (DV24, Cost #2: 1,000eb) &ndash; Cyberarm accepts a popup weapon at no slot cost.</li>
</ul>

<h2>Lotos</h2>
<p>Mysterious Netrunner-Tech with decades of experience. Combines elegance and fashion with hacking-focused art. Recently moved Downtown.</p>
<ul>
<li><strong>Function Driver</strong> (DV17, Cost #2: 500eb) &ndash; Cyberdeck gains a free 1-slot non-Black ICE program slot.</li>
<li><strong>Netsuit Insulation</strong> (DV21, Cost #2: 500eb) &ndash; Bodyweight Suit gains Insulated Wiring benefits.</li>
<li><strong>Super Slide</strong> (DV24, Cost #2: 1,000eb) &ndash; Speedy Gonzalvez/Worm allows Sliding twice per Turn.</li>
</ul>

<h2>Never Naughty Nedd</h2>
<p>Runs the GunMart Museum of Movie Weapons in Playland by the Sea. Loves pushing weapontech boundaries and movies. Protected by the Piranhas.</p>
<ul>
<li><strong>Experimental Load</strong> (DV21, Cost #2: 500eb) &ndash; Combines two ammo types into one (&minus;4 to Attack).</li>
<li><strong>Stun Bunny</strong> (DV21, Cost #2: 1,000eb) &ndash; Firearm gains Microwaver and Stun Gun modes.</li>
<li><strong>Vorpal Coating</strong> (DV24, Cost #2: 1,000eb) &ndash; Bladed weapon rolls Critical Injuries twice, keeps preferred.</li>
</ul>

<h2>Troy Gordon</h2>
<p>Runs a garage in the Reclamation Zone. Specializes in turning vehicles into proper tanks.</p>
<ul>
<li><strong>Flashbulb Beacon</strong> (DV21, Cost #2: 500eb) &ndash; Vehicle-mounted flash that inflicts Damaged Eye.</li>
<li><strong>MetalGear&reg; Coating</strong> (DV24, Cost #2: 1,000eb) &ndash; Armored Chassis gains +3 SP but &minus;5 MOVE.</li>
<li><strong>Self-Driving Vehicle</strong> (DV24, Cost #2: 1,000eb) &ndash; SAAI drives the vehicle at Skill Base 10.</li>
</ul>

<h2>Tweak</h2>
<p>Operates Byte &amp; Switch in North Heywood. Sarcastic Tech specializing in no-questions-asked repair and upgrade jobs.</p>
<ul>
<li><strong>Calibrated Medscanner</strong> (DV21, Cost #2: 500eb) &ndash; Speedheal treats patient BODY as +3.</li>
<li><strong>Shredding Ax</strong> (DV17, Cost #2: 100eb) &ndash; Instrument becomes a Heavy Melee Weapon.</li>
<li><strong>Superscanner</strong> (DV21, Cost #2: 500eb) &ndash; Target specific cyberware with Microwaver attacks (&minus;4 penalty).</li>
</ul>
          `.trim(),
          format: 1,
        },
      },
    ],
  },
];
