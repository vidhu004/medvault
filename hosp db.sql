CREATE DATABASE hospital1;
USE hospital1;
CREATE TABLE patients (
    id INT PRIMARY KEY IDENTITY(1,1),
    name VARCHAR(255) NOT NULL,
    aadhaar VARCHAR(12) UNIQUE NOT NULL,
    contact VARCHAR(10) NOT NULL,
    blood_group VARCHAR(5),
    age INT NOT NULL,
    sex VARCHAR(10) NOT NULL,
    uhid VARCHAR(50) UNIQUE NOT NULL,
    registration_date DATETIME DEFAULT GETDATE()
);
CREATE TABLE outpatients (
    id INT PRIMARY KEY IDENTITY(1,1),
    uhid VARCHAR(50) NOT NULL,
    hospital_name VARCHAR(255) NOT NULL,
    appointment_date DATETIME NOT NULL,
    chief_concerns TEXT NOT NULL,
    diagnosis TEXT NOT NULL,
    treatment_suggested TEXT NOT NULL,
    medications TEXT NOT NULL,
    review_date DATETIME NOT NULL,
    FOREIGN KEY (uhid) REFERENCES patients(uhid)
);
CREATE TABLE inpatients (
    id INT PRIMARY KEY IDENTITY(1,1),
    uhid VARCHAR(50) NOT NULL,
    hospital_name VARCHAR(255) NOT NULL,
    admission_date DATETIME NOT NULL,
    room_no VARCHAR(10) NOT NULL,
    bed_no VARCHAR(10) NOT NULL,
    diagnosis TEXT NOT NULL,
    treatment TEXT NOT NULL,
    surgery_required BIT NOT NULL, -- 1 for Yes, 0 for No
    surgery_details TEXT NULL,
    medications TEXT NOT NULL,
    review_date DATETIME NULL,
    discharge_date DATETIME NULL,
    FOREIGN KEY (uhid) REFERENCES patients(uhid)
);

