import { CareerId, CareerProfile } from '../types/saberpro';

export const CAREER_PROFILES: CareerProfile[] = [
  {
    id: 'solo-genericas',
    name: 'Todas las carreras (Solo Genéricas)',
    shortName: 'Solo Genéricas',
    description:
      'Los 5 módulos obligatorios para cualquier pregrado en Colombia. Definen el 100% del Puntaje Global (0–300).',
    specificModules: [],
    areaBadge: 'Universal',
  },
  {
    id: 'ing-sistemas',
    name: 'Ingeniería de Sistemas y Software',
    shortName: 'Ing. Sistemas',
    description:
      'Combinatoria típica de Sistemas, Computación y Software: diseño arquitectónico, proyectos y pensamiento científico.',
    specificModules: ['diseno-software', 'gestion-proyectos', 'pensamiento-cientifico'],
    areaBadge: 'Ingeniería',
  },
  {
    id: 'otras-ingenierias',
    name: 'Otras Ingenierías',
    shortName: 'Ingenierías',
    description:
      'Industrial, Civil, Electrónica, Mecánica, Ambiental y afines: proyectos de ingeniería, gestión y ciencias.',
    specificModules: ['formulacion-proyectos', 'gestion-proyectos', 'pensamiento-cientifico'],
    areaBadge: 'Ingeniería',
  },
  {
    id: 'admin-economia',
    name: 'Administración, Economía y Contaduría',
    shortName: 'Admin / Econ.',
    description:
      'Empresas, Finanzas, Negocios Internacionales, Contaduría y Economía: organizaciones, finanzas y gestión.',
    specificModules: ['gestion-organizaciones', 'gestion-financiera', 'gestion-proyectos'],
    areaBadge: 'Económicas',
  },
  {
    id: 'derecho',
    name: 'Derecho y Ciencias Políticas',
    shortName: 'Derecho',
    description:
      'Programas jurídicos y de gobierno: argumentación normativa, mecanismos de solución de conflictos y gestión.',
    specificModules: ['comunicacion-juridica', 'gestion-organizaciones'],
    areaBadge: 'Jurídicas',
  },
  {
    id: 'salud',
    name: 'Ciencias de la Salud',
    shortName: 'Salud',
    description:
      'Medicina, Enfermería, Odontología, Fisioterapia, Bacteriología, Psicología y afines.',
    specificModules: ['atencion-salud', 'pensamiento-cientifico'],
    areaBadge: 'Salud',
  },
  {
    id: 'educacion',
    name: 'Educación y Licenciaturas',
    shortName: 'Educación',
    description:
      'Licenciaturas y pedagogías: didáctica (enseñar), inclusión/convivencia (formar) y evaluación formativa.',
    specificModules: ['ensenar-formar-evaluar', 'gestion-proyectos'],
    areaBadge: 'Educación',
  },
  {
    id: 'personalizado',
    name: 'Combinatoria personalizada',
    shortName: 'Personalizado',
    description:
      'Elige exactamente de 0 a 3 módulos específicos según el reporte SNIES de tu programa en tu universidad.',
    specificModules: [],
    areaBadge: 'Flexible',
  },
];

export const CAREER_MAP: Record<CareerId, CareerProfile> = Object.fromEntries(
  CAREER_PROFILES.map((c) => [c.id, c])
) as Record<CareerId, CareerProfile>;
