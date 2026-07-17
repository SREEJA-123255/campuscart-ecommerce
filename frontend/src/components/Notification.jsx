import React,{useContext} from "react";

import {CartContext} from "../context/CartContext";


function Notification(){


const {message}=useContext(CartContext);



if(!message)

return null;



return(

<div className="notification">

{message}

</div>

)

}


export default Notification;