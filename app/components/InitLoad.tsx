"use client"
import { useEffect, useState } from "react"
import styles from "./initLoadStyles.module.css"
import { usePreloadContext } from "./context/PreloadContext"

export function InitLoad(){
    const { promises, finish }=usePreloadContext()
    
    const [loaded, setLoaded]=useState(false)

    useEffect(()=>{
        if(promises.current){
            Promise.all(promises.current).finally(()=>{
                setLoaded(true)
                finish.current=true
            })
        }else{
            setLoaded(true)
        }
    },[])

    return(
        <div className={`${styles.div} ${loaded ? styles.loaded : ''} `}/>
    )
}