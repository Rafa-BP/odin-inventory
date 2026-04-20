const db = require("../db/queries");

async function getGame(req, res) {
    const { id } = req.params;
    const info = await db.getGame(id)
    res.render("game", {game: info})
}

async function createGameForm(req, res) {
    const categories = await db.getCategories()
    res.render("gameForm", {categories: categories});
}

async function createGame(req, res) {
    const { name, description, category, publisher, releaseyear, price } = req.body;
    const info = await db.getGameId();
    const id = info[info.length - 1].id + 1;
    await db.createGame(id, name, description, category, publisher, releaseyear, price)
    res.redirect(`/category/${category}`)
}

async function deleteGame(req, res) {
    const { id } = req.params;
    await db.deleteGame(id)
    res.redirect("/")
}

module.exports = {
    getGame,
    createGame,
    deleteGame,
    createGameForm
}