"use client";

import { useRouter } from "next/navigation";
import { Box, Button, Typography } from "@mui/material";
import { FaArrowRightFromBracket } from "react-icons/fa6";

import { removeToken } from "@/utils/auth";
import { colors } from "@/theme/sharedColors";

type LogoutButtonProps = {
  onClick?: () => void;
};

export function LogoutButton({ onClick }: Readonly<LogoutButtonProps>) {
  const router = useRouter();

  const handleLogout = () => {
    removeToken();
    onClick?.();
    router.replace("/login");
  };

  return (
    <Button
      aria-label="Cerrar sesión"
      fullWidth
      onClick={handleLogout}
      startIcon={
        <Box
          sx={{
            width: 28,
            height: 28,
            display: "grid",
            placeItems: "center",
            borderRadius: "9px",
            bgcolor: colors.dangerSoft,
            color: colors.danger,
            transition: "all .18s ease",
          }}
        >
          <FaArrowRightFromBracket size={13} />
        </Box>
      }
      sx={{
        justifyContent: "flex-start",
        gap: 0.5,
        px: 1,
        py: 0.65,
        borderRadius: "13px",
        bgcolor: "#fff",
        color: colors.danger,
        fontSize: 12,
        fontWeight: 800,
        textTransform: "none",
        border: `1px solid ${colors.dangerBorder}`,
        boxShadow: "0 2px 7px rgba(190, 54, 54, .05)",
        transition: "all .18s ease",
        "&:hover": {
          bgcolor: colors.dangerSoft,
          borderColor: colors.danger,
          boxShadow: "0 5px 12px rgba(190, 54, 54, .12)",
          "& .MuiButton-startIcon > div": {
            bgcolor: colors.danger,
            color: "#fff",
          },
        },
      }}
    >
      <Typography
        sx={{
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "-.01em",
        }}
      >
        Cerrar sesión
      </Typography>
    </Button>
  );
}
