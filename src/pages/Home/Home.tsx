import { Heading, Text } from "@chakra-ui/react";
import { DashboardLayout } from "../../layouts/DashboardLayout";

export const Home = () => (
  <DashboardLayout>
    <Heading>Welcome to DVMS Dashboard</Heading>
    <Text mt="4" fontSize="lg">
      You are logged in as Super Admin.
    </Text>
  </DashboardLayout>
);
