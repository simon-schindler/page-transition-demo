"use client"

import {useEffect, useRef} from "react";
import type { RefObject } from "react";
export function usePreloader(srcs:string[]):RefObject<Promise<void>[]>{
    const promises = useRef<Promise<void>[]>([])
    useEffect(()=>{
        for(const src of srcs){
            const image = new Image()
            image.src = src
            const promise = image.decode()
            promises.current.push(promise)
        }
    },[])

    return promises
}