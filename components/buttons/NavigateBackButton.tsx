'use client';

import { IconButton } from '@chakra-ui/react';
import { usePathname, useRouter } from 'next/navigation';
import { IoArrowBack } from 'react-icons/io5';

const NavigateBackButton = () => {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/home' || pathname === '/') return null;

  return (
    <IconButton
      position="absolute"
      top={{ base: '110px', md: '100px' }}
      left={{ base: '2', md: '6' }}
      size={{ base: 'md', md: 'lg' }}
      aria-label="Navigate back"
      onClick={() => router.back()}
      display="flex"
      alignItems="center"
      justifyContent="center"
      bg="bg.subtle"
      borderRadius="full"
      color="fg.muted"
      outline="1px solid gray"
      shadow="md"
      opacity="0.4"
      _hover={{ opacity: '1', color: 'orange.fg', bg: 'bg.subtle' }}
    >
      <IoArrowBack opacity="inerit" />
    </IconButton>
  );
};

export default NavigateBackButton;
