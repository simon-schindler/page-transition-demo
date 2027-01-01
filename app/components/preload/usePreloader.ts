"use client"

import {useEffect, useRef} from "react";
import type { RefObject } from "react";
export function usePreloader(srcs:string[]):RefObject<Promise<void>[]>{
    
    const promises = useRef<Promise<void>[]>([])
    
    useEffect(()=>{
        promises.current = srcs.map((src)=>{
            const image = new Image()
            image.src = src
            return image.decode().catch((error)=>{
                throw new Error(`Image: ${src} decode Error`,{cause: error})
            })
        })
    },[])

    return promises
}