-- RepuestosFAlco · Esquema de base de datos
-- La ejecucion es idempotente: se corre en cada arranque del servidor.

CREATE TABLE IF NOT EXISTS sucursales (
  id        SERIAL PRIMARY KEY,
  nombre    TEXT NOT NULL UNIQUE,
  direccion TEXT,
  telefono  TEXT
);

CREATE TABLE IF NOT EXISTS usuarios (
  id            SERIAL PRIMARY KEY,
  nombre        TEXT NOT NULL,
  usuario       TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  rol           TEXT NOT NULL DEFAULT 'VENDEDOR',
  sucursal_id   INT  NOT NULL REFERENCES sucursales(id),
  activo        BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS familias (
  id     SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS clientes (
  id             SERIAL PRIMARY KEY,
  tipo_cliente   TEXT NOT NULL CHECK (tipo_cliente IN ('TIENDA', 'CLIENTE', 'TALLER')),
  tipo_documento TEXT NOT NULL CHECK (tipo_documento IN ('NIT', 'CI')),
  nro_documento  TEXT NOT NULL,
  nombre         TEXT NOT NULL,
  nombre_tienda  TEXT,
  telefono       TEXT,
  limite_credito NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (limite_credito >= 0),
  activo         BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS proveedores (
  id               SERIAL PRIMARY KEY,
  tipo_proveedor   TEXT NOT NULL CHECK (tipo_proveedor IN ('TIENDA', 'CLIENTE', 'TALLER')),
  tipo_documento   TEXT NOT NULL CHECK (tipo_documento IN ('NIT', 'CI')),
  nro_documento    TEXT NOT NULL,
  nombre_proveedor TEXT NOT NULL,
  nombre_tienda    TEXT,
  telefono         TEXT,
  limite_credito   NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (limite_credito >= 0),
  activo           BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS productos (
  id          SERIAL PRIMARY KEY,
  codigo      TEXT NOT NULL UNIQUE,
  descripcion TEXT NOT NULL,
  familia_id  INT  NOT NULL REFERENCES familias(id),
  grupo       TEXT,
  precio      NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (precio >= 0),
  activo      BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stock (
  producto_id INT NOT NULL REFERENCES productos(id),
  sucursal_id INT NOT NULL REFERENCES sucursales(id),
  cantidad    INT NOT NULL DEFAULT 0 CHECK (cantidad >= 0),
  PRIMARY KEY (producto_id, sucursal_id)
);

CREATE TABLE IF NOT EXISTS contadores (
  tipo  TEXT PRIMARY KEY,
  valor INT  NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS documentos (
  id            SERIAL PRIMARY KEY,
  tipo          TEXT NOT NULL CHECK (tipo IN ('VENTA', 'PREVENTA', 'COTIZACION')),
  numero        TEXT NOT NULL UNIQUE,
  cliente_id    INT REFERENCES clientes(id),
  usuario_id    INT NOT NULL REFERENCES usuarios(id),
  sucursal_id   INT NOT NULL REFERENCES sucursales(id),
  subtotal      NUMERIC(12, 2) NOT NULL DEFAULT 0,
  descuento     NUMERIC(12, 2) NOT NULL DEFAULT 0,
  total         NUMERIC(12, 2) NOT NULL DEFAULT 0,
  estado        TEXT NOT NULL CHECK (estado IN ('PAGADA', 'PENDIENTE', 'COTIZADA', 'ANULADA')),
  -- Una preventa a credito no exige adelanto y queda pendiente por el total.
  credito       BOOLEAN NOT NULL DEFAULT FALSE,
  observaciones TEXT,
  creado_en     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Migracion idempotente para bases creadas antes de la opcion de credito.
ALTER TABLE documentos ADD COLUMN IF NOT EXISTS credito BOOLEAN NOT NULL DEFAULT FALSE;

CREATE TABLE IF NOT EXISTS documento_items (
  id               SERIAL PRIMARY KEY,
  documento_id     INT NOT NULL REFERENCES documentos(id) ON DELETE CASCADE,
  producto_id      INT NOT NULL REFERENCES productos(id),
  codigo           TEXT NOT NULL,
  descripcion      TEXT NOT NULL,
  cantidad         INT  NOT NULL CHECK (cantidad > 0),
  precio_unitario  NUMERIC(12, 2) NOT NULL CHECK (precio_unitario >= 0),
  descuento_pct    NUMERIC(6, 2) NOT NULL DEFAULT 0,
  precio_final     NUMERIC(12, 2) NOT NULL CHECK (precio_final >= 0),
  subtotal         NUMERIC(12, 2) NOT NULL
);

CREATE TABLE IF NOT EXISTS pagos (
  id           SERIAL PRIMARY KEY,
  documento_id INT NOT NULL REFERENCES documentos(id) ON DELETE CASCADE,
  metodo       TEXT NOT NULL CHECK (metodo IN ('QR', 'EFECTIVO', 'CHEQUE')),
  monto        NUMERIC(12, 2) NOT NULL CHECK (monto > 0)
);

CREATE TABLE IF NOT EXISTS traspasos (
  id                 SERIAL PRIMARY KEY,
  producto_id        INT NOT NULL REFERENCES productos(id),
  cantidad           INT NOT NULL CHECK (cantidad > 0),
  sucursal_origen_id INT NOT NULL REFERENCES sucursales(id),
  sucursal_destino_id INT NOT NULL REFERENCES sucursales(id),
  enviado_por        TEXT NOT NULL,
  recibido_por       TEXT NOT NULL,
  estado             TEXT NOT NULL DEFAULT 'EN_TRANSITO' CHECK (estado IN ('EN_TRANSITO', 'RECIBIDO', 'CANCELADO')),
  usuario_id         INT REFERENCES usuarios(id),
  creado_en          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  recibido_en        TIMESTAMPTZ,
  CHECK (sucursal_origen_id <> sucursal_destino_id)
);

CREATE TABLE IF NOT EXISTS movimientos_stock (
  id             SERIAL PRIMARY KEY,
  producto_id    INT NOT NULL REFERENCES productos(id),
  sucursal_id    INT NOT NULL REFERENCES sucursales(id),
  tipo           TEXT NOT NULL,
  cantidad       INT NOT NULL,
  stock_antes    INT NOT NULL,
  stock_despues  INT NOT NULL,
  referencia     TEXT,
  documento_id   INT REFERENCES documentos(id) ON DELETE SET NULL,
  usuario_id     INT REFERENCES usuarios(id),
  fecha          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_mov_producto ON movimientos_stock (producto_id, fecha DESC);
CREATE INDEX IF NOT EXISTS idx_mov_documento ON movimientos_stock (documento_id);
CREATE INDEX IF NOT EXISTS idx_doc_tipo ON documentos (tipo, creado_en DESC);
CREATE INDEX IF NOT EXISTS idx_doc_items_doc ON documento_items (documento_id);
CREATE INDEX IF NOT EXISTS idx_pagos_doc ON pagos (documento_id);

-- Optimizacion del catalogo de productos:
-- busquedas por codigo/familia/grupo y filtros de texto sin distinguir
-- mayusculas ni acentos. Todo es idempotente y no modifica datos existentes.
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX IF NOT EXISTS idx_productos_activo_codigo
  ON productos (codigo COLLATE "C") WHERE activo = TRUE;
CREATE INDEX IF NOT EXISTS idx_productos_activo_familia_grupo
  ON productos (familia_id, grupo) WHERE activo = TRUE;
CREATE INDEX IF NOT EXISTS idx_productos_codigo_trgm
  ON productos USING gin (codigo gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_productos_descripcion_trgm
  ON productos USING gin (descripcion gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_productos_codigo_norm_trgm
  ON productos USING gin (
    (replace(translate(lower(codigo),
      'áàäâãéèëêíìïîóòöôõúùüûñç',
      'aaaaaeeeeiiiiooooouuuunc'), '-', '')) gin_trgm_ops
  );
CREATE INDEX IF NOT EXISTS idx_productos_descripcion_norm_trgm
  ON productos USING gin (
    (translate(lower(descripcion),
      'áàäâãéèëêíìïîóòöôõúùüûñç',
      'aaaaaeeeeiiiiooooouuuunc')) gin_trgm_ops
  );
CREATE INDEX IF NOT EXISTS idx_productos_grupo_trgm
  ON productos USING gin (grupo gin_trgm_ops);
