import { ModuleId, StudyGuide } from '../../types/saberpro';
import { AREAS_GUIDES } from './areasGuides';
import { ESPECIFICAS_GUIDES } from './especificasGuides';
import { GENERICAS_GUIDES } from './genericasGuides';

export const ALL_GUIDES: StudyGuide[] = [
  ...GENERICAS_GUIDES,
  ...ESPECIFICAS_GUIDES,
  ...AREAS_GUIDES,
];

export const ALL_GUIDES_MAP: Partial<Record<ModuleId, StudyGuide>> = Object.fromEntries(
  ALL_GUIDES.map((g) => [g.moduleId, g])
);
