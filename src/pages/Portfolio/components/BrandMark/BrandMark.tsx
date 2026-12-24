import { Box } from "@mui/material";

import { siteConfig } from "@/config/site";

import { brandMarkStyles } from "./BrandMark.styles";

export const BrandMark = () => {
  return (
    <Box aria-hidden="true" sx={brandMarkStyles.root}>
      <Box component="span" sx={brandMarkStyles.initials}>
        {siteConfig.initials}
      </Box>
    </Box>
  );
};
