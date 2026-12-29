import { useRouter } from 'next/router';
import { JSX, useMemo, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  IconButton,
  Pagination,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from '@mui/material';
import DropDown, { DropDownOption } from '@/components/atoms/inputs/dropDown';
import Search from '@/components/atoms/inputs/search';
import { AddIcon } from '@/assets';
import { formatDate } from '@/utils/format';
import { t } from 'i18next';
import Link from 'next/link';
import DeleteOutlined from '@mui/icons-material/DeleteOutlined';
import EditOutlined from '@mui/icons-material/EditOutlined';
import Inventory2Outlined from '@mui/icons-material/Inventory2Outlined';
import SearchOff from '@mui/icons-material/SearchOff';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import { FWDAnalysis } from '@/stores/asphalt/fwd/fwd.store';
import { IggAnalysisData } from '@/stores/asphalt/igg/igg.store';
import { RtcdData } from '@/stores/asphalt/rtcd/rtcd.store';
import { DduiData } from '@/stores/asphalt/ddui/ddui.store';
import { control, layout } from '@/components/config/theme/tokens';
import Header from '@/components/organisms/header';
import StateMessage from '@/components/molecules/feedback/state-message';
import DeleteMaterialModal from '../modals/deleteMaterialModal';

export { MaterialsError, MaterialsLoading } from './states';

const ESSAY_TYPES = ['FWD', 'IGG', 'RTCD', 'DDUI'];
const wideOnly = { display: { mobile: 'none', notebook: 'table-cell' } };
const actionStyles = {
  width: control.touch,
  height: control.touch,
  color: 'text.secondary',
  '& svg': { fontSize: '1.25rem' },
};

export type FilterTypes = 'name' | 'type' | 'mix' | 'stretch';
export type essayTypes = 'rtcd' | 'ddui' | 'fwd' | 'igg';

interface MaterialsTemplateProps {
  materials: any[] | undefined;
  fwdEssays?: FWDAnalysis[] | undefined;
  iggEssays?: IggAnalysisData[] | undefined;
  dduiEssays?: DduiData[] | undefined;
  rtcdEssays?: RtcdData[] | undefined;
  types: DropDownOption[];
  title: 'Amostras Cadastradas' | 'Materiais Cadastrados';
  path?: string;
  //Modal
  handleOpenModal: (row?: any) => void;
  deleteMaterial: (id: string, filter: FilterTypes, essayTypes?: essayTypes) => void;
  editMaterial: (materiaId: string) => void;
  modal: JSX.Element;
}

export interface DataToFilter {
  _id: string;
  name: string;
  type: string;
  createdAt: Date;
}

const MaterialsTemplate = ({
  materials,
  fwdEssays,
  iggEssays,
  rtcdEssays,
  dduiEssays,
  types,
  title,
  path,
  handleOpenModal,
  deleteMaterial,
  editMaterial,
  modal,
}: MaterialsTemplateProps) => {
  const app = useRouter().pathname.split('/')[1];

  const [page, setPage] = useState<number>(0);
  const rowsPerPage = 10;
  const [searchBy, setSearchBy] = useState<FilterTypes>('name');
  const [searchValue, setSearchValue] = useState<string>('');
  const [searchString, setSearchString] = useState<string>('');
  const [appliedSearch, setAppliedSearch] = useState<string>('');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [RowToDelete, setRowToDelete] = useState<DataToFilter>();

  const options = [
    { label: t('materials.template.name'), value: 'name' },
    { label: t('materials.template.type'), value: 'type' },
  ];

  // Adiciona apenas uma vez, se o path tiver "asphalt"
  const isAsphaltPath = path?.includes('asphalt');
  if (isAsphaltPath) {
    options.push(
      { label: t('materials.template.mix'), value: 'mix' },
      { label: t('materials.template.stretch'), value: 'stretch' }
    );
  }

  const translateType = (type: string) => {
    switch (type) {
      case 'inorganicSoil':
        return t('samples.inorganicSoil');
      case 'organicSoil':
        return t('samples.organicSoil');
      case 'cement':
        return t('concrete.materials.cement');
      case 'pavementLayer':
        return t('samples.pavementLayer');
      case 'coarseAggregate':
        return t('asphalt.materials.coarseAggregate');
      case 'fineAggregate':
        return t('asphalt.materials.fineAggregate');
      case 'asphaltBinder':
        return t('asphalt.materials.asphaltBinder');
      case 'CAP':
        return t('asphalt.materials.cap');
      case 'filler':
        return t('asphalt.materials.filler');
      case 'other':
        return t('asphalt.materials.other');
    }
  };

  const isSoils = app === 'soils';

  const handleSearchByChange = (value: FilterTypes) => {
    setSearchBy(value);
    setSearchValue('');
    clearSearch();
  };

  const clearSearch = () => {
    setSearchString('');
    setAppliedSearch('');
    setPage(0);
  };

  /** Materiais cadastrados, restritos ao tipo selecionado quando o filtro por tipo está ativo. */
  const filteredData = useMemo<DataToFilter[]>(
    () =>
      (Array.isArray(materials) ? materials : [])
        .map(({ _id, name, type, createdAt }) => ({
          _id,
          name,
          type,
          createdAt: createdAt instanceof Date ? createdAt : new Date(createdAt),
        }))
        .filter((material) => (searchValue ? material.type === searchValue : true)),
    [searchValue, materials]
  );

  /** Linhas da tabela: materiais e ensaios, conforme o critério de pesquisa. */
  const tableData = useMemo<any[]>(() => {
    const fwdData = (Array.isArray(fwdEssays) ? fwdEssays : []).map(({ _id, name, createdAt }) => ({
      _id,
      name,
      type: 'FWD',
      createdAt: new Date(createdAt),
    }));
    const iggData = (Array.isArray(iggEssays) ? iggEssays : []).map(({ _id, generalData }) => ({
      _id,
      name: generalData.name,
      type: 'IGG',
      createdAt: generalData.createdAt,
    }));
    const rtcdData = (rtcdEssays ?? []).map(({ _id, generalData, createdAt }) => ({
      _id,
      name: generalData.name,
      type: 'RTCD',
      createdAt,
    }));
    const dduiData = (dduiEssays ?? []).map(({ _id, generalData, createdAt }) => ({
      _id,
      name: generalData.name,
      type: 'DDUI',
      createdAt,
    }));

    if (searchBy === 'stretch') return [...fwdData, ...iggData];
    if (searchBy === 'mix') return [...rtcdData, ...dduiData];
    if (searchBy === 'type') return filteredData;

    return [...rtcdData, ...dduiData, ...fwdData, ...iggData, ...filteredData]
      .filter(({ name }) => !appliedSearch || name?.toLowerCase().includes(appliedSearch.toLowerCase()))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [searchBy, appliedSearch, rtcdEssays, dduiEssays, fwdEssays, iggEssays, filteredData]);

  const totalRecords = [materials, fwdEssays, iggEssays, rtcdEssays, dduiEssays].reduce(
    (total, list) => total + (Array.isArray(list) ? list.length : 0),
    0
  );
  const pageCount = Math.ceil(tableData.length / rowsPerPage);
  // Excluir o último item de uma página não pode deixar a tabela em uma página inexistente.
  const currentPage = Math.min(page, Math.max(pageCount - 1, 0));

  const isEssay = (type: string) => ESSAY_TYPES.includes(type);
  const typeLabel = (type: string) => (isEssay(type) ? type : translateType(type));

  /** Aplica o termo digitado. A comparação ignora maiúsculas e minúsculas. */
  const filterByString = () => {
    setAppliedSearch(searchString.trim());
    setPage(0);
  };

  const newRecordButton = (
    <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenModal()} sx={{ flexShrink: 0 }}>
      {isSoils ? t('materials.template.newSample') : t('materials.template.newMaterial')}
    </Button>
  );

  return (
    <>
      <DeleteMaterialModal
        isOpen={isDeleteModalOpen}
        deleteMaterial={deleteMaterial}
        setIsOpen={setIsDeleteModalOpen}
        rowToDelete={RowToDelete}
        tableData={tableData}
        searchBy={searchBy}
      />

      {/*Create and Edit Material Modal */}
      {modal}

      {/*Page */}
      <Box sx={{ width: '100%', maxWidth: `${layout.contentMaxWidth}px`, pb: 4 }}>
        <Header
          title={title}
          description={`${tableData.length} ${
            tableData.length === 1 ? t('materials.template.record') : t('materials.template.records')
          }`}
        >
          {newRecordButton}
        </Header>

        <Box sx={{ px: { mobile: 2, notebook: 4 } }}>
          <Box sx={{ display: 'flex', gap: 1.5, flexDirection: { mobile: 'column', notebook: 'row' }, mb: 2 }}>
            <DropDown
              label={t('materials.template.searchBy')}
              options={options}
              callback={handleSearchByChange}
              size="small"
              sx={{ width: { mobile: '100%', notebook: '180px' } }}
              value={options.find((option) => option.value === searchBy) || options[0]}
            />
            {searchBy === 'name' && (
              <Search
                sx={{ width: '100%', maxWidth: { notebook: '420px' } }}
                value={searchString}
                setValue={setSearchString}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') filterByString();
                }}
                handleSubmit={filterByString}
              />
            )}
            {searchBy === 'type' && (
              <DropDown
                sx={{ width: { mobile: '100%', notebook: '320px' } }}
                label={`${t('materials.template.dropDown.label')}${
                  isSoils ? t('materials.template.sample') : t('materials.template.material')
                }`}
                size="small"
                callback={(value: string) => {
                  setSearchValue(value);
                  setPage(0);
                }}
                options={types}
                value={{ label: searchValue, value: searchValue }}
              />
            )}
            {(appliedSearch || searchValue) && (
              <Button
                color="inherit"
                onClick={() => {
                  setSearchValue('');
                  clearSearch();
                }}
              >
                {t('materials.template.clear')}
              </Button>
            )}
          </Box>

          <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
            {tableData.length === 0 ? (
              totalRecords === 0 ? (
                <StateMessage
                  icon={<Inventory2Outlined />}
                  title={t('materials.template.empty.title')}
                  description={t('materials.template.empty.description')}
                />
              ) : (
                <StateMessage
                  icon={<SearchOff />}
                  title={t('materials.template.noResults.title')}
                  description={t('materials.template.noResults.description')}
                />
              )
            ) : (
              <TableContainer>
                <Table aria-label="materials table" data-testid="materials-table">
                  <TableHead>
                    <TableRow>
                      <TableCell>{t('materials.template.name')}</TableCell>
                      <TableCell sx={wideOnly}>{t('materials.template.typeColumn')}</TableCell>
                      <TableCell sx={wideOnly}>{t('materials.template.createdAt')}</TableCell>
                      <TableCell align="right">{t('materials.template.actions')}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {tableData.slice(currentPage * rowsPerPage, (currentPage + 1) * rowsPerPage).map((row) => (
                      <TableRow
                        hover
                        key={row._id}
                        data-row-id={row._id}
                        sx={{ '&:last-child td': { borderBottom: 0 } }}
                      >
                        <TableCell sx={{ fontWeight: 500, overflowWrap: 'anywhere' }}>
                          {row.name}
                          {/* No mobile, tipo e data ficam sob o nome em vez de ocupar colunas. */}
                          <Box
                            sx={{
                              display: { notebook: 'none' },
                              mt: '4px',
                              fontSize: '.8125rem',
                              fontWeight: 400,
                              color: 'text.secondary',
                            }}
                          >
                            {[typeLabel(row.type), formatDate(row.createdAt)].filter(Boolean).join(' · ')}
                          </Box>
                        </TableCell>
                        <TableCell sx={wideOnly}>
                          {typeLabel(row.type) && (
                            <Chip
                              size="small"
                              label={typeLabel(row.type)}
                              variant={isEssay(row.type) ? 'outlined' : 'filled'}
                            />
                          )}
                        </TableCell>
                        <TableCell sx={{ ...wideOnly, color: 'text.secondary', whiteSpace: 'nowrap' }}>
                          {formatDate(row.createdAt)}
                        </TableCell>
                        <TableCell align="right" sx={{ py: '6px', whiteSpace: 'nowrap', width: '1%' }}>
                          <Tooltip title={t('materials.template.visualize')}>
                            <IconButton
                              component={Link}
                              href={`/${path}/${row._id}`}
                              data-testid={`view-${row._id}`}
                              aria-label={`${t('materials.template.visualize')} ${row.name}`}
                              sx={actionStyles}
                            >
                              <VisibilityOutlined />
                            </IconButton>
                          </Tooltip>
                          <Tooltip
                            title={
                              isEssay(row.type) ? t('materials.template.notEditable') : t('materials.template.edit')
                            }
                          >
                            <span>
                              <IconButton
                                data-testid={`edit-${row._id}`}
                                aria-label={`${t('materials.template.edit')} ${row.name}`}
                                disabled={isEssay(row.type)}
                                onClick={() => editMaterial(row._id)}
                                sx={actionStyles}
                              >
                                <EditOutlined />
                              </IconButton>
                            </span>
                          </Tooltip>
                          <Tooltip title={t('materials.template.delete')}>
                            <IconButton
                              name="delete"
                              data-testid={`delete-${row._id}`}
                              aria-label={`${t('materials.template.delete')} ${row.name}`}
                              onClick={() => {
                                setRowToDelete(row);
                                setIsDeleteModalOpen(true);
                              }}
                              sx={{ ...actionStyles, ':hover': { color: 'error.main' } }}
                            >
                              <DeleteOutlined />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
            {pageCount > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', p: 1.5, borderTop: 1, borderColor: 'divider' }}>
                <Pagination
                  aria-label={t('materials.template.pagination')}
                  count={pageCount}
                  page={currentPage + 1}
                  onChange={(event, value) => setPage(value - 1)}
                />
              </Box>
            )}
          </Paper>
        </Box>
      </Box>
    </>
  );
};

export default MaterialsTemplate;
