import { prisma } from "@/lib/prisma";
import { Box, Container, EmptyState, Heading, Text } from "@chakra-ui/react";
import {
  RECENT_RELEASE_WINDOW_DAYS,
  RELEASE_PAGE_SIZE,
} from "@/constants";
import ReleasesGrid from "./ReleasesGrid";

const ReleasesPage = async () => {
  const recentDate = new Date();
  recentDate.setDate(recentDate.getDate() - RECENT_RELEASE_WINDOW_DAYS);

  const books = await prisma.book.findMany({
    where: {
      OR: [
        { createdAt: { gte: recentDate } },
        { updatedAt: { gte: recentDate } },
      ],
    },
    orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }, { id: "asc" }],
    take: RELEASE_PAGE_SIZE + 1,
    select: {
      id: true,
      image: true,
      title: true,
      author: true,
      description: true,
      price: true,
      isbn10: true,
      isbn13: true,
      createdAt: true,
      updatedAt: true,
    },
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
            Fresh additions
          </Text>
          <Heading
            as="h1"
            fontFamily="inherit"
            fontSize={{ base: "3xl", md: "5xl" }}
            mt={2}
          >
            New releases
          </Heading>
          <Text color="fg.muted" maxW="2xl" mx="auto" mt={3}>
            Explore books added or updated in the last 60 days.
          </Text>
        </Box>

        {books.length === 0 ? (
          <EmptyState.Root minH="16rem" bg="bg" borderWidth="1px">
            <EmptyState.Content>
              <EmptyState.Indicator />
              <EmptyState.Title>No new releases yet</EmptyState.Title>
              <EmptyState.Description>
                Check back soon for recently added and updated books.
              </EmptyState.Description>
            </EmptyState.Content>
          </EmptyState.Root>
        ) : (
          <ReleasesGrid
            initialBooks={books.slice(0, RELEASE_PAGE_SIZE)}
            initialHasMore={books.length > RELEASE_PAGE_SIZE}
          />
        )}
      </Container>
    </Box>
  );
};

export default ReleasesPage;
