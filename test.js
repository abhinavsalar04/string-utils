import { capitalize, reverse } from './index.js';

describe('capitalize', () => {
  test('capitalizes the first letter of a regular string', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('returns the string unchanged if first letter is already uppercase', () => {
    expect(capitalize('Hello')).toBe('Hello');
  });

  test('handles a single character string', () => {
    expect(capitalize('a')).toBe('A');
  });

  test('returns empty string for empty input', () => {
    expect(capitalize('')).toBe('');
  });

  test('returns empty string for null input', () => {
    expect(capitalize(null)).toBe('');
  });

  test('returns empty string for undefined input', () => {
    expect(capitalize(undefined)).toBe('');
  });

  test('does not alter the rest of the string', () => {
    expect(capitalize('hELLO wORLD')).toBe('HELLO wORLD');
  });
});

describe('reverse', () => {
  test('reverses a regular string', () => {
    expect(reverse('hello')).toBe('olleh');
  });

  test('reverses a single character string', () => {
    expect(reverse('a')).toBe('a');
  });

  test('returns empty string for empty input', () => {
    expect(reverse('')).toBe('');
  });

  test('handles a palindrome correctly', () => {
    expect(reverse('racecar')).toBe('racecar');
  });

  test('handles a string with spaces', () => {
    expect(reverse('hello world')).toBe('dlrow olleh');
  });

  test('handles a string with numbers and special characters', () => {
    expect(reverse('abc123!')).toBe('!321cba');
  });
});