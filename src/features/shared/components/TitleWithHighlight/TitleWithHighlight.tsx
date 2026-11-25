import { Highlight } from '@atoms/Highlight';

export interface ITitleWithHighlightProps {
  title: string;
  highlight?: string;
}

export const TitleWithHighlight = ({
  title,
  highlight,
}: ITitleWithHighlightProps) => {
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
