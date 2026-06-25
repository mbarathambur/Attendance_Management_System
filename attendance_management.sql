CREATE DATABASE attendance_management;

USE attendance_management;

CREATE TABLE Users (
id INT PRIMARY KEY AUTO_INCREMENT,
username VARCHAR(100) NOT NULL UNIQUE,
password VARCHAR(255) NOT NULL,
role VARCHAR(20) DEFAULT 'Admin',
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Employees (
id INT PRIMARY KEY AUTO_INCREMENT,
employee_id VARCHAR(20) UNIQUE NOT NULL,
name VARCHAR(100) NOT NULL,
email VARCHAR(100),
mobile VARCHAR(20),
department VARCHAR(100),
designation VARCHAR(100),
status ENUM('Active','Inactive') DEFAULT 'Active',
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE Attendance (
id INT PRIMARY KEY AUTO_INCREMENT,
employee_id INT NOT NULL,
attendance_date DATE NOT NULL,
check_in TIME NULL,
check_out TIME NULL,
status ENUM('Present','Absent') NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

```
CONSTRAINT fk_employee
FOREIGN KEY (employee_id)
REFERENCES Employees(id)
ON DELETE CASCADE,

UNIQUE(employee_id, attendance_date)
```

);

INSERT INTO Users(username,password,role)
VALUES('admin','admin123','Admin');
