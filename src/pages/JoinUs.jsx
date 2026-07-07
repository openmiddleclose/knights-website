import {
  Box,
  Container,
  Heading,
  Text,
  Stack,
  Input,
  Button,
  Textarea,
  Badge,
  SimpleGrid,
  Divider,
} from "@chakra-ui/react";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function JoinUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    parish: "",
    interest: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const FUNCTION_URL =
    "https://biqtifutmcbxczaiiafr.functions.supabase.co/send-email";


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Name and Email are required");
      return;
    }

    setLoading(true);

    try {

      const { data, error } = await supabase
        .from("join_requests")
        .insert([form])
        .select()
        .single();


      if (error) {
        console.error("Supabase insert error:", error);
        throw error;
      }


      try {

        await fetch(FUNCTION_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            type: "new_application",
            data,
          }),
        });

      } catch (emailErr) {

        console.warn(
          "Email function failed:",
          emailErr
        );

      }


      alert(
        "Application submitted successfully!"
      );


      setForm({
        name: "",
        email: "",
        phone: "",
        parish: "",
        interest: "",
        message: "",
      });


    } catch (err) {

      console.error(err);

      alert(
        "Something went wrong. Please try again."
      );

    }


    setLoading(false);

  };


  return (

    <Box
      bg="gray.50"
      minH="100vh"
      py={16}
      position="relative"
      overflow="hidden"
    >

      {/* BACKGROUND IMAGE */}
      <Box
        position="absolute"
        top="0"
        left="0"
        width="100%"
        height="100%"
        backgroundImage="url('/assets/back.png')"
        backgroundRepeat="no-repeat"
        backgroundSize="cover"
        backgroundPosition="center center"
        opacity={0.08}
        zIndex={0}
      />


      {/* CONTENT */}
      <Container
        maxW="6xl"
        position="relative"
        zIndex={1}
      >


        {/* HEADER */}
        <Stack
          spacing={4}
          textAlign="center"
          mb={12}
        >

          <Badge
            colorScheme="blue"
            alignSelf="center"
          >
            Membership Application
          </Badge>


          <Heading>
            Join the Knights of Columbus
          </Heading>


          <Text color="gray.600">
            Become part of a Catholic brotherhood dedicated to service.
          </Text>


        </Stack>



        <SimpleGrid
          columns={{
            base:1,
            md:2
          }}
          spacing={10}
        >


          {/* FORM */}

          <Box
            as="form"
            onSubmit={handleSubmit}
            bg="white"
            p={8}
            borderRadius="xl"
            shadow="sm"
          >

            <Stack spacing={4}>


              <Input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
              />


              <Input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                type="email"
              />


              <Input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone Number"
              />


              <Input
                name="parish"
                value={form.parish}
                onChange={handleChange}
                placeholder="Parish Name"
              />


              <Input
                name="interest"
                value={form.interest}
                onChange={handleChange}
                placeholder="Area of Interest"
              />


              <Textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Why would you like to join?"
              />


              <Button
                type="submit"
                colorScheme="blue"
                isLoading={loading}
              >
                Submit Application
              </Button>


            </Stack>

          </Box>





          {/* INFO */}

          <Box
            bg="white"
            p={8}
            borderRadius="xl"
            shadow="sm"
          >

            <Heading
              size="md"
              mb={4}
            >
              Why Join?
            </Heading>


            <Divider mb={4}/>


            <Stack spacing={3}>

              <Text>
                ✔ Charity & Service
              </Text>

              <Text>
                ✔ Brotherhood
              </Text>

              <Text>
                ✔ Faith Growth
              </Text>


            </Stack>


          </Box>


        </SimpleGrid>


      </Container>


    </Box>

  );

}