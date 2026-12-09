-- Dedicated D1 database for the ESP32 promotion lab.
CREATE TABLE IF NOT EXISTS iot_lab_readings (
  timestamp INTEGER PRIMARY KEY,
  temperature REAL CHECK (temperature BETWEEN -40 AND 80),
  humidity REAL CHECK (humidity BETWEEN 0 AND 100),
  lux REAL CHECK (lux BETWEEN 0 AND 200000)
);
