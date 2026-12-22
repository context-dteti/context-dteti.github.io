---
name: SmartLab
shortDesc: An Indonesian-language voice assistant that uses a local language model to interpret requests, read sensors, and control laboratory devices.
videoUrl: https://www.youtube.com/watch?v=FA_QMtJrldM
tags: [IoT, Voice Assistants, Natural Language Processing, Embedded Systems]
funder: ""
categories: [Smart Building, IoT]
people: [1, 13, 14, 15, 16]
---

SmartLab is a voice assistant prototype that lets laboratory users check sensor readings and control air conditioning in spoken Indonesian.

The team at Universitas Gadjah Mada developed and tested the prototype in Lab SE at the Department of Electrical Engineering and Information Technology (DTETI).

**Project videos:** [2026](https://www.youtube.com/watch?v=FA_QMtJrldM) · [Prototype testing](https://drive.google.com/file/d/15LTr5WR-MJreDqNmjXJ5QOjcOOM1l6Ez/view)

## Understanding Voice Requests

Users can give a direct command such as *“Nyalakan AC”* (turn on the air conditioner) or describe a problem such as *“Ruangan masih terasa panas”* (the room still feels hot).

SmartLab checks the current device settings to decide how to respond. If the air conditioner is already on, for example, the assistant can confirm its status without sending another power command.

## Local Processing and Device Control

A Raspberry Pi captures the user's speech. Whisper transcribes the audio, and a **Qwen3.5-0.8B** language model running locally on a Jetson Orin NX interprets the request using device information from Home Assistant.

An n8n workflow validates each proposed action before Home Assistant sends it to the device. Piper converts the assistant's response into speech.

## Model Training and Evaluation

The team fine-tuned the model in two stages using 8,000 and 12,000 Indonesian training examples, respectively. The deployed model produced the expected behavior in **1,180 of 1,200 test cases (98.33%)**.

- **Direct commands** matched the intended action in all 300 cases.
- **Implicit requests** met the user's goal in 280 of 300 cases. In 216 cases, the model chose the exact action specified in the test data.

## Laboratory Testing

In a separate usability evaluation, 14 participants gave SmartLab an average **System Usability Scale (SUS)** score of 70 out of 100. Feedback highlighted when to start speaking, how the assistant identifies the intended device, and how it confirms that an action succeeded.

Further testing will help assess how accurately the system transcribes different speakers in a noisy laboratory.
