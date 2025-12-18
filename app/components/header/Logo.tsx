"use client";
import { useRouter } from "next/navigation";
export default function Logo() {
  const router=useRouter();
  return (
    <section className="logo">
      <div className="block h-[80px] w-[100px] cursor-pointer" onClick={()=>router.push("/")}>
        <img
          src="/logo.png"
          alt="Logo"
          className="h-full w-full object-contain"
        />
      </div>
    </section>
  );
}

