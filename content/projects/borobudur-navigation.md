---
name: Borobudur Navigation App
shortDesc: A mobile guide that helps visitors find nearby reliefs and statues at Borobudur Temple and plan routes that avoid unnecessary stair climbs.
videoUrl: https://www.youtube.com/embed/9hqMW-wUVB4?start=131
tags: [Navigation, Cultural Heritage, Context-Aware Computing, Data Visualization]
funder: ""
categories: [Navigation, Cultural Heritage]
people: [1, 8, 9, 36, 7, 10, 11, 12]
---

The Borobudur Navigation App helps visitors explore the terraces of Borobudur Temple and learn about the reliefs and statues along their route.

The project team worked with **[Museum dan Cagar Budaya](https://www.museumnasional.or.id/5316/)**, a public service agency under **[Kementerian Kebudayaan RI](https://www.kemenbud.go.id/)**. Its experts helped verify points of interest on the digital map and provided historical and archaeological information about the temple.

**Project videos:** [2026](https://www.youtube.com/watch?v=9hqMW-wUVB4&t=131s) · [2025](https://www.youtube.com/watch?v=iTOgVSd_YKQ)

## Finding Nearby Reliefs and Statues

**BoloFind** shows visitors their current position and highlights reliefs and statues nearby. Visitors can select an object to read about its history and cultural significance.

The app checks both distance and terrace level. This keeps a relief on the terrace above from appearing as a nearby object simply because it looks close on a flat map.

## Route Planning Across Terraces

The shortest path between two points can take visitors up a staircase and back down again. The routing algorithm assigns a higher cost to stairways so it can favor a slightly longer walk on the same terrace.

For example, visitors walking from the eastern entrance to the western exit can follow a route around the terrace when that avoids an unnecessary climb.

## Visitor Density Dashboard

With visitors' explicit consent, the app collects location readings during navigation and stores them in [Hyperbase](/projects/hyperbase). The [Visitor Density Dashboard](https://borobudurmonitoring.context.my.id/) uses an interactive heatmap to show where participating visitors clustered within the temple complex.

## Initial Testing and Research Outcomes

The team tested the navigation and visitor mapping features in 2026.

- All tested back-end API endpoints returned successful responses during functional testing.
- Around 30 location readings from different visitors confirmed that data could travel from the app through Hyperbase to the dashboard.
- A feasibility study assessed the technical and security requirements for wider deployment.

The initial test verified the data flow. The team plans to expand the catalog of reliefs and statues and add real-time updates to the visitor density dashboard.
