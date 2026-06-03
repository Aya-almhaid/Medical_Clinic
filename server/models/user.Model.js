import { pool } from "../config/db.js";



// Get User By ID
export const getUserById = async (userId) => {
  const result = await pool.query(
    `SELECT userId, name, email, hashedPassword, role
     FROM users
     WHERE userId = $1`,
    [userId]
  );

  return result.rows[0];
};

// Get User By Email
export const getUserByEmail = async (email) => {
  const result = await pool.query(
    `SELECT userId, name, email, hashedPassword, role
     FROM users
     WHERE email = $1`,
    [email]
  );

  return result.rows[0];
};

// Get All Users
export const getUsers = async () => {
  const result = await pool.query(
    `SELECT userId, name, email, role
     FROM users`
  );

  return result.rows;
};

// Update User
export const updateUserById = async (userId, name, email) => {
  const result = await pool.query(
    `UPDATE users
     SET name = $1, email = $2
     WHERE userId = $3
     RETURNING *`,
    [name, email, userId]
  );

  return result.rows[0];
};

// Delete User
export const deleteUserById = async (userId) => {
  const result = await pool.query(
    `DELETE FROM users
     WHERE userId = $1
     RETURNING *`,
    [userId]
  );

  return result.rows[0];
};