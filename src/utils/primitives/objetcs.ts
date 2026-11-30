import { objectEntries } from 'ts-extras';

export const cleanObject = <T extends object = object>(object: T): T =>
  objectEntries(object).reduce((acc, [key, val]) => {
    const isArray = Array.isArray(val);
    return val
      ? {
          ...acc,
          [key]: typeof val !== 'object' || isArray ? val : cleanObject(val),
        }
      : acc;
  }, {} as T);
