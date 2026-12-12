-- Apply to a NEW dedicated D1 database, never the IoT Lab database.
CREATE TABLE IF NOT EXISTS academy_interest (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 100),
 email TEXT NOT NULL CHECK(length(email) BETWEEN 3 AND 254),
 program TEXT NOT NULL CHECK(program IN ('esp32-iot','iot-aws','networking','smart-farming','iot-review','institutional-workshop','research-partnership')),
 locale TEXT NOT NULL CHECK(locale IN ('en','id')),
 message TEXT NOT NULL DEFAULT '' CHECK(length(message)<=1000),
 notification_status TEXT NOT NULL DEFAULT 'pending' CHECK(notification_status IN ('pending','queued','delivered','failed')),
 consent_version TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(email,program)
);
CREATE INDEX IF NOT EXISTS academy_interest_created_at ON academy_interest(created_at);

CREATE TABLE IF NOT EXISTS academy_email_failures (
 interest_id INTEGER PRIMARY KEY REFERENCES academy_interest(id) ON DELETE CASCADE,
 reason TEXT NOT NULL
);
