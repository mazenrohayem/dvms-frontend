import { useEffect, useState } from "react";
import {
  Box,
  Heading,
  Button,
  Spinner,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  useToast,
  Flex,
  Text,
  IconButton,
} from "@chakra-ui/react";
import { ArrowLeftIcon, ArrowRightIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import axios from "axios";

interface Organization {
  id: string;
  name: string;
  type: string;
  contactEmail: string;
  status: string;
  createdAt: string;
}

export const Organizations = () => {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit] = useState(10); // default page size
  const [total, setTotal] = useState(0);
  const toast = useToast();
  const navigate = useNavigate();

  const fetchOrganizations = async (pageNumber: number) => {
    setLoading(true);
    try {
      const offset = (pageNumber - 1) * limit;
      const res = await axios.get("http://localhost:3000/organizations", {
        params: { limit, offset },
      });

      // Extract data safely
      setOrganizations(res.data.data || []);
      setTotal(res.data.total || 0);
    } catch (error: unknown) {
      console.error(error);
      toast({
        title: "Error fetching organizations",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganizations(page);
  }, [page]);

  const totalPages = Math.ceil(total / limit);

  return (
    <DashboardLayout>
      <Box>
        <Flex justify="space-between" align="center" mb={6}>
          <Heading>Organizations</Heading>
          <Button colorScheme="blue" onClick={() => navigate("/organizations/add")}>
            Add Organization
          </Button>
        </Flex>

        {loading ? (
          <Box textAlign="center" py="10">
            <Spinner size="xl" />
          </Box>
        ) : organizations.length === 0 ? (
          <Box textAlign="center" py={10}>
            No organizations found.
          </Box>
        ) : (
          <>
            <Table variant="simple">
              <Thead>
                <Tr>
                  <Th>Name</Th>
                  <Th>Type</Th>
                  <Th>Email</Th>
                  <Th>Status</Th>
                  <Th>Created At</Th>
                </Tr>
              </Thead>
              <Tbody>
                {organizations.map((org) => (
                  <Tr key={org.id}>
                    <Td>{org.name}</Td>
                    <Td>{org.type}</Td>
                    <Td>{org.contactEmail}</Td>
                    <Td textTransform="capitalize">{org.status}</Td>
                    <Td>{new Date(org.createdAt).toLocaleString()}</Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>

            {/* Pagination Controls */}
            <Flex justify="center" align="center" mt={6} gap={4}>
              <IconButton
                aria-label="Previous Page"
                icon={<ArrowLeftIcon />}
                isDisabled={page === 1}
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              />
              <Text>
                Page {page} of {totalPages || 1}
              </Text>
              <IconButton
                aria-label="Next Page"
                icon={<ArrowRightIcon />}
                isDisabled={page >= totalPages}
                onClick={() => setPage((prev) => prev + 1)}
              />
            </Flex>
          </>
        )}
      </Box>
    </DashboardLayout>
  );
};
