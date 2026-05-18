import { Button } from "@chakra-ui/react";
import Link from "next/link";

const LearnMoreButton = ({ name }: { name: string }) => {
  return (
    <Link href={`/${name}`}>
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
