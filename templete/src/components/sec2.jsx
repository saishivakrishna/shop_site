import React from  'react'
import './sec2.css'

const Sec2=()=>{
   const  categortCard=[{title:"WOMEN'S",img:"https://coloshop-template.vercel.app/images/banner_1.jpg"},{title:"ACCESSORES",img:"https://coloshop-template.vercel.app/images/banner_2.jpg"},{title:"MEN'S",img:"https://coloshop-template.vercel.app/images/banner_3.jpg"}]
    return(
       <div style={{display:"flex",gap:"30px",padding:"50px",justifyContent:"center"}}>
{categortCard.map((value,index)=>
<div key={index} style={{position:"relative"}}>
    <img src={value.img} height="265px" width="340px"/>
    <p className="text" style={{position:"absolute",zIndex:1,top:"75px",left:"130px",fontSize:"20px",backgroundColor:"white",padding:"20px",fontWeight:"bolder"}}>{value.title}</p>
</div>

)}

       </div>

        )
    
}
export default Sec2