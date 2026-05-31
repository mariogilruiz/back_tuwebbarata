const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// Registro de usuario
router.post("/register", userController.register);

// Login de usuario
router.post("/login", userController.login);

// Obtener todos los usuarios
router.get("/users", userController.getAllUsers);

// Obtener usuario por ID
router.get("/user/:id", userController.getUserById);

// Actualizar usuario
router.put("/user/:id", userController.updateUser);

// Eliminar usuario
router.delete("/user/:id", userController.deleteUser);

module.exports = router;
