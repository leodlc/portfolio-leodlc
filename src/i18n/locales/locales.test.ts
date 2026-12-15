import { describe, expect, it } from 'vitest';
import { en } from './en';
import { es } from './es';

/**
 * Describes a value's structure: object keys and array lengths, not text.
 * The type system already checks keys; this also catches a bullet or stat
 * added in one language and forgotten in the other.
 */
function shapeOf(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(shapeOf);
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, nested]) => [key, shapeOf(nested)]),
    );
  }
  return typeof value;
}

describe('locales', () => {
  it('have the same structure in Spanish and English', () => {
    expect(shapeOf(en)).toEqual(shapeOf(es));
  });

  it('list experience and projects in the same order', () => {
    expect(en.experience.items.map((item) => item.id)).toEqual(es.experience.items.map((item) => item.id));
    expect(en.projects.items.map((item) => item.id)).toEqual(es.projects.items.map((item) => item.id));
  });

  it('have no empty strings', () => {
    const texts = JSON.stringify([es, en]).match(/""/g);
    expect(texts).toBeNull();
  });
});
