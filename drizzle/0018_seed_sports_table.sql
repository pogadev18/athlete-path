-- Seed initial sports data
INSERT INTO "ap_sports" ("name") VALUES 
  ('Atletism'),
  ('Baschet'),
  ('Box'),
  ('Canotaj'),
  ('Ciclism'),
  ('Fotbal'),
  ('Gimnastică'),
  ('Handbal'),
  ('Înot'),
  ('Judo'),
  ('Kickbox'),
  ('MMA'),
  ('Lupte'),
  ('Scrimă'),
  ('Tenis'),
  ('Tenis de masă'),
  ('Volei'),
  ('Echitație'),
  ('Altul')
ON CONFLICT ("name") DO NOTHING;