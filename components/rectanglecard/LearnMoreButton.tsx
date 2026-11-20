import { Button } from "@chakra-ui/react";
import Link from "next/link";
import { bookPath } from "@/constants";

const LearnMoreButton = ({ bookId }: { bookId: string }) => {
  return (
    <Link href={bookPath(bookId)}>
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
