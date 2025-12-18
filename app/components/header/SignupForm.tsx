"use client";

import { useState } from "react";
import { RiUserAddLine } from "react-icons/ri";
import SignupModal from "../SignupModal";
interface Colors{
   color:string,
   text:string
}
export default function SignupForm({color="text-primary",text="text-black"}:Colors) {
  const [isOpen,setIsOpen]=useState(false);
  return (
    <>
    <div className="flex items-center gap-2 font-medium cursor-pointer" onClick={()=>setIsOpen(true)}>
      <RiUserAddLine size={25} className={`${color} group-hover:text-white`}/>
      <p className={`${text} group-hover:text-white font-bold`}> SIGN  UP</p>
    </div>
    <SignupModal isOpen={isOpen}  onClose={() => setIsOpen(false)}/>
    </>
  )
}
