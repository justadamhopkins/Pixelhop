import { Logo } from '@atoms/Logo';
import { Reel } from '@atoms/Reel';
import { Action } from '@features/shared/components/Action';
import { StatusHero } from '@organisms/StatusHero';

import { type TErrorPage } from '../../types';

export interface INotFoundHero {
  page: TErrorPage;
}

export const NotFoundHero = ({ page }: INotFoundHero) => {
  const { label, title, lede, primaryAction, secondaryAction } = page;

  return (
    <StatusHero variant="accentPink">
      <StatusHero.Reels label={label}>
        <Reel>
          <span>4</span>
          <span>7</span>
          <span>2</span>
          <span>9</span>
          <span>4</span>
        </Reel>
        <Reel variant="secondary">
          <Logo
            layout="mark"
            size="inherit"
            isDecorative={true}
          />
        </Reel>
        <Reel variant="accentBlue">
          <span>4</span>
          <span>9</span>
          <span>3</span>
          <span>2</span>
          <span>4</span>
        </Reel>
      </StatusHero.Reels>
      <StatusHero.Body
        title={title}
        lede={lede}
      >
        <StatusHero.Actions>
          <Action
            action={primaryAction}
            icon="arrow-right"
          />
          <Action
            action={secondaryAction}
            variant="secondary"
          />
        </StatusHero.Actions>
      </StatusHero.Body>
    </StatusHero>
  );
};
