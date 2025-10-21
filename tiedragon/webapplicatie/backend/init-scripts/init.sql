IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'gebaren_db_tiedragon')
BEGIN
    CREATE DATABASE gebaren_db_tiedragon;
END
GO

USE gebaren_db_tiedragon;
GO

IF OBJECT_ID('Users', 'U') IS NULL
BEGIN
    CREATE TABLE Users (
        Id INT PRIMARY KEY IDENTITY(1,1),
        Username NVARCHAR(50) NOT NULL,
        Email NVARCHAR(100) NOT NULL,
        Password NVARCHAR(255) NOT NULL
    );
END
GO
