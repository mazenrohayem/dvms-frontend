import React from "react";
import {
  Box,
  VStack,
  Text,
  Button,
  Icon,
  Flex,
  useColorModeValue,
} from "@chakra-ui/react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiLogOut,
  FiBriefcase,
  FiShoppingBag,
} from "react-icons/fi";

const Sidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Home", icon: FiHome, path: "/home" },
    { name: "Organizations", icon: FiBriefcase, path: "/organizations" },
    { name: "Merchants", icon: FiShoppingBag, path: "/merchants" },
    { name: "Users", icon: FiUsers, path: "/users" },
  ];

  const bg = useColorModeValue("gray.100", "gray.900");
  const activeBg = useColorModeValue("blue.500", "blue.700");

  return (
    <Box
      w="250px"
      bg={bg}
      h="100vh"
      p={5}
      boxShadow="md"
      position="fixed"
      left={0}
      top={0}
    >
      <Text fontSize="2xl" fontWeight="bold" mb={8} textAlign="center">
        DVMS
      </Text>
      <VStack align="stretch" spacing={3}>
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "white" : "inherit",
            })}
          >
            {({ isActive }) => (
              <Flex
                align="center"
                p={2}
                borderRadius="md"
                bg={isActive ? activeBg : "transparent"}
                _hover={{ bg: activeBg, color: "white" }}
                cursor="pointer"
              >
                <Icon as={item.icon} mr={3} />
                <Text>{item.name}</Text>
              </Flex>
            )}
          </NavLink>
        ))}
        <Button
          mt={10}
          colorScheme="red"
          leftIcon={<FiLogOut />}
          onClick={() => navigate("/login")}
        >
          Logout
        </Button>
      </VStack>
    </Box>
  );
};

export default Sidebar;
