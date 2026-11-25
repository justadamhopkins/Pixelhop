'use client';

import { createContext } from '@utilities/createContext';

import { type TProjectCardVariants } from './ProjectCard.variants';

type TProjectCardContext = { variants: Required<TProjectCardVariants> };

const [ProjectCardProvider, useProjectCardContext] =
  createContext<TProjectCardContext>('ProjectCard');

export { ProjectCardProvider, useProjectCardContext };
