import { NextRequest, NextResponse } from "next/server";
import { isValidNepaliPhone,isValidEmail } from "@/app/utils/validator";
import fs from "fs";
import path from "path";
export async function POST(request:NextRequest):Promise<NextResponse>{
  try{
     const formData=await request.formData();
     const name=formData.get("name")?.toString() || "";
     const email=formData.get("email")?.toString() || "";
     const password=formData.get("password")?.toString() || "";
     const phone = formData.get("phone")?.toString() || "";
     if(!isValidEmail(email)){ 
        return NextResponse.json({message:"invalid email"},{status:400});
     }
     if(!isValidNepaliPhone(phone)){
         return NextResponse.json({message:"Please enter the valid nepali number format"},{status:400});
     }
     const newUser={
        name,email,password,phone
   }
      // Define path to JSON file
    const filePath = path.join(process.cwd(), "shreeyantra.json");
       // Read existing data
       let existingData: any[] = [];
       if (fs.existsSync(filePath)) {
         const fileContents = fs.readFileSync(filePath, "utf-8");
         existingData = fileContents ? JSON.parse(fileContents) : [];
       }
        // Add new user
    existingData.push(newUser);
     // Write back to file
     fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2), "utf-8");
     return NextResponse.json({ message: "Success", data: newUser }, { status: 200 });
  }
  catch(error){
    return NextResponse.json({ message: "Error", error }, { status: 500 });
  }
}