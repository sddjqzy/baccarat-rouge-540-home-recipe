import * as fs from "node:fs";

const recipe = `Baccarat Rouge 540 at home - an original inspired-by blend, not the commercial formula.

You need (DIY perfumery suppliers, e.g. Perfumer's Apprentice, Pell Wall): ambroxan 10% in DPG, amberwood accord, saffron infusion, jasmine absolute 10%, fir balsam absolute, cedarwood Virginia, ambergris accord 10%, oakmoss absolute 10%, ethyl maltol 10% (for the sugar-cane sweetness), perfumer's alcohol.

Blend the concentrate (40 drops = 2 ml), base first: ambroxan 10 drops, amberwood 8, fir balsam 4, cedarwood 3, ambergris 2, oakmoss 1, ethyl maltol 1; then heart and top: jasmine 5, saffron 6. Swirl and rest 24 hours.

Dilute: add 8 ml perfumer's alcohol for 10 ml at 20% (extrait strength). Macerate 4 weeks in a cool, dark place, shaking daily the first week. It smells harsh at first; the saffron-amberwood-balsam spine rounds out as it settles.

Wear: 1-2 sprays on pulse points; patch-test first. Decant into a dark amber glass bottle. Store cool and dark; use within 12 months.`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote ${Buffer.byteLength(recipe, "utf8")} bytes, ${recipe.length} chars.`);
