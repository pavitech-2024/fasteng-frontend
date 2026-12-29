import { buildMissingEssaySummary, getEssayStatus } from '@/components/asphalt/dosages/marshall/required-essays';

describe('Marshall step 2 validation', () => {
  it('should summarize missing essays in a single message', () => {
    const essays = { '1': [], '2': [] };
    const rows = [
      { _id: '1', name: 'Agregado 1', type: 'coarseAggregate' },
      { _id: '2', name: 'Ligante 1', type: 'asphaltBinder' },
    ].map((row) => ({ ...row, ...getEssayStatus(row, essays) }));

    const summary = buildMissingEssaySummary(rows);

    expect(summary).toContain('Agregado 1: granulometria, massa específica');
    expect(summary).toContain('Ligante 1: viscosidade rotacional');
  });

  it('should not claim a material has essays before the check finishes', () => {
    expect(getEssayStatus({ _id: '1', type: 'coarseAggregate' }, {}).essayStatus).toBe('checking');
  });

  it('should not claim essays are missing when the check failed', () => {
    const status = getEssayStatus({ _id: '1', type: 'coarseAggregate' }, { '1': null });
    expect(status).toEqual({ essayStatus: 'unknown', missingEssays: [] });
  });

  it('should require the aggregate essays from materials of type "other"', () => {
    const material = { _id: '1', type: 'other' };
    expect(getEssayStatus(material, { '1': [] }).essayStatus).toBe('missing');
    expect(getEssayStatus(material, { '1': ['granulometry', 'specificMass'] }).essayStatus).toBe('complete');
  });
});
