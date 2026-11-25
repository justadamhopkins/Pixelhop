import { VisuallyHidden } from '@utilities/VisuallyHidden';
import Link from 'next/link';

import { type TTileItemVariants, tileItemVariants } from './TileItem.variants';

export interface ITileItemProps extends TTileItemVariants {
  href: string;
  number: string;
  title: string;
}

export const TileItem = ({ href, number, title, variant }: ITileItemProps) => {
  const classNames = tileItemVariants({ variant });

  return (
    <li className="flex">
      <Link
        href={href}
        className={classNames.link}
      >
        <span className={classNames.number}>{number}</span>
        <VisuallyHidden>: </VisuallyHidden>
        <span className={classNames.title}>{title}</span>
      </Link>
    </li>
  );
};
