import React from 'react';
import { PricingTable } from '@clerk/clerk-react';

const Plan = () => {
  return (
    <div className="max-w-2xl mx-auto z-20 my-20">
      <div className="text-center">
        <h2 className="text-slate-700 text-[42px] font-semibold">
          Choose your plan
        </h2>
        <p className="text-gray-500 max-w-lg mx-auto">
          Start for free and scale up as you grow. Find the perfect plan for your content creation needs.
        </p>
      </div>

      <div className="mt-14 max-sm:mx-8">
        <PricingTable 
          publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY} 
          plan="default"  // <-- use your actual plan ID from Clerk dashboard
        />
      </div>
    </div>
  );
};

export default Plan;
