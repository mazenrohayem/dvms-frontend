// src/layouts/DashboardLayout.tsx
import { Box } from "@chakra-ui/react";
import type { ReactNode } from "react";
import Sidebar from "../components/Sidebar";
import Breadcrumbs from "../components/Breadcrumbs"; // <<< correct import

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <Box display="flex">
      <Sidebar />
      <Box flex="1" ml="250px" p="8">
        {/* Breadcrumb sits inside the same padded container as page content */}
        <Breadcrumbs />
        {children}
      </Box>
    </Box>
  );
};
