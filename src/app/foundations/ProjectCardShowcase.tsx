'use client';

import { ProjectCard } from '@molecules/ProjectCard';
import Image from 'next/image';
import Link from 'next/link';

import placeholder from './placeholder.svg';

export const ProjectCardShowcase = () => (
  <section className="flex flex-col gap-space-m">
    <h2 className="type-label">Project card</h2>
    <ProjectCard
      as={Link}
      href="/"
    >
      <ProjectCard.Media>
        <Image
          src={placeholder}
          alt="Placeholder screenshot"
          fill={true}
          sizes="(min-width: 48rem) 60vw, 100vw"
          unoptimized={true}
        />
      </ProjectCard.Media>
      <ProjectCard.Body>
        <ProjectCard.Content>
          <ProjectCard.Tag>Web design</ProjectCard.Tag>
          <ProjectCard.Title>Speech Hoppy</ProjectCard.Title>
          <ProjectCard.Description>
            One line on the project and what we built.
          </ProjectCard.Description>
          <ProjectCard.Meta>Launch: [date]</ProjectCard.Meta>
        </ProjectCard.Content>
        <ProjectCard.Cta>View project</ProjectCard.Cta>
      </ProjectCard.Body>
      <ProjectCard.Sticker>Launching soon</ProjectCard.Sticker>
    </ProjectCard>
    <ProjectCard variant="accentBlue">
      <ProjectCard.Media>
        <Image
          src={placeholder}
          alt="Placeholder screenshot"
          fill={true}
          sizes="(min-width: 48rem) 60vw, 100vw"
          unoptimized={true}
        />
      </ProjectCard.Media>
      <ProjectCard.Body>
        <ProjectCard.Content>
          <ProjectCard.Tag>Branding</ProjectCard.Tag>
          <ProjectCard.Title headingAs="h2">
            An article-root card whose CTA is the link
          </ProjectCard.Title>
          <ProjectCard.Description>
            Article root with a Link as the CTA.
          </ProjectCard.Description>
        </ProjectCard.Content>
        <ProjectCard.Cta
          as={Link}
          href="/"
        >
          View project
        </ProjectCard.Cta>
      </ProjectCard.Body>
    </ProjectCard>
    <ProjectCard
      as={Link}
      href="/"
      variant="accentBlue"
    >
      <ProjectCard.Media>
        <Image
          src={placeholder}
          alt="Placeholder screenshot"
          fill={true}
          sizes="(min-width: 48rem) 60vw, 100vw"
          unoptimized={true}
        />
      </ProjectCard.Media>
      <ProjectCard.Body>
        <ProjectCard.Content>
          <ProjectCard.Tag>Branding</ProjectCard.Tag>
          <ProjectCard.Title>
            A deliberately long project title that has to wrap at 320px
          </ProjectCard.Title>
          <ProjectCard.Description>
            Blue media panel, as on the Work page.
          </ProjectCard.Description>
        </ProjectCard.Content>
        <ProjectCard.Cta>View project</ProjectCard.Cta>
      </ProjectCard.Body>
    </ProjectCard>
    <ul className="grid grid-cols-1 gap-space-l md:grid-cols-2">
      {['Project one', 'Project two'].map(title => (
        <li key={title}>
          <ProjectCard
            as={Link}
            href="/"
            variant="accentBlue"
            layout="compact"
          >
            <ProjectCard.Media>
              <Image
                src={placeholder}
                alt="Placeholder screenshot"
                fill={true}
                sizes="(min-width: 48rem) 50vw, 100vw"
                unoptimized={true}
              />
            </ProjectCard.Media>
            <ProjectCard.Body>
              <ProjectCard.Content>
                <ProjectCard.Tag>Web design</ProjectCard.Tag>
                <ProjectCard.Title>{title}</ProjectCard.Title>
              </ProjectCard.Content>
              <ProjectCard.Cta>View project</ProjectCard.Cta>
            </ProjectCard.Body>
            <ProjectCard.Sticker>Launching soon</ProjectCard.Sticker>
          </ProjectCard>
        </li>
      ))}
    </ul>
  </section>
);
