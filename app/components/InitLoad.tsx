"use client"
import { useEffect, useState } from "react"
import styles from "./initLoadStyles.module.css"
import { usePreloadContext } from "./context/PreloadContext"

export function InitLoad(){
    const { promises }=usePreloadContext()
    
    const [loaded, setLoaded]=useState(false)

    useEffect(()=>{
        if(promises.current){
            Promise.all(promises.current).then(()=>{
                setLoaded(true)
            })
        }else{
            setLoaded(true)
        }
    },[])

    return(
        <div className={`${styles.div} ${loaded ? styles.loaded : ''} `}/>
    )
}