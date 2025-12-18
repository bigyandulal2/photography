"use client";
import { useState } from "react";

interface Plan {
    title: string;
    description: string;
    options: string[];
    prices: {
      price: number;
      period: string;
      note?: string;
      billing: string[];
    }[];
  }
  interface RenderPlanProps {
    subscriptionPlans: Plan;
  }

  const subscriptionPlans: Plan = {
    title: "Subscription",
    description: "Choose a monthly plan for the best bang for your buck.",
    options: ["10 images", "50 images", "350 images", "750 images"],
    prices: [
      {
        price: 29,
        period: "month",
        note: "1st month free. Cancel anytime within the 1st month.*",
        billing: [
          "Monthly, no contract — $49/mo",
          "Annual billed monthly — $29/mo",
          "Annual billed upfront — $299/yr",
        ],
      },
    ],
  };
  
  const onDemandPlans: Plan = {
    title: "On-demand packs",
    description:
      "Get the images you need when you need them—no commitments.",
    options: ["10 images", "50 images"],
    prices: [
      {
        price: 29,
        period: "month",
        note: "1st month free. Cancel anytime within the 1st month.*",
        billing: [
          "Monthly, no contract — $49/mo",
          "Annual billed monthly — $29/mo",
          "Annual billed upfront — $299/yr",
        ],
      },
    ],
  };

  export default function PricingPlans() {
   
    return (
      <section className=" px-[20px] md:px-[40px] md:px-[80px]  py-[70px]">
        <div className="">
          <div className=" grid grid-cols-1 lg:grid-cols-2 gap-4">
         
             <RenderPlan subscriptionPlans={subscriptionPlans}/>
            
           <RenderPlan subscriptionPlans={onDemandPlans}/>
          </div>
        </div>
      </section>
    );
  }
  function RenderPlan({subscriptionPlans}:RenderPlanProps){
    const [subscriptionOptions,setSubscriptionOptions]=useState("10 images");

     return (
     <>
     <div className="p-[30px] bg-white text-[#666] shadow-[0_5px_15px_rgba(0,0,0,0.08)]">
        <div className="  center-flex flex-col mb-4">
          <h3 className="text-primary text-[1.5rem]">{subscriptionPlans.title}</h3>
          <span className="text-[14px]">{subscriptionPlans.description}</span>
        </div>
  
        <ul className="flex flex-wrap ml-[-20px] p-0 gap-4 justify-center">
  {subscriptionPlans.options.map((opt, i) => {
    const isActive = opt === subscriptionOptions;

    return (
      <li
        key={i}
        onClick={() => setSubscriptionOptions(opt)}
        className={`
          cursor-pointer btn p-2 select-none
          ${isActive ? "bg-primary text-white" : "text-black"}
          hover:bg-[#d20000] hover:text-white
        `}
      >
        {opt}
      </li>
    );
  })}
</ul>


        <ul className="space-y-4">
          {subscriptionPlans.prices.map((price, idx) => (
            <li key={idx} className="text-center">
              <div className="price">
                <span className="text-[50px] text-[#333] font-[500] leading-normal">
                  <sup>$</sup>
                  {price.price}
                  <small className="text-[20px]">/{price.period}</small>
                </span>
                {price.note && <p className="text-sm">{price.note}</p>}
  
                <div className="uk-margin my-2">
                  <select className="w-[80%] text-center  py-2 border-gray-200 border-b-1 outline-none">
                    {price.billing.map((bill, i) => (
                      <option key={i} >{bill}</option>
                    ))}
                  </select>
                </div>
  
                <div className="bg-primary p-3 btn btn-primary w-[80%] flex justify-center mx-auto mt-4 ">   <button className="text-white ">
                  Buy Now
                </button>            </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
     </>
     )
     
  }