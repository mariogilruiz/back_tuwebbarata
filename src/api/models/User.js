const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    apellidos: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    telefono: { type: String, required: true },
    inicioContrato: { type: Date, required: true },
    tipoMensualidad: { type: String, required: true },
    password: { type: String, required: true },
    web: { type: String },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", UserSchema);
