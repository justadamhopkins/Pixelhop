# Site header and off-canvas menu implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A sticky header that hides on scroll, with the flat desktop menu and a right-hand off-canvas menu on mobile, rendered on every page from a `navigation` feature.

**Architecture:** Two new molecules (`Dialog` wraps Base UI Dialog; `HeadRoom` is the hide-on-scroll `<header>`). The organisms `SiteHeader` and `OffcanvasMenu` compose them. `src/features/navigation` holds the data and two feature components. `SiteHeader` is a server component. `OffcanvasMenu` is the one `'use client'` feature component, and holds the open state through `useOffcanvasMenu`. The root layout renders the header.

**Tech Stack:** Next.js 16, React 19, Tailwind 4, `@base-ui/react` 1.8.0, `@lynstack/class-recipe` (`cva`/`sva` from `@libs/classRecipe/recipe`), Vitest 5 + Testing Library.

**Spec:** `docs/superpowers/specs/2026-11-28-site-header-design.md`. It holds every visual value (borders, padding, opacity, blur, widths). Read it alongside this plan.

## Global Constraints

- Branch `feat/site-header`. Conventional commits, one per task, `git add` named files only. Trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- No new dependencies. No `motion`, no `@uidotdev/usehooks`.
- Read `docs/agents/atomic-design.md`, `class-recipe.md` and `features.md` first. `variant` is colour only, and colours go in `variant.primary`, never `base`. No `className` prop: use `TWithoutClassName` / `TPolymorphicProps`. `<Name>.variants.ts` exports `<name>Variants` and `T<Name>Variants`. Components set no external spacing.
- Molecules import atoms only. `Dialog` must not import `IconButton`. Organisms may import molecules.
- Feature component props are `I<Name>` (no `Props` suffix). Feature data types are `T`-prefixed `type`s, never derived from component props.
- Check the Base UI Dialog API in `node_modules/@base-ui/react/dialog` before Task 2. Read `node_modules/next/dist/docs/` for `usePathname` before Task 6.
- Desktop breakpoint `lg` (`64rem`). Media query constant: `'(min-width: 64rem)'`.
- Tests only for hooks. No test files for components, modules or templates. Components are verified with `pnpm typecheck`, `pnpm lint`, `pnpm build` and the browser (`pnpm dev`, https://pixelhop.localhost).
- Storybook: this repo has no component stories. The spec's "Stories" line is replaced by the `/foundations` page (Button `sm`) and checking the real header in the browser (Task 7).

## Review Focus

1. Tapping a menu link to the page you're already on (`/contact` on `/contact`) must close the menu. The path doesn't change. Task 6 wires `close` through `NavList`'s `onItemClick` and checks it in the browser.
2. The header must not hide while the menu is open or something inside it has keyboard focus. Task 3 tests `[data-popup-open]`, and Task 7 checks focus in the browser (jsdom can't do `:focus-visible` reliably).
3. Resizing from phone to desktop with the menu open closes it. Task 6's hook test fires the media query.
4. Short scroll jitter (≤ 8px) and the top of the page (scroll < header height) never hide the header. Task 3 tests both.
5. `prefers-reduced-motion` turns off the header slide, the panel slide and the backdrop fade. Every transition class pairs with `motion-reduce:transition-none`, and Task 7 checks it with DevTools emulation.

---

### Task 1: Button `sm` size

**Files:**

- Modify: `src/components/_atoms/Button/Button.variants.ts`
- Modify: `src/app/foundations/page.tsx` (Button section, around line 321)

**Interfaces:**

- Produces: `Button` `size="sm"`.

- [ ] **Step 1:** Add `sm: 'px-4 py-2.25 type-body shadow-sm'` to `size` in `buttonVariants` (the header button has a 9px vertical padding and a 4px shadow).
- [ ] **Step 2:** Add `<Button size="sm">Primary sm</Button>` after `Primary md` on `/foundations`.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors. Open https://pixelhop.localhost/foundations. Expected: the `sm` button has a 4px shadow and the same press movement as the others.
- [ ] **Step 4:** Commit `feat(atoms): add a small button size`.

### Task 2: Dialog molecule

**Files:**

- Create: `src/components/_molecules/Dialog/{index.ts,Dialog.tsx,Dialog.variants.ts}`
- Create: `src/components/_molecules/Dialog/components/{Trigger,Popup,Title,Close}/{index.ts,<Part>.tsx}`

**Interfaces:**

- Produces:
  - `Dialog({ open: boolean; onOpenChange: (open: boolean) => void; children })`, with statics `Dialog.Trigger`, `Dialog.Popup`, `Dialog.Title`, `Dialog.Close`.
  - `Dialog.Trigger({ render: ReactElement })`, `Dialog.Close({ render: ReactElement })`: pass `render` to the Base UI part.
  - `Dialog.Popup({ side?: 'right'; variant?: 'primary'; children })`: Portal > Backdrop + Popup.
  - `Dialog.Title({ children })`: `BaseDialog.Title`. Callers put `VisuallyHidden` inside to hide it.
  - Exports `Dialog`, `type IDialogProps`, `type TDialogVariants` from `index.ts`.

- [ ] **Step 1:** Write `Dialog.variants.ts`: `dialogVariants = sva({ slots: ['backdrop', 'popup'], … })`.
  - `base.backdrop`: `fixed inset-0 z-50 transition-opacity duration-280 ease-out motion-reduce:transition-none data-[starting-style]:opacity-0 data-[ending-style]:opacity-0`.
  - `base.popup`: `fixed z-50 flex flex-col overflow-y-auto outline-none transition-[translate] duration-280 ease-out motion-reduce:transition-none`.
  - `side.right.popup`: `inset-y-0 right-0 w-4/5 data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full`.
  - `variant.primary`: `backdrop` gets `bg-surface/78 backdrop-blur-[2px]`; `popup` gets `bg-surface border-l-4 border-ink shadow-[-10px_0_0_var(--color-ink)]`.
  - `defaultVariants: { side: 'right', variant: 'primary' }`.
  - Export `TDialogVariants`.
- [ ] **Step 2:** Write the parts. Each file starts with `'use client'`. Root passes `open`/`onOpenChange` to `BaseDialog.Root`, with a wrapper `(nextOpen) => onOpenChange(nextOpen)` so Base UI's event details stay internal. `Popup` relies on Base UI for mounting during the exit transition (no `open` prop, no `AnimatePresence`).
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors. (The browser check comes in Task 6, when the menu uses it.)
- [ ] **Step 4:** Commit `feat(molecules): add a Base UI dialog`.

### Task 3: HeadRoom molecule and `useHideOnScroll`

**Files:**

- Create: `src/components/_molecules/HeadRoom/{index.ts,HeadRoom.tsx,HeadRoom.variants.ts}`
- Create: `src/components/_molecules/HeadRoom/hooks/useHideOnScroll/{index.ts,useHideOnScroll.ts,useHideOnScroll.test.ts}`

**Interfaces:**

- Produces:
  - `useHideOnScroll(ref: RefObject<HTMLElement | null>, threshold?: number /* 8 */): { isHidden: boolean; show: () => void }`.
  - `HeadRoom({ variant?: 'primary'; children })` renders `<header data-hidden={isHidden || undefined} onFocus={show}>`.
  - Exports `HeadRoom`, `type THeadRoomVariants`.

- [ ] **Step 1: Write the failing tests** in `useHideOnScroll.test.ts`, using `renderHook` and `act` from `@tests/configs/customRender`. Put a real `<header>` in `document.body`, give it `offsetHeight` 80 with `Object.defineProperty`, and pass a ref to it. Drive scroll by setting `window.scrollY` (`Object.defineProperty(window, 'scrollY', { value, configurable: true })`) and dispatching `scroll`. Use `vi.useFakeTimers({ toFake: ['requestAnimationFrame'] })` and `vi.advanceTimersToNextFrame()`.
  - `it('starts shown')`: `isHidden` is `false`.
  - `it('hides after scrolling down past the threshold')`: 100 → 200, so `isHidden` is `true`.
  - `it('ignores movement within the threshold')`: 100 → 200 (hidden) → 195, so it stays `true`.
  - `it('shows after scrolling up past the threshold')`: 100 → 200 → 150, so `false`.
  - `it('stays shown above the header height')`: 0 → 60, so `false`.
  - `it('stays shown while a popup is open inside it')`: add `<button data-popup-open>` to the header, then 100 → 200, so `false`.
  - `it('show() reveals it')`: hidden, then `act(() => result.current.show())`, so `false`.
- [ ] **Step 2:** Run `pnpm test --run src/components/_molecules/HeadRoom`. Expected: FAIL, module not found.
- [ ] **Step 3:** Write `useHideOnScroll`. It's `'use client'` and attaches a passive `scroll` listener in `useEffect`, throttled to one `requestAnimationFrame`. It keeps the last position in a ref and applies the same pinned/down/up rules as Speech Hoppy's hook (`Speech-Hoppy/src/components/_molecules/HeadRoom/hooks/useHideOnScroll/useHideOnScroll.ts`), reading `window.scrollY`. Clean up the listener and any pending frame.
- [ ] **Step 4:** Run the tests again. Expected: 7 passed.
- [ ] **Step 5:** Write `HeadRoom`. It's `'use client'` and uses `useRef<HTMLElement>`. The recipe `headRoomVariants = cva(…)`:
  - `base`: `sticky top-0 z-40 transition-transform duration-250 ease-out motion-reduce:transition-none data-[hidden]:-translate-y-full`.
  - `variant.primary`: `border-b-4 border-ink bg-surface`.
- [ ] **Step 6:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 7:** Commit `feat(molecules): add a header that hides on scroll`.

### Task 4: SiteHeader organism

**Files:**

- Create: `src/components/_organisms/SiteHeader/{index.ts,SiteHeader.tsx,SiteHeader.variants.ts}`

**Interfaces:**

- Consumes: `HeadRoom`, `Container`.
- Produces: `SiteHeader({ variant?: 'primary'; children })`. Children are the row's items, in order.

- [ ] **Step 1:** `siteHeaderVariants = sva({ slots: ['inner'], base: { inner: 'flex items-center justify-between gap-4 py-3.5' }, variants: { variant: { primary: {} } }, … })`. Render `HeadRoom` > `Container` > `div.inner`. Map `variant` to `HeadRoom`'s variant with `const SITE_HEADER_TO_HEAD_ROOM_VARIANT = { primary: 'primary' } as const satisfies Record<…>`.
- [ ] **Step 2:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 3:** Commit `feat(organisms): add the site header`.

### Task 5: OffcanvasMenu organism

**Files:**

- Create: `src/components/_organisms/OffcanvasMenu/{index.ts,OffcanvasMenu.tsx,OffcanvasMenu.variants.ts}`
- Create: `src/components/_organisms/OffcanvasMenu/components/{Trigger,Panel,Header,Nav,Footer}/{index.ts,<Part>.tsx}`

**Interfaces:**

- Consumes: `Dialog` (Task 2), `IconButton`, `VisuallyHidden`.
- Produces:
  - `OffcanvasMenu({ open: boolean; onOpenChange: (open: boolean) => void; children })`, with statics `.Trigger`, `.Panel`, `.Header`, `.Nav`, `.Footer`.
  - `.Trigger({ render: ReactElement })`.
  - `.Panel({ title: string; children })`: `Dialog.Popup` with `<Dialog.Title><VisuallyHidden>{title}</VisuallyHidden></Dialog.Title>` first.
  - `.Header({ closeLabel: string; children })`: `<Dialog.Close render={<IconButton icon="close" variant="primary" label={closeLabel} />} />` on the right.
  - `.Nav({ children })`: a wrapper with `flex-1`. The caller's `NavList` provides the `nav` element.
  - `.Footer({ children })`.
  - Exports `OffcanvasMenu`, `type IOffcanvasMenuProps`.

- [ ] **Step 1:** Write `offcanvasMenuVariants = sva({ slots: ['header', 'nav', 'footer'], … })`:
  - `base.header`: `flex min-h-20 items-center justify-between gap-3 py-0 pr-4 pl-5`.
  - `base.nav`: `flex-1`.
  - `base.footer`: `flex flex-col gap-3 px-5 pt-8 pb-7`.
  - `variant.primary.header`: `border-b-4 border-ink`.
  - Each part reads the slot it needs. No context is required, because every part uses the default variant.
- [ ] **Step 2:** Write the root and the parts. The parts that use `Dialog` parts are `'use client'`.
- [ ] **Step 3:** Run `pnpm typecheck && pnpm lint`. Expected: no errors.
- [ ] **Step 4:** Commit `feat(organisms): add the off-canvas menu`.

### Task 6: Navigation feature and layout

**Files:**

- Create: `src/features/navigation/types.ts`
- Create: `src/features/navigation/definitions/main.ts`
- Create: `src/features/navigation/components/OffcanvasMenu/{index.ts,OffcanvasMenu.tsx}`
- Create: `src/features/navigation/components/OffcanvasMenu/hooks/useOffcanvasMenu/{index.ts,useOffcanvasMenu.ts,useOffcanvasMenu.test.ts}`
- Create: `src/features/navigation/components/SiteHeader/{index.ts,SiteHeader.tsx}`
- Modify: `src/components/_molecules/NavList/NavList.tsx`, `src/components/_molecules/NavList/components/NavListItem/NavListItem.tsx` (add `onItemClick`)
- Modify: `src/app/layout.tsx`
- Modify: `docs/agents/features.md`

**Interfaces:**

- Consumes: Tasks 1 to 5.
- Produces:
  - `type TNavigationLink = { label: string; href: string }`.
  - `type TNavigation = { links: TNavigationLink[]; action: TNavigationLink; email: string }`.
  - `MAIN_NAVIGATION: TNavigation`.
  - `useOffcanvasMenu(): { isOpen: boolean; setIsOpen: (open: boolean) => void; close: () => void }`.
  - `SiteHeader({ navigation }: ISiteHeader)` and `OffcanvasMenu({ navigation }: IOffcanvasMenu)`, both `navigation: TNavigation`.
  - `NavList` gains `onItemClick?: () => void`, passed to each `NavLink` as `onClick`.

- [ ] **Step 1: Write the failing tests** in `useOffcanvasMenu.test.ts`.
  - Mock `usePathname` per test with `vi.mocked(usePathname).mockReturnValue('/')`. The global mock in `setupTests.ts` returns an object, so override it.
  - Stub `matchMedia` with `vi.stubGlobal`. The stub returns `{ matches: false, addEventListener, removeEventListener }` and captures the `change` listener.
  - `it('starts closed')`.
  - `it('closes when the path changes')`: `setIsOpen(true)`, then the mock returns `'/work'` and you `rerender()`, so `isOpen` is `false`.
  - `it('stays open when the path is unchanged')`: `setIsOpen(true)`, then `rerender()`, so `true`.
  - `it('closes when the screen reaches desktop width')`: open, then call the captured listener with `{ matches: true }`, so `false`. Assert `matchMedia` was called with `'(min-width: 64rem)'`.
  - `it('close() closes it')`.
- [ ] **Step 2:** Run `pnpm test --run src/features/navigation`. Expected: FAIL, module not found.
- [ ] **Step 3:** Write `useOffcanvasMenu`.
  - `useState(false)`.
  - A ref holding the previous `usePathname()`. When it changes, close.
  - `matchMedia(DESKTOP_MEDIA_QUERY)` in `useEffect` with a `change` listener that closes when `matches`.
- [ ] **Step 4:** Run the tests again. Expected: 5 passed.
- [ ] **Step 5:** Add `onItemClick` to `NavList` and `NavListItem`.
- [ ] **Step 6:** Write `types.ts` and `definitions/main.ts`.
  - Links: Work `/work`, Services `/services`, About `/about`, Contact `/contact`.
  - Action: `{ label: 'Start your project', href: '/contact' }`.
  - Email: `'hello@pixelhop.example'`.
- [ ] **Step 7:** Write the feature `OffcanvasMenu`. It's `'use client'` and imports the organism as `OffcanvasMenuOrganism`.
  - Wrap the trigger in `<div className="lg:hidden">`. It renders `IconButton` `secondary`, icon `menu`, label "Open menu".
  - `.Panel title="Menu"`.
  - `.Header closeLabel="Close menu"` holds `SiteLogo label="Pixelhop home" layout="full"` with `onClick={close}`.
  - `.Nav` holds `NavList label="Main" size="lg" onItemClick={close}`. Items come from `transformLinks(links, pathname)` above the component, with `isCurrent: link.href === pathname`.
  - `.Footer` holds `Button as={Link} size="lg" onClick={close}` with the action, then `TextLink href={`mailto:${email}`} onClick={close}`.
- [ ] **Step 8:** Write the feature `SiteHeader`. It's a server component and imports the organism as `SiteHeaderOrganism`. Children, in order:
  - The logo: `<div className="hidden lg:flex"><SiteLogo layout="full" …/></div>` and `<div className="lg:hidden"><SiteLogo layout="mark" …/></div>`.
  - A right-hand group, `<div className="flex items-center gap-3 lg:gap-8">`, containing:
    - `<div className="hidden lg:block"><NavList label="Main" size="md" items={transformLinks(links)} /></div>`
    - `Button as={Link} size="sm"` with the action
    - `<OffcanvasMenu navigation={navigation} />`
  - Inline static classes are fine here (memory rule).
- [ ] **Step 9:** In `src/app/layout.tsx`, render `<SiteHeader navigation={MAIN_NAVIGATION} />` inside `PageWrapper`, before `AppContainer`.
- [ ] **Step 10:** In `docs/agents/features.md`, add two things:
  - Layout-level features live in `<domain>/components/` and the layout renders them, not `ModuleRenderer`.
  - The one `'use client'` exception: `navigation/components/OffcanvasMenu`, for menu state (agreed 2026-11-28).
- [ ] **Step 11:** Run `pnpm typecheck && pnpm lint && pnpm test --run`. Expected: all pass.
- [ ] **Step 12:** Commit `feat(features): add the site header and off-canvas menu`.

### Task 7: Verify in the browser

**Files:** none, unless a check fails.

- [ ] **Step 1:** Run `pnpm build`. Expected: success, with no client-component errors for the server `SiteHeader`.
- [ ] **Step 2:** At 1440px on https://pixelhop.localhost, check:
  - The full logo, four links and the `sm` button show. The menu button is hidden.
  - Scrolling down hides the header and scrolling up shows it.
  - Tabbing into a hidden header shows it, and it stays shown while focus is inside.
- [ ] **Step 3:** At 390px, check:
  - The logo mark, the button and the menu button show.
  - The menu slides in from the right over a blurred Paper backdrop. Focus goes into it, and the header stays shown.
  - It closes on Escape, on the backdrop, on the close button, on each link, and on "Start your project" while you're on `/contact`.
  - Opening it and widening to 1100px closes it.
- [ ] **Step 4:** With reduced motion emulated in DevTools, check that the header, the panel and the backdrop change without animating.
- [ ] **Step 5:** Fix anything that failed in the task that owns it, and commit with `fix(<scope>): …`.
