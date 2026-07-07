import {
  Box,
  Container,
  Heading,
  Text,
  Stack,
  Badge,
  SimpleGrid,
} from "@chakra-ui/react";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Events() {
  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {
    const { data } = await supabase
      .from("events")
      .select("*")
      .order("created_at", { ascending: false });

    setEvents(data || []);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <Box bg="gray.50" minH="100vh" py={12}>
      <Container maxW="6xl">

        <Stack spacing={3} textAlign="center" mb={10}>
          <Badge colorScheme="blue" alignSelf="center">
            Parish Activities
          </Badge>

          <Heading>Upcoming Events</Heading>

          <Text color="gray.600">
            Stay updated with all Knights of Columbus and parish events.
          </Text>
        </Stack>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
          {events.map((event) => (
            <Box
              key={event.id}
              bg="white"
              p={6}
              borderRadius="lg"
              boxShadow="md"
            >
              <Heading size="md" mb={2}>
                {event.title}
              </Heading>

              <Badge colorScheme="green" mb={3}>
                {event.event_date}
              </Badge>

              <Text color="gray.600" mb={2}>
                {event.description}
              </Text>

              <Text fontSize="sm" color="gray.500">
                📍 {event.location}
              </Text>
            </Box>
          ))}
        </SimpleGrid>

      </Container>
    </Box>
  );
}