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

/** Client quote. `children` is the quote text. */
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
    >
      {sticker && (
        <div className={classNames.sticker}>
          <Sticker tilt="right">{sticker}</Sticker>
        </div>
      )}
      <Icon
        name="quote"
        size="lg"
      />
      <blockquote className={classNames.quote}>
        <p>{children}</p>
      </blockquote>
      <figcaption className={classNames.caption}>
        <b>{name}</b>
        <span className={classNames.business}>{business}</span>
      </figcaption>
    </Card>
  );
};
