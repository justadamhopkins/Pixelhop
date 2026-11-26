export type TMaybeUndefined<T> = T | undefined;

export type TValueOf<T> = T[keyof T];

/** Removes `className` so components can't be restyled from outside. Add a variant instead. */
export type TWithoutClassName<T> = Omit<T, 'className'>;
