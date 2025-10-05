import Navbar from "../components/Navbar";
import styles from "../styles/Home.module.css";

export default function Contact() {
  return (
    <div className={styles.container}>
      <Navbar title="Contact Page" />
      <h2>Contact Us</h2>
      <p>Email: example@frontend.com</p>
    </div>
  );
}
