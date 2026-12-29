import { Box, Typography } from '@mui/material';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface HeaderProps {
  title: string;
  subTitle?: string;
  description?: string;
  link?: string;
  icon?: JSX.Element;
  image?: StaticImageData;
  children?: React.ReactNode | JSX.Element;
}

export const Header = ({ title, subTitle, description, link, icon, image, children }: HeaderProps) => {
  const { pathname } = useRouter();
  const isSuperpavePage = pathname.includes('superpave');

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        alignItems: { mobile: 'stretch', notebook: 'center' },
        justifyContent: 'space-between',
        gap: 2,
        px: { mobile: 2, notebook: 4 },
        py: 3,
        flexDirection: { notebook: 'row', mobile: 'column' },
      }}
    >
      {!isSuperpavePage && (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, minWidth: { notebook: 'min(100%, 200px)' } }}>
          {image && <Image alt="" src={image} width={64} height={64} />}
          {icon}
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h1" sx={{ overflowWrap: 'break-word' }}>
              {title}
            </Typography>
            {subTitle && (
              <Typography sx={{ fontSize: '.875rem', fontWeight: 500, color: 'primary.dark', mt: '4px' }}>
                {link ? (
                  <Box
                    component={Link}
                    href={link}
                    target="standard"
                    download={link}
                    sx={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                  >
                    {subTitle}
                  </Box>
                ) : (
                  subTitle
                )}
              </Typography>
            )}
            {description && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: '4px' }}>
                {description}
              </Typography>
            )}
          </Box>
        </Box>
      )}

      {children}
    </Box>
  );
};

export default Header;
