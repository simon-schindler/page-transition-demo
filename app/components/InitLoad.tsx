"use client"
import { useEffect, useState } from "react"
import styles from "./initLoadStyles.module.css"
export function InitLoad(){
    
    const [loaded, setLoaded]=useState(false)

    useEffect(()=>{
        setLoaded(true)
    },[])

    return(
        <div className={`${styles.div} ${loaded ? styles.loaded : ''} `}/>
    )
}