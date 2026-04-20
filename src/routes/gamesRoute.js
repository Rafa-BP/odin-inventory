const Router = require('express');
const gamesController = require("../controllers/gamesController")

const gamesRouter = Router();

gamesRouter.get("/create", gamesController.createGameForm);
gamesRouter.post("/create", gamesController.createGame);
gamesRouter.get("/:id/delete", gamesController.deleteGame);
gamesRouter.get("/:id", gamesController.getGame);

module.exports = gamesRouter;