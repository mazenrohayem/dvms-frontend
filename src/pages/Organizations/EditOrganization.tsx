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

interface OrganizationForm {
  name: string;
  type: string;
  contactEmail: string;
}

export default function EditOrganization() {
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<OrganizationForm>({
    name: "",
    type: "",
    contactEmail: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  // ✅ Fetch existing organization data
  useEffect(() => {
    const fetchOrganization = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/organizations/${id}`);
        setForm({
          name: response.data.name,
          type: response.data.type,
          contactEmail: response.data.contactEmail,
        });
      } catch (error) {
        const err = error as AxiosError<{ message?: string }>;
        toast({
          title: "Error fetching organization",
          description: err.response?.data?.message || "Please try again.",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
        navigate("/organizations");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchOrganization();
  }, [id, navigate, toast]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.put(`http://localhost:3000/organizations/${id}`, form);
      toast({
        title: "Organization updated successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      navigate("/organizations");
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      toast({
        title: "Error updating organization",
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
        <Heading mb={6}>Edit Organization</Heading>
        <form onSubmit={handleSubmit}>
          <FormControl mb={4} isRequired>
            <FormLabel>Name</FormLabel>
            <Input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Organization Name"
            />
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Type</FormLabel>
            <Input
              name="type"
              value={form.type}
              onChange={handleChange}
              placeholder="e.g. NGO, Retail, Tech"
            />
          </FormControl>

          <FormControl mb={6} isRequired>
            <FormLabel>Contact Email</FormLabel>
            <Input
              name="contactEmail"
              type="email"
              value={form.contactEmail}
              onChange={handleChange}
              placeholder="contact@example.com"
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
              onClick={() => navigate("/organizations")}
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
