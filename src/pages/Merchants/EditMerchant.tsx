import { useEffect, useState } from "react";
import {
  Box,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Button,
  useToast,
  Spinner,
  HStack,
} from "@chakra-ui/react";
import axios, { AxiosError } from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";

interface MerchantForm {
  name: string;
  email: string;
}

export default function EditMerchant() {
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<MerchantForm>({
    name: "",
    email: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMerchant = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/merchants/${id}`);
        setForm({
          name: response.data.name,
          email: response.data.email,
        });
      } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        toast({
          title: "Error fetching merchant",
          description: err.response?.data?.message || "Please try again.",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
        navigate("/merchants");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchMerchant();
  }, [id, navigate, toast]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.put(`http://localhost:3000/merchants/${id}`, form);
      toast({
        title: "Merchant updated successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      navigate("/merchants");
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      toast({
        title: "Error updating merchant",
        description: err.response?.data?.message || "Please try again.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <Box textAlign="center" mt="20">
          <Spinner size="xl" />
        </Box>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Box maxW="500px">
        <Heading mb={6}>Edit Merchant</Heading>
        <form onSubmit={handleSubmit}>
          <FormControl mb={4} isRequired>
            <FormLabel>Name</FormLabel>
            <Input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Merchant Name"
            />
          </FormControl>

          <FormControl mb={6} isRequired>
            <FormLabel>Email</FormLabel>
            <Input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="merchant@example.com"
            />
          </FormControl>

          <HStack spacing={4}>
            <Button
              type="submit"
              colorScheme="blue"
              isLoading={saving}
              loadingText="Saving..."
            >
              Save Changes
            </Button>

            <Button
              variant="outline"
              onClick={() => navigate("/merchants")}
              isDisabled={saving}
            >
              Cancel
            </Button>
          </HStack>
        </form>
      </Box>
    </DashboardLayout>
  );
}
