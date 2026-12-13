'use client';

import { createContext } from '@utilities/createContext';

import { type TServiceDetailVariants } from './ServiceDetail.variants';

type TServiceDetailContext = { variants: Required<TServiceDetailVariants> };

const [ServiceDetailProvider, useServiceDetailContext] =
  createContext<TServiceDetailContext>('ServiceDetail');

export { ServiceDetailProvider, useServiceDetailContext };
