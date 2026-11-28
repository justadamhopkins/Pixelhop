import { act, renderHook } from '@tests/configs/customRender';
import { usePathname } from 'next/navigation';

import { useOffcanvasMenu } from './useOffcanvasMenu';

vi.mock('next/navigation', () => ({ usePathname: vi.fn() }));

describe('useOffcanvasMenu', () => {
  let changeListener: ((event: { matches: boolean }) => void) | undefined;
  const matchMedia = vi.fn();

  beforeEach(() => {
    changeListener = undefined;
    vi.mocked(usePathname).mockReturnValue('/');
    matchMedia.mockImplementation(() => ({
      matches: false,
      addEventListener: (
        _type: string,
        listener: (event: { matches: boolean }) => void,
      ) => {
        changeListener = listener;
      },
      removeEventListener: vi.fn(),
    }));
    vi.stubGlobal('matchMedia', matchMedia);
  });

  it('starts closed', () => {
    const { result } = renderHook(() => useOffcanvasMenu());

    expect(result.current.isOpen).toBe(false);
  });

  it('closes when the path changes', () => {
    const { result, rerender } = renderHook(() => useOffcanvasMenu());

    act(() => result.current.setIsOpen(true));
    expect(result.current.isOpen).toBe(true);

    vi.mocked(usePathname).mockReturnValue('/work');
    rerender();

    expect(result.current.isOpen).toBe(false);
  });

  it('stays open when the path is unchanged', () => {
    const { result, rerender } = renderHook(() => useOffcanvasMenu());

    act(() => result.current.setIsOpen(true));
    rerender();

    expect(result.current.isOpen).toBe(true);
  });

  it('closes when the screen reaches desktop width', () => {
    const { result } = renderHook(() => useOffcanvasMenu());

    act(() => result.current.setIsOpen(true));
    act(() => changeListener?.({ matches: true }));

    expect(matchMedia).toHaveBeenCalledWith('(min-width: 48rem)');
    expect(result.current.isOpen).toBe(false);
  });
});
