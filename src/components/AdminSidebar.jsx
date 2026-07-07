import {
Stack,
Button
} from "@chakra-ui/react";


export default function AdminSidebar({
activeTab,
setActiveTab
}){


const menus=[

{
id:"dashboard",
label:"Dashboard"
},

{
id:"joins",
label:"Join Requests"
},

{
id:"messages",
label:"Messages"
},

{
id:"events",
label:"Events"
},

{
id:"newsletter",
label:"Newsletter"
},

{
id:"officers",
label:"Officers"
},

{
id:"bulletin",
label:"Bulletin"
},

{
id:"settings",
label:"Settings"
}

];



return (

<Stack spacing={3}>


{
menus.map(menu=>(


Button

key={menu.id}

w="full"

justifyContent="flex-start"

colorScheme={
activeTab===menu.id
?
"blue"
:
"gray"
}

onClick={()=>
setActiveTab(menu.id)
}

>

{menu.label}

</Button>


))
}


</Stack>


);


}