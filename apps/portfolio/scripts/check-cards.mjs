import assert from "node:assert/strict";
import { cards, royalties, remaining, misses, words, coffees } from "../components/scenarios.ts";
import { work } from "../content/work.ts";

for (const card of cards) assert(work.some(item=>item.slug===card.slug),card.slug);
assert.equal(new Set(cards.map(card=>card.label)).size,5);
assert.deepEqual([0,2,5,15].map(royalties),[1200000,1000000,800000,480000]);
for(const word of words) {
  assert.deepEqual(remaining("SNARL",word),[word]);
  assert.equal(remaining("LIGHT",word).length,word==="LIGHT"?1:4);
}
assert.deepEqual([0,10,28].map(n=>[misses(0,n),misses(1,n)]),[[3,9],[2,0],[0,0]]);
assert.deepEqual([0,18.75,25,100].map(coffees),[0,150,200,800]);
assert.equal(680+420+85+420,1605);
console.log("All five decision examples passed.");
