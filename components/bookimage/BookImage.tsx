import { Box } from "@chakra-ui/react";
import Image from "next/image";

interface BookImageProps {
  src: string;
  alt: string;
}
const BookImage = ({ src, alt }: BookImageProps) => {
  return (
    <Box position="relative" aspectRatio={2 / 3} overflow="hidden" w="140px">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 140px"
        loading="eager"
      />
    </Box>
  );
};

export default BookImage;
