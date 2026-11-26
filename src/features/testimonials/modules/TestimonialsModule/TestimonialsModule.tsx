import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import { Testimonial } from '@molecules/Testimonial';
import { QuoteBlock } from '@organisms/QuoteBlock';

export type TTestimonial = {
  quote: string;
  name: string;
  business: string;
  sticker?: string;
};

export type TTestimonialsModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.TESTIMONIALS;
  eyebrow: string;
  title: string;
  testimonial: TTestimonial;
};

export const TestimonialsModule = ({
  anchorId,
  eyebrow,
  title,
  testimonial,
}: TTestimonialsModuleData) => (
  <QuoteBlock
    id={anchorId}
    variant="accentPink"
  >
    <SectionHeader
      eyebrow={eyebrow}
      title={title}
    />
    <QuoteBlock.Quote>
      <Testimonial
        name={testimonial.name}
        business={testimonial.business}
        sticker={testimonial.sticker}
      >
        {testimonial.quote}
      </Testimonial>
    </QuoteBlock.Quote>
  </QuoteBlock>
);
