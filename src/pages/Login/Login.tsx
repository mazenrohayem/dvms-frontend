import {
  Box,
  Button,
  Input,
  VStack,
  Heading,
  useToast,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import axios from "axios";
import { auth } from "../../firebase/config";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    try {
      // 1️⃣ Firebase login
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const idToken = await userCredential.user.getIdToken();

      // 2️⃣ Send token to backend for verification
      const res = await axios.post("http://localhost:3000/auth/verify", {
        idToken,
      });
      toast({
        title: res.data.message || "Login successful!",
        status: "success",
      });
      navigate("/dashboard");
    } catch (err: unknown) {
      let errorMessage = "Something went wrong";
      if (err instanceof Error) errorMessage = err.message;

      toast({
        title: "Login failed",
        description: errorMessage,
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bg="gray.50"
    >
      <Box bg="white" p={10} rounded="xl" shadow="md" width="400px">
        <VStack spacing={5}>
          <Heading size="lg">DVMS Admin Login</Heading>
          <Input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            colorScheme="teal"
            width="full"
            onClick={handleLogin}
            isLoading={loading}
          >
            Login
          </Button>
        </VStack>
      </Box>
    </Box>
  );
}
