const Router = require('express');
const categoryController = require("../controllers/categoryController")

const categoriesRouter = Router();

categoriesRouter.get("/create", categoryController.createCategoryForm);
categoriesRouter.post("/create", categoryController.createCategory);
categoriesRouter.get("/:category/delete", categoryController.deleteCategory)
categoriesRouter.get("/:category", categoryController.getAllFromCategory);

module.exports = categoriesRouter;