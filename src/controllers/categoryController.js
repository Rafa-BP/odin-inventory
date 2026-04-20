const db = require("../db/queries");

async function getAllFromCategory(req, res) {
    const { category } = req.params;
    const info = await db.getAllFromCategory(category)
    res.render("category", {title: category, category: info})
}

async function createCategory(req, res) {
    const { category } = req.body;
    await db.createCategory(category)
    res.redirect("/");
}

async function createCategoryForm(req, res) {
    res.render("categoryForm");
}

async function deleteCategory(req, res) {
    await db.deleteCategory(req.params.category);
    res.redirect("/");
}

module.exports = {
    getAllFromCategory,
    createCategory,
    createCategoryForm,
    deleteCategory,
}