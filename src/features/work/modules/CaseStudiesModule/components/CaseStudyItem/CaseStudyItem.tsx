import Image from 'next/image';

import { Action, type TAction } from '@features/shared/components/Action';
import { CaseStudy } from '@molecules/CaseStudy';
import { type TMaybeUndefined } from '@typings/utils';

export interface ICaseStudyItem {
  tag: string;
  title: string;
  description: string;
  brief: string;
  whatWeDid: string;
  sticker?: TMaybeUndefined<string>;
  action?: TMaybeUndefined<TAction>;
  imageSrc: string;
  imageAlt: string;
}

export const CaseStudyItem = ({
  tag,
  title,
  description,
  brief,
  whatWeDid,
  sticker,
  action,
  imageSrc,
  imageAlt,
}: ICaseStudyItem) => (
  <CaseStudy variant="accentPink">
    <CaseStudy.Media>
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill={true}
        sizes="(min-width: 90rem) 68rem, (min-width: 48rem) 80vw, 76vw"
      />
    </CaseStudy.Media>
    {sticker && (
      <CaseStudy.Sticker
        label={sticker}
        variant="accentBlue"
        layout="ring"
        tilt="right"
      />
    )}
    <CaseStudy.Body>
      <CaseStudy.Content>
        <CaseStudy.Tag>{tag}</CaseStudy.Tag>
        <CaseStudy.Title>{title}</CaseStudy.Title>
        <CaseStudy.Description>{description}</CaseStudy.Description>
        {action && (
          <Action
            action={action}
            variant="secondary"
            size="sm"
            icon="arrow-up-right"
          />
        )}
      </CaseStudy.Content>
      <CaseStudy.Detail title="The brief">{brief}</CaseStudy.Detail>
      <CaseStudy.Detail title="What we did">{whatWeDid}</CaseStudy.Detail>
    </CaseStudy.Body>
  </CaseStudy>
);
