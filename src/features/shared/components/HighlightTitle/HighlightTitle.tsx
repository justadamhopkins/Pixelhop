import { Highlight } from '@atoms/Highlight';

export interface IHighlightTitleProps {
  title: string;
  highlight?: string;
}

export const HighlightTitle = ({ title, highlight }: IHighlightTitleProps) => {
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
