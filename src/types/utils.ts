export type TMaybeUndefined<T> = T | undefined;

export type TMaybeNull<T> = T | null;

export type TValueOf<T> = T[keyof T];

export type TNonEmptyArray<T> = [T, ...T[]];

/** Removes `className` so components can't be restyled from outside. Add a variant instead. */
export type TWithoutClassName<T> = Omit<T, 'className'>;
