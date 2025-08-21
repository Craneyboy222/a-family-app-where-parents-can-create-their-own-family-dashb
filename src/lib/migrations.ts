export const migrationScripts = [
  `CREATE TABLE IF NOT EXISTS Users (
    UserID SERIAL PRIMARY KEY,
    Name VARCHAR(100),
    Role ENUM('Parent', 'Child', 'Grandparent'),
    Email VARCHAR(100) UNIQUE,
    PasswordHash VARCHAR(255)
  );`,
  `CREATE TABLE IF NOT EXISTS Families (
    FamilyID SERIAL PRIMARY KEY,
    FamilyName VARCHAR(100)
  );`,
  `CREATE TABLE IF NOT EXISTS FamilyMembers (
    FamilyID INT,
    UserID INT,
    FOREIGN KEY (FamilyID) REFERENCES Families(FamilyID),
    FOREIGN KEY (UserID) REFERENCES Users(UserID)
  );`,
  // More migration scripts...
];