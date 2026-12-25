// Sandalwood-led, more cardamom and iris.
// Sixteen candidates were written and compared this round.
// Concrete scene, unexpected turn at the end.
// Short, spoken, and instantly recognizable on first reading.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Sandalwood-led concentrate (10.00g): sandalwood oil 3.20g, cedarwood 1.10g, cardamom 0.60g, iris butter 0.95g, violet leaf 0.20g, papyrus 0.65g, leather accord 0.45g, ambroxan 0.95g, Iso E Super 1.40g, musks 0.50g. Dilute 18% in perfumer's alcohol (10g concentrate + 45.6g alcohol). Add oils to alcohol, shake, rest dark/cool 14 days, shake daily week 1, chill-filter if cloudy, rest 7 more days. Patch test: 1 drop inner elbow, wait 24h; stop if red/itchy. Keep off broken skin, away from flame.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 496 characters.
