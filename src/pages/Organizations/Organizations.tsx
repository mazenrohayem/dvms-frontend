import React, { useEffect, useState } from "react";
import {
  Box,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Spinner,
  Button,
  Text,
  Badge,
  Flex,
  Select,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";

interface Organization {
  id: string;
  name: string;
  type: string;
  contactEmail: string;
  status: "active" | "inactive";
}

export const Organizations: React.FC = () => {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit, setLimit] = useState(10);
  const toast = useToast();
  const navigate = useNavigate();

  const fetchOrganizations = async () => {
    setLoading(true);
    try {
      const offset = (page - 1) * limit;
      const res = await axios.get(`http://localhost:3000/organizations`, {
        params: { limit, offset },
      });

      const data = res.data.data || [];
      setOrganizations(data);
      setTotal(res.data.total || 0);
    } catch {
      toast({
        title: "Error fetching organizations",
        status: "error",
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganizations();
  }, [page, limit]); // 👈 refetch when page or limit changes

  const totalPages = Math.ceil(total / limit);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this organization?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/organizations/${id}`);
      setOrganizations((prev) => prev.filter((org) => org.id !== id));
      toast({
        title: "Organization deleted",
        status: "success",
        duration: 3000,
      });
    } catch {
      toast({
        title: "Failed to delete organization",
        status: "error",
        duration: 3000,
      });
    }
  };

  if (loading)
    return (
      <DashboardLayout>
        <Flex justify="center" align="center" height="100vh">
          <Spinner size="xl" />
        </Flex>
      </DashboardLayout>
    );

  return (
    <DashboardLayout>
      <Box p={8}>
        <Flex justify="space-between" align="center" mb={6}>
          <Text fontSize="2xl" fontWeight="bold">
            Organizations
          </Text>
          <Button
            colorScheme="teal"
            onClick={() => navigate("/organizations/add")}
          >
            Add Organization
          </Button>
        </Flex>

        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" shadow="sm">
          <Table variant="simple">
            <Thead bg="gray.100">
              <Tr>
                <Th>Name</Th>
                <Th>Type</Th>
                <Th>Email</Th>
                <Th>Status</Th>
                <Th>Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {organizations.map((org) => (
                <Tr key={org.id}>
                  <Td>{org.name}</Td>
                  <Td>{org.type || "—"}</Td>
                  <Td>{org.contactEmail}</Td>
                  <Td>
                    <Badge
                      colorScheme={org.status === "active" ? "green" : "red"}
                    >
                      {org.status}
                    </Badge>
                  </Td>
                  <Td>
                    <Button
                      size="sm"
                      colorScheme="blue"
                      mr={2}
                      onClick={() => alert("Edit coming soon")}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      colorScheme="red"
                      onClick={() => handleDelete(org.id)}
                    >
                      Delete
                    </Button>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>

          {organizations.length === 0 && (
            <Text p={6} textAlign="center" color="gray.500">
              No organizations found.
            </Text>
          )}
        </Box>

        {/* Pagination Controls */}
        <Flex justify="space-between" align="center" mt={6}>
          <Flex align="center" gap={2}>
            <Button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              isDisabled={page === 1}
            >
              Prev
            </Button>

            {[...Array(totalPages)].map((_, i) => (
              <Button
                key={i}
                onClick={() => setPage(i + 1)}
                colorScheme={page === i + 1 ? "teal" : undefined}
                variant={page === i + 1 ? "solid" : "outline"}
              >
                {i + 1}
              </Button>
            ))}

            <Button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              isDisabled={page === totalPages}
            >
              Next
            </Button>
          </Flex>

          <Flex align="center" gap={2}>
            <Text>Items per page:</Text>
            <Select
              width="80px"
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1); // reset to page 1 when limit changes
              }}
            >
              {[5, 10, 20, 50].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </Select>
          </Flex>
        </Flex>
      </Box>
    </DashboardLayout>
  );
};
