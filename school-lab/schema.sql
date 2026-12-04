CREATE TABLE IF NOT EXISTS readings (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 node_id TEXT NOT NULL CHECK(node_id IN ('BTB-NODE-01','BTB-NODE-02','BTB-NODE-03','BTB-NODE-04','BTB-NODE-05')),
 temperature REAL NOT NULL CHECK(temperature BETWEEN -40 AND 80),
 humidity REAL NOT NULL CHECK(humidity BETWEEN 0 AND 100),
 timestamp TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS readings_node_time ON readings(node_id,timestamp);
