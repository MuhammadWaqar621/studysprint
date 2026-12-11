export interface Deck {
  id: string;
  name: string;
  created_at: string;
}

export interface Card {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export interface DeckValidationResult {
  valid: boolean;
  error?: string;
}
