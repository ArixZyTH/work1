import React from 'react'

const ConditionBasic = () => {
    console.log(Boolean(""));
    console.log(Boolean("0"));
    console.log(Boolean("null"));
    console.log(Boolean("NaN"));
    console.log(Boolean("undefined"));
  
  const user = "ADMIN";
  
//   if(user) {
//     // true
//     return <h1>Hello {user}</h1>
//   }else{
//     // false
//     return <h1>Please Login</h1>
//   }
    // if(condition){
    // }else{

    // }


    return <div>
        {/* {user || "Annonymous"}
        {
            user && <h1>Logout</h1>
        } */}

        {
            user === "ADMIN"
            ? "Welcome ADMIN"
            : user === "USER"
            ? "Welcome User"
            : "Welcome Guest" 
        }




    </div>
  
}

export default ConditionBasic