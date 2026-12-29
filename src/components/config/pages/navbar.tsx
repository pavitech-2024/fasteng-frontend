import { Backdrop, Box, ButtonBase, Typography } from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { t } from 'i18next';
import {
  HomeIcon,
  AddIcon,
  SearchIcon,
  MaterialsIcon,
  EssayIcon,
  MarshallIcon,
  SuperpaveIcon,
  ReportIcon,
  StandartsIcon,
  LibraryIcon,
  AbcpIcon,
} from '@/assets';
import { useEffect, useState } from 'react';
import ReportError from '@/components/templates/modals/reportError';
import { layout } from '@/components/config/theme/tokens';

interface NavbarProps {
  open: boolean;
  app: string;
  onClose: () => void;
}

interface ItemProps {
  name: string;
  link: string;
  app: string;
  icon: JSX.Element;
  type: string;
  sub?: { name: string; link: string; icon: JSX.Element }[];
}

export default function Navbar({ open, app, onClose }: NavbarProps) {
  const Router = useRouter();
  const [openModal, setOpenModal] = useState(false);

  const IconStyle = { color: 'primaryTons.white', fontSize: '1.375rem' };

  const Items: ItemProps[] = [
    { name: t('navbar.home'), link: '/home', app: 'common', icon: <HomeIcon sx={IconStyle} />, type: 'single' },
    //asphalt
    {
      name: t('navbar.materials'),
      link: '/asphalt/materials',
      icon: <MaterialsIcon sx={IconStyle} />,
      app: 'asphalt',
      type: 'single',
    },
    {
      name: t('navbar.essays'),
      link: '/asphalt/essays',
      app: 'asphalt',
      icon: <EssayIcon sx={IconStyle} />,
      type: 'single',
    },
    {
      name: t('navbar.marshall'),
      link: '/asphalt/dosages/marshall/create',
      app: 'asphalt',
      icon: <MarshallIcon sx={IconStyle} />,
      type: 'double',
      sub: [
        { name: t('navbar.new'), link: '/asphalt/dosages/marshall/create', icon: <AddIcon sx={IconStyle} /> },
        { name: t('navbar.consult'), link: '/asphalt/dosages/marshall/consult', icon: <SearchIcon sx={IconStyle} /> },
      ],
    },
    {
      name: t('navbar.superpave'),
      link: '/asphalt/dosages/superpave/create',
      app: 'asphalt',
      icon: <SuperpaveIcon sx={IconStyle} />,
      type: 'double',
      sub: [
        { name: t('navbar.new'), link: '/asphalt/dosages/superpave/create', icon: <AddIcon sx={IconStyle} /> },
        { name: t('navbar.consult'), link: '/asphalt/dosages/superpave/consult', icon: <SearchIcon sx={IconStyle} /> },
      ],
    },
    {
      name: t('navbar.standards'),
      link: '/asphalt/standards',
      app: 'asphalt',
      icon: <StandartsIcon sx={IconStyle} />,
      type: 'single',
    },
    {
      name: t('navbar.library'),
      link: '/asphalt/library',
      app: 'asphalt',
      icon: <LibraryIcon sx={IconStyle} />,
      type: 'single',
    },
    //soils
    {
      name: t('navbar.samples'),
      link: '/soils/samples',
      app: 'soils',
      icon: <MaterialsIcon sx={IconStyle} />,
      type: 'single',
    },
    {
      name: t('navbar.essays'),
      link: '/soils/essays',
      app: 'soils',
      icon: <EssayIcon sx={IconStyle} />,
      type: 'single',
    },
    {
      name: t('navbar.standards'),
      link: '/soils/standards',
      app: 'soils',
      icon: <StandartsIcon sx={IconStyle} />,
      type: 'single',
    },
    {
      name: t('navbar.library'),
      link: '/soils/library',
      app: 'soils',
      icon: <LibraryIcon sx={IconStyle} />,
      type: 'single',
    },

    //concrete
    {
      name: t('navbar.materials'),
      link: '/concrete/materials',
      app: 'concrete',
      icon: <MaterialsIcon sx={IconStyle} />,
      type: 'single',
    },
    {
      name: t('navbar.essays'),
      link: '/concrete/essays',
      app: 'concrete',
      icon: <EssayIcon sx={IconStyle} />,
      type: 'single',
    },
    {
      name: t('navbar.abcp'),
      link: '/concrete/dosages/abcp',
      app: 'concrete',
      icon: <AbcpIcon sx={IconStyle} width={'28px'} />,
      type: 'double',
      sub: [
        { name: t('navbar.new'), link: '/concrete/dosages/abcp', icon: <AddIcon sx={IconStyle} /> },
        { name: t('navbar.consult'), link: '/concrete/dosages/consult', icon: <SearchIcon sx={IconStyle} /> },
      ],
    },
    {
      name: t('navbar.standards'),
      link: '/concrete/standards',
      app: 'concrete',
      icon: <StandartsIcon sx={IconStyle} />,
      type: 'single',
    },
    {
      name: t('navbar.library'),
      link: '/concrete/library',
      app: 'concrete',
      icon: <LibraryIcon sx={IconStyle} />,
      type: 'single',
    },
  ].filter((item) => item.app === Router.pathname.split('/')[1] || item.app === 'common');

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open, onClose]);

  const isCurrent = (link: string) => Router.pathname === link || Router.pathname.startsWith(`${link}/`);

  const expandedStyles = {
    width: `${layout.navbarExpandedWidth}px`,
    '& .navbar-sub': { display: 'block' },
  };

  const itemStyles = (current: boolean) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
    height: '44px',
    borderRadius: 1,
    color: 'primaryTons.white',
    textDecoration: 'none',
    overflow: 'hidden',
    bgcolor: current ? 'primaryTons.lightGray' : 'transparent',
    boxShadow: current ? (theme) => `inset 3px 0 0 ${theme.palette.primary.main}` : 'none',
    ':hover': { bgcolor: 'primaryTons.lightGray' },
    '&:focus-visible, &.Mui-focusVisible': {
      outline: '2px solid',
      outlineColor: 'primary.main',
      outlineOffset: '-2px',
    },
  });

  const renderContent = (name: string, icon: JSX.Element, current: boolean) => (
    <>
      <Box sx={{ width: '40px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {icon}
      </Box>
      <Typography
        component="span"
        sx={{ pl: 1, fontSize: '.875rem', fontWeight: current ? 700 : 400, whiteSpace: 'nowrap' }}
      >
        {name}
      </Typography>
    </>
  );

  return (
    <>
      <Backdrop
        open={open}
        onClick={onClose}
        sx={{ display: { notebook: 'none' }, zIndex: (theme) => theme.zIndex.appBar - 2 }}
      />
      <Box
        sx={{
          position: 'fixed',
          top: `${layout.topbarHeight}px`,
          bottom: 0,
          left: 0,
          zIndex: (theme) => theme.zIndex.appBar - 1,
          display: { mobile: open ? 'flex' : 'none', notebook: 'flex' },
          flexDirection: 'column',
          gap: '4px',
          p: 1,
          width: `${layout.navbarWidth}px`,
          bgcolor: 'primaryTons.mainGray',
          overflowX: 'hidden',
          overflowY: 'auto',
          scrollbarWidth: 'none',
          transition: 'width 0.2s ease',
          '& .navbar-sub': { display: 'none' },
          ...(open && expandedStyles),
          // O menu recolhido também se expande ao receber foco, para funcionar sem mouse.
          '&:hover, &:focus-within': expandedStyles,
        }}
        id="navbar"
        component="nav"
        aria-label={t('navbar.label')}
      >
        {Items.filter((item) => item.app === 'common' || item.app === app).map((item) => {
          const current = item.sub ? item.sub.some((subItem) => isCurrent(subItem.link)) : isCurrent(item.link);

          return (
            <Box key={item.name} sx={{ flexShrink: 0 }}>
              <Box
                component={Link}
                href={item.link}
                aria-current={current && !item.sub ? 'page' : undefined}
                sx={itemStyles(current)}
              >
                {renderContent(item.name, item.icon, current)}
              </Box>
              {item.sub && (
                <Box className="navbar-sub" sx={{ pl: 3, pt: '4px' }}>
                  {item.sub.map((subItem) => {
                    const subCurrent = isCurrent(subItem.link);

                    return (
                      <Box
                        key={subItem.name}
                        component={Link}
                        href={subItem.link}
                        aria-current={subCurrent ? 'page' : undefined}
                        sx={{ ...itemStyles(false), height: '40px' }}
                      >
                        {renderContent(subItem.name, subItem.icon, subCurrent)}
                      </Box>
                    );
                  })}
                </Box>
              )}
            </Box>
          );
        })}

        <ButtonBase onClick={() => setOpenModal(true)} sx={{ ...itemStyles(false), flexShrink: 0, mt: 'auto' }}>
          {renderContent(t('navbar.report'), <ReportIcon sx={IconStyle} />, false)}
        </ButtonBase>
      </Box>

      <ReportError openModalProp={openModal} onClose={() => setOpenModal(false)} />
    </>
  );
}
