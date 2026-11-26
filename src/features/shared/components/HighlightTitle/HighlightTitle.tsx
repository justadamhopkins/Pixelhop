import { Highlight } from '@atoms/Highlight';

export interface IHighlightTitle {
  title: string;
  highlight?: string;
}

export const HighlightTitle = ({ title, highlight }: IHighlightTitle) => {
  const hasHighlight = Boolean(highlight);

  return (
    <>
      {title}
      {hasHighlight && (
        <>
          {' '}
          <Highlight>{highlight}</Highlight>
        </>
      )}
    </>
  );
};
