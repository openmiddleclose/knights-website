import {
  Box,
  Container,
  Heading,
  Text,
  Stack,
  Badge,
  SimpleGrid,
  Flex,
  Divider,
  Icon,
} from "@chakra-ui/react";

import { CheckCircleIcon } from "@chakra-ui/icons";

export default function BranchInformation() {
  return (
    <Box bg="gray.50" minH="100vh" py={16}>
      <Container maxW="6xl">

        {/* HEADER */}
        <Stack spacing={5} textAlign="center" mb={12}>
          <Badge
            colorScheme="blue"
            px={4}
            py={1}
            borderRadius="full"
            fontSize="sm"
            alignSelf="center"
          >
            Branch Information
          </Badge>

          <Heading size="xl" lineHeight="1.3">
            Christ The King Parish – Council 12214
          </Heading>

          <Text color="gray.600" maxW="2xl" mx="auto">
            Knights of Columbus Council serving Christ The King Parish in Mississauga,
            dedicated to faith, charity, and community service.
          </Text>
        </Stack>

        {/* LOCATION CARD */}
        <Box
          bg="white"
          p={8}
          borderRadius="2xl"
          boxShadow="md"
          mb={14}
          textAlign="center"
        >
          <Heading size="sm" mb={2}>
            Council Location
          </Heading>
          <Text color="gray.600">
            2395 Confederation Pkwy, Mississauga, ON L5B 3G5
          </Text>
        </Box>

        {/* INFO CARDS */}
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8} mb={14}>

          <Box
            bg="white"
            p={8}
            borderRadius="2xl"
            boxShadow="md"
            _hover={{ transform: "translateY(-3px)", boxShadow: "lg" }}
            transition="0.2s"
          >
            <Heading size="md" mb={4}>
              Who We Are
            </Heading>
            <Text color="gray.600" lineHeight="1.8">
              The Knights of Columbus is a Catholic fraternal organization dedicated
              to charity, unity, and fraternity, serving parish life and community needs.
            </Text>
          </Box>

          <Box
            bg="white"
            p={8}
            borderRadius="2xl"
            boxShadow="md"
            _hover={{ transform: "translateY(-3px)", boxShadow: "lg" }}
            transition="0.2s"
          >
            <Heading size="md" mb={4}>
              Our Mission
            </Heading>
            <Text color="gray.600" lineHeight="1.8">
              To serve God, support the Church, and help those in need through faith
              and action.
            </Text>
          </Box>

        </SimpleGrid>

        {/* CORE PRINCIPLES */}
        <Box
          bg="white"
          p={10}
          borderRadius="2xl"
          boxShadow="md"
        >
          <Heading size="md" mb={8} textAlign="center">
            Core Principles
          </Heading>

          <Stack spacing={6} maxW="3xl" mx="auto">

            <Flex align="center">
              <Icon as={CheckCircleIcon} color="blue.500" mr={3} />
              <Text>
                <b>Charity</b> — Helping those in need
              </Text>
            </Flex>

            <Divider />

            <Flex align="center">
              <Icon as={CheckCircleIcon} color="blue.500" mr={3} />
              <Text>
                <b>Unity</b> — Standing together in faith
              </Text>
            </Flex>

            <Divider />

            <Flex align="center">
              <Icon as={CheckCircleIcon} color="blue.500" mr={3} />
              <Text>
                <b>Fraternity</b> — Brotherhood and support
              </Text>
            </Flex>

          </Stack>
        </Box>

      </Container>
    </Box>
  );
}