
import { pool } from "../database/connection.js";

export const resolvers = {
  Query: {
    tasks: async () => {
      const result = await pool.query(
        "SELECT * FROM tasks ORDER BY id"
      );
      return result.rows;
    },

    task: async (_: unknown, { id }: { id: string }) => {
      const result = await pool.query(
        "SELECT * FROM tasks WHERE id = $1",
        [id]
      );
      return result.rows[0] || null;
    },
  },

  Mutation: {
    createTask: async (
      _: unknown,
      { title, description }: { title: string; description?: string }
    ) => {
      const result = await pool.query(
        "INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *",
        [title, description || null]
      );
      return result.rows[0];
    },

    updateTask: async (
      _: unknown,
      { id, completed }: { id: string; completed: boolean }
    ) => {
      const result = await pool.query(
        "UPDATE tasks SET completed = $1 WHERE id = $2 RETURNING *",
        [completed, id]
      );
      return result.rows[0] || null;
    },

    deleteTask: async (_: unknown, { id }: { id: string }) => {
      const result = await pool.query(
        "DELETE FROM tasks WHERE id = $1",
        [id]
      );
      return (result.rowCount ?? 0) > 0;
    },
  },
};
