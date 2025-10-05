import { useState } from "react";
import styles from "../styles/Home.module.css";

export default function Profile() {
    const [loggedIn, setLoggedIn] = useState<boolean>(false);

    return (
        <div className={styles.card}>
            <h3>User Profile</h3>
            {loggedIn ? (
                <>
                    <p>Welcome, Ekam Singh!</p>
                    <button className={styles.button} onClick={() => setLoggedIn(false)}>Logout</button>
                </>
            ) : (
                <>
                    <p>Please log in to view your profile.</p>
                    <button className={styles.button} onClick={() => setLoggedIn(true)}>Login</button>
                </>
            )}
        </div>
    );
}
