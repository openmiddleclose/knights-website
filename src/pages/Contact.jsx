import {
  Box,
  Container,
  Heading,
  Text,
  Stack,
  SimpleGrid,
  Input,
  Textarea,
  Button,
  Badge,
  VStack,
  Divider,
} from "@chakra-ui/react";

import { useState } from "react";
import { supabase } from "../lib/supabase";


export default function Contact() {


  const [form, setForm] = useState({

    name: "",
    email: "",
    subject: "",
    message: "",

  });



  const [loading, setLoading] = useState(false);




  const handleChange = (e)=>{

    setForm({

      ...form,

      [e.target.name]: e.target.value,

    });

  };






  const handleSubmit = async(e)=>{


    e.preventDefault();



    if(!form.name || !form.email || !form.message){

      alert("Please complete all required fields.");

      return;

    }



    setLoading(true);



    const {

      error

    } = await supabase

      .from("contact_messages")

      .insert([

        {

          name: form.name,

          email: form.email,

          subject: form.subject,

          message: form.message,

        }

      ]);





    if(error){


      console.error(
        "Message submission error:",
        error
      );


      alert(
        "Unable to send message. Please try again."
      );


      setLoading(false);

      return;


    }





    alert(
      "Message sent successfully!"
    );





    setForm({

      name:"",
      email:"",
      subject:"",
      message:"",

    });



    setLoading(false);


  };







  return (

    <Box

      minH="100vh"

      position="relative"

      overflow="hidden"

      bg="gray.50"

      py={16}

    >




      {/* BACKGROUND IMAGE */}

      <Box

        position="absolute"

        top="0"

        left="0"

        width="100%"

        height="100%"

        backgroundImage="url('/assets/CR.png')"

        backgroundRepeat="no-repeat"

        backgroundSize="cover"

        backgroundPosition="center"

        opacity="0.12"

        pointerEvents="none"

        zIndex={0}

      />





      {/* OVERLAY */}

      <Box

        position="absolute"

        top="0"

        left="0"

        width="100%"

        height="100%"

        bg="blackAlpha.200"

        pointerEvents="none"

        zIndex={0}

      />







      <Container

        maxW="6xl"

        position="relative"

        zIndex={1}

      >





        {/* HEADER */}

        <Stack

          spacing={4}

          textAlign="center"

          mb={10}

        >


          <Badge

            colorScheme="blue"

            alignSelf="center"

            px={4}

            py={1}

            borderRadius="full"

          >

            Get In Touch

          </Badge>





          <Heading

            size="xl"

            color="blue.900"

          >

            Christ The King Parish – Council 12214

          </Heading>





          <Text

            color="gray.700"

            maxW="2xl"

            mx="auto"

          >

            Knights of Columbus Council based in Mississauga, Ontario.
            Reach out for membership, parish support, or community events.

          </Text>



        </Stack>








        {/* ADDRESS */}

        <Box

          bg="whiteAlpha.900"

          p={6}

          borderRadius="2xl"

          shadow="md"

          mb={10}

          textAlign="center"

        >


          <Heading

            size="sm"

            mb={2}

            color="blue.900"

          >

            Council Location

          </Heading>




          <Text

            fontSize="lg"

            fontWeight="semibold"

          >

            2395 Confederation Pkwy

          </Text>




          <Text color="gray.600">

            Mississauga, ON L5B 3G5

          </Text>



        </Box>









        {/* MAIN */}

        <SimpleGrid

          columns={{base:1, md:2}}

          spacing={10}

        >





          {/* INFO */}

          <VStack

            align="start"

            spacing={5}

            bg="whiteAlpha.900"

            p={8}

            borderRadius="2xl"

            shadow="md"

          >



            <Heading size="md">

              Council Information

            </Heading>




            <Divider />




            <Box>

              <Text fontWeight="bold">

                Email

              </Text>


              <Text color="gray.600">

                info@kofc-council.org

              </Text>


            </Box>





            <Box>

              <Text fontWeight="bold">

                Phone

              </Text>


              <Text color="gray.600">

                (905) 270-1133

              </Text>


            </Box>





            <Box>

              <Text fontWeight="bold">

                Meetings

              </Text>


              <Text color="gray.600">

                Every 2nd Sunday after Mass

              </Text>


            </Box>




          </VStack>









          {/* FORM */}

          <Box

            as="form"

            onSubmit={handleSubmit}

            bg="whiteAlpha.900"

            p={8}

            borderRadius="2xl"

            shadow="md"

          >



            <Stack spacing={4}>


              <Heading size="md">

                Send a Message

              </Heading>





              <Input

                name="name"

                value={form.name}

                onChange={handleChange}

                placeholder="Your name"

                bg="gray.50"

                required

              />





              <Input

                name="email"

                type="email"

                value={form.email}

                onChange={handleChange}

                placeholder="Your email"

                bg="gray.50"

                required

              />





              <Input

                name="subject"

                value={form.subject}

                onChange={handleChange}

                placeholder="Subject"

                bg="gray.50"

              />





              <Textarea

                name="message"

                value={form.message}

                onChange={handleChange}

                placeholder="Write your message..."

                rows={6}

                bg="gray.50"

                required

              />





              <Button

                type="submit"

                colorScheme="blue"

                size="lg"

                isLoading={loading}

                loadingText="Sending..."

              >

                Send Message

              </Button>



            </Stack>



          </Box>





        </SimpleGrid>





      </Container>



    </Box>

  );

}