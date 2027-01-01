"use client"
import { useEffect, useState } from "react"
import styles from "./initLoadStyles.module.css"

import { usePreloader } from "./preload/usePreloader"

export function InitLoad(){
    const promises =usePreloader(['/page-transition-demo/bg.png','/page-transition-demo/error.png'])
    
    const [loaded, setLoaded]=useState(false)

    useEffect(()=>{
        if(promises.current.length > 0){
            Promise.allSettled(promises.current).then((results)=>{
                for(const result of results){
                    if(result.status === 'rejected'){
                        console.warn(result.reason)
                    }
                }
            }).finally(()=>{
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