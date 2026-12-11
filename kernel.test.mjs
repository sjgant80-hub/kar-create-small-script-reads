import { test, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as K from './kernel.mjs';
import { validateSpec, specToDeck, buildDeckFromSpec } from './kernel.mjs';

describe('validateSpec', () => {
	it('accepts a correct minimal spec', () => {
		const raw = {
			cards: ['Fireball', 'Frostbolt'],
			copies: { Fireball: 2, Frostbolt: 1 }
		};
		const res = validateSpec(raw);
		assert.equal(res.ok, true);
		assert.deepEqual(res.spec, raw);
	});

	it('rejects non-object or null input', () => {
		assert.equal(validateSpec(null).ok, false);
		assert.equal(validateSpec('invalid').ok, false);
		assert.equal(validateSpec(123).ok, false);
	});

	it('rejects non-array cards or null copies', () => {
		assert.equal(validateSpec({ cards: 'Fireball', copies: {} }).ok, false);
		assert.equal(validateSpec({ cards: ['Fireball'], copies: null }).ok, false);
	});

	it('rejects non-string card names or unknown cards', () => {
		assert.equal(validateSpec({ cards: [123], copies: { '123': 1 } }).ok, false);
		assert.equal(validateSpec({ cards: ['UnknownCard'], copies: { UnknownCard: 1 } }).ok, false);
	});

	it('rejects missing or invalid copy counts', () => {
		assert.equal(validateSpec({ cards: ['Fireball'], copies: {} }).ok, false);
		assert.equal(validateSpec({ cards: ['Fireball'], copies: { Fireball: 0 } }).ok, false);
		assert.equal(validateSpec({ cards: ['Fireball'], copies: { Fireball: 3 } }).ok, false);
		assert.equal(validateSpec({ cards: ['Fireball'], copies: { Fireball: 1.5 } }).ok, false);
	});

	it('rejects unlisted copies', () => {
		const raw = {
			cards: ['Fireball'],
			copies: { Fireball: 1, Frostbolt: 1 }
		};
		assert.equal(validateSpec(raw).ok, false);
	});
});

describe('specToDeck', () => {
	it('produces expected lane format from validated spec', () => {
		const validated = {
			ok: true,
			spec: {
				cards: ['Fireball', 'Frostbolt'],
				copies: { Fireball: 2, Frostbolt: 1 }
			}
		};
		const res = specToDeck(validated);
		assert.equal(res.ok, true);
		assert.equal(res.deck, '2 Fireball\n1 Frostbolt');
	});

	it('rejects non-object, null, and non-truthy ok inputs', () => {
		assert.equal(specToDeck(null).ok, false);
		assert.equal(specToDeck(undefined).ok, false);
		assert.equal(specToDeck(123).ok, false);
		assert.equal(specToDeck('valid-looking').ok, false);
		assert.equal(specToDeck(true).ok, false);
		assert.equal(specToDeck({ ok: false }).ok, false);
		assert.equal(specToDeck({ ok: 0 }).ok, false);
		assert.equal(specToDeck({}).ok, false);
	});
});

describe('buildDeckFromSpec', () => {
	it('transforms raw spec into lane format', () => {
		const raw = {
			cards: ['Water Elemental', 'Polymorph'],
			copies: { 'Water Elemental': 2, Polymorph: 1 }
		};
		const res = buildDeckFromSpec(raw);
		assert.equal(res.ok, true);
		assert.equal(res.deck, '2 Water Elemental\n1 Polymorph');
	});

	it('fails gracefully on invalid input', () => {
		const res = buildDeckFromSpec({ cards: ['NotACard'], copies: { NotACard: 1 } });
		assert.equal(res.ok, false);
		assert.match(res.why, /unknown card/);
	});
});
