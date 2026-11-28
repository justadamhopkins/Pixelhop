import { act, renderHook } from '@tests/configs/customRender';

import { useHideOnScroll } from './useHideOnScroll';

const HEADER_HEIGHT = 80;

const scrollTo = (value: number) => {
  act(() => {
    Object.defineProperty(window, 'scrollY', { value, configurable: true });
    window.dispatchEvent(new Event('scroll'));
    vi.advanceTimersToNextFrame();
  });
};

describe('useHideOnScroll', () => {
  let header: HTMLElement;

  const setup = () => renderHook(() => useHideOnScroll({ current: header }));

  beforeEach(() => {
    vi.useFakeTimers({
      toFake: ['requestAnimationFrame', 'cancelAnimationFrame'],
    });
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
    header = document.createElement('header');
    Object.defineProperty(header, 'offsetHeight', { value: HEADER_HEIGHT });
    document.body.append(header);
  });

  afterEach(() => {
    header.remove();
    vi.useRealTimers();
  });

  it('starts shown', () => {
    const { result } = setup();

    expect(result.current.isHidden).toBe(false);
  });

  it('hides after scrolling down past the threshold', () => {
    const { result } = setup();

    scrollTo(100);
    scrollTo(200);

    expect(result.current.isHidden).toBe(true);
  });

  it('ignores movement within the threshold', () => {
    const { result } = setup();

    scrollTo(100);
    scrollTo(200);
    scrollTo(195);

    expect(result.current.isHidden).toBe(true);
  });

  it('ignores downward movement within the threshold while shown', () => {
    const { result } = setup();

    scrollTo(100);
    scrollTo(200);
    scrollTo(150);
    scrollTo(155);

    expect(result.current.isHidden).toBe(false);
  });

  it('shows after scrolling up past the threshold', () => {
    const { result } = setup();

    scrollTo(100);
    scrollTo(200);
    scrollTo(150);

    expect(result.current.isHidden).toBe(false);
  });

  it('stays shown above the header height', () => {
    const { result } = setup();

    scrollTo(0);
    scrollTo(60);

    expect(result.current.isHidden).toBe(false);
  });

  it('stays shown while a popup is open inside it', () => {
    const popupTrigger = document.createElement('button');
    popupTrigger.setAttribute('data-popup-open', '');
    header.append(popupTrigger);
    const { result } = setup();

    scrollTo(100);
    scrollTo(200);

    expect(result.current.isHidden).toBe(false);
  });

  it('reveals the header when show() is called', () => {
    const { result } = setup();

    scrollTo(100);
    scrollTo(200);
    act(() => result.current.show());

    expect(result.current.isHidden).toBe(false);
  });
});
