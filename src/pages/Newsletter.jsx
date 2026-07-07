import {
  Box,
  Container,
  Heading,
  Text,
  Stack,
  Badge,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Button,
  Input,
  Select,
  SimpleGrid,
  Spinner,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";


export default function Newsletter() {

  const [newsletters, setNewsletters] = useState([]);
  const [filteredNewsletters, setFilteredNewsletters] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [year, setYear] = useState("all");


  // ===============================
  // FETCH NEWSLETTERS
  // ===============================

  useEffect(() => {

    fetchNewsletters();

  }, []);



  async function fetchNewsletters() {

    setLoading(true);


    const { data, error } = await supabase
      .from("newsletters")
      .select("*")
      .order("published_date", {
        ascending: false,
      });


    if(error){

      console.error(error);

      setLoading(false);

      return;
    }


    setNewsletters(data || []);

    setFilteredNewsletters(data || []);

    setLoading(false);

  }



  // ===============================
  // SEARCH + FILTER
  // ===============================

  useEffect(()=>{


    let results = newsletters;


    if(search){

      results = results.filter((item)=>

        item.title
        ?.toLowerCase()
        .includes(search.toLowerCase())

        ||

        item.month
        ?.toLowerCase()
        .includes(search.toLowerCase())

      );

    }



    if(year !== "all"){

      results = results.filter(
        item => item.year === Number(year)
      );

    }


    setFilteredNewsletters(results);


  },[search,year,newsletters]);




  return (

    <Box bg="gray.50" minH="100vh" py={16}>

      <Container maxW="6xl">


        {/* HEADER */}

        <Stack
          spacing={4}
          textAlign="center"
          mb={12}
        >

          <Badge
            colorScheme="blue"
            alignSelf="center"
            px={4}
            py={1}
            borderRadius="full"
          >
            Monthly Updates
          </Badge>


          <Heading size="xl">
            Council Newsletter
          </Heading>


          <Text
            color="gray.600"
            maxW="3xl"
            mx="auto"
          >
            Stay informed with Knights of Columbus Council
            announcements, parish activities, events,
            and community updates.
          </Text>


        </Stack>



        {/* INTRO */}

        <Box
          bg="white"
          p={8}
          borderRadius="2xl"
          boxShadow="sm"
          mb={10}
        >

          <Heading size="md" mb={4}>
            Stay Connected With Our Council
          </Heading>


          <Text
            color="gray.600"
            lineHeight="1.8"
          >
            Our newsletter provides members and parishioners
            with updates about council meetings, charitable
            activities, upcoming events, and important
            announcements.
          </Text>


        </Box>





        {/* FILTERS */}

        <SimpleGrid
          columns={{
            base:1,
            md:2
          }}
          spacing={4}
          mb={8}
        >


          <Input

            placeholder="Search newsletters..."

            bg="white"

            value={search}

            onChange={(e)=>setSearch(e.target.value)}

          />



          <Select

            bg="white"

            value={year}

            onChange={(e)=>setYear(e.target.value)}

          >

            <option value="all">
              All Years
            </option>

            <option value="2026">
              2026
            </option>

            <option value="2025">
              2025
            </option>


          </Select>


        </SimpleGrid>





        {/* TABLE */}

        <Box
          bg="white"
          borderRadius="2xl"
          boxShadow="sm"
          overflow="hidden"
        >


          <Box p={6}>

            <Heading size="md">
              Newsletter Archive
            </Heading>

          </Box>



          {
            loading ? (

              <Stack
                align="center"
                py={10}
              >

                <Spinner size="lg"/>

                <Text>
                  Loading newsletters...
                </Text>

              </Stack>


            )


            :

            filteredNewsletters.length === 0 ? (

              <Alert status="info">

                <AlertIcon/>

                No newsletters found.

              </Alert>


            )


            :

            (

            <Table variant="simple">


              <Thead bg="blue.50">

                <Tr>

                  <Th>
                    Month
                  </Th>

                  <Th>
                    Newsletter
                  </Th>

                  <Th>
                    Description
                  </Th>

                  <Th>
                    Action
                  </Th>

                </Tr>


              </Thead>



              <Tbody>


                {
                filteredNewsletters.map((newsletter)=>(


                  <Tr key={newsletter.id}>


                    <Td fontWeight="600">

                      {newsletter.month}

                    </Td>



                    <Td>

                      {newsletter.title}

                    </Td>



                    <Td color="gray.600">

                      {newsletter.description}

                    </Td>




                    <Td>


                      {
                      newsletter.file_url && (

                      <Button

                        as="a"

                        href={newsletter.file_url}

                        target="_blank"

                        colorScheme="blue"

                        size="sm"

                      >

                        Download PDF

                      </Button>

                      )

                      }


                    </Td>



                  </Tr>


                ))

                }


              </Tbody>


            </Table>

            )

          }


        </Box>





        {/* FOOTER MESSAGE */}

        <Box

          mt={10}

          bg="blue.900"

          color="white"

          p={8}

          borderRadius="2xl"

          textAlign="center"

        >

          <Heading size="md" mb={3}>

            Council Communication

          </Heading>


          <Text opacity={0.9}>

            Monthly newsletters help keep our Knights,
            parish members, and community connected.

          </Text>


        </Box>




      </Container>


    </Box>

  );

}