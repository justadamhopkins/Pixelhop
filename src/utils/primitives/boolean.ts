import { type TMaybeNull, type TNonEmptyArray } from '@typings/utils';

export const isString = (value: unknown): value is string =>
  typeof value === 'string';

export const isNull = (value: unknown): value is null => value === null;

export const isUndefined = (value: unknown): value is undefined =>
  typeof value === 'undefined';

export const isFunction = (
  value: unknown,
): value is (...args: unknown[]) => unknown => {
  return typeof value === 'function';
};

export const isErrorInstance = (value: unknown): value is Error =>
  value instanceof Error;

export const hasArrayGotValues = <T>(
  data?: TMaybeNull<ReadonlyArray<T>>,
): data is TNonEmptyArray<T> =>
  !!data && Array.isArray(data) && data.length > 0;
