import {
  Box,
  Container,
  Heading,
  Stack,
  Input,
  Button,
  Text,
  Badge,
} from "@chakra-ui/react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    if (data.user) {
      navigate("/admin");
    }
  };

  return (
    <Box bg="gray.50" minH="100vh" py={20}>
      <Container maxW="md">

        <Stack spacing={6} textAlign="center">

          <Badge colorScheme="red" alignSelf="center">
            Admin Access
          </Badge>

          <Heading>Login to Dashboard</Heading>

          <Text color="gray.600">
            Sign in with your admin account
          </Text>

          <Box bg="white" p={8} borderRadius="lg" boxShadow="md">

            <Stack spacing={4}>

              {/* EMAIL */}
              <Box textAlign="left">
                <Text mb={1} fontWeight="semibold">
                  Email
                </Text>

                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                />
              </Box>

              {/* PASSWORD */}
              <Box textAlign="left">
                <Text mb={1} fontWeight="semibold">
                  Password
                </Text>

                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                />
              </Box>

              <Button
                colorScheme="blue"
                onClick={handleLogin}
                isLoading={loading}
              >
                Login
              </Button>

            </Stack>

          </Box>

        </Stack>

      </Container>
    </Box>
  );
}