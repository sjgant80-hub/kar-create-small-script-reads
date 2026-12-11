const CARD_DB = {
	'Fireball': { name: 'Fireball', cost: 4, type: 'Spell' },
	'Arcane Intellect': { name: 'Arcane Intellect', cost: 3, type: 'Spell' },
	'Water Elemental': { name: 'Water Elemental', cost: 4, type: 'Minion' },
	'Polymorph': { name: 'Polymorph', cost: 4, type: 'Spell' },
	'Frostbolt': { name: 'Frostbolt', cost: 2, type: 'Spell' }
};

export function validateSpec(raw) {
	if (typeof raw !== 'object' || raw === null) {
		return { ok: false, why: 'spec must be an object' };
	}
	const { cards, copies } = raw;
	if (!Array.isArray(cards)) {
		return { ok: false, why: '`cards` must be an array' };
	}
	if (typeof copies !== 'object' || copies === null) {
		return { ok: false, why: '`copies` must be an object' };
	}
	for (const name of cards) {
		if (typeof name !== 'string') {
			return { ok: false, why: 'card names must be strings' };
		}
		if (!CARD_DB[name]) {
			return { ok: false, why: `unknown card "${name}"` };
		}
		const cnt = copies[name];
		if (cnt === undefined) {
			return { ok: false, why: `missing copy count for "${name}"` };
		}
		if (!Number.isInteger(cnt) || cnt < 1 || cnt > 2) {
			return { ok: false, why: `invalid copy count for "${name}"` };
		}
	}
	for (const key of Object.keys(copies)) {
		if (!cards.includes(key)) {
			return { ok: false, why: `copy entry for unknown card "${key}"` };
		}
	}
	return { ok: true, spec: { cards, copies } };
}

export function specToDeck(validated) {
	if (typeof validated !== 'object' || validated === null || validated.ok !== true) {
		return { ok: false, why: 'input must be a successful validation result' };
	}
	const { cards, copies } = validated.spec;
	const lines = [];
	for (const name of cards) {
		const cnt = copies[name];
		lines.push(`${cnt} ${name}`);
	}
	return { ok: true, deck: lines.join('\n') };
}

export function buildDeckFromSpec(rawSpec) {
	const v = validateSpec(rawSpec);
	if (!v.ok) return v;
	return specToDeck(v);
}
