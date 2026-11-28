'use client';

import { Dialog } from '@molecules/Dialog';
import { type PropsWithChildren } from 'react';

import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Nav } from './components/Nav';
import { Panel } from './components/Panel';
import { Trigger } from './components/Trigger';

export interface IOffcanvasMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const OffcanvasMenu = ({
  open,
  onOpenChange,
  children,
}: PropsWithChildren<IOffcanvasMenuProps>) => (
  <Dialog
    open={open}
    onOpenChange={onOpenChange}
  >
    {children}
  </Dialog>
);

OffcanvasMenu.Trigger = Trigger;
OffcanvasMenu.Panel = Panel;
OffcanvasMenu.Header = Header;
OffcanvasMenu.Nav = Nav;
OffcanvasMenu.Footer = Footer;
