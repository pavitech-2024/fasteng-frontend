interface RequiredEssay {
  key: string;
  label: string;
}

/**
 * Ensaios já cadastrados por material. `null` indica que a consulta falhou;
 * a ausência do id indica que a consulta ainda não terminou.
 */
export type EssaysByMaterial = Record<string, string[] | null>;

export type EssayStatus = 'checking' | 'unknown' | 'missing' | 'complete';

export interface MaterialRow {
  _id: string;
  name: string;
  type: string;
  essayStatus: EssayStatus;
  missingEssays: string[];
}

const AGGREGATE_ESSAYS: RequiredEssay[] = [
  { key: 'granulometry', label: 'granulometria' },
  { key: 'specificMass', label: 'massa específica' },
];
const BINDER_ESSAYS: RequiredEssay[] = [{ key: 'viscosityRotational', label: 'viscosidade rotacional' }];

export const AGGREGATE_TYPES = ['coarseAggregate', 'fineAggregate', 'filler', 'other'];
export const BINDER_TYPES = ['CAP', 'asphaltBinder'];

const requiredEssaysOf = (type: string): RequiredEssay[] => {
  if (AGGREGATE_TYPES.includes(type)) return AGGREGATE_ESSAYS;
  if (BINDER_TYPES.includes(type)) return BINDER_ESSAYS;
  return [];
};

/** Só afirma que há ou falta ensaio depois que a consulta do material respondeu. */
export const getEssayStatus = (
  { _id, type }: { _id: string; type: string },
  essaysByMaterial: EssaysByMaterial
): Pick<MaterialRow, 'essayStatus' | 'missingEssays'> => {
  const existing = essaysByMaterial[_id];

  if (existing === undefined) return { essayStatus: 'checking', missingEssays: [] };
  if (existing === null) return { essayStatus: 'unknown', missingEssays: [] };

  const missingEssays = requiredEssaysOf(type)
    .filter(({ key }) => !existing.includes(key))
    .map(({ label }) => label);

  return { essayStatus: missingEssays.length > 0 ? 'missing' : 'complete', missingEssays };
};

export const buildMissingEssaySummary = (rows: Pick<MaterialRow, 'name' | 'missingEssays'>[]): string =>
  rows
    .filter(({ missingEssays }) => missingEssays.length > 0)
    .map(({ name, missingEssays }) => `• ${name}: ${missingEssays.join(', ')}`)
    .join('\n');
