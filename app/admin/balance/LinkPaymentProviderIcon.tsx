import { Box } from "@chakra-ui/react";

const LinkPaymentProviderIcon = () => {
  return (
    <Box
      as="span"
      display="inline-flex"
      verticalAlign="middle"
      aria-hidden="true"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 64 64"
        xmlns="http://www.w3.org/2000/svg"
        style={{ borderRadius: "2px" }}
      >
        <rect width="64" height="64" fill="#53e29d" />
        <path
          d="M21 11 H29
          C31 19 37 24 43 26
          V35
          C34 38 28 44 26 50
          H18
          C20 40 25 36 33 30
          C27 25 22 18 21 11Z"
          fill="#011E0F"
        />
      </svg>
    </Box>
  );
};

export default LinkPaymentProviderIcon;
