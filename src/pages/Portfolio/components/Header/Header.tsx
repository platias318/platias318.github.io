import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import DownloadRounded from "@mui/icons-material/DownloadRounded";
import MenuRounded from "@mui/icons-material/MenuRounded";
import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { siteConfig, toPublicUrl } from "@/config/site";

import { BrandMark } from "../BrandMark/BrandMark";
import { headerStyles } from "./Header.styles";
import { LanguageToggle } from "./LanguageToggle/LanguageToggle";

const NAV_ITEMS = [
  { href: "#work", labelKey: "Nav.work" },
  { href: "#about", labelKey: "Nav.about" },
  { href: "#cv", labelKey: "Nav.cv" },
  { href: "#contact", labelKey: "Nav.contact" },
] as const;

const MOBILE_NAVIGATION_ID = "mobile-navigation";

export const Header = () => {
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleOpenMenu = () => {
    setMobileMenuOpen(true);
  };

  const handleCloseMenu = () => {
    setMobileMenuOpen(false);
  };

  const cvHref = toPublicUrl(siteConfig.cv.path);

  return (
    <>
      <AppBar
        component="header"
        position="sticky"
        color="transparent"
        elevation={0}
        sx={headerStyles.appBar}
      >
        <Toolbar disableGutters sx={headerStyles.toolbar}>
          <Box
            component="a"
            href="#top"
            aria-label={t("Nav.home")}
            sx={headerStyles.brand}
          >
            <BrandMark />
            <Box sx={headerStyles.brandText}>
              <Typography
                component="span"
                variant="subtitle1"
                sx={headerStyles.brandName}
              >
                {siteConfig.name}
              </Typography>
              <Typography
                component="span"
                variant="overline"
                sx={headerStyles.brandRole}
              >
                {t("Hero.eyebrow")}
              </Typography>
            </Box>
          </Box>

          <Box
            component="nav"
            aria-label={t("Nav.label")}
            sx={headerStyles.desktopNav}
          >
            {NAV_ITEMS.map((item) => (
              <Box
                key={item.href}
                component="a"
                href={item.href}
                sx={headerStyles.navLink}
              >
                {t(item.labelKey)}
              </Box>
            ))}
          </Box>

          <Box sx={headerStyles.actions}>
            <LanguageToggle />
            <Button
              component="a"
              href={cvHref}
              download={siteConfig.cv.downloadFileName}
              variant="outlined"
              size="small"
              startIcon={<DownloadRounded />}
              sx={headerStyles.downloadButton}
            >
              {t("Nav.downloadCv")}
            </Button>
            <IconButton
              type="button"
              aria-label={t("Nav.openMenu")}
              aria-controls={MOBILE_NAVIGATION_ID}
              aria-expanded={mobileMenuOpen}
              onClick={handleOpenMenu}
              sx={headerStyles.menuButton}
            >
              <MenuRounded />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={handleCloseMenu}
        slotProps={{
          paper: {
            id: MOBILE_NAVIGATION_ID,
            role: "dialog",
            "aria-modal": true,
            "aria-label": t("Nav.label"),
            sx: headerStyles.drawerPaper,
          },
        }}
      >
        <Box sx={headerStyles.drawerInner}>
          <Box sx={headerStyles.drawerHeader}>
            <Typography variant="overline" sx={headerStyles.drawerEyebrow}>
              {t("Nav.label")}
            </Typography>
            <IconButton
              type="button"
              aria-label={t("Nav.closeMenu")}
              onClick={handleCloseMenu}
              sx={headerStyles.closeButton}
            >
              <CloseRounded />
            </IconButton>
          </Box>

          <Box
            component="nav"
            aria-label={t("Nav.label")}
            sx={headerStyles.drawerNav}
          >
            {NAV_ITEMS.map((item, index) => (
              <Box
                key={item.href}
                component="a"
                href={item.href}
                onClick={handleCloseMenu}
                sx={headerStyles.drawerLink}
              >
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={headerStyles.drawerLinkIndex}
                >
                  {String(index + 1).padStart(2, "0")}
                </Box>
                <Box component="span" sx={headerStyles.drawerLinkLabel}>
                  {t(item.labelKey)}
                </Box>
                <ArrowForwardRounded
                  fontSize="small"
                  sx={headerStyles.drawerLinkIcon}
                />
              </Box>
            ))}
          </Box>

          <Box sx={headerStyles.drawerFooter}>
            <Button
              component="a"
              href={cvHref}
              download={siteConfig.cv.downloadFileName}
              variant="contained"
              color="primary"
              fullWidth
              startIcon={<DownloadRounded />}
              onClick={handleCloseMenu}
              sx={headerStyles.drawerDownload}
            >
              {t("Nav.downloadCv")}
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};
