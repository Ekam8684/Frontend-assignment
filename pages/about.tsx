import Navbar from "../components/Navbar";
import styles from "../styles/Home.module.css";

export default function About() {
    return (
        <div className={styles.container}>
            <Navbar title="About Page" />
            <h2>About This Application</h2>
            <p>
                This app demonstrates React concepts like components, props, state
                management, event handling, and conditional rendering using TypeScript.
            </p>
        </div>
    );
}
