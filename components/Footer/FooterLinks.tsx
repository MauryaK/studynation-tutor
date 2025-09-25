'use client'
import Link from "next/link";

import { TutorClassListProps } from "@/type/types";
import { useState } from "react";
export default function FooterLink({ homeTutorClassWise }: TutorClassListProps){
    const [visibleItems, SetvisibleItems] = useState(5)
    let listItems = homeTutorClassWise.list.slice(0, visibleItems);
    function HandelVisible() {
        if(visibleItems == homeTutorClassWise.list.length){
            SetvisibleItems(5)
        }
        else{
            SetvisibleItems(homeTutorClassWise.list.length)
        }
    }
    return(
        <>
            <div className="text-[14px] font-bold text-black uppercase mb-3">{homeTutorClassWise.title}</div>
                <ul className="text-[12px] text-[#666] mb-3">
                    {
                        listItems.map(({name, url},i)=>(
                            <li key={i}><Link className="py-[2px] block" href={url}>{name}</Link></li>                            
                        ))
                    }
                    {
                        homeTutorClassWise.list.length > 8 ? <button type="button" onClick={HandelVisible}>{visibleItems == 5 ? "Show More +" : "Show Less -"}</button> : null
                    }
                    
                </ul>
        </>
    )
}