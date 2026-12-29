import { NextPage } from 'next';
import MaterialsTemplate, { MaterialsError, MaterialsLoading } from '@/components/templates/materials';
import { SoilSample } from '@/interfaces/soils';
import { DropDownOption } from '@/components/atoms/inputs/dropDown';
import { useEffect, useState } from 'react';
import samplesService from '@/services/soils/soils-samples.service';
import useAuth from '@/contexts/auth';
import CreateEditSoilSampleModal from '@/components/templates/modals/createEditSoilSample';
import { t } from 'i18next';
import { PageGenericContainer as Container } from '@/components/organisms/pageContainer';

const Samples: NextPage = () => {
  const types: DropDownOption[] = [
    { label: t('samples.all'), value: '' },
    { label: t('samples.inorganicSoil'), value: 'inorganicSoil' },
    { label: t('samples.organicSoil'), value: 'organicSoil' },
    { label: t('samples.pavementLayer'), value: 'pavementLayer' },
  ];

  const [openModal, setOpenModal] = useState(false);
  const handleOpenModal = () => setOpenModal(true);
  const [sampleToEdit, setSampleToEdit] = useState<SoilSample>();
  const [isEdit, setIsEdit] = useState<boolean>(false);

  const { user } = useAuth();
  const [samples, setSamples] = useState<SoilSample[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    samplesService
      .getSamplesByUserId(user._id)
      .then((response) => {
        setSamples(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load samples:', error);
        setError(true);
        setLoading(false);
      });
  }, [user]);

  const handleDeleteSample = async (id: string) => {
    try {
      await samplesService.deleteSample(id);
      // deleta a amostra do estado
      const updatedSamples = samples.filter((sample) => sample._id !== id);
      setSamples(updatedSamples);
    } catch (error) {
      console.error('Failed to delete sample:', error);
      throw error;
    }
  };

  const addNewSample = () => {
    setError(false);
    setLoading(true);
    samplesService
      .getSamplesByUserId(user._id)
      .then((response) => {
        setSamples(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load samples:', error);
        setError(true);
        setLoading(false);
      });
  };

  const handleEditSample = async (sampleId: string) => {
    try {
      const selectedSampleToEdit = samples.find((sample) => sample._id === sampleId);
      setSampleToEdit(selectedSampleToEdit);
      setIsEdit(true);
      setOpenModal(true);
    } catch (error) {
      console.error('Failed to get the selected sample to edit:', error);
    }
  };

  return (
    <Container>
      {loading ? (
        <MaterialsLoading />
      ) : error ? (
        <MaterialsError onRetry={addNewSample} />
      ) : (
        <MaterialsTemplate
          materials={samples}
          types={types}
          title={t('samples.title')}
          path="soils/samples/sample"
          handleOpenModal={handleOpenModal}
          deleteMaterial={handleDeleteSample}
          editMaterial={handleEditSample}
          modal={
            <CreateEditSoilSampleModal
              openModal={openModal}
              handleCloseModal={() => {
                setOpenModal(false);
                setIsEdit(false);
                setSampleToEdit(undefined);
              }}
              updateSamples={addNewSample}
              samples={samples}
              sampleToEdit={sampleToEdit ? sampleToEdit : undefined}
              isEdit={isEdit}
            />
          }
        />
      )}
    </Container>
  );
};

export default Samples;
