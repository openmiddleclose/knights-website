import {
  Box,
  Container,
  Heading,
  Text,
  Stack,
  Badge,
  SimpleGrid,
  Divider,
  Flex,
} from "@chakra-ui/react";

export default function Benefits() {
  const benefits = [
    {
      title: "Grow in Faith",
      description:
        "Deepen your relationship with God through prayer, service, and fellowship within the Knights of Columbus.",
    },
    {
      title: "Serve the Parish",
      description:
        "Take an active role in supporting church activities, events, and community outreach programs.",
    },
    {
      title: "Brotherhood",
      description:
        "Join a global network of Catholic men committed to faith, unity, and fraternity.",
    },
    {
      title: "Leadership Development",
      description:
        "Build leadership skills through council responsibilities and community service projects.",
    },
    {
      title: "Family Support",
      description:
        "Strengthen your family life through parish-centered programs and faith-based activities.",
    },
    {
      title: "Charitable Impact",
      description:
        "Make a real difference by supporting those in need through organized charitable works.",
    },
  ];

  return (
    <Box bg="gray.50" minH="100vh" py={16}>
      <Container maxW="6xl">

        {/* HEADER */}
        <Stack spacing={4} textAlign="center" mb={10}>
          <Badge colorScheme="blue" alignSelf="center" px={4} py={1} borderRadius="full">
            Member Benefits
          </Badge>

          <Heading size="xl">
            Benefits of Joining the Knights of Columbus
          </Heading>

          <Text color="gray.600" maxW="3xl" mx="auto">
            As a Knight, you’ll experience Christ-centered brotherhood, leadership opportunities,
            and meaningful service while growing in faith and unity.
          </Text>
        </Stack>

        {/* TANGIBLE BENEFITS CARD */}
        <Box
          bg="white"
          p={8}
          borderRadius="xl"
          shadow="sm"
          mb={12}
        >
          <Heading size="md" mb={4}>
            Member & Family Protection Benefits
          </Heading>

          <Text color="gray.600" mb={4}>
            Staying true to our history of mutual aid, members and their families
            gain access to exclusive financial and fraternal protections:
          </Text>

          <Divider mb={4} />

          <Stack spacing={3} color="gray.700">

            <Text>✔ Accidental death benefit (minimum $1,500)*</Text>

            <Text>✔ Exclusive portfolio of insurance products</Text>

            <Text>✔ Family Fraternal Benefit (for insured members only)</Text>

            <Text>✔ Orphan Benefit (for insured members only)*</Text>

            <Text>✔ Free subscription to <b>Columbia</b> magazine</Text>

            <Text>✔ Scholarship opportunities for members’ children</Text>

          </Stack>
        </Box>

        {/* SPIRITUAL + COMMUNITY BENEFITS */}
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>

          {benefits.map((item, index) => (
            <Box
              key={index}
              bg="white"
              p={6}
              borderRadius="xl"
              shadow="sm"
              _hover={{ transform: "translateY(-3px)" }}
              transition="0.2s"
            >
              <Heading size="md" mb={2} color="blue.900">
                {item.title}
              </Heading>

              <Text color="gray.600" fontSize="sm">
                {item.description}
              </Text>
            </Box>
          ))}

        </SimpleGrid>

        {/* FOOT NOTE */}
        <Flex mt={10} justify="center">
          <Text fontSize="xs" color="gray.500" textAlign="center" maxW="2xl">
            *Benefits may vary based on membership eligibility and insurance enrollment.
            Knights of Columbus programs are designed to support families, faith, and community service.
          </Text>
        </Flex>

      </Container>
    </Box>
  );
}