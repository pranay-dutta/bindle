import {
  Badge,
  Box,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import Link from "next/link";
import { FaUsers } from "react-icons/fa";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { FaBoxesStacked } from "react-icons/fa6";
import { IconType } from "react-icons/lib";
import { prisma } from "@/lib/prisma";
import { BiSolidDiscount } from "react-icons/bi";
import { TbMoneybag } from "react-icons/tb";
import { stripe } from "@/lib/stripe";
import { FiArrowUpRight } from "react-icons/fi";
import { ROUTES } from "@/constants";

export const dynamic = "force-dynamic";

const DashboardPage = async () => {
  const orderCount = await prisma.order.count();
  const userCount = await prisma.user.count();
  const productCount = await prisma.book.count();
  const discountedProductCount = await prisma.book.count({
    where: {
      discount: {
        gt: 0,
      },
    },
  });

  const balance = await stripe.balance.retrieve();
  const balanceAmount = balance.available[0]?.amount / 100 || 0;

  return (
    <Box bg="orange.subtle/30" minH="calc(100vh - 128px)" py={{ base: 6, md: 10 }}>
      <Container maxW="7xl">
        <Stack gap={2} mb={{ base: 8, md: 10 }}>
          <Badge
            alignSelf="flex-start"
            colorPalette="orange"
            variant="subtle"
            rounded="full"
            px={3}
            py={1}
            fontSize="xs"
            letterSpacing="0.08em"
            textTransform="uppercase"
          >
            Bindle admin
          </Badge>
          <Heading
            fontFamily="inherit"
            fontSize={{ base: "3xl", md: "4xl" }}
            letterSpacing="-0.02em"
          >
            Good morning, let&apos;s make books happen.
          </Heading>
          <Text color="fg.muted" maxW="2xl">
            Keep an eye on your store&apos;s performance, catalogue, and
            customers from one place.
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

interface DashboardOptionProps {
  title: string;
  value: string;
  link: string;
  color: string;
  Icon: IconType;
}

const DashboardOption = ({
  title,
  value,
  link,
  color,
  Icon,
}: DashboardOptionProps) => {
  return (
    <Link href={link}>
      <Stack
        minH={{ base: "180px", md: "205px" }}
        justify="space-between"
        gap={6}
        p={{ base: 5, md: 6 }}
        className="group"
        rounded="2xl"
        bg="bg.panel"
        borderWidth="1px"
        borderColor="orange.subtle"
        boxShadow="0 8px 30px rgba(124, 45, 18, 0.06)"
        transition="all 0.2s ease"
        _hover={{
          transform: "translateY(-4px)",
          borderColor: `${color}.emphasized`,
          boxShadow: "0 14px 34px rgba(124, 45, 18, 0.12)",
        }}
      >
        <HStack justify="space-between" align="start">
          <Stack gap={1}>
            <Text color="fg.muted" fontSize="sm" fontWeight="semibold">
              {title}
            </Text>
            <Heading
              fontSize={{ base: "3xl", md: "4xl" }}
              letterSpacing="-0.03em"
            >
              {value}
            </Heading>
          </Stack>
          <Box
            p={3}
            rounded="xl"
            bg={`${color}.subtle`}
            color={`${color}.fg`}
            fontSize="2xl"
          >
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
