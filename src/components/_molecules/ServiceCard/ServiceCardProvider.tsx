'use client';

import { createContext } from '@utilities/createContext';

import { type TServiceCardVariants } from './ServiceCard.variants';

type TServiceCardContext = {
  variants: Required<Omit<TServiceCardVariants, 'isDecorative'>>;
};

const [ServiceCardProvider, useServiceCardContext] =
  createContext<TServiceCardContext>('ServiceCard');

export { ServiceCardProvider, useServiceCardContext };
