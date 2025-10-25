// src/pages/AddOrganization.tsx
import { useState } from "react";
import {
  Box,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Button,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";

export default function AddOrganization() {
  const [form, setForm] = useState({
    name: "",
    type: "",
    contactEmail: "",
  });
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:3000/organizations", form);
      toast({
        title: "Organization added successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      navigate("/organizations");
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };

      toast({
        title: "Error adding organization",
        description: err.response?.data?.message || "Please try again.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <Box maxW="500px">
        <Heading mb={6}>Add Organization</Heading>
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

          <Button
            type="submit"
            colorScheme="blue"
            isLoading={loading}
            loadingText="Adding..."
          >
            Add Organization
          </Button>
        </form>
      </Box>
    </DashboardLayout>
  );
}
