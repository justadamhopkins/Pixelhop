import { TextLink } from '@atoms/TextLink';
import Link from 'next/link';

export interface ILinkGroupItemProps {
  href: string;
  label: string;
}

export const LinkGroupItem = ({ href, label }: ILinkGroupItemProps) => (
  <li>
    <TextLink
      as={Link}
      href={href}
    >
      {label}
    </TextLink>
  </li>
);
