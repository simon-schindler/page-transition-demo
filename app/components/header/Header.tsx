"use client"

import { useEffect, useState } from 'react'

import styles from './header.styles.module.css'

import { Logo } from './logo/Logo'

import { DesktopMenu } from './links/DesktopMenu'
import { MobilMenu } from './links/MobilMenu'

export function Header(){

    const [mobil, setMobil]=useState(true)
    const [desktop, setDesktop]=useState(true)
    
    useEffect(()=>{
        const m = matchMedia("(max-width: 749px)")
        
        setMobil(m.matches)
        setDesktop(!m.matches)
        const handleChange=(e: MediaQueryListEvent)=>{
            setMobil(e.matches)
            setDesktop(!e.matches)
            document.documentElement.style.setProperty('--animation', 'fadeIn 0.4s linear forwards')
        }

        m.addEventListener('change', handleChange)
        return()=>m.removeEventListener('change', handleChange)
    },[])

    return(
        <header className={styles.header}>
            <Logo/>
            {
                mobil && <MobilMenu/>
            }
            {
                desktop && <DesktopMenu/>
            }
        </header>
    )
}