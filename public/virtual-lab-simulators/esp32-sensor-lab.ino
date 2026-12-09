// TobaFarm ESP32 Live IoT Lab — 115200 baud, JSON Lines
// Arduino Library Manager: BH1750 (Christopher Laws),
// DHT sensor library (Adafruit), Adafruit Unified Sensor.
#include <Wire.h>
#include <BH1750.h>
#include <DHT.h>
#include <math.h>
constexpr int SDA_PIN = 18;
constexpr int SCL_PIN = 19;
constexpr int DHT_PIN = 21;
constexpr uint32_t SAMPLE_MS = 2500;
DHT dht(DHT_PIN, DHT22);
BH1750 lightMeter;
bool lightOK = false;
void printValue(float value, bool valid) {
  if (valid && isfinite(value)) Serial.print(value, 2);
  else Serial.print("null");
}
void setup() {
  Serial.begin(115200);
  Wire.begin(SDA_PIN, SCL_PIN);
  dht.begin();
  lightOK = lightMeter.begin(BH1750::CONTINUOUS_HIGH_RES_MODE, 0x23, &Wire);
  if (!lightOK)
    lightOK = lightMeter.begin(BH1750::CONTINUOUS_HIGH_RES_MODE, 0x5C, &Wire);
  delay(SAMPLE_MS);
}
void loop() {
  float t = dht.readTemperature();
  float h = dht.readHumidity();
  float l = lightOK ? lightMeter.readLightLevel() : NAN;
  Serial.print("{\"temperature\":");
  printValue(t, t >= -40 && t <= 80);
  Serial.print(",\"humidity\":");
  printValue(h, h >= 0 && h <= 100);
  Serial.print(",\"lux\":");
  printValue(l, lightOK && l >= 0);
  Serial.println("}");
  delay(SAMPLE_MS);
}
