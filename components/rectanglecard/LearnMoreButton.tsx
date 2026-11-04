import { Button } from "@chakra-ui/react";
import Link from "next/link";

const LearnMoreButton = ({ bookId }: { bookId: string }) => {
  return (
    <Link href={`/book/${bookId}`}>
      <Button
        rounded="none"
        colorPalette="orange"
        variant="subtle"
        size={{ base: "xs", md: "sm" }}
      >
        Learn More
      </Button>
    </Link>
  );
};
export default LearnMoreButton;
