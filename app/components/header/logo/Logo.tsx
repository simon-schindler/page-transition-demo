import Link from "next/link"
import styles from "./logoStyles.module.css"

export function Logo(){
    return(
        <>
            <div className={styles.wrapper}>
                <Link 
                href="/"
                scroll={false}
                >
                page-transition
                </Link>
            </div>
            <div className={styles.version}>
                v0.6.2
            </div>
        </>
        
    )
}
