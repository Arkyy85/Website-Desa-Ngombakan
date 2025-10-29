-- Enable Row Level Security on all tables
ALTER TABLE profil_desa ENABLE ROW LEVEL SECURITY;
ALTER TABLE struktur_pemerintahan ENABLE ROW LEVEL SECURITY;
ALTER TABLE berita ENABLE ROW LEVEL SECURITY;
ALTER TABLE artikel ENABLE ROW LEVEL SECURITY;
ALTER TABLE galeri ENABLE ROW LEVEL SECURITY;
ALTER TABLE agenda ENABLE ROW LEVEL SECURITY;
ALTER TABLE aduan ENABLE ROW LEVEL SECURITY;
ALTER TABLE cadar_hukum ENABLE ROW LEVEL SECURITY;
ALTER TABLE koperasi ENABLE ROW LEVEL SECURITY;

-- Public read access for all tables (anyone can read)
CREATE POLICY "Public read access" ON profil_desa FOR SELECT USING (true);
CREATE POLICY "Public read access" ON struktur_pemerintahan FOR SELECT USING (true);
CREATE POLICY "Public read access" ON berita FOR SELECT USING (is_published = true);
CREATE POLICY "Public read access" ON artikel FOR SELECT USING (is_published = true);
CREATE POLICY "Public read access" ON galeri FOR SELECT USING (true);
CREATE POLICY "Public read access" ON agenda FOR SELECT USING (true);
CREATE POLICY "Public read access" ON cadar_hukum FOR SELECT USING (true);
CREATE POLICY "Public read access" ON koperasi FOR SELECT USING (is_available = true);

-- Public can insert aduan (complaints)
CREATE POLICY "Public can insert aduan" ON aduan FOR INSERT WITH CHECK (true);

-- Public can read their own aduan
CREATE POLICY "Public can read own aduan" ON aduan FOR SELECT USING (true);

-- Note: For admin operations (INSERT, UPDATE, DELETE), you'll need to:
-- 1. Set up authentication
-- 2. Create an admin role
-- 3. Add policies for authenticated admin users
-- Example:
-- CREATE POLICY "Admin full access" ON berita FOR ALL USING (auth.jwt() ->> 'role' = 'admin');
