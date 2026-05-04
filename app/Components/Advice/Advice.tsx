import React from "react";
import { useGlobalContext } from "@/app/context/globalContext";

function Advice() {
  const { advice } = useGlobalContext();

  return (
    // <div className="py-2 px-4 border rounded-lg shadow-md dark:bg-dark-grey text-sm text-gray-800 dark:text-gray-200">
    // 	{advice ? <p>{advice}</p> : <p>No advice available at the moment.</p>}
    // </div>
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80 backdrop-blur-md">
      <p>{advice || "No advice available at the moment."}</p>
    </div>
  );
}

export default Advice;
