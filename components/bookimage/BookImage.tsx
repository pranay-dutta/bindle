import { Box, Skeleton } from "@chakra-ui/react";
import Image from "next/image";

interface BookImageProps {
  src: string;
  alt: string;
}
const BookImage = ({ src, alt }: BookImageProps) => {
  if (!src) {
    return (
      <Skeleton
        w={{ base: "120px", md: "140px" }}
        aspectRatio={2 / 3}
      />
    );
  }

  return (
    <Box
      w={{ base: "120px", md: "140px" }}
      position="relative"
      aspectRatio={2 / 3}
      overflow="hidden"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 120px, 140px"
        loading="eager"
      />
    </Box>
  );
};

export default BookImage;
