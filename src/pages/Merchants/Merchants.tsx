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
  HStack,
  Heading,
  Tooltip,
  Input,
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
  PopoverContent,
  PopoverBody,
  Popover,
  PopoverArrow,
  PopoverCloseButton,
  PopoverTrigger,
  PopoverHeader,
  IconButton,
} from "@chakra-ui/react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { TruncatedText } from "../../components/TruncatedText";
import debounce from "lodash.debounce";
import { ArrowDownIcon, ArrowDownUpIcon, ArrowUpIcon, FilterIcon } from "lucide-react";

interface Merchant {
  id: string;
  name: string;
  email: string;
  status: "active" | "inactive";
  createdAt: string;
}

export const Merchants: React.FC = () => {
  const [merchants, setMerchants] = useState<Merchant[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit, setLimit] = useState(10);

  const [filter, setFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [statusSelection, setStatusSelection] = useState(filterStatus);

  const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(null);
  const [dialogAction, setDialogAction] = useState<"delete" | "toggle" | null>(null);

  const [sortBy, setSortBy] = useState<"name" | "email" | "status" | "createdAt" | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | null>(null);

  const toast = useToast();
  const navigate = useNavigate();
  const cancelRef = React.useRef<HTMLButtonElement>(null!);

  const fetchMerchants = async () => {
    setTableLoading(true);
    try {
      const offset = (page - 1) * limit;
      const res = await axios.get("http://localhost:3000/merchants", {
        params: {
          limit,
          offset,
          name: filter || undefined,
          status: filterStatus || undefined,
          sortBy: sortBy || undefined,
          sortOrder: sortOrder || undefined,
        },
      });
      setMerchants(res.data.data || []);
      setTotal(res.data.total || 0);
    } catch {
      toast({
        title: "Error fetching merchants",
        status: "error",
        duration: 3000,
      });
    } finally {
      setTableLoading(false);
      setInitialLoading(false);
    }
  };

  useEffect(() => {
    fetchMerchants();
  }, [page, limit, filter, filterStatus, sortBy, sortOrder]);

  const debouncedFilter = React.useMemo(
    () => debounce((value: string) => { setFilter(value); setPage(1); }, 400),
    []
  );

  const debouncedFilterStatus = React.useMemo(
    () => debounce((value: string) => { setFilterStatus(value); setPage(1); }, 400),
    []
  );

  useEffect(() => () => debouncedFilter.cancel(), [debouncedFilter]);
  useEffect(() => () => debouncedFilterStatus.cancel(), [debouncedFilterStatus]);

  const totalPages = Math.ceil(total / limit);

  const openDialog = (merchant: Merchant, action: "delete" | "toggle") => {
    setSelectedMerchant(merchant);
    setDialogAction(action);
  };
  const closeDialog = () => { setSelectedMerchant(null); setDialogAction(null); };

  const handleConfirm = async () => {
    if (!selectedMerchant || !dialogAction) return;
    try {
      if (dialogAction === "toggle") {
        const action = selectedMerchant.status === "active" ? "deactivate" : "activate";
        await axios.put(`http://localhost:3000/merchants/${selectedMerchant.id}/${action}`);
        toast({
          title: selectedMerchant.status === "active" ? "Merchant deactivated" : "Merchant activated",
          status: "success",
          duration: 3000,
        });
      } else if (dialogAction === "delete") {
        await axios.delete(`http://localhost:3000/merchants/${selectedMerchant.id}`);
        toast({ title: "Merchant deleted", status: "success", duration: 3000 });
      }
      await fetchMerchants();
    } catch {
      toast({ title: `Failed to ${dialogAction} merchant`, status: "error", duration: 3000 });
    } finally { closeDialog(); }
  };

  const handleSort = (field: "name" | "email" | "status" | "createdAt") => {
    if (sortBy !== field) setSortOrder(null);
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : sortOrder === "desc" ? null : "asc");
      if (sortOrder === "desc") setSortBy(null);
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const renderSortIcon = (field: string) => {
    if (sortBy !== field) return <ArrowDownUpIcon size={20} />;
    return sortOrder === "asc" ? <ArrowDownIcon size={20} /> : sortOrder === "desc" ? <ArrowUpIcon size={20} /> : <ArrowDownUpIcon size={20} />;
  };

  const generatePageButtons = () => {
    const pages: (number | string)[] = [];
    const startPage = Math.max(1, page - 2);
    const endPage = Math.min(totalPages, page + 2);

    if (page > 3) { pages.push(1); if (page > 4) pages.push("..."); }
    for (let i = startPage; i <= endPage; i++) pages.push(i);
    if (page < totalPages - 2) { if (page < totalPages - 3) pages.push("..."); pages.push(totalPages); }
    return pages;
  };

  if (initialLoading) {
    return (
      <DashboardLayout>
        <Flex justify="center" align="center" height="100vh">
          <Spinner size="xl" />
        </Flex>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Box p={0} mb={6}>
        <Flex justify="space-between" align="center" mb={6}>
          <Heading>Merchants</Heading>
          <Button colorScheme="teal" onClick={() => navigate("/merchants/add")}>Add Merchant</Button>
        </Flex>

        <Box overflowX="auto" borderWidth="1px" borderRadius="lg" shadow="sm">
          <Table variant="simple">
            <Thead bg="gray.100">
              <Tr>
                <Th>
                  <Flex align="center" justify="flex-start" gap={1}>
                    <Flex align="center" gap={1} cursor="pointer" onClick={() => handleSort("name")}>
                      <Text whiteSpace="nowrap" fontWeight="semibold">Name</Text>
                      <Box display="flex" alignItems="center">{renderSortIcon("name")}</Box>
                    </Flex>
                    <Popover placement="bottom-start">
                      <PopoverTrigger>
                        <IconButton aria-label="Filter by name" size="sm" icon={<FilterIcon size={18} />} variant="ghost" p={1} mt="1px"/>
                      </PopoverTrigger>
                      <PopoverContent width="250px">
                        <PopoverArrow />
                        <PopoverCloseButton />
                        <PopoverHeader fontWeight="bold">Filter by Name</PopoverHeader>
                        <PopoverBody>
                          <Flex direction="column" gap={3}>
                            <Input placeholder="Enter name..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                            <Flex justify="flex-end" gap={2}>
                              <Button size="sm" variant="outline" onClick={() => { setSearchTerm(""); setFilter(""); }}>Cancel</Button>
                              <Button size="sm" colorScheme="teal" onClick={() => { setFilter(searchTerm); setPage(1); }}>Apply</Button>
                            </Flex>
                          </Flex>
                        </PopoverBody>
                      </PopoverContent>
                    </Popover>
                  </Flex>
                </Th>

                <Th>Email</Th>

                <Th>
                  <Flex align="center" justify="flex-start" gap={1} cursor="pointer" onClick={() => handleSort("createdAt")}>
                    <Text whiteSpace="nowrap" fontWeight="semibold">Joining Date</Text>
                    <Box display="flex" alignItems="center">{renderSortIcon("createdAt")}</Box>
                  </Flex>
                </Th>

                <Th>
                  <Flex align="center" justify="flex-start" gap={1}>
                    <Flex align="center" gap={1} cursor="pointer" onClick={(e) => { e.stopPropagation(); handleSort("status"); }}>
                      <Text whiteSpace="nowrap" fontWeight="semibold">Status</Text>
                      <Box display="flex" alignItems="center">{renderSortIcon("status")}</Box>
                    </Flex>
                    <Popover placement="bottom-start">
                      <PopoverTrigger>
                        <IconButton aria-label="Filter by status" size="sm" icon={<FilterIcon size={18} />} variant="ghost" p={1} mt="1px" onClick={(e) => e.stopPropagation()} />
                      </PopoverTrigger>
                      <PopoverContent width="200px">
                        <PopoverArrow />
                        <PopoverCloseButton />
                        <PopoverHeader fontWeight="bold">Filter by Status</PopoverHeader>
                        <PopoverBody>
                          <Flex direction="column" gap={3}>
                            <Select placeholder="Select status" value={statusSelection} onChange={(e) => setStatusSelection(e.target.value)}>
                              <option value="active">Active</option>
                              <option value="inactive">Inactive</option>
                            </Select>
                            <Flex justify="flex-end" gap={2}>
                              <Button size="sm" variant="outline" onClick={() => { setStatusSelection(""); setFilterStatus(""); setPage(1); fetchMerchants(); }}>Clear</Button>
                              <Button size="sm" colorScheme="teal" onClick={() => { setFilterStatus(statusSelection); setPage(1); }}>Apply</Button>
                            </Flex>
                          </Flex>
                        </PopoverBody>
                      </PopoverContent>
                    </Popover>
                  </Flex>
                </Th>

                <Th textAlign="center">Actions {tableLoading && <Spinner size="xs" ml={2} />}</Th>
              </Tr>
            </Thead>

            <Tbody>
              {merchants.map((merchant) => (
                <Tr key={merchant.id}>
                  <Td><TruncatedText maxWidth="180px">{merchant.name}</TruncatedText></Td>
                  <Td>
                    <Tooltip label={merchant.email} hasArrow>
                      <TruncatedText maxWidth="200px">{merchant.email}</TruncatedText>
                    </Tooltip>
                  </Td>
                  <Td>{merchant.createdAt ? new Date(merchant.createdAt).toLocaleString("en-GB") : "—"}</Td>
                  <Td><Badge colorScheme={merchant.status === "active" ? "green" : "red"}>{merchant.status}</Badge></Td>
                  <Td textAlign="center">
                    <Popover placement="bottom-end">
                      <PopoverTrigger>
                        <IconButton aria-label="Actions" icon={<Text fontSize="xl">⋮</Text>} variant="ghost" size="sm"/>
                      </PopoverTrigger>
                      <PopoverContent width="150px">
                        <PopoverArrow />
                        <PopoverCloseButton />
                        <PopoverBody>
                          <Flex direction="column" gap={2}>
                            <Button size="sm" colorScheme="blue" onClick={() => navigate(`/merchants/${merchant.id}/edit`)}>Edit</Button>
                            <Button size="sm" colorScheme={merchant.status === "active" ? "red" : "green"} onClick={() => openDialog(merchant, "toggle")}>
                              {merchant.status === "active" ? "Deactivate" : "Activate"}
                            </Button>
                            <Button size="sm" colorScheme="red" variant="outline" onClick={() => openDialog(merchant, "delete")}>Delete</Button>
                          </Flex>
                        </PopoverBody>
                      </PopoverContent>
                    </Popover>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>

          {merchants.length === 0 && <Text p={6} textAlign="center" color="gray.500">No merchants found.</Text>}
        </Box>

        {/* Pagination */}
        <Flex justify="center" align="center" mt={6} direction="column" gap={3}>
          <HStack spacing={2}>
            <Button size="sm" onClick={() => setPage(1)} isDisabled={page === 1}>First</Button>
            <Button size="sm" onClick={() => setPage((p) => Math.max(p - 1, 1))} isDisabled={page === 1}>Prev</Button>
            {generatePageButtons().map((p, idx) =>
              p === "..." ? <Text key={idx}>...</Text> : <Button key={idx} size="sm" onClick={() => setPage(p as number)} colorScheme={p === page ? "teal" : "gray"} variant={p === page ? "solid" : "outline"}>{p}</Button>
            )}
            <Button size="sm" onClick={() => setPage((p) => Math.min(p + 1, totalPages))} isDisabled={page === totalPages}>Next</Button>
            <Button size="sm" onClick={() => setPage(totalPages)} isDisabled={page === totalPages}>Last</Button>
          </HStack>
          <Flex align="center" gap={2}>
            <Text>Items per page:</Text>
            <Select width="80px" value={limit} onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}>
              {[5, 10, 20, 50].map((n) => <option key={n} value={n}>{n}</option>)}
            </Select>
          </Flex>
        </Flex>
      </Box>

      {/* Confirmation Dialog */}
      <AlertDialog isOpen={!!dialogAction} leastDestructiveRef={cancelRef} onClose={closeDialog}>
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              {dialogAction === "delete" ? "Delete Merchant" : selectedMerchant?.status === "active" ? "Deactivate Merchant" : "Activate Merchant"}
            </AlertDialogHeader>
            <AlertDialogBody>
              Are you sure you want to <b>{dialogAction === "delete" ? "delete" : selectedMerchant?.status === "active" ? "deactivate" : "activate"}</b> <i>{selectedMerchant?.name}</i>?
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={closeDialog}>Cancel</Button>
              <Button colorScheme={dialogAction === "delete" || selectedMerchant?.status === "active" ? "red" : "green"} onClick={handleConfirm} ml={3}>
                {dialogAction === "delete" ? "Delete" : selectedMerchant?.status === "active" ? "Deactivate" : "Activate"}
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </DashboardLayout>
  );
};
