"use client"
import { useEffect, useState } from "react"
import styles from "./initLoadStyles.module.css"

import { usePreloader } from "./preload/usePreloader"

export function InitLoad(){
    const promises =usePreloader(['/page-transition-demo/bg.png'])
    
    const [loaded, setLoaded]=useState(false)

    useEffect(()=>{
        if(promises.current.length > 0){
            Promise.all(promises.current).finally(()=>{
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