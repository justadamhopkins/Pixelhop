import { Logo } from '@atoms/Logo';
import { Tile, type TTileVariants } from '@atoms/Tile';

export type TWordmarkCell =
  | { kind: 'letter'; letter: string; variant: TTileVariants['variant'] }
  | { kind: 'bunny' };

export interface IWordmarkCell {
  cell: TWordmarkCell;
}

export const WordmarkCell = ({ cell }: IWordmarkCell) => {
  if (cell.kind === 'bunny') {
    return (
      <span className="grid place-items-center bg-retro-ink px-[0.12em] pt-[0.16em] pb-[0.1em] [&_svg]:size-[0.84em]">
        <Logo
          layout="mark"
          size="inherit"
          variant="onInk"
          isDecorative={true}
        />
      </span>
    );
  }

  return (
    <Tile
      letter={cell.letter}
      variant={cell.variant}
      size="inherit"
    />
  );
};
