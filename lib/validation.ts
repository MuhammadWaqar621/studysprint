import { ValidationResult, DeckValidationResult } from './types';

/**
 * Validates a deck name.
 * @param name - The deck name to validate
 * @returns Validation result with valid flag and optional error message
 */
export function validateDeckName(name: string): DeckValidationResult {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return { valid: false, error: 'Deck name is required' };
  }

  if (trimmedName.length > 80) {
    return { valid: false, error: 'Deck name must be 80 characters or less' };
  }

  return { valid: true };
}

/**
 * Validates card front and back text.
 * @param front - The front text of the card (question)
 * @param back - The back text of the card (answer)
 * @returns Validation result with valid flag and array of error messages
 */
export function validateCard(front: string, back: string): ValidationResult {
  const errors: string[] = [];
  const trimmedFront = front.trim();
  const trimmedBack = back.trim();

  if (!trimmedFront) {
    errors.push('Front is required');
  } else if (trimmedFront.length > 200) {
    errors.push('Front must be 200 characters or less');
  }

  if (!trimmedBack) {
    errors.push('Back is required');
  } else if (trimmedBack.length > 200) {
    errors.push('Back must be 200 characters or less');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
