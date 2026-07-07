import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Stack,
  Flex,
  Badge,
  Image,
} from "@chakra-ui/react";

import { Link as RouterLink } from "react-router-dom";

const quickLinks = [
  { name: "Branch Information", path: "/branch-information" },
  { name: "Officers", path: "/officers" },
  { name: "Past Grand Knights", path: "/past-grand-knights" },
  { name: "Monthly Newsletter", path: "/newsletter" },
  { name: "Church Bulletin", path: "/bulletin" },
  { name: "Events", path: "/events" },
  { name: "Benefits", path: "/benefits" },
  { name: "Join Us", path: "/join-us" },
  { name: "Contact Us", path: "/contact" },
];

export default function Home() {
  return (
    <Box bg="gray.50">

      {/* HERO */}
      <Flex
        minH="85vh"
        bg="linear-gradient(135deg, #0b2a5b, #123a7a)"
        color="white"
        align="center"
        justify="center"
        textAlign="center"
        px={6}
      >
        <Stack spacing={7} maxW="850px">

          <Image
            src="/assets/Knights.png"
            alt="Knights of Columbus Logo"
            boxSize="170px"
            objectFit="contain"
            alignSelf="center"
            bg="whiteAlpha.200"
            p={4}
            borderRadius="full"
            boxShadow="lg"
          />

          <Badge
            alignSelf="center"
            px={4}
            py={1}
            bg="whiteAlpha.200"
            rounded="full"
            fontSize="sm"
          >
            Knights of Columbus • Parish Council
          </Badge>

          <Heading size="2xl" lineHeight="1.2">
            Faith. Charity. Unity. Fraternity.
          </Heading>

          <Text fontSize="lg" opacity={0.9}>
            A Catholic brotherhood dedicated to service, parish support,
            and strengthening families through faith-driven action.
          </Text>

          <Flex gap={4} justify="center" wrap="wrap">
            <Button
              as={RouterLink}
              to="/join-us"
              colorScheme="whiteAlpha"
              size="lg"
              px={8}
            >
              Join Us
            </Button>

            <Button
              as={RouterLink}
              to="/events"
              variant="outline"
              color="white"
              size="lg"
              px={8}
              _hover={{ bg: "whiteAlpha.200" }}
            >
              View Events
            </Button>
          </Flex>

        </Stack>
      </Flex>

      {/* WELCOME */}
      <Box bg="white" py={20}>
        <Container maxW="6xl">
          <SimpleGrid
            columns={{ base: 1, md: 2 }}
            spacing={12}
            alignItems="center"
          >

            <Stack spacing={6}>
              <Heading size="lg">
                Welcome to Our Council
              </Heading>

              <Text fontSize="md" color="gray.600">
                Founded in 1882 by <b>Father Michael J. McGivney</b>, the Knights of Columbus
                has grown into the world’s largest Catholic fraternal service organization.
              </Text>

              <Text fontSize="md" color="gray.600">
                Built on the principles of <b>Charity, Unity, Fraternity, and Patriotism</b>,
                our council is dedicated to serving the parish, supporting families,
                and strengthening faith through action.
              </Text>

              <Text fontSize="md" color="gray.600">
                We actively participate in parish life, charitable outreach,
                and community service—making a meaningful difference locally and beyond.
              </Text>
            </Stack>

            {/* ✅ ONLY CHANGE: using your actual image */}
            <Box textAlign="center">
              <Image
                src="/assets/Knightsf.png"
                alt="Father Michael J. McGivney"
                maxH="320px"
                mx="auto"
                borderRadius="xl"
                boxShadow="lg"
                objectFit="cover"
              />
              <Text mt={3} fontSize="sm" color="gray.500">
                Father Michael J. McGivney (Founder)
              </Text>
            </Box>

          </SimpleGrid>
        </Container>
      </Box>

      {/* QUICK LINKS */}
      <Box bg="white" py={16}>
        <Container maxW="6xl">
          <Heading textAlign="center" mb={10}>
            Quick Access
          </Heading>

          <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
            {quickLinks.map((item) => (
              <Box
                key={item.name}
                as={RouterLink}
                to={item.path}
                p={6}
                bg="blue.50"
                borderRadius="xl"
                boxShadow="sm"
                transition="0.2s"
                _hover={{
                  bg: "blue.100",
                  transform: "translateY(-4px)",
                  boxShadow: "md",
                }}
              >
                <Text fontWeight="600" color="blue.900">
                  {item.name}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* EVENTS */}
      <Container maxW="6xl" py={20}>
        <Heading textAlign="center" mb={10}>
          Upcoming Events
        </Heading>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          {[1, 2, 3].map((event) => (
            <Box
              key={event}
              bg="white"
              p={6}
              borderRadius="xl"
              boxShadow="md"
              _hover={{ transform: "translateY(-3px)" }}
              transition="0.2s"
            >
              <Heading size="md" mb={2}>
                Parish Fundraiser
              </Heading>

              <Text fontSize="sm" color="gray.500" mb={3}>
                July 2026
              </Text>

              <Text fontSize="sm" color="gray.600">
                Join us for a parish fundraising event supporting church programs
                and community outreach initiatives.
              </Text>
            </Box>
          ))}
        </SimpleGrid>

        <Flex justify="center" mt={10}>
          <Button as={RouterLink} to="/events" colorScheme="blue" size="lg">
            View All Events
          </Button>
        </Flex>
      </Container>

      {/* NEWSLETTER / BULLETIN */}
      <Box bg="blue.900" color="white" py={20}>
        <Container maxW="6xl">
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10} textAlign="center">

            <Stack spacing={4}>
              <Heading size="md">Monthly Newsletter</Heading>
              <Text fontSize="sm" opacity={0.9}>
                Stay informed with council updates, announcements, and activities.
              </Text>
              <Button
                as={RouterLink}
                to="/newsletter"
                colorScheme="whiteAlpha"
              >
                Read Newsletter
              </Button>
            </Stack>

            <Stack spacing={4}>
              <Heading size="md">Church Bulletin</Heading>
              <Text fontSize="sm" opacity={0.9}>
                View weekly parish schedules and announcements.
              </Text>
              <Button
                as={RouterLink}
                to="/bulletin"
                colorScheme="whiteAlpha"
              >
                View Bulletin
              </Button>
            </Stack>

          </SimpleGrid>
        </Container>
      </Box>

      {/* FINAL CTA */}
      <Box textAlign="center" py={24}>
        <Heading mb={4}>Become a Knight Today</Heading>

        <Text mb={6} color="gray.600" maxW="2xl" mx="auto">
          Join a global Catholic brotherhood dedicated to faith, service,
          and strengthening parish life through meaningful action.
        </Text>

        <Button
          as={RouterLink}
          to="/join-us"
          colorScheme="blue"
          size="lg"
          px={10}
        >
          Join Now
        </Button>
      </Box>

    </Box>
  );
}