const pool = require("./pool");

async function getCategories() {
    const { rows } = await pool.query("SELECT name FROM categories");
    return rows;
}

async function createCategory(category) {
    await pool.query("INSERT INTO categories VALUES ($1)", [category]);
}

async function getAllFromCategory(category) {
    const { rows } = await pool.query("SELECT * FROM games WHERE category = ($1)", [category]);
    return rows;
}

async function deleteCategory(category) {
    await pool.query("DELETE FROM games WHERE category = ($1)", [category]);
    await pool.query("DELETE FROM categories WHERE name = ($1)", [category]);
}

async function getGame(id) {
    const { rows } = await pool.query("SELECT * FROM games WHERE id = ($1)", [id]);
    return rows;  
}

async function createGame(id, name, description, category, publisher, releaseyear, price) {
    await pool.query("INSERT INTO games VALUES ($1, $2, $3, $4, $5, $6, $7)", [id, name, description, category, publisher, releaseyear, price]);
}

async function deleteGame(id) {
    await pool.query("DELETE FROM games WHERE id = ($1)", [id]);
}

async function getGameId() {
    const { rows } = await pool.query("SELECT id FROM games");
    return rows;  
}

module.exports = {
  getCategories,
  getAllFromCategory,
  getGame,
  createGame,
  deleteGame,
  getGameId,
  createCategory,
  deleteCategory,
};