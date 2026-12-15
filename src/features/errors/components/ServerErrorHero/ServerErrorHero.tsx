import { Button } from '@atoms/Button';
import { Icon } from '@atoms/Icon';
import { Logo } from '@atoms/Logo';
import { Reel } from '@atoms/Reel';
import { Action } from '@features/shared/components/Action';
import { StatusHero } from '@organisms/StatusHero';

import { type TErrorPage } from '../../types';

export interface IServerErrorHero {
  page: TErrorPage;
  onRetry: () => void;
}

export const ServerErrorHero = ({ page, onRetry }: IServerErrorHero) => {
  const { label, title, lede, primaryAction, secondaryAction } = page;

  return (
    <StatusHero variant="accentPink">
      <StatusHero.Reels label={label}>
        <Reel>
          <Logo
            layout="mark"
            size="inherit"
            isDecorative={true}
          />
        </Reel>
        <Reel variant="secondary">
          <Logo
            layout="mark"
            size="inherit"
            isDecorative={true}
          />
        </Reel>
        <Reel variant="accentBlue">
          <span>P</span>
        </Reel>
        <Reel variant="accentGreen">
          <span>S</span>
        </Reel>
      </StatusHero.Reels>
      <StatusHero.Body
        title={title}
        lede={lede}
      >
        <StatusHero.Actions>
          <Button
            type="button"
            onClick={onRetry}
          >
            {primaryAction.label}
            <Icon
              name="arrow-right"
              size="inherit"
            />
          </Button>
          <Action
            action={secondaryAction}
            variant="secondary"
          />
        </StatusHero.Actions>
      </StatusHero.Body>
    </StatusHero>
  );
};
