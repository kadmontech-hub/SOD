import assert from 'node:assert/strict';
import { elementPieces, elementDefinitions, levelDefinitions, universes, journeyDays } from '../public/js/content.js';
assert.equal(elementDefinitions.length,5);
assert.equal(elementPieces.length,165);
assert.equal(universes.length,7);
assert.equal(journeyDays.length,14);
for(const element of elementDefinitions){
  const pieces=elementPieces.filter(piece=>piece.element===element.key);
  assert.equal(pieces.length,33,`${element.name} must have 33 pieces`);
  for(const level of levelDefinitions) assert.equal(pieces.filter(piece=>piece.level===level.key).length,level.quantity);
}
assert.equal(new Set(elementPieces.map(piece=>piece.id)).size,165);
console.log('Domain tests passed');
