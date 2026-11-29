import {
  OpenRouterClient,
  OpenRouterDecisionModel,
  OpenRouterLanguageModel,
} from '@effect/ai-openrouter';
import { Config, Layer } from 'effect';
import { type TraitsConfig } from 'traits';

const layerOpenRouter = OpenRouterClient.layerConfig({
  apiKey: Config.Redacted('OPENROUTER_API_KEY'),
});

export default {
  layerDecisionModel: OpenRouterDecisionModel.layer({
    model: '~typesafe/jev-latest',
  }).pipe(Layer.provide(layerOpenRouter)),
  layerLanguageModel: OpenRouterLanguageModel.layer({
    model: 'anthropic/claude-sonnet-5.5',
    config: {
      strictJsonSchema: true,
      reasoning: { effort: 'low' },
    },
  }).pipe(Layer.provide(layerOpenRouter)),
} satisfies TraitsConfig;
