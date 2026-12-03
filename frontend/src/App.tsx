
import { useState } from "react";
import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
}

interface GetTasksData {
  tasks: Task[];
}

const GET_TASKS = gql`
  query GetTasks {
    tasks {
      id
      title
      description
      completed
    }
  }
`;

const CREATE_TASK = gql`
  mutation CreateTask($title: String!, $description: String) {
    createTask(title: $title, description: $description) {
      id
      title
      description
      completed
    }
  }
`;

const UPDATE_TASK = gql`
  mutation UpdateTask($id: ID!, $completed: Boolean!) {
    updateTask(id: $id, completed: $completed) {
      id
      completed
    }
  }
`;

const DELETE_TASK = gql`
  mutation DeleteTask($id: ID!) {
    deleteTask(id: $id)
  }
`;

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const { data, loading, error } = useQuery<GetTasksData>(GET_TASKS);

  const [createTask] = useMutation(CREATE_TASK, {
    refetchQueries: [{ query: GET_TASKS }],
  });

  const [updateTask] = useMutation(UPDATE_TASK, {
    refetchQueries: [{ query: GET_TASKS }],
  });

  const [deleteTask] = useMutation(DELETE_TASK, {
    refetchQueries: [{ query: GET_TASKS }],
  });

  const handleCreate = async () => {
    if (!title.trim()) return;

    await createTask({
      variables: { title, description },
    });

    setTitle("");
    setDescription("");
  };

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p>GraphQL Error: {error.message}</p>;

  return (
    <main>
      <h1>DevOps Assessment - Task Manager</h1>

      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={handleCreate}>Add Task</button>

      <h2>My Tasks</h2>

      {data?.tasks.map((task) => (
  <div key={task.id}>
    <h3>{task.title}</h3>
    <p>{task.description}</p>

    <button
      onClick={() =>
        updateTask({
          variables: {
            id: task.id,
            completed: !task.completed,
          },
        })
      }
    >
      {task.completed ? "Mark Pending" : "Mark Completed"}
    </button>

    <button
      onClick={() =>
        deleteTask({ variables: { id: task.id } })
      }
    >
      Delete
    </button>
  </div>
))}
    </main>
  );
}

export default App;
