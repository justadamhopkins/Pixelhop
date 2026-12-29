export type TSafeResult<T> =
  | { type: 'success'; result: T }
  | { type: 'failure'; error: Error };

export const makeAsyncSafe =
  <T extends (...args: never[]) => Promise<unknown>>(func: T) =>
  async (
    ...args: Parameters<T>
  ): Promise<TSafeResult<Awaited<ReturnType<T>>>> => {
    try {
      const result = (await func(...args)) as Awaited<ReturnType<T>>;
      return { type: 'success', result };
    } catch (e) {
      return {
        type: 'failure',
        error: e instanceof Error ? e : new Error(String(e)),
      };
    }
  };

export const isFailure = <T>(
  result: TSafeResult<T>,
): result is Extract<TSafeResult<T>, { type: 'failure' }> =>
  result.type === 'failure';
