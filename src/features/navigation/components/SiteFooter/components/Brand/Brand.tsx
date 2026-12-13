import { Logo } from '@atoms/Logo';
import { Tile } from '@atoms/Tile';

/**
 * Tiled PIXELH(bunny)P wordmark. It reads once as "Pixelhop"; the tiles are
 * hidden from assistive tech. Letter size scales with the wordmark's width.
 */
export const Brand = () => (
  <p
    role="img"
    aria-label="Pixelhop"
    className="@container max-w-190 shrink grow basis-130 overflow-hidden rounded-retro-card border-retro border-retro-on-ink"
  >
    <span
      aria-hidden="true"
      className="grid grid-cols-8 gap-0.75 bg-retro-ink text-[min(calc(100cqw/8*0.72),88px)] leading-[0.8]"
    >
      <Tile
        letter="P"
        variant="primary"
        size="inherit"
      />
      <Tile
        letter="I"
        variant="secondary"
        size="inherit"
      />
      <Tile
        letter="X"
        variant="secondary"
        size="inherit"
      />
      <Tile
        letter="E"
        variant="secondary"
        size="inherit"
      />
      <Tile
        letter="L"
        variant="secondary"
        size="inherit"
      />
      <Tile
        letter="H"
        variant="primary"
        size="inherit"
      />
      <span className="grid place-items-center bg-retro-ink px-[0.12em] pt-[0.16em] pb-[0.1em] [&_svg]:size-[0.84em]">
        <Logo
          layout="mark"
          size="inherit"
          variant="onInk"
          label=""
        />
      </span>
      <Tile
        letter="P"
        variant="secondary"
        size="inherit"
      />
    </span>
  </p>
);
