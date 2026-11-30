'use client';

import { createContext } from '@utilities/createContext';

import { type TCaseStudyVariants } from './CaseStudy.variants';

type TCaseStudyContext = { variants: Required<TCaseStudyVariants> };

const [CaseStudyProvider, useCaseStudyContext] =
  createContext<TCaseStudyContext>('CaseStudy');

export { CaseStudyProvider, useCaseStudyContext };
