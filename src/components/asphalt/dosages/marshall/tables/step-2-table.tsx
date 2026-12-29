import { NoDataFound } from '@/components/util/tables';
import useMarshallStore from '@/stores/asphalt/marshall/marshall.store';
import { Alert, Box, Chip } from '@mui/material';
import { DataGrid, GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';
import { useMemo, useState } from 'react';
import { buildMissingEssaySummary, MaterialRow } from '../required-essays';

interface Step2Props {
  header?: string;
  rows: MaterialRow[];
  columns: GridColDef[];
}

const EssayStatusChip = ({ essayStatus, missingEssays }: Pick<MaterialRow, 'essayStatus' | 'missingEssays'>) => {
  switch (essayStatus) {
    case 'checking':
      return <Chip size="small" variant="outlined" label="Verificando ensaios..." />;
    case 'unknown':
      return <Chip size="small" variant="outlined" label="Não verificado" />;
    case 'missing':
      return (
        <Chip
          size="small"
          variant="outlined"
          color="warning"
          label={`${missingEssays.length > 1 ? 'Faltam' : 'Falta'} ${missingEssays.join(', ')}`}
        />
      );
    default:
      return <Chip size="small" variant="outlined" color="success" label="Com ensaio" />;
  }
};

const Step2Table = ({ rows, columns, header }: Step2Props) => {
  const [rowSelectionModel, setRowSelectionModel] = useState<GridRowSelectionModel>([]);
  const { setData } = useMarshallStore();

  const selectedRows = useMemo(
    () =>
      rowSelectionModel
        .map((id) => rows.find((_, index) => index === id))
        .filter((row): row is MaterialRow => Boolean(row)),
    [rowSelectionModel, rows]
  );

  const missingEssaySummary = buildMissingEssaySummary(selectedRows);

  return (
    <Box
      sx={{
        p: '1rem',
        textAlign: 'center',
        border: '1px solid lightgray',
        borderRadius: '10px',
      }}
    >
      <h3>{header}</h3>

      {missingEssaySummary && (
        <Alert severity="warning" sx={{ mb: 1.5, textAlign: 'left', whiteSpace: 'pre-line' }}>
          {missingEssaySummary}
        </Alert>
      )}

      <Box>
        <DataGrid
          sx={{
            borderRadius: '10px',
            height: 300,
            '& .missing-essay-row': { backgroundColor: 'rgba(255, 193, 7, 0.08)' },
          }}
          getRowClassName={({ row }) => (row.essayStatus === 'missing' ? 'missing-essay-row' : '')}
          checkboxSelection
          onRowSelectionModelChange={(rowSelection) => {
            if (rows.some((element) => element.type === 'CAP' || element.type === 'asphaltBinder')) {
              if (rowSelection.length > 2) {
                rowSelection = [];
              } else if (rowSelection.length > 1) {
                rowSelection.shift();
              }

              const binder =
                rowSelection.length > 0 ? { name: rows[rowSelection[0]].name, _id: rows[rowSelection[0]]._id } : null;

              setData({ step: 1, key: 'binder', value: binder });
            } else {
              const aggregates = [];

              rowSelection.forEach((rowIndex) => {
                const row = rows[rowIndex];
                if (!row) return;

                aggregates.push({
                  _id: row._id,
                  name: row.name,
                });
              });

              setData({ step: 1, key: 'aggregates', value: aggregates });
            }
            setRowSelectionModel(rowSelection);
          }}
          rowSelectionModel={rowSelectionModel}
          disableColumnSelector
          columns={columns.map((column) => {
            if (column.field === 'name') {
              return {
                ...column,
                renderCell: ({ row }) => (
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, width: '100%' }}>
                    <Box component="span" sx={{ fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {row.name}
                    </Box>
                    <EssayStatusChip essayStatus={row.essayStatus} missingEssays={row.missingEssays} />
                  </Box>
                ),
                disableColumnMenu: true,
                sortable: false,
                align: 'center',
                headerAlign: 'center',
                minWidth: 100,
                flex: 1,
              };
            }

            return {
              ...column,
              disableColumnMenu: true,
              sortable: false,
              align: 'center',
              headerAlign: 'center',
              minWidth: 100,
              flex: 1,
            };
          })}
          rows={
            rows !== null
              ? rows.map((row, index) => ({
                  ...row,
                  id: index,
                }))
              : []
          }
          hideFooter
          slots={{
            noRowsOverlay: () => <NoDataFound message="Nenhum material encontrado" />,
            noResultsOverlay: () => <NoDataFound message="Nenhum material encontrado" />,
          }}
        />
      </Box>
    </Box>
  );
};

export default Step2Table;
