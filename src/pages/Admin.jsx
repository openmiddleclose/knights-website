import {
  Box,
  Container,
  Heading,
  Badge,
  Text,
  Stack,
  Button,
  Flex,
  Input,
  Textarea,
  Spinner,
  SimpleGrid,
  Divider,
} from "@chakra-ui/react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";


export default function Admin() {


  const [user,setUser] = useState(null);

  const [loading,setLoading] = useState(true);


  const [joins,setJoins] = useState([]);

  const [messages,setMessages] = useState([]);

  const [newsletterCount,setNewsletterCount] = useState(0);


  const [activeTab,setActiveTab] = useState("dashboard");


  const [updatingId,setUpdatingId] = useState(null);



  const [eventForm,setEventForm] = useState({

    title:"",
    description:"",
    event_date:"",
    location:""

  });



  const navigate = useNavigate();



  // ======================
  // AUTH
  // ======================

  useEffect(()=>{


    const checkUser = async()=>{


      const {
        data,
        error
      } = await supabase.auth.getUser();



      if(error || !data.user){

        navigate("/login");

        return;

      }


      setUser(data.user);

      setLoading(false);


    };



    checkUser();



    const {
      data:listener
    } = supabase.auth.onAuthStateChange(

      (_event,session)=>{

        if(!session){

          navigate("/login");

        }

      }

    );



    return ()=>listener.subscription.unsubscribe();



  },[navigate]);





  // ======================
  // FETCH DATA
  // ======================


  const fetchJoins = async()=>{


    const {
      data
    } = await supabase

    .from("join_requests")

    .select("*")

    .order(
      "created_at",
      {
        ascending:false
      }
    );


    setJoins(data || []);


  };




  const fetchMessages = async()=>{


    const {
      data
    } = await supabase

    .from("contact_messages")

    .select("*")

    .order(
      "created_at",
      {
        ascending:false
      }
    );


    setMessages(data || []);


  };




  const fetchNewsletterCount = async()=>{


    const {
      count
    } = await supabase

    .from("newsletters")

    .select(
      "*",
      {
        count:"exact",
        head:true
      }
    );


    setNewsletterCount(count || 0);


  };





  useEffect(()=>{


    fetchJoins();

    fetchMessages();

    fetchNewsletterCount();


  },[]);







  // ======================
  // JOIN STATUS
  // ======================


  const updateStatus = async(id,status)=>{


    setUpdatingId(id);



    await supabase

    .from("join_requests")

    .update({
      status
    })

    .eq(
      "id",
      id
    );



    await fetchJoins();



    setUpdatingId(null);


  };







  // ======================
  // EVENTS
  // ======================


  const createEvent = async()=>{


    const {
      error
    } = await supabase

    .from("events")

    .insert([
      eventForm
    ]);



    if(error){

      alert(error.message);

      return;

    }



    alert("Event created");



    setEventForm({

      title:"",
      description:"",
      event_date:"",
      location:""

    });


  };







  const logout = async()=>{


    await supabase.auth.signOut();

    navigate("/login");


  };






  if(loading){

    return (

      <Box p={10}>

        <Spinner size="xl"/>

      </Box>

    );

  }







  return (

<Box
bg="gray.50"
minH="100vh"
py={10}
>


<Container maxW="7xl">



{/* HEADER */}

<Flex
justify="space-between"
align="center"
mb={8}
>


<Stack>

<Badge colorScheme="red">
Admin Panel
</Badge>


<Heading>
Council Dashboard
</Heading>


<Text>
{user?.email}
</Text>


</Stack>



<Button
colorScheme="red"
onClick={logout}
>
Logout
</Button>


</Flex>





{/* DASHBOARD CARDS */}

<SimpleGrid
columns={{
base:1,
md:3
}}
spacing={6}
mb={10}
>


<Box bg="white" p={6} borderRadius="xl">

<Heading size="md">
Join Requests
</Heading>

<Text fontSize="3xl">
{joins.length}
</Text>

</Box>



<Box bg="white" p={6} borderRadius="xl">

<Heading size="md">
Messages
</Heading>

<Text fontSize="3xl">
{messages.length}
</Text>

</Box>




<Box bg="white" p={6} borderRadius="xl">

<Heading size="md">
Newsletters
</Heading>

<Text fontSize="3xl">
{newsletterCount}
</Text>

</Box>


</SimpleGrid>







{/* NAVIGATION */}

<Flex
gap={3}
mb={6}
wrap="wrap"
>


{
[
"dashboard",
"joins",
"messages",
"events",
"newsletter"
].map(tab=>(


<Button

key={tab}

colorScheme={
activeTab===tab
?
"blue"
:
"gray"
}

onClick={()=>setActiveTab(tab)}

>

{tab.toUpperCase()}

</Button>


))

}



</Flex>







{/* DASHBOARD */}

{
activeTab==="dashboard" &&

<Box
bg="white"
p={8}
borderRadius="xl"
>

<Heading mb={4}>
Welcome Administrator
</Heading>


<Text color="gray.600">

Manage council applications,
events, newsletters, and
community communication.

</Text>


</Box>

}









{/* JOIN REQUESTS */}

{
activeTab==="joins" &&

<Box bg="white" p={6}>


{
joins.map(j=>(


<Box
key={j.id}
py={5}
>

<Text fontWeight="bold">
{j.name}
</Text>


<Text>
{j.email}
</Text>


<Badge mt={2}>
{j.status || "pending"}
</Badge>



<Flex gap={3} mt={3}>


<Button
size="sm"
colorScheme="green"
isLoading={
updatingId===j.id
}
onClick={()=>
updateStatus(
j.id,
"approved"
)
}
>
Approve
</Button>



<Button
size="sm"
colorScheme="red"
onClick={()=>
updateStatus(
j.id,
"rejected"
)
}
>
Reject
</Button>


</Flex>


<Divider mt={5}/>


</Box>


))

}


</Box>

}









{/* MESSAGES */}

{
activeTab==="messages" &&

<Box bg="white" p={6}>


{
messages.map(m=>(


<Box
key={m.id}
py={4}
>

<Text fontWeight="bold">
{m.name}
</Text>


<Text>
{m.email}
</Text>


<Text>
{m.message}
</Text>


<Divider mt={4}/>


</Box>


))

}


</Box>

}









{/* EVENTS */}

{
activeTab==="events" &&

<Box bg="white" p={6}>


<Stack spacing={4}>


<Input
placeholder="Title"
value={eventForm.title}
onChange={
e=>setEventForm({
...eventForm,
title:e.target.value
})
}
/>



<Input
placeholder="Date"
value={eventForm.event_date}
onChange={
e=>setEventForm({
...eventForm,
event_date:e.target.value
})
}
/>



<Input
placeholder="Location"
value={eventForm.location}
onChange={
e=>setEventForm({
...eventForm,
location:e.target.value
})
}
/>



<Textarea
placeholder="Description"
value={eventForm.description}
onChange={
e=>setEventForm({
...eventForm,
description:e.target.value
})
}
/>



<Button
colorScheme="blue"
onClick={createEvent}
>
Create Event
</Button>


</Stack>


</Box>

}








{/* NEWSLETTER */}

{
activeTab==="newsletter" &&

<Box
bg="white"
p={8}
borderRadius="xl"
>

<Heading mb={4}>
Newsletter Management
</Heading>


<Text color="gray.600">

Newsletter upload dashboard will be connected here.

Features:

</Text>


<Text mt={4}>
• Upload PDF newsletters
<br/>
• Add month and year
<br/>
• Publish announcements
<br/>
• Delete old newsletters
</Text>


<Button
mt={6}
colorScheme="blue"
onClick={()=>
navigate("/admin/newsletter")
}
>
Open Newsletter Manager
</Button>


</Box>

}



</Container>

</Box>


  );

}