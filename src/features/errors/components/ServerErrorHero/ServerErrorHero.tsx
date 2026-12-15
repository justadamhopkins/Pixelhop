import { Button } from '@atoms/Button';
import { Icon } from '@atoms/Icon';
import { Logo } from '@atoms/Logo';
import { Reel } from '@atoms/Reel';
import { TextLink } from '@atoms/TextLink';
import { Action } from '@features/shared/components/Action';
import { ContactLine } from '@molecules/ContactLine';
import { StatusHero } from '@organisms/StatusHero';

import { type TErrorPage } from '../../types';

export interface IServerErrorHero {
  page: TErrorPage;
  onRetry: () => void;
}

export const ServerErrorHero = ({ page, onRetry }: IServerErrorHero) => {
  const { label, title, lede, primaryAction, secondaryAction, email } = page;

  return (
    <StatusHero variant="accentPink">
      <StatusHero.Reels label={label}>
        <Reel>
          <Logo
            layout="mark"
            size="inherit"
            label=""
          />
        </Reel>
        <Reel variant="secondary">
          <Logo
            layout="mark"
            size="inherit"
            label=""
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
        {email && (
          <ContactLine>
            Email{' '}
            <TextLink
              as="a"
              href={`mailto:${email}`}
            >
              {email}
            </TextLink>
          </ContactLine>
        )}
      </StatusHero.Body>
    </StatusHero>
  );
};
