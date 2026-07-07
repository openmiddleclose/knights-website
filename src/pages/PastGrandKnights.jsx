import {
  Box,
  Container,
  Heading,
  Text,
  Stack,
  Badge,
  SimpleGrid,
  Flex,
} from "@chakra-ui/react";

export default function PastGrandKnights() {
  // ✅ REAL DATA YOU PROVIDED
  const pastKnights = [
    { name: "Chidi Ezeukwu", term: "2025 - 2026" },
    { name: "Nobel Phipps", term: "2023 - 2025" },
    { name: "Jude Fernando", term: "2019 - 2023" },
  ];

  return (
    <Box bg="gray.50" minH="100vh" py={14}>
      <Container maxW="6xl">

        {/* HEADER */}
        <Stack spacing={3} textAlign="center" mb={12}>
          <Badge
            colorScheme="blue"
            alignSelf="center"
            px={4}
            py={1}
            borderRadius="full"
            fontSize="0.8em"
          >
            Leadership Legacy
          </Badge>

          <Heading size="xl" color="blue.900">
            Past Grand Knights
          </Heading>

          <Text color="gray.600" maxW="2xl" mx="auto">
            Honoring the dedicated leaders who have guided our council with
            faith, service, and commitment to the Church and community.
          </Text>
        </Stack>

        {/* GRID */}
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
          {pastKnights.map((knight, index) => (
            <Box
              key={index}
              bg="white"
              p={7}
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
                <Heading size="md" color="gray.800">
                  {knight.name}
                </Heading>

                <Badge colorScheme="green" px={3} py={1} borderRadius="full">
                  {knight.term}
                </Badge>
              </Flex>

              <Text mt={4} fontSize="sm" color="gray.600">
                Served as Grand Knight, leading the council in spiritual growth,
                charitable works, and community service.
              </Text>
            </Box>
          ))}
        </SimpleGrid>

      </Container>
    </Box>
  );
}