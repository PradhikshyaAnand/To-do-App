"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<
    { id: number; text: string; done: boolean }[]
  >([]);

  // LOAD TASKS FROM BACKEND
  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  const addTask = async () => {
    if (task.trim() === "") return;

    const res = await fetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ text: task }),
    });

    const newTask = await res.json();
    setTasks([...tasks, newTask]);
    setTask("");
  };

  const markDone = async (index: number) => {
    const t = tasks[index];

    await fetch("/api/tasks", {
      method: "PUT",
      body: JSON.stringify({
        id: t.id,
        done: !t.done,
      }),
    });

    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  const deleteTask = async (index: number) => {
    const t = tasks[index];

    await fetch("/api/tasks", {
      method: "DELETE",
      body: JSON.stringify({ id: t.id }),
    });

    setTasks(tasks.filter((_, i) => i !== index));
  };

  const clearAll = async () => {
    for (const t of tasks) {
      await fetch("/api/tasks", {
        method: "DELETE",
        body: JSON.stringify({ id: t.id }),
      });
    }
    setTasks([]);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        margin: "0",
        background: "linear-gradient(135deg, #74ebd5, #9face6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1000px",
          background: "white",
          padding: "50px",
          borderRadius: "20px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "38px",
            marginBottom: "40px",
            color: "#2d3436",
          }}
        >
          📝 My To-Do App
        </h1>

        <div
          style={{
            display: "flex",
            gap: "15px",
            marginBottom: "30px",
          }}
        >
          <input
            type="text"
            placeholder="Type your task here..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={{
              flex: 1,
              padding: "18px",
              fontSize: "18px",
              borderRadius: "12px",
              border: "2px solid #74ebd5",
            }}
          />

          <button
            onClick={addTask}
            style={{
              padding: "18px 28px",
              fontSize: "18px",
              background: "#6c5ce7",
              color: "white",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
            }}
          >
            ➕ Add
          </button>
        </div>

        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((t, index) => (
            <li
              key={t.id}
              style={{
                background: "#f7f9ff",
                padding: "20px",
                borderRadius: "14px",
                marginBottom: "16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "18px",
              }}
            >
              <span
                style={{
                  textDecoration: t.done ? "line-through" : "none",
                  color: t.done ? "#999" : "#2d3436",
                }}
              >
                {t.text}
              </span>

              <div>
                <button
                  onClick={() => markDone(index)}
                  style={{
                    marginRight: "10px",
                    background: "#00b894",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 16px",
                    fontSize: "16px",
                    cursor: "pointer",
                  }}
                >
                  ✔ Done
                </button>

                <button
                  onClick={() => deleteTask(index)}
                  style={{
                    background: "#d63031",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 16px",
                    fontSize: "16px",
                    cursor: "pointer",
                  }}
                >
                  ❌ Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        {tasks.length > 0 && (
          <button
            onClick={clearAll}
            style={{
              marginTop: "35px",
              width: "100%",
              padding: "18px",
              fontSize: "18px",
              background: "#ff7675",
              color: "white",
              border: "none",
              borderRadius: "14px",
              cursor: "pointer",
            }}
          >
            🧹 Clear All Tasks
          </button>
        )}
      </div>
    </div>
  );
}
