// Create User
export const createUser = async (name, email, hashedPassword, role) => {
  const query = `
    INSERT INTO users (name, email, hashedPassword, role)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;

  const result = await pool.query(query, [
    name,
    email,
    hashedPassword,
    role,
  ]);

  return result.rows[0];
}; 