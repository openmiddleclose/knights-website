import {
  Box,
  Flex,
  HStack,
  Link,
  IconButton,
  useDisclosure,
  Stack,
  Text,
  Container,
  Divider,
  Image,
} from "@chakra-ui/react";

import { HamburgerIcon, CloseIcon } from "@chakra-ui/icons";
import { Link as RouterLink, useLocation } from "react-router-dom";

const Links = [
  { name: "Home", path: "/" },
  { name: "Branch Information", path: "/branch-information" },
  { name: "Officers", path: "/officers" },
  { name: "Past Grand Knights", path: "/past-grand-knights" },
  { name: "Newsletter", path: "/newsletter" },
  { name: "Bulletin", path: "/bulletin" },
  { name: "Events", path: "/events" },
  { name: "Benefits", path: "/benefits" },
  { name: "Join Us", path: "/join-us" },
  { name: "Contact Us", path: "/contact" },
];

const NavLink = ({ to, children, active }) => (
  <Link
    as={RouterLink}
    to={to}
    px={3}
    py={2}
    rounded="md"
    fontSize="sm"
    fontWeight={active ? "700" : "500"}
    color={active ? "blue.800" : "gray.600"}
    bg={active ? "blue.50" : "transparent"}
    _hover={{
      bg: "gray.100",
      color: "gray.900",
      textDecoration: "none",
    }}
  >
    {children}
  </Link>
);

export default function Navbar() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const location = useLocation();

  return (
    <Box bg="white" borderBottom="1px solid" borderColor="gray.200" position="sticky" top="0" zIndex="1000">
      <Container maxW="6xl">
        <Flex h={16} align="center" justify="space-between">

          {/* LOGO + BRAND */}
          <Flex align="center" gap={3}>
            <Image
              src="/assets/Knights.png"
              alt="Knights Logo"
              boxSize="40px"
              objectFit="contain"
            />

            <Text
              fontWeight="800"
              fontSize="md"
              letterSpacing="0.6px"
              color="blue.900"
              textTransform="uppercase"
            >
              Knights of Columbus
            </Text>
          </Flex>

          {/* DESKTOP NAV */}
          <HStack spacing={1} display={{ base: "none", md: "flex" }}>
            {Links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                active={location.pathname === link.path}
              >
                {link.name}
              </NavLink>
            ))}
          </HStack>

          {/* MOBILE BUTTON */}
          <IconButton
            size="md"
            icon={isOpen ? <CloseIcon /> : <HamburgerIcon />}
            aria-label="Toggle Menu"
            display={{ md: "none" }}
            onClick={isOpen ? onClose : onOpen}
            variant="ghost"
          />
        </Flex>

        {/* MOBILE MENU */}
        {isOpen && (
          <Box pb={4} display={{ md: "none" }}>
            <Divider mb={3} />
            <Stack spacing={2}>
              {Links.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  active={location.pathname === link.path}
                >
                  {link.name}
                </NavLink>
              ))}
            </Stack>
          </Box>
        )}
      </Container>
    </Box>
  );
}