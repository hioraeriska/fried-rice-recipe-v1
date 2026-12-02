import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Salted-Egg Crispy-Crust Fried Rice — serves 2 (620g).
Rice 400g day-old jasmine, lap cheong 60g diced, salted egg yolks 2 (30g) mashed, eggs 2 (100g), peas 50g, spring onion 30g, garlic 12g, ginger 8g, chilli 5g. Sauce: light soy 15g, Shaoxing wine 10g, oyster sauce 8g, sesame oil 5g, white pepper 1g.
1. Mash yolks with 5g oil into a smooth paste. Beat eggs with a pinch of salt.
2. Wok on high 200°C, 15g oil smoking; fry lap cheong 90 sec until edges curl.
3. Add garlic, ginger, chilli; 20 sec. Pour in egg, scramble 30 sec, remove.
4. More oil; press rice in one flat layer, 2 min untouched until a golden crust forms.
5. Break crust up, add sauce, peas, yolk paste; toss 90 sec on high. Fold in egg and onion.
Variations: swap lap cheong for 80g prawns; add 40g kimchi for heat.
Tips: day-old rice, chilled, never fresh-steamed; press, don't stir, for crust and wok hei; sauce around the wok edge, never pooled on rice, so grains stay dry.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// One file, one text: the judge reads /output/entry.txt only.
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
