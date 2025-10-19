import { Box, Heading, Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <Box p={10}>
      <Heading mb={4}>Welcome to DVMS Dashboard</Heading>
      <Button colorScheme="red" onClick={() => navigate("/")}>
        Logout
      </Button>
    </Box>
  );
}
