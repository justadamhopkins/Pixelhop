export type TMaybeUndefined<T> = T | undefined;

/** Removes `className` so components can't be restyled from outside. Add a variant instead. */
export type TWithoutClassName<T> = Omit<T, 'className'>;
