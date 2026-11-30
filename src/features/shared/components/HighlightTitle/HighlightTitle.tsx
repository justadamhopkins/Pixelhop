import { Highlight, type THighlightVariants } from '@atoms/Highlight';

export interface IHighlightTitle {
  title: string;
  highlight?: string;
  variant?: THighlightVariants['variant'];
  layout?: THighlightVariants['layout'];
}

export const HighlightTitle = ({
  title,
  highlight,
  variant,
  layout,
}: IHighlightTitle) => {
  const hasHighlight = Boolean(highlight);

  return (
    <>
      {title}
      {hasHighlight && (
        <>
          {' '}
          <Highlight
            variant={variant}
            layout={layout}
          >
            {highlight}
          </Highlight>
        </>
      )}
    </>
  );
};
