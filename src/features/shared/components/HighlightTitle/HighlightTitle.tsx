import { Highlight, type THighlightVariants } from '@atoms/Highlight';

export interface IHighlightTitle {
  title: string;
  highlight?: string;
  variant?: THighlightVariants['variant'];
}

export const HighlightTitle = ({
  title,
  highlight,
  variant,
}: IHighlightTitle) => {
  const hasHighlight = Boolean(highlight);

  return (
    <>
      {title}
      {hasHighlight && (
        <>
          {' '}
          <Highlight variant={variant}>{highlight}</Highlight>
        </>
      )}
    </>
  );
};
