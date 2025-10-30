export function formatJSON(input: string): string {
  try {
    const parsed = JSON.parse(input);
    return JSON.stringify(parsed, null, 2);
  } catch (error) {
    throw new Error('Invalid JSON format');
  }
}

export function validateJSON(input: string): { valid: boolean; error?: string } {
  if (!input.trim()) {
    return { valid: false, error: 'JSON input is empty' };
  }

  try {
    JSON.parse(input);
    return { valid: true };
  } catch (error) {
    if (error instanceof Error) {
      return { valid: false, error: error.message };
    }
    return { valid: false, error: 'Invalid JSON format' };
  }
}

export function isValidJSON(input: string): boolean {
  try {
    JSON.parse(input);
    return true;
  } catch {
    return false;
  }
}
