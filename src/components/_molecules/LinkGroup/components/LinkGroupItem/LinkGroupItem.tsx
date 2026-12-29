import Link from 'next/link';

import { TextLink } from '@atoms/TextLink';

import { type TLinkGroupVariants } from '../../LinkGroup.variants';

export interface ILinkGroupItemProps {
  href: string;
  label: string;
  variant?: TLinkGroupVariants['variant'];
}

export const LinkGroupItem = ({
  href,
  label,
  variant,
}: ILinkGroupItemProps) => (
  <li>
    <TextLink
      as={Link}
      href={href}
      variant={variant}
      size="sm"
    >
      {label}
    </TextLink>
  </li>
);
