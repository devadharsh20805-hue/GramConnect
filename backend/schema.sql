CREATE DATABASE IF NOT EXISTS gramconnect;
USE gramconnect;

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name_en VARCHAR(100) NOT NULL,
    name_ml VARCHAR(100) NOT NULL,
    icon_name VARCHAR(50) NOT NULL
);

-- Workers Table
CREATE TABLE IF NOT EXISTS workers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category_id INT,
    phone VARCHAR(20) NOT NULL,
    whatsapp VARCHAR(20),
    experience_years INT,
    area VARCHAR(100),
    rating DECIMAL(2,1) DEFAULT 0.0,
    description_en TEXT,
    description_ml TEXT,
    image_url VARCHAR(255),
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Emergency Contacts Table
CREATE TABLE IF NOT EXISTS emergency_contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title_en VARCHAR(100),
    title_ml VARCHAR(100),
    phone VARCHAR(20)
);

-- Announcements Table
CREATE TABLE IF NOT EXISTS announcements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title_en VARCHAR(255),
    title_ml VARCHAR(255),
    content_en TEXT,
    content_ml TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Admin Users Table
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL
);

-- Dummy Data Insertion
INSERT INTO categories (name_en, name_ml, icon_name) VALUES
('Electrician', 'ഇലക്ട്രീഷ്യൻ', 'Zap'),
('Plumber', 'പ്ലമ്പർ', 'Wrench'),
('Carpenter', 'ആശാരി', 'Hammer'),
('Painter', 'പെയിൻ്റർ', 'Paintbrush'),
('Driver', 'ഡ്രൈവർ', 'Car'),
('Mason', 'മേസ്തിരി', 'BrickWall'),
('Welder', 'വെൽഡർ', 'Flame'),
('AC Technician', 'എസി ടെക്നീഷ്യൻ', 'Fan'),
('Home Cleaning', 'ക്ലീനിംഗ്', 'Broom');

INSERT INTO workers (name, category_id, phone, whatsapp, experience_years, area, rating, description_en, description_ml, image_url) VALUES
('Rahul K', 1, '9876543210', '9876543210', 5, 'Ward 1, Junction', 4.5, 'Expert in home wiring and appliance repair.', 'വീട്ടു വയറിംഗും ഉപകരണങ്ങൾ നന്നാക്കുന്നതിലും വിദഗ്ദ്ധൻ.', 'https://i.pravatar.cc/150?u=rahul'),
('Suresh P', 2, '9876543211', '9876543211', 8, 'Ward 3, Temple Road', 4.8, 'All types of plumbing works.', 'എല്ലാത്തരം പ്ലംബിംഗ് ജോലികളും ചെയ്യുന്നു.', 'https://i.pravatar.cc/150?u=suresh'),
('Biju M', 3, '9876543212', NULL, 12, 'Ward 5, Market', 4.2, 'Furniture making and repairs.', 'ഫർണിച്ചർ നിർമ്മാണവും അറ്റകുറ്റപ്പണികളും.', 'https://i.pravatar.cc/150?u=biju');

INSERT INTO announcements (title_en, title_ml, content_en, content_ml) VALUES
('Panchayat Meeting', 'പഞ്ചായത്ത് യോഗം', 'Gram Sabha meeting will be held on 15th of this month at Panchayat Hall.', 'ഈ മാസം 15ന് പഞ്ചായത്ത് ഹാളിൽ ഗ്രാമസഭ യോഗം നടക്കും.');
