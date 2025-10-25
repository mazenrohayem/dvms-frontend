// src/layouts/DashboardLayout.tsx
import { Box } from "@chakra-ui/react";
import type { ReactNode } from "react";
import Sidebar from "../components/Sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <Box display="flex">
      <Sidebar />
      <Box flex="1" ml="250px" p="8">
        {children}
      </Box>
    </Box>
  );
};
