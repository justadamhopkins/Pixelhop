import { type MODULE_TYPE } from '@features/page/constants';
import { type IModuleBase } from '@features/page/types';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import { Testimonial } from '@molecules/Testimonial';
import { QuoteBlock } from '@organisms/QuoteBlock';

export interface ITestimonialsModuleData extends IModuleBase {
  type: typeof MODULE_TYPE.TESTIMONIALS;
  eyebrow: string;
  title: string;
  testimonial: {
    quote: string;
    name: string;
    business: string;
    sticker?: string;
  };
}

export const TestimonialsModule = ({
  anchorId,
  eyebrow,
  title,
  testimonial,
}: ITestimonialsModuleData) => (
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
