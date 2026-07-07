import {
  Box,
  Container,
  Heading,
  Text,
  Stack,
  Badge,
  Button,
  Spinner,
  Center,
} from "@chakra-ui/react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";


export default function Bulletin() {


  const [bulletins, setBulletins] = useState([]);

  const [loading, setLoading] = useState(true);


  const navigate = useNavigate();



  const fetchBulletins = async()=>{


    const {
      data,
      error
    } = await supabase
      .from("bulletins")
      .select("*")
      .order("created_at", {
        ascending:false
      });



    if(error){

      console.error(
        "Bulletin fetch error:",
        error.message
      );

      setLoading(false);

      return;

    }



    setBulletins(data || []);

    setLoading(false);


  };




  useEffect(()=>{

    fetchBulletins();

  },[]);







  return (

    <Box
      bg="gray.50"
      minH="100vh"
      py={12}
    >


      <Container maxW="5xl">


        {/* HEADER */}

        <Stack
          spacing={3}
          textAlign="center"
          mb={10}
        >

          <Badge
            colorScheme="blue"
            alignSelf="center"
            px={3}
            py={1}
          >
            Parish Updates
          </Badge>


          <Heading size="xl">
            Church Bulletin
          </Heading>


          <Text color="gray.600">
            Stay informed with the latest announcements from the parish and Knights of Columbus council.
          </Text>


        </Stack>







        {
          loading ? (

            <Center py={20}>
              <Spinner size="xl"/>
            </Center>


          ) : (


            <Stack spacing={6}>


              {
                bulletins.length === 0 ? (

                  <Text>
                    No bulletin announcements available.
                  </Text>


                ) : (


                  bulletins.map((item,index)=>(


                    <Box
                      key={item.id}
                      bg="white"
                      p={6}
                      borderRadius="lg"
                      boxShadow="md"
                    >


                      <Stack spacing={2}>


                        <Heading size="md">
                          {item.title}
                        </Heading>



                        <Badge
                          colorScheme="green"
                          width="fit-content"
                        >
                          {item.date}
                        </Badge>



                        <Text
                          color="gray.600"
                          fontSize="sm"
                        >
                          {item.content}
                        </Text>


                      </Stack>




                      {
                        index !== bulletins.length - 1 && (

                          <Box
                            mt={6}
                            borderTop="1px solid"
                            borderColor="gray.200"
                          />

                        )
                      }



                    </Box>


                  ))


                )
              }



            </Stack>


          )
        }








        {/* CTA */}

        <Box
          textAlign="center"
          mt={12}
        >

          <Heading
            size="md"
            mb={3}
          >
            Want to stay updated?
          </Heading>



          <Text
            mb={4}
            color="gray.600"
          >
            Join the Knights or contact the parish for more information.
          </Text>



          <Button
            colorScheme="blue"
            size="lg"
            onClick={() => navigate("/contact")}
          >
            Contact Us
          </Button>


        </Box>



      </Container>


    </Box>

  );

}