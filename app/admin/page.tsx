import { ROUTES } from '@/constants';
import { prisma } from '@/lib/prisma';
import { stripe } from '@/lib/stripe';
import { Box, Container, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { BiSolidDiscount } from 'react-icons/bi';
import { FaUsers } from 'react-icons/fa';
import { FaBoxesStacked } from 'react-icons/fa6';
import { MdOutlineProductionQuantityLimits } from 'react-icons/md';
import { TbMoneybag } from 'react-icons/tb';
import DashboardOption from './DashboardOption';

export const dynamic = 'force-dynamic';

const DashboardPage = async () => {
  const orderCount = await prisma.order.count();
  const userCount = await prisma.user.count();
  const productCount = await prisma.book.count();
  const discountedProductCount = await prisma.book.count({
    where: { discount: { gt: 0 } },
  });

  const balance = await stripe.balance.retrieve();
  const balanceAmount = balance.available[0]?.amount / 100 || 0;

  return (
    <Box minH="calc(100vh - 128px)" py={{ base: 6, md: 10 }}>
      <Container maxW="7xl">
        <Stack gap={4} my={4} mb={{ base: 8, md: 10 }}>
          <Heading textAlign="center" fontFamily="inherit" fontSize={{ base: '3xl', md: '4xl' }}>
            Admin Dashboard
          </Heading>
          <Text textAlign="center" color="fg.muted">
            Keep an eye on your store&apos;s performance, catalogue, and customers from one place.
          </Text>
        </Stack>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap={4} mb={4}>
          <DashboardOption
            title="Your balance $"
            value={balanceAmount.toString()}
            link={ROUTES.admin.balance}
            color="purple"
            Icon={TbMoneybag}
          />
          <DashboardOption
            title="Manage discounted products"
            value={discountedProductCount.toString()}
            link={ROUTES.admin.discountedProducts}
            color="red"
            Icon={BiSolidDiscount}
          />
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={4}>
          <DashboardOption
            title="Users"
            value={userCount.toString()}
            link={ROUTES.admin.users}
            color="blue"
            Icon={FaUsers}
          />
          <DashboardOption
            title="Orders"
            value={orderCount.toString()}
            link={ROUTES.admin.orders}
            color="green"
            Icon={MdOutlineProductionQuantityLimits}
          />
          <DashboardOption
            title="Products"
            value={productCount.toString()}
            link={ROUTES.admin.products}
            color="yellow"
            Icon={FaBoxesStacked}
          />
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default DashboardPage;
