import {
  Box,
  Container,
  Heading,
  Text,
  Badge,
  Stack,
  SimpleGrid,
  Flex,
  Spinner,
  Center,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Officers() {
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH FROM SUPABASE
  const fetchOfficers = async () => {
    const { data, error } = await supabase
      .from("officers")
  .select("*")
  .order("order", { ascending: true });

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if (error) {
      console.error("Fetch error:", error.message);
    } else {
      setOfficers(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchOfficers();
  }, []);

  return (
    <Box bg="gray.50" minH="100vh" py={14}>
      <Container maxW="6xl">

        {/* HEADER */}
        <Stack spacing={3} textAlign="center" mb={12}>
          <Badge
            colorScheme="blue"
            px={4}
            py={1}
            borderRadius="full"
            alignSelf="center"
          >
            Council Leadership 2026–2027
          </Badge>

          <Heading size="xl" color="blue.900">
            Current Council Executive Officers
          </Heading>

          <Text color="gray.600" maxW="2xl" mx="auto">
            Meet the dedicated officers serving the Knights of Columbus council,
            guiding spiritual growth, charity, and community leadership.
          </Text>
        </Stack>

        {/* ✅ LOADING STATE */}
        {loading ? (
          <Center py={20}>
            <Spinner size="xl" />
          </Center>
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
            {officers.length === 0 ? (
              <Text>No officers found in database.</Text>
            ) : (
              officers.map((officer, index) => (
                <Box
                  key={index}
                  bg="white"
                  p={6}
                  borderRadius="xl"
                  boxShadow="sm"
                  borderLeft="6px solid"
                  borderColor="blue.900"
                  transition="all 0.2s ease"
                  _hover={{
                    transform: "translateY(-4px)",
                    boxShadow: "md",
                  }}
                >
                  <Flex justify="space-between" align="center">
                    <Text fontWeight="bold" fontSize="md" color="gray.800">
                      {officer.role}
                    </Text>

                    <Badge colorScheme="green" borderRadius="full" px={3}>
                      Active
                    </Badge>
                  </Flex>

                  <Text mt={3} color="gray.600" fontSize="sm">
                    {officer.name}
                  </Text>
                </Box>
              ))
            )}
          </SimpleGrid>
        )}

      </Container>
    </Box>
  );
}
