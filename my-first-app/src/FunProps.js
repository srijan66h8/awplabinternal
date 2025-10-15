import React from "react";
function DisplayProps(Props)
{
    return(
        <div style={{textAlign:"center", background:"lightgreen"}}>
            <h2>Name : {Props.name}</h2>
            <h2>Age : {Props.age}</h2>
            <h2>course : {Props.course}</h2>
        </div>
        
    )
}
export default DisplayProps
