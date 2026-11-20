import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/betterauth/server";
import {
  Box,
  Container,
  EmptyState,
  Heading,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants";
import DiscountBookCard from "./DiscountBookCard";

const DiscountPage = async () => {
  const session = await getSession();

  if (!session) {
    redirect(ROUTES.login);
  }

  const discounts = await prisma.discount.findMany({
    include: { book: true },
    orderBy: { discountPercentage: "desc" },
  });

  return (
    <Box bg="bg.subtle" minH="calc(100vh - 8rem)" py={{ base: 8, md: 12 }}>
      <Container maxW="7xl">
        <Box mb={{ base: 8, md: 10 }} textAlign="center">
          <Text
            color="orange.600"
            fontSize="sm"
            fontWeight="bold"
            letterSpacing="0.14em"
            textTransform="uppercase"
          >
            Limited-time savings
          </Text>
          <Heading
            as="h1"
            fontFamily="inherit"
            fontSize={{ base: "3xl", md: "5xl" }}
            mt={2}
          >
            Books on sale
          </Heading>
          <Text color="fg.muted" maxW="2xl" mx="auto" mt={3}>
            Discover your next favorite read at a price you&apos;ll love.
          </Text>
        </Box>

        {discounts.length === 0 ? (
          <EmptyState.Root minH="16rem" bg="bg" borderWidth="1px">
            <EmptyState.Content>
              <EmptyState.Indicator />
              <EmptyState.Title>No books on sale right now</EmptyState.Title>
              <EmptyState.Description>
                Check back soon for fresh discounts and special offers.
              </EmptyState.Description>
            </EmptyState.Content>
          </EmptyState.Root>
        ) : (
          <SimpleGrid
            columns={{ base: 1, sm: 2, md: 3, lg: 4 }}
            gap={{ base: 4, md: 6 }}
          >
            {discounts.map(({ id, book, discountPercentage }) => (
              <DiscountBookCard
                key={id}
                book={book}
                discountPercentage={discountPercentage}
              />
            ))}
          </SimpleGrid>
        )}
      </Container>
    </Box>
  );
};

export default DiscountPage;
