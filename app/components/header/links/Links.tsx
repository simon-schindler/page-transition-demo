"use client"

import Link from "next/link"
import { useActiveLink } from "page-transition"

export function Links(){
    const { saveRef } = useActiveLink()

    const links =[
        {linkName: "HOME", href: "/"},
        {linkName: "ABOUT", href: "/about"},
        {linkName: "CONTACT", href: "/contact"}
    ]
    
    return(
        <ul>
            {
                links.map((link, i)=>(
                    <li key={i} ref={saveRef(link.href)}>
                        <Link 
                        href={link.href}
                        scroll={false}
                        >
                            {link.linkName}
                        </Link>
                    </li>
                ))
            }

        </ul>
    )
}