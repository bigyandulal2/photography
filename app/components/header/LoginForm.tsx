"use client";
import { useState } from "react";
import { RiUserLine } from "react-icons/ri";
import LoginModal from "../LoginModal";
interface Colors{
  color:string,
  text:string
}
export default function LoginForm({color="text-primary",text="text-black"}:Colors) {
  const [isOpen,setIsOpen]=useState(false);
  return (
    <>
    <div className='flex items-center gap-2 font-medium cursor-pointer' onClick={()=>setIsOpen(true)}>
      <RiUserLine size={25} className={`${color} `}/>
       <p className={`${text} font-bold   `}>  LOGIN    </p> 
    </div>
    {isOpen && <LoginModal isOpen={isOpen} onClose={()=>setIsOpen(false)}/>}
   
    </>
  )
}
