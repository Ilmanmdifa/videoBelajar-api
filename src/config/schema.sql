CREATE DATABASE video_belajar;
USE video_belajar;

CREATE TABLE courses(
    id integer PRIMARY KEY AUTO_INCREMENT,
    judul_kelas VARCHAR(255) NOT NULL,
    keterangan_kelas TEXT NOT NULL,
    nama_mentor VARCHAR(150) NOT NULL,
    harga_kelas integer(100) NOT NULL,
    created TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE users(
    id integer PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) NOT null,
    email VARCHAR(100) NOT null,
    password VARCHAR(250) NOT null,
    created TIMESTAMP NOT NULL DEFAULT NOW()
)

INSERT INTO courses(judul_kelas, keterangan_kelas, nama_mentor, harga_kelas)
VALUES
('First solo API', 'Belum dikasih detail', 'Alfred Sancaya', '400'),
('First duo API', 'Masih belum dikasih detail', 'Ahmad Rafael', '700'),
('First trio API', 'Ternyata masih belum dikasih detail', 'Pariston Tiara', '400');
