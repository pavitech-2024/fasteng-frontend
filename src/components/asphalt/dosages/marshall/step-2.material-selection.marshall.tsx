import Loading from '@/components/molecules/loading';
import { EssayPageProps } from '@/components/templates/essay';
import useAuth from '@/contexts/auth';
import { AsphaltMaterial } from '@/interfaces/asphalt';
import materialsService from '@/services/asphalt/asphalt-materials.service';
import Marshall_SERVICE from '@/services/asphalt/dosages/marshall/marshall.service';
import useMarshallStore from '@/stores/asphalt/marshall/marshall.store';
import { Alert, Box, Button } from '@mui/material';
import { GridColDef } from '@mui/x-data-grid';
import { t } from 'i18next';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { AGGREGATE_TYPES, BINDER_TYPES, EssaysByMaterial, getEssayStatus } from './required-essays';
import MaterialSelectionTable from './tables/step-2-table';

// O backend recusa mais de 5 chamadas por minuto na mesma rota, então os
// materiais são consultados em lotes, e não um a um.
const MATERIALS_PER_REQUEST = 50;
const RATE_LIMIT_WAIT_MS = 61_000;
const MAX_RATE_LIMIT_RETRIES = 3;

const isRateLimitError = (error: any): boolean => error?.response?.status === 429;

/** Código HTTP quando o servidor respondeu; senão, o código da falha de rede. */
const getErrorCode = (error: any): string => String(error?.response?.status ?? error?.code ?? 'desconhecido');

/**
 * Ids que não voltarem na resposta ficam como `null` (não verificado).
 * Erros são repassados, para quem chamou decidir se espera e repete.
 */
const fetchEssays = async (ids: string[]): Promise<EssaysByMaterial> => {
  const result: EssaysByMaterial = Object.fromEntries(ids.map((id) => [id, null]));

  const { data } = await materialsService.getMaterials(ids);

  // `essays[i]` traz os ensaios de `materials[i]`.
  data.materials.forEach(({ _id }, index: number) => {
    const essays = data.essays[index];
    if (Array.isArray(essays)) result[_id] = essays.map(({ essayName }) => essayName).filter(Boolean);
  });

  return result;
};

const isAsphaltMaterial = (obj: any): boolean =>
  Boolean(obj && typeof obj === 'object' && obj._id && obj.name && obj.type && obj.userId);

/** A resposta do endpoint varia de formato; aqui ela é normalizada num array. */
const extractMaterials = (response: any): AsphaltMaterial[] => {
  if (Array.isArray(response)) {
    if (response.length === 0) return [];
    if (isAsphaltMaterial(response[0])) return response as AsphaltMaterial[];

    const nested = Object.values(response[0] ?? {}).find(
      (value) => Array.isArray(value) && value.length > 0 && isAsphaltMaterial(value[0])
    );

    return (nested as AsphaltMaterial[]) ?? [];
  }

  if (response && typeof response === 'object') {
    if (isAsphaltMaterial(response)) return [response as AsphaltMaterial];

    const nested = Object.values(response).find(
      (value) => Array.isArray(value) && value.length > 0 && isAsphaltMaterial(value[0])
    );

    return (nested as AsphaltMaterial[]) ?? [];
  }

  return [];
};

const Marshall_Step2_MaterialSelection = ({
  nextDisabled,
  setNextDisabled,
  marshall,
}: EssayPageProps & { marshall: Marshall_SERVICE }) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [materials, setMaterials] = useState<AsphaltMaterial[]>([]);
  const [essaysByMaterial, setEssaysByMaterial] = useState<EssaysByMaterial>({});
  const [retryCount, setRetryCount] = useState(0);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const { materialSelectionData } = useMarshallStore();
  const { user } = useAuth();

  // StrictMode monta o componente duas vezes em dev: sem a trava, a lista de
  // materiais era buscada duas vezes a cada abertura.
  const materialsFetched = useRef(false);

  useEffect(() => {
    if (materialsFetched.current) return;
    materialsFetched.current = true;

    toast.promise(
      async () => {
        try {
          const response = await marshall.getmaterialsByUserId(user._id);
          setMaterials(extractMaterials(response));
        } catch (error) {
          console.error('Erro ao buscar materiais:', error);
          setMaterials([]);
          throw error;
        } finally {
          setLoading(false);
        }
      },
      {
        pending: t('loading.materials.pending'),
        success: t('loading.materials.success'),
        error: t('loading.materials.error'),
      }
    );
    // marshall fora das deps de propósito: se o pai recria a instância a cada
    // render, a dependência sozinha já reinicia a busca em loop.
  }, [user._id]);

  /**
   * Identidade da lista como string. Depender de `materials` (um array novo a
   * cada render) fazia o efeito rodar sem parar: cada busca chamava setState,
   * o setState re-renderizava, e o array virava outra referência — N
   * requisições por ciclo, sem fim.
   */
  const materialIds = useMemo(() => materials.map(({ _id }) => _id).join(','), [materials]);

  useEffect(() => {
    if (!materialIds) return;

    let isActive = true;
    const timers: ReturnType<typeof setTimeout>[] = [];
    // Ao tentar de novo, só consulta o que ainda não foi verificado.
    const ids = materialIds.split(',').filter((id) => !essaysByMaterial[id]);
    const setChecked = (essays: EssaysByMaterial) => setEssaysByMaterial((prev) => ({ ...prev, ...essays }));

    const check = async (batch: string[], retriesLeft: number) => {
      try {
        const essays = await fetchEssays(batch);
        if (!isActive) return;
        setIsRateLimited(false);
        setChecked(essays);
      } catch (error) {
        if (!isActive) return;
        if (!isRateLimitError(error) || retriesLeft === 0) {
          console.warn('Não foi possível carregar os ensaios dos materiais:', error);
          setErrorCode(getErrorCode(error));
          setIsRateLimited(false);
          setChecked(Object.fromEntries(batch.map((id) => [id, null])));
          return;
        }
        setIsRateLimited(true);
        timers.push(setTimeout(() => check(batch, retriesLeft - 1), RATE_LIMIT_WAIT_MS));
      }
    };

    setErrorCode(null);
    setEssaysByMaterial((prev) => Object.fromEntries(Object.entries(prev).filter(([, essays]) => essays)));
    for (let i = 0; i < ids.length; i += MATERIALS_PER_REQUEST) {
      check(ids.slice(i, i + MATERIALS_PER_REQUEST), MAX_RATE_LIMIT_RETRIES);
    }

    return () => {
      isActive = false;
      timers.forEach(clearTimeout);
    };
  }, [materialIds, retryCount]);

  const hasFailedChecks = Object.values(essaysByMaterial).includes(null);

  const rowsOf = (types: string[]) =>
    materials
      .filter(({ type }) => types.includes(type))
      .map(({ _id, name, type }) => ({ _id, name, type, ...getEssayStatus({ _id, type }, essaysByMaterial) }));

  const aggregateRows = useMemo(() => rowsOf(AGGREGATE_TYPES), [materials, essaysByMaterial]);
  const binderRows = useMemo(() => rowsOf(BINDER_TYPES), [materials, essaysByMaterial]);

  const columns: GridColDef[] = [
    { field: 'name', headerName: t('name'), valueFormatter: ({ value }) => `${value}` },
    { field: 'type', headerName: t('type'), valueFormatter: ({ value }) => t(`asphalt.materials.${value}`) },
  ];

  useEffect(() => {
    if (
      materialSelectionData.binder &&
      materialSelectionData.aggregates &&
      materialSelectionData.aggregates.length > 0 &&
      nextDisabled
    ) {
      setNextDisabled(false);
    }
  }, [materialSelectionData, nextDisabled, setNextDisabled]);

  if (loading) return <Loading />;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {isRateLimited && (
        <Alert severity="info">
          O servidor limitou as consultas por alguns instantes. Os ensaios serão verificados de novo em cerca de 1
          minuto.
        </Alert>
      )}

      {hasFailedChecks && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => setRetryCount((count) => count + 1)}>
              Tentar novamente
            </Button>
          }
        >
          Não foi possível verificar os ensaios de alguns materiais.{errorCode && ` (erro ${errorCode})`}
        </Alert>
      )}

      <MaterialSelectionTable rows={aggregateRows} columns={columns} header={t('asphalt.materials.aggregates')} />

      <MaterialSelectionTable rows={binderRows} columns={columns} header={t('asphalt.materials.binders')} />
    </Box>
  );
};

export default Marshall_Step2_MaterialSelection;
