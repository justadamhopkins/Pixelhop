'use client';

import { CaseStudy } from '@molecules/CaseStudy';
import { ProjectList } from '@organisms/ProjectList';
import Image from 'next/image';

import placeholder from './placeholder.svg';

type TCaseStudyExample = {
  id: string;
  title: string;
};

const CASE_STUDIES: TCaseStudyExample[] = [
  { id: 'speech-hoppy', title: 'Speech Hoppy' },
  { id: 'second-project', title: 'Second project' },
];

const CaseStudyImage = () => (
  <Image
    src={placeholder}
    alt="Placeholder screenshot"
    fill={true}
    sizes="(min-width: 48rem) 63vw, 100vw"
    unoptimized={true}
  />
);

export const CaseStudyShowcase = () => (
  <section className="flex flex-col gap-space-m">
    <h2 className="type-label">Case study</h2>
    <ProjectList variant="primary">
      <ProjectList.Items
        items={CASE_STUDIES}
        render={({ item }) => (
          <CaseStudy variant="accentPink">
            <CaseStudy.Media>
              <CaseStudyImage />
            </CaseStudy.Media>
            <CaseStudy.Sticker>Launching soon</CaseStudy.Sticker>
            <CaseStudy.Body>
              <CaseStudy.Content>
                <CaseStudy.Tag>Web design</CaseStudy.Tag>
                <CaseStudy.Title>{item.title}</CaseStudy.Title>
                <CaseStudy.Description>
                  One line on the project and what we built.
                </CaseStudy.Description>
              </CaseStudy.Content>
              <CaseStudy.Detail title="The brief">
                What the client needed and why they came to us.
              </CaseStudy.Detail>
              <CaseStudy.Detail title="What we did">
                The design, build and launch work we delivered.
              </CaseStudy.Detail>
            </CaseStudy.Body>
          </CaseStudy>
        )}
      />
    </ProjectList>
    <CaseStudy>
      <CaseStudy.Media>
        <CaseStudyImage />
      </CaseStudy.Media>
      <CaseStudy.Body>
        <CaseStudy.Content>
          <CaseStudy.Tag>Branding</CaseStudy.Tag>
          <CaseStudy.Title headingAs="h3">
            No sticker, ink stage
          </CaseStudy.Title>
          <CaseStudy.Description>The primary variant.</CaseStudy.Description>
        </CaseStudy.Content>
        <CaseStudy.Detail title="The brief">
          What the client needed and why they came to us.
        </CaseStudy.Detail>
        <CaseStudy.Detail title="What we did">
          The design, build and launch work we delivered.
        </CaseStudy.Detail>
      </CaseStudy.Body>
    </CaseStudy>
    <CaseStudy variant="accentPink">
      <CaseStudy.Media>
        <CaseStudyImage />
      </CaseStudy.Media>
      <CaseStudy.Body>
        <CaseStudy.Content>
          <CaseStudy.Tag>Web design</CaseStudy.Tag>
          <CaseStudy.Title>
            Supercalifragilisticexpialidocious Studios
          </CaseStudy.Title>
          <CaseStudy.Description>
            A long description that has to wrap inside the card at 390px. It
            runs to three sentences so the body column grows taller than the
            media panel. The text must never cause horizontal page scroll.
          </CaseStudy.Description>
        </CaseStudy.Content>
        <CaseStudy.Detail title="What we did">
          A deliberately long detail with a long unbroken word:
          Pneumonoultramicroscopicsilicovolcanoconiosis.
        </CaseStudy.Detail>
      </CaseStudy.Body>
    </CaseStudy>
  </section>
);
