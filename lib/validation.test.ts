import { describe, it, expect } from 'vitest';
import { validateDeckName, validateCard } from './validation';

describe('validateDeckName', () => {
  it('returns valid for a normal deck name', () => {
    const result = validateDeckName('My Deck');
    expect(result.valid).toBe(true);
    expect(result.error).toBeUndefined();
  });

  it('returns error for empty string', () => {
    const result = validateDeckName('');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Deck name is required');
  });

  it('returns error for whitespace-only string', () => {
    const result = validateDeckName('   ');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Deck name is required');
  });

  it('returns error for name over 80 characters', () => {
    const longName = 'a'.repeat(81);
    const result = validateDeckName(longName);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Deck name must be 80 characters or less');
  });

  it('returns valid for name exactly 80 characters', () => {
    const exactName = 'a'.repeat(80);
    const result = validateDeckName(exactName);
    expect(result.valid).toBe(true);
  });
});

describe('validateCard', () => {
  it('returns valid for valid front and back', () => {
    const result = validateCard('What is 2+2?', '4');
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('returns "Front is required" for empty front', () => {
    const result = validateCard('', 'Some answer');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Front is required');
  });

  it('returns "Back is required" for empty back', () => {
    const result = validateCard('Some question', '');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Back is required');
  });

  it('returns both errors for empty front and back', () => {
    const result = validateCard('', '');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Front is required');
    expect(result.errors).toContain('Back is required');
  });

  it('returns error for front over 200 characters', () => {
    const longFront = 'a'.repeat(201);
    const result = validateCard(longFront, 'Answer');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Front must be 200 characters or less');
  });

  it('returns error for back over 200 characters', () => {
    const longBack = 'b'.repeat(201);
    const result = validateCard('Question', longBack);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Back must be 200 characters or less');
  });

  it('returns valid for front and back exactly 200 characters', () => {
    const exact = 'a'.repeat(200);
    const result = validateCard(exact, exact);
    expect(result.valid).toBe(true);
  });
});
