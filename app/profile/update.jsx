"use client";
import { useState } from "react";
import { FaRegPaperPlane } from "react-icons/fa";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/config/firebase.config";

export default function Update({session}) {
    const name = session?.user?.name
    const [currentName, setCurrentName] = useState(name)

    const handleUpdate = async (id) => {
        try {
            const docRef = doc(db, "users", id);
      
            await updateDoc(docRef, {
  name: currentName
});

        } catch(error) {
            console.error("Error>>>>>>>", error)
            alert("Oops, somrthing went wrong")
        }
        
    }
return (
 <blockquote className="flex flex-col items-center gap-5">
                    <h2 className="text-xl font-semibold text-gray-800">Update your profile</h2>
                    <div className="flex flex-col items-center justify-center gap-3">
                        <input obChange={(e)=> setCurrentName(e.target.value)}value={currentName}
                         type="text" placeholder="Enter a new name..." className="w-full outline-none border border-gray-300 px-3 py-2 rounded-md" />
                        <button onClick={()=>handleUpdate(uid)}  className="flex items-center justify-center gap-2 bg-purple-600 text-white py-2.5 w-full roun ded-md hover:bg-purple-500 transition-all duration-200">Update<FaRegPaperPlane /></button>
                    </div>
                </blockquote>
)
}
