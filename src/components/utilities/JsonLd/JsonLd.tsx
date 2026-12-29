import { configure } from 'safe-stable-stringify';
import { type Graph, type Thing, type WithContext } from 'schema-dts';

export type TJsonLdData = WithContext<Thing> | Graph;

export interface IJsonLdProps {
  data: TJsonLdData;
}

// @ts-expect-error -- `undefined` drops circular keys; the library supports it but its types leave it out
const stringify = configure({ bigint: true, circularValue: undefined });

// Escape "<" so "</script>" or "<!--" inside a string can't break out of the tag
export const serializeJsonLd = (data: TJsonLdData) => {
  const json = stringify(data);

  if (!json) {
    return null;
  }

  return json.replace(/</g, '\\u003c');
};

export const JsonLd = ({ data }: IJsonLdProps) => {
  const html = serializeJsonLd(data);

  if (!html) {
    return null;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
