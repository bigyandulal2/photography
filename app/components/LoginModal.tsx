"use client";

import { Dispatch, SetStateAction, useState } from "react";
import { FiX } from "react-icons/fi";
import { isValidNepaliPhone,isValidEmail } from "../utils/validator";

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: SignupModalProps) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    if(!formData.email || !formData.password ){
       alert("please fill up the form");
       setLoading(false);
        return;
    }
    if(!isValidEmail(formData.email)){
       alert("please enter the correct email format");
       setLoading(false);
       return;
    }
    const formDataToSend=new FormData();
 
    formDataToSend.append("email",formData.email);
    formDataToSend.append("password",formData.password);
  

    // sending form data to the backend routes
    try{
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/login`, {
        method: "POST",
        body: formDataToSend,
      });
      if(!res.ok){
         throw new Error("something went wrong");
      }
      setLoading(false);
      const data=await res.json();
      console.log(data);

    }
    catch(error){
  console.log("error here causing is why let you know",error);
   setLoading(false);

    }
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="relative w-full max-w-md bg-white rounded-xl p-6 shadow-lg">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-gray-500 hover:text-black"
        >
          <FiX size={22} />
        </button>

        <h2 className="mb-4 text-2xl font-bold uppercase">Login</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Email */}
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-medium">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-medium">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Terms */}
          <div className="flex items-center gap-2 text-[13px]">
            <input type="checkbox" id="terms-conditions" className="w-4 h-4" required />
            <label htmlFor="terms-conditions">
              By clicking Sign Up, you agree to Membership Agreement *
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-2 rounded-md font-bold hover:bg-gray-800 disabled:opacity-50"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>

          {/* Login Link */}
          <div className="flex justify-end">
            <a href="#" className="text-blue-600 font-bold hover:underline uppercase">Signup</a>
          </div>
        </form>
      </div>
    </div>
  );
}
