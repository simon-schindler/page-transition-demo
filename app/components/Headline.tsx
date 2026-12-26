"use client"

import styles from "./headlineStyles.module.css"
interface Props{
    headline: string
}
export function Headline({headline}:Props){
    return(
        <h1 className={styles.h1}>
            <div className={styles.headline}>
                { headline }
            </div>
        </h1>
    )
}
