// `*.inline.svg` is turned into a React component by SVGR (see next.config.mjs).
declare module '*.inline.svg' {
  import { type FC, type SVGProps } from 'react';

  const ReactComponent: FC<SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}
