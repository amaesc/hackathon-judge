// seed.js
// Standalone seed: adds the "Hackatón de Ciberdemocracia" rubric + hackathon.
// Run with: `node seed.js`
// Idempotent: skips if a hackathon with the same name already exists.

import {
  listHackathons, createHackathon,
  createTemplate, createPhase,
} from './db.js';

const HACKATHON_NAME = 'Hackatón de Ciberdemocracia';

const RUBRIC = {
  name: 'Rúbrica Ciberdemocracia',
  kind: 'rubric',
  sections: [
    {
      name: 'Etapa final',
      criteria: [
        {
          label: '1. Relevancia del problema democrático',
          maxPoints: 15,
          description:
            'Qué evalúa: la capacidad del equipo para identificar un problema real, significativo y pertinente del sistema democrático, electoral o de participación ciudadana.',
          levels: [
            {
              label: 'Insuficiente',
              minPoints: 0,
              maxPoints: 3,
              description:
                'El problema se presenta de forma vaga, superficial o poco relacionada con los ejes democráticos del Hackathón. No queda claro por qué representa una necesidad pública relevante ni a quién afecta concretamente.',
            },
            {
              label: 'Suficiente',
              minPoints: 4,
              maxPoints: 7,
              description:
                'El problema tiene relación con temas democráticos, aunque todavía presenta delimitación débil o justificación limitada. Se identifica parcialmente su relevancia pública, pero sin suficiente profundidad contextual.',
            },
            {
              label: 'Satisfactorio',
              minPoints: 8,
              maxPoints: 11,
              description:
                'El problema está claramente definido y contextualizado. Se comprende su importancia para la ciudadanía o para las instituciones democráticas, así como las consecuencias de no atenderlo.',
            },
            {
              label: 'Destacado',
              minPoints: 12,
              maxPoints: 15,
              description:
                'El problema demuestra alta relevancia pública y democrática. Está sólidamente contextualizado, claramente argumentado y evidencia comprensión profunda del ecosistema electoral, institucional o de participación ciudadana.',
            },
          ],
        },
        {
          label: '2. Solución y diseño cívico',
          maxPoints: 20,
          description:
            'Qué evalúa: la calidad conceptual de la solución, su alineación con el problema identificado y el diseño centrado en ciudadanía e instituciones públicas.',
          levels: [
            {
              label: 'Insuficiente',
              minPoints: 0,
              maxPoints: 5,
              description:
                'La solución es confusa, genérica o poco alineada con el problema identificado. No se entiende claramente cómo funcionaría ni cómo aportaría valor al usuario.',
            },
            {
              label: 'Suficiente',
              minPoints: 6,
              maxPoints: 10,
              description:
                'La solución responde parcialmente al problema y presenta cierta lógica funcional, aunque todavía con inconsistencias, poca claridad operativa o experiencia de usuario limitada.',
            },
            {
              label: 'Satisfactorio',
              minPoints: 11,
              maxPoints: 15,
              description:
                'La solución responde adecuadamente al problema planteado. Existe coherencia entre necesidad, usuario y funcionamiento. El diseño es comprensible, útil y razonablemente accesible.',
            },
            {
              label: 'Destacado',
              minPoints: 16,
              maxPoints: 20,
              description:
                'La solución presenta alto nivel de diseño cívico y pensamiento sistémico. Está claramente centrada en la ciudadanía y/o instituciones públicas, genera confianza, facilita adopción y demuestra excelente coherencia conceptual y operativa.',
            },
          ],
        },
        {
          label: '3. Viabilidad técnica e institucional',
          maxPoints: 20,
          description:
            'Qué evalúa: la factibilidad técnica de implementación y su posibilidad de operar en un entorno institucional, jurídico o público real.',
          levels: [
            {
              label: 'Insuficiente',
              minPoints: 0,
              maxPoints: 5,
              description:
                'La propuesta carece de viabilidad técnica clara o depende de condiciones irreales. No se identifican adecuadamente tecnologías, actores o limitaciones institucionales.',
            },
            {
              label: 'Suficiente',
              minPoints: 6,
              maxPoints: 10,
              description:
                'La propuesta muestra cierta viabilidad técnica, aunque todavía con ambigüedades importantes sobre implementación, integración institucional o sostenibilidad operativa.',
            },
            {
              label: 'Satisfactorio',
              minPoints: 11,
              maxPoints: 15,
              description:
                'La propuesta es técnicamente viable y demuestra comprensión adecuada de las tecnologías, actores y retos necesarios para implementarla en contextos reales.',
            },
            {
              label: 'Destacado',
              minPoints: 16,
              maxPoints: 20,
              description:
                'La solución demuestra alta factibilidad técnica e institucional. Integra adecuadamente aspectos tecnológicos, operativos, normativos y organizacionales, mostrando visión realista de implementación pública.',
            },
          ],
        },
        {
          label: '4. Impacto democrático e inclusión',
          maxPoints: 20,
          description:
            'Qué evalúa: el potencial de la propuesta para fortalecer la democracia, la participación ciudadana, la transparencia, la inclusión y el acceso efectivo a derechos político-electorales.',
          levels: [
            {
              label: 'Insuficiente',
              minPoints: 0,
              maxPoints: 5,
              description:
                'El impacto democrático es poco claro, marginal o difícil de identificar. No se aprecia cómo la solución mejoraría procesos democráticos o beneficiaría a la ciudadanía.',
            },
            {
              label: 'Suficiente',
              minPoints: 6,
              maxPoints: 10,
              description:
                'La propuesta podría generar cierto beneficio democrático, aunque todavía de forma limitada, indirecta o poco desarrollada.',
            },
            {
              label: 'Satisfactorio',
              minPoints: 11,
              maxPoints: 15,
              description:
                'La propuesta tiene potencial claro de fortalecer procesos democráticos, mejorar acceso, participación o transparencia, y beneficiar a grupos ciudadanos específicos.',
            },
            {
              label: 'Destacado',
              minPoints: 16,
              maxPoints: 20,
              description:
                'La propuesta demuestra alto potencial transformador. Contribuye significativamente a fortalecer democracia, inclusión, confianza institucional, participación ciudadana o acceso a derechos, especialmente para grupos históricamente excluidos.',
            },
          ],
        },
        {
          label: '5. Prototipo funcional',
          maxPoints: 15,
          description:
            'Qué evalúa: la calidad, funcionalidad y nivel de desarrollo del prototipo presentado durante el Hackathón.',
          levels: [
            {
              label: 'Insuficiente',
              minPoints: 0,
              maxPoints: 3,
              description:
                'El prototipo no funciona, es incompleto o no permite comprender adecuadamente la solución propuesta. La demostración es limitada o inexistente.',
            },
            {
              label: 'Suficiente',
              minPoints: 4,
              maxPoints: 7,
              description:
                'El prototipo presenta funcionalidad básica o parcial. Permite entender parcialmente la solución, aunque todavía con limitaciones importantes de ejecución o claridad.',
            },
            {
              label: 'Satisfactorio',
              minPoints: 8,
              maxPoints: 11,
              description:
                'El prototipo funciona adecuadamente y permite comprender claramente cómo operaría la solución en un contexto real.',
            },
            {
              label: 'Destacado',
              minPoints: 12,
              maxPoints: 15,
              description:
                'El prototipo presenta alto nivel de funcionalidad, claridad y ejecución. La demostración evidencia madurez técnica, experiencia de usuario sólida y capacidad real de implementación.',
            },
          ],
        },
      ],
    },
  ],
};

function seedCiberdemocracia() {
  const existing = listHackathons({ includeArchived: true }).find(h => h.name === HACKATHON_NAME);
  if (existing) {
    console.log(`⚠️  Hackathon "${HACKATHON_NAME}" already exists (id ${existing.id}). Nothing to do.`);
    return existing;
  }

  console.log(`🏆 Creating hackathon "${HACKATHON_NAME}"...`);
  const hack = createHackathon({
    name: HACKATHON_NAME,
    description: 'Rúbrica de la etapa final del Hackathón de Ciberdemocracia (90 puntos totales).',
  });
  console.log(`   ✓ Hackathon "${hack.name}" (id ${hack.id})`);

  const tpl = createTemplate({ hackathonId: hack.id, ...RUBRIC });
  console.log(`   ✓ Template "${tpl.name}" (${tpl.totalMaxPoints} pts total)`);

  const ph = createPhase({ hackathonId: hack.id, name: 'Etapa Final', templateId: tpl.id });
  console.log(`   ✓ Phase "${ph.name}"\n`);

  return hack;
}

// Run if invoked directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedCiberdemocracia();
}

export { seedCiberdemocracia, seedCiberdemocracia as seedIfEmpty, RUBRIC };
