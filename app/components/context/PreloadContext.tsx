"use client"
import { createContext, useContext, useRef } from "react"
import type { ReactNode, RefObject } from "react"
interface ContextProps{
    promises: RefObject<(Promise<void>[])|null>
    finish: RefObject<boolean>
}
const PreloadContext = createContext<ContextProps|null>(null)

export function usePreloadContext(){
    const context = useContext(PreloadContext)
    if(!context)throw new Error('usePreladContext in Provider!')
        return context
}

export function PreloadContextProvider({children}:{children:ReactNode}){
    const promises =useRef(null)
    const finish = useRef(false)
    return(
        <PreloadContext value={{promises, finish}}>
            {children}
        </PreloadContext>
    )
}