-- Couple Today Menu Schema
CREATE TABLE IF NOT EXISTS activation_codes (
  id BIGSERIAL PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  used_count INTEGER DEFAULT 0,
  max_uses INTEGER DEFAULT 2,
  active BOOLEAN DEFAULT TRUE,
  device_ids TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS today_orders (
  id BIGSERIAL PRIMARY KEY,
  room_id TEXT NOT NULL,
  device_id TEXT NOT NULL,
  nick_name TEXT DEFAULT '',
  dish_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  order_date DATE DEFAULT CURRENT_DATE
);

CREATE INDEX IF NOT EXISTS idx_orders_room_date ON today_orders(room_id, order_date);
CREATE INDEX IF NOT EXISTS idx_codes_code ON activation_codes(code);
