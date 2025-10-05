

import { useState } from "react";
import styles from "../styles/Home.module.css";

export default function Counter() {
    const [count, setCount] = useState<number>(0);

    return (
        <div className={styles.card}>
            <h3>Counter Example</h3>
            <p>Current Count: {count}</p>
            <button className={styles.button} onClick={() => setCount(count + 1)}>Increase</button>
            <button className={styles.button} onClick={() => setCount(count - 1)}>Decrease</button>

        </div>
    );
}
