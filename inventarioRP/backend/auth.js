import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { pool } from './db.js';
import { ah, HttpError } from './utils.js';

export const JWT_SECRET = process.env.JWT_SECRET || 'repuestosfalco-secreto-local';

export function firmarToken(usuario) {
  return jwt.sign(
    {
      id: usuario.id,
      nombre: usuario.nombre,
      usuario: usuario.usuario,
      rol: usuario.rol,
      sucursal_id: usuario.sucursal_id,
    },
    JWT_SECRET,
    { expiresIn: '12h' }
  );
}

/** Middleware de autenticacion: valida el Bearer token y deja req.usuario. */
export function auth(req, res, next) {
  const cabecera = req.headers.authorization || '';
  const token = cabecera.startsWith('Bearer ') ? cabecera.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Debe iniciar sesión' });
  try {
    req.usuario = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'La sesión expiró, vuelva a iniciar sesión' });
  }
}

export const authRouter = Router();

authRouter.post(
  '/login',
  ah(async (req, res) => {
    const { usuario, password } = req.body || {};
    if (!usuario || !password) throw new HttpError(400, 'Ingrese usuario y contraseña');

    const { rows } = await pool.query(
      `SELECT u.*, s.nombre AS sucursal_nombre
       FROM usuarios u
       JOIN sucursales s ON s.id = u.sucursal_id
       WHERE lower(u.usuario) = lower($1) AND u.activo = TRUE`,
      [String(usuario).trim()]
    );
    const u = rows[0];
    if (!u || !(await bcrypt.compare(String(password), u.password_hash))) {
      throw new HttpError(401, 'Usuario o contraseña incorrectos');
    }

    const publico = {
      id: u.id,
      nombre: u.nombre,
      usuario: u.usuario,
      rol: u.rol,
      sucursal_id: u.sucursal_id,
      sucursal_nombre: u.sucursal_nombre,
    };
    res.json({ token: firmarToken(publico), usuario: publico });
  })
);

authRouter.get(
  '/me',
  auth,
  ah(async (req, res) => {
    const { rows } = await pool.query(
      `SELECT u.id, u.nombre, u.usuario, u.rol, u.sucursal_id, s.nombre AS sucursal_nombre
       FROM usuarios u JOIN sucursales s ON s.id = u.sucursal_id
       WHERE u.id = $1 AND u.activo = TRUE`,
      [req.usuario.id]
    );
    if (!rows[0]) throw new HttpError(401, 'Usuario no disponible');
    res.json(rows[0]);
  })
);
