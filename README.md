## All 6th semester projects in this repo
Our project, “Design and Implementation of an IoT-Based Intelligent Traffic Management System,” aims to develop a smart traffic signal system that reduces traffic congestion, minimizes waiting time, and provides priority for emergency vehicles.

The system uses ultrasonic sensors to detect traffic density on different lanes and automatically adjusts the green signal duration according to the traffic level. An RFID-based mechanism is used to identify authorized emergency vehicles and provide them with priority through a safe signal sequence.

In addition to traffic management, the system incorporates environmental monitoring using an LDR sensor to automate streetlights and an MQ-2 gas sensor to detect gas or smoke and generate alerts.

An Arduino Uno handles local signal control, while an ESP32 communicates with a Raspberry Pi 4, which manages local MQTT communication, data storage, and a web dashboard. ThingSpeak is used for cloud-based monitoring and analytics.
