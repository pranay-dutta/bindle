import {
  Box,
  Container,
  Grid,
  Heading,
  HStack,
  Separator,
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

const DashboardPage = async () => {
  const orderCount = await prisma.order.count();
  const userCount = await prisma.user.count();
  const productCount = await prisma.book.count();
  const discountedProductCount = await prisma.discount.count();

  const balance = await stripe.balance.retrieve();
  const balanceAmount = balance.available[0]?.amount / 100 || 0;

  return (
    <Container>
      <Heading fontFamily="inherit" my={6} fontSize="2xl">
        Dashboard
      </Heading>
      <Grid templateColumns="repeat(2, 1fr)" gap={2}>
        <DashboardOption
          title="Your balance $"
          value={balanceAmount.toString()}
          link="/admin/balance"
          hoverColor="purple"
          Icon={TbMoneybag}
        />
        <DashboardOption
          title="Manage discounted products"
          value={discountedProductCount.toString()}
          link="/admin/discounted-products"
          hoverColor="red"
          Icon={BiSolidDiscount}
        />
      </Grid>

      <Separator my={6} />
      <Grid
        templateColumns="repeat(3, 1fr)"
        templateRows="repeat(1, 1fr)"
        gap={2}
      >
        <DashboardOption
          title="Users"
          value={userCount.toString()}
          link="/admin/users"
          hoverColor="blue"
          Icon={FaUsers}
        />
        <DashboardOption
          title="Orders"
          value={orderCount.toString()}
          link="/admin/orders"
          hoverColor="green"
          Icon={MdOutlineProductionQuantityLimits}
        />
        <DashboardOption
          title="Products"
          value={productCount.toString()}
          link="/admin/products"
          hoverColor="yellow"
          Icon={FaBoxesStacked}
        />
      </Grid>
    </Container>
  );
};

export default DashboardPage;

interface DashboardOptionProps {
  title: string;
  value: string;
  link: string;
  hoverColor: string;
  Icon: IconType;
}

const DashboardOption = ({
  title,
  value,
  link,
  hoverColor,
  Icon,
}: DashboardOptionProps) => {
  return (
    <Stack
      py={4}
      shadow="xs"
      rounded="md"
      fontWeight="medium"
      borderWidth="1px"
      justifyContent="space-between"
      _hover={{
        bgGradient: "to-br",
        gradientFrom: `${hoverColor}.200/50`,
        gradientTo: `${hoverColor}.50/20`,
        color: `${hoverColor}.600`,
        borderColor: `${hoverColor}.100`,
      }}
    >
      <HStack justifyContent="space-between">
        <Box>
          <Text color="gray.500" px={4} fontSize="xl" fontWeight="semibold">
            {title}
          </Text>
        </Box>
        <Box p={2} mr={4} fontSize="2xl" color={`${hoverColor}.500`}>
          <Icon size="30" />
        </Box>
      </HStack>
      <Heading px={4}>{value}</Heading>
      <Separator />
      <Link href={link}>
        <Text
          fontSize="sm"
          color="gray.400"
          _hover={{ color: `${hoverColor}.600` }}
          px={4}
        >
          View all
        </Text>
      </Link>
    </Stack>
  );
};
