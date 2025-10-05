import Navbar from "../components/Navbar";
import Counter from "../components/Counter";
import TodoList from "../components/TodoList";
import Profile from "../components/Profile";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <Navbar title="My React TypeScript App" />
      <h1>Welcome to My Front-End Assignment</h1>
      <Counter />
      <TodoList />
      <Profile />
    </div>
  );
}
