const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const {
      nombre,
      apellidos,
      email,
      telefono,
      inicioContrato,
      tipoMensualidad,
      password,
      web,
    } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "El email ya está registrado." });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      nombre,
      apellidos,
      email,
      telefono,
      inicioContrato,
      tipoMensualidad,
      password: hashedPassword,
      web,
    });
    await user.save();
    console.log(`Creado nuevo usuario con nombre: ${user.nombre}`);
    res.status(201).json({ message: "Usuario creado correctamente." });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error en el registro.", error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Usuario no encontrado." });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Contraseña incorrecta." });
    const token = jwt.sign({ id: user._id }, "SECRET_KEY", { expiresIn: "1d" });
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: "Error en el login.", error: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error al obtener usuarios.", error: err.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user)
      return res.status(404).json({ message: "Usuario no encontrado." });
    res.json(user);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error al obtener usuario.", error: err.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!user)
      return res.status(404).json({ message: "Usuario no encontrado." });
    res.json(user);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error al actualizar usuario.", error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user)
      return res.status(404).json({ message: "Usuario no encontrado." });
    res.json({ message: "Usuario eliminado." });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error al eliminar usuario.", error: err.message });
  }
};
