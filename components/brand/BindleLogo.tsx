import { Text, type TextProps } from "@chakra-ui/react";

const fontSizes = {
  sm: { base: "lg", md: "xl" },
  md: { base: "2xl", md: "3xl" },
  lg: { base: "4xl", md: "5xl" },
} as const;

type BindleLogoProps = TextProps & {
  /** Visual size of the wordmark. */
  size?: keyof typeof fontSizes;
  /** Light wordmark for use on dark surfaces. */
  onDark?: boolean;
};

export default function BindleLogo({
  size = "md",
  onDark = false,
  ...rest
}: BindleLogoProps) {
  return (
    <Text
      as="span"
      fontWeight="bold"
      letterSpacing="tight"
      lineHeight="1"
      fontSize={fontSizes[size]}
      color={onDark ? "white" : "fg.default"}
      {...rest}
    >
      Bin
      <Text as="span" color={onDark ? "orange.300" : "orange.500"}>
        dle
      </Text>
    </Text>
  );
}
