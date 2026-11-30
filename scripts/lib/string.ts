// C++ lets you write 'a' + 1 because a char is a number. These convert explicitly:
//   chr(ord("a") + 1) === "b"     // char('a' + 1)
//   ord(c) - ord("a")             // c - 'a'

/** The character code of the first character of `c`. */
export const ord = (c: string): number => c.charCodeAt(0);

/** The character with the given character code. */
export const chr = (code: number): string => String.fromCharCode(code);
