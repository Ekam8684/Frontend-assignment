import { useState, FormEvent, ChangeEvent } from "react";
import styles from "../styles/Home.module.css";

export default function TodoList() {
    const [task, setTask] = useState<string>("");
    const [todos, setTodos] = useState<string[]>([]);

    const addTask = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (task.trim() === "") return;
        setTodos([...todos, task]);
        setTask("");
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setTask(e.target.value);
    };

    return (
        <div className={styles.card}>
            <h3>To-Do List</h3>
            <form onSubmit={addTask}>
                <input
                    type="text"
                    placeholder="Enter a task"
                    value={task}
                    onChange={handleChange}
                />
                <button className={styles.button} type="submit">Add</button>

            </form>

            {todos.length === 0 ? (
                <p>No tasks yet.</p>
            ) : (
                <ul>
                    {todos.map((t, i) => (
                        <li key={i}>{t}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}
