import React, { useContext } from "react";
import { UserContext } from "./App";
const CdB=()=>
{
  console.log();
  const User = useContext(UserContext);  
 return(
    <>
    <h1>{User.col}</h1>
    </>
 )
}

export default CdB;