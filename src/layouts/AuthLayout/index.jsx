import { Outlet } from "react-router-dom";
import styles from './style.module.css'

function AuthLayout(){
    return(
        <div className={styles.container}>
            <div className={styles.card}>
                <Outlet />
            </div>
        </div>
    )
}
export default AuthLayout