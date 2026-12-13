import { Card } from '@atoms/Card';
import { Icon } from '@atoms/Icon';
import { Sticker } from '@atoms/Sticker';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TTestimonialVariants,
  testimonialVariants,
} from './Testimonial.variants';

export interface ITestimonialProps
  extends
    TTestimonialVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'figure'>> {
  name: string;
  business: string;
  sticker?: string;
}

export const Testimonial = ({
  name,
  business,
  sticker,
  variant,
  children,
  ...rest
}: ITestimonialProps) => {
  const classNames = testimonialVariants({ variant });

  return (
    <Card
      {...rest}
      as="figure"
      size="bleed"
    >
      <div className={classNames.root}>
        <div className={classNames.mark}>
          <Icon
            name="quote"
            size="xl"
          />
        </div>
        <div className={classNames.body}>
          {sticker && (
            <span className={classNames.sticker}>
              <Sticker
                variant="accentPink"
                label={sticker}
              />
            </span>
          )}
          <blockquote className={classNames.quote}>
            <p>{children}</p>
          </blockquote>
          <figcaption className={classNames.caption}>
            <b>{name}</b>, {business}
          </figcaption>
        </div>
      </div>
    </Card>
  );
};
