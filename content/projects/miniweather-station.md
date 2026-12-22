---
name: MiniWeather Station
shortDesc: An IoT-based weather monitoring system combining local sensing, real-time visualization, and machine learning–based anomaly detection to support disaster resilience.
videoUrl: https://youtu.be/WmDiyjTHqng
tags: [IoT, Weather, Embedded Systems, Machine Learning]
funder: ""
categories: [IoT, Environmental Monitoring]
people: [1, 7, 17, 18, 19, 37]
---

MiniWeather Station is a solar-powered IoT weather monitoring system designed to help disaster-prone communities monitor local weather conditions and identify unusual weather patterns.

Developed by Universitas Gadjah Mada in collaboration with PT Global Data Inspirasi under the SINERGI 2026 program, the project integrates embedded sensing, cloud-based data management, and machine learning into a unified weather monitoring platform.

**Project videos on YouTube:** [Year 2 (2026)](https://youtu.be/WmDiyjTHqng) · [Year 1](https://youtu.be/uFzErZGA1pk?si=7xSytqC18rBRwjsL)

## Weather Sensing and Connectivity

The ESP32-based station monitors temperature, humidity, atmospheric pressure, rainfall, wind speed and direction, light intensity, and CO₂ concentration.

The station aggregates sensor readings every 60 seconds, stores them locally on a microSD card, and transmits them to [Hyperbase](/projects/hyperbase) via MQTT over Wi-Fi. If the connection drops, the station queues unsent records and retransmits them when connectivity returns.

## Interactive Dashboard

The [MiniWeather Dashboard](https://weather.context.my.id/) provides real-time sensor readings, historical weather charts, device locations, and weather alerts. Users can explore changes in local weather conditions across different time intervals.

## Machine Learning for Weather Anomaly Detection

The system uses **LSTM Autoencoder** models trained on historical weather data from BMKG stations in Yogyakarta and Sleman to identify unusual rainfall and wind patterns.

After evaluating six configurations, the team selected two specialized models:

- **Rainfall anomaly detection** using a 7-day observation window.
- **Wind anomaly detection** using a 30-day observation window.

The team tested both models on 44 days of on-site measurements. Further validation against independent weather event records is needed to establish alert accuracy.

## Field Deployment and Research Outcomes

The team installed the prototype on the rooftop of the DTNTF building at the Faculty of Engineering, Universitas Gadjah Mada.

Key research outcomes include:

- A calibrated weather station prototype that passed initial functional tests.
- An interactive web-based weather monitoring dashboard.
- A weather dataset compiled from five sources and a separate archive of 26,392 device records.
- A preliminary **Local Weather Intelligence** business model developed with the industry partner.

Further field testing is needed to evaluate sensor performance, power reliability, and data transmission under operational conditions.

## Related Project

[INSPIRASI Project: Disaster](/projects/inspirasi-disaster) explores how multiple sensor networks can support disaster prediction and early warning in Indonesia.
