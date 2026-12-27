import { buildMathModel, type BuiltModel, type MathModelOptions } from './mathModels';
import { buildScienceOrSocialModel } from './scienceModels';

const MATH_MODELS = new Set([
  'cone',
  'cylinder',
  'sphere',
  'hemisphere',
  'cube',
  'cuboid',
  'triangle',
  'rectangle',
  'square',
  'circle',
  'pyramid',
  'prism',
]);

export function createTopicModel(
  modelType: string,
  options?: MathModelOptions
): BuiltModel {
  if (MATH_MODELS.has(modelType)) {
    return buildMathModel(modelType, options);
  }
  return buildScienceOrSocialModel(modelType);
}
