"use client"
import { createContext, useContext, useRef } from "react"
import type { ReactNode, RefObject } from "react"
interface ContextProps{
    promises: RefObject<(Promise<void>[])|null>
}
const PreloadContext = createContext<ContextProps|null>(null)

export function usePreloadContext(){
    const context = useContext(PreloadContext)
    if(!context)throw new Error('usePreladContext in Provider!')
        return context
}

export function PreloadContextProvider({children}:{children:ReactNode}){
    const promises =useRef(null)
    return(
        <PreloadContext value={{promises}}>
            {children}
        </PreloadContext>
    )
}