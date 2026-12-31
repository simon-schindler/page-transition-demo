"use client"

import styles from "./topPage.styles.module.css"
import { Headline } from "./Headline"
import { usePreloadContext } from "./context/PreloadContext"

export function TopPage({headline}:{headline: string}){
    
    const { promises, finish }=usePreloadContext()

    
    return(
        <section 
        className={styles.section}
        >
            <img 
            ref={(el)=>{
                if (!el || finish.current) return

                const promise = el.decode()
                promises.current?.push(promise)
            }}
            src="/page-transition-demo/bg.png" 
            className={styles.img}
            alt=""
            />
            <Headline headline={headline}/>
        </section>
    )
}