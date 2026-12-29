import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import MenuIcon from '@mui/icons-material/Menu';
import { layout } from '@/components/config/theme/tokens';
import Image from 'next/image';
import useAuth from '@/contexts/auth';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
  ButtonBase,
  Menu,
  MenuItem,
  ListItemIcon,
  Divider,
} from '@mui/material';
import { LogoIcon, SettingsIcon, LogoutIcon } from '@/assets/';
import Languages from '../../molecules/buttons/languages';
import { t } from 'i18next';

interface TopbarProps {
  hasSidebar: boolean;
  openSidebar: boolean;
  setOpenSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}

const Topbar = ({ hasSidebar, openSidebar, setOpenSidebar }: TopbarProps) => {
  const { user, logout } = useAuth();
  const Router = useRouter();

  const pathname = Router.pathname.toUpperCase().split('/');
  pathname.length > 3 && pathname.splice(2, 1);

  const PageTitle = (pathname.length > 2 ? pathname[2] : pathname[1]).toLowerCase();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openMenu = Boolean(anchorEl);

  return (
    <>
      <Head>
        <title>FastEng - {t(`topbar.${PageTitle}`)}</title>
      </Head>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{ bgcolor: 'primaryTons.darkGray', color: 'primaryTons.white', height: `${layout.topbarHeight}px` }}
      >
        <Toolbar
          disableGutters
          sx={{
            height: '100%',
            minHeight: '0 !important',
            display: 'flex',
            justifyContent: 'space-between',
            gap: 2,
            pl: 1,
            pr: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
            {hasSidebar && (
              <IconButton
                color="inherit"
                aria-label={t('navbar.toggle')}
                aria-controls="navbar"
                aria-expanded={openSidebar}
                onClick={() => setOpenSidebar((open) => !open)}
              >
                <MenuIcon />
              </IconButton>
            )}
            <Link href="/home" style={{ display: 'flex', padding: '8px' }}>
              <Image alt={t('navbar.home')} src={LogoIcon} height={24} />
            </Link>
            <Typography
              component={Link}
              href={`/${pathname[1].toLowerCase()}`}
              noWrap
              sx={{ color: 'inherit', fontWeight: 500, fontSize: '1rem', py: 1 }}
            >
              {t(`topbar.${pathname[1].toLowerCase()}`)}
            </Typography>
            {pathname.length > 2 && (
              <Typography
                noWrap
                sx={{
                  display: { mobile: 'none', notebook: 'block' },
                  fontSize: '.875rem',
                  opacity: 0.8,
                  '&::before': { content: '"/"', mr: 1, opacity: 0.6 },
                }}
              >
                {t(`topbar.${pathname[2].toLowerCase()}`)}
              </Typography>
            )}
          </Box>
          <ButtonBase
            aria-label={t('navbar.userMenu')}
            aria-haspopup="menu"
            aria-expanded={openMenu}
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{ gap: 1.5, p: '4px', borderRadius: 1, ':hover': { bgcolor: 'primaryTons.lightGray' } }}
          >
            <Typography
              component="span"
              sx={{ display: { mobile: 'none', notebook: 'block' }, fontSize: '.875rem', pl: 1 }}
            >
              {user?.name}
            </Typography>
            <Avatar alt="" src={user?.photo} sx={{ height: 32, width: 32 }} />
          </ButtonBase>
          <Menu
            PaperProps={{
              sx: {
                width: '16rem',
                maxWidth: '90vw',
              },
            }}
            anchorEl={anchorEl}
            open={openMenu}
            onClose={() => setAnchorEl(null)}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'center',
            }}
          >
            <MenuItem disableRipple sx={{ minHeight: '44px' }}>
              <Languages />
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={() => {
                Router.push('/settings');
                setAnchorEl(null);
              }}
            >
              <ListItemIcon>
                <SettingsIcon fontSize="small" />
              </ListItemIcon>
              {t('settings')}
            </MenuItem>
            <MenuItem onClick={() => logout()}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              {t('logout')}
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>
    </>
  );
};

export default Topbar;
