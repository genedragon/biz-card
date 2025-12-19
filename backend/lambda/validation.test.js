const { validateMessage } = require('./validation');

describe('validateMessage', () => {
  test('accepts valid message with 1 character', () => {
    const result = validateMessage('a');
    expect(result.valid).toBe(true);
    expect(result.error).toBeUndefined();
  });

  test('accepts valid message with 1000 characters', () => {
    const message = 'a'.repeat(1000);
    const result = validateMessage(message);
    expect(result.valid).toBe(true);
    expect(result.error).toBeUndefined();
  });

  test('accepts valid message with normal length', () => {
    const result = validateMessage('Hello, this is a test message!');
    expect(result.valid).toBe(true);
    expect(result.error).toBeUndefined();
  });

  test('rejects empty string', () => {
    const result = validateMessage('');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Message cannot be empty');
  });

  test('rejects whitespace-only string with spaces', () => {
    const result = validateMessage('   ');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Message cannot contain only whitespace');
  });

  test('rejects whitespace-only string with tabs and newlines', () => {
    const result = validateMessage('\t\n  \n\t');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Message cannot contain only whitespace');
  });

  test('rejects message exceeding 1000 characters', () => {
    const message = 'a'.repeat(1001);
    const result = validateMessage(message);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Message cannot exceed 1000 characters');
  });

  test('rejects non-string input', () => {
    const result = validateMessage(123);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Message must be a string');
  });

  test('rejects null input', () => {
    const result = validateMessage(null);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Message must be a string');
  });

  test('rejects undefined input', () => {
    const result = validateMessage(undefined);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Message must be a string');
  });
});
