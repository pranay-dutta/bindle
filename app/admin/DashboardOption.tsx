import { IconType } from 'react-icons/lib';
import Link from 'next/link';
import { Box, Heading, HStack, Stack, Text } from '@chakra-ui/react';
import { FiArrowUpRight } from 'react-icons/fi';

interface DashboardOptionProps {
  title: string;
  value: string;
  link: string;
  color: string;
  Icon: IconType;
}
const DashboardOption = ({ title, value, link, color, Icon }: DashboardOptionProps) => {
  return (
    <Link href={link}>
      <Stack
        minH={{ base: '180px', md: '205px' }}
        justify="space-between"
        gap={6}
        p={{ base: 5, md: 6 }}
        className="group"
        rounded="2xl"
        bg="bg.panel"
        borderWidth="1px"
        boxShadow="0 8px 30px rgba(124, 45, 18, 0.06)"
        transition="all 0.2s ease"
        _hover={{
          transform: 'translateY(-4px)',
          borderColor: `${color}.emphasized`,
          boxShadow: '0 14px 34px rgba(124, 45, 18, 0.12)',
        }}
      >
        <HStack justify="space-between" align="start">
          <Stack gap={1}>
            <Text color="fg.muted" fontSize="sm" fontWeight="semibold">
              {title}
            </Text>
            <Heading fontSize={{ base: '3xl', md: '4xl' }} letterSpacing="-0.03em">
              {value}
            </Heading>
          </Stack>
          <Box p={3} rounded="xl" bg={`${color}.subtle`} color={`${color}.fg`} fontSize="2xl">
            <Icon size="26" />
          </Box>
        </HStack>
        <HStack
          justify="space-between"
          color="fg.muted"
          fontSize="sm"
          fontWeight="semibold"
          transition="color 0.2s ease"
          _groupHover={{ color: `${color}.fg` }}
        >
          <Text>View details</Text>
          <FiArrowUpRight />
        </HStack>
      </Stack>
    </Link>
  );
};

export default DashboardOption;
