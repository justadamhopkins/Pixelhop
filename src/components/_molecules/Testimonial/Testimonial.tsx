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
      size="lg"
      isFullBleed={true}
    >
      {sticker && (
        <div className={classNames.sticker}>
          <Sticker tilt="right">{sticker}</Sticker>
        </div>
      )}
      <div className={classNames.body}>
        <Icon
          name="quote"
          size="xl"
        />
        <blockquote className={classNames.quote}>
          <p>{children}</p>
        </blockquote>
        <figcaption className={classNames.caption}>
          <span
            aria-hidden="true"
            className={classNames.avatar}
          />
          <span className={classNames.author}>
            <b>{name}</b>
            <span className={classNames.business}>{business}</span>
          </span>
        </figcaption>
      </div>
    </Card>
  );
};
