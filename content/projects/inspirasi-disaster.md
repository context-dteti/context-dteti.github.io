---
name: "AI-enabled Local Wisdom Extractor"
shortDesc: Using AI to document disaster-related local wisdom and compare it with evidence from scientific publications.
videoUrl:
tags: [Disaster Management, Local Wisdom, Artificial Intelligence, NLP]
funder: "LPDP — Riset Inovatif Produktif Mandatori 2024"
categories: [Disaster Management, Artificial Intelligence]
people: [1, 31, 32, 33, 34, 35]
---

The AI-enabled Local Wisdom Extractor project explores how artificial intelligence can help document local wisdom relevant to disaster mitigation in Indonesia. Community knowledge is shared through stories and digital media, but much of it has not been systematically documented for use in data-informed mitigation strategies.

This project is funded by **LPDP** under the **Riset Inovatif Produktif Mandatori 2024** scheme, with **Prof. Lukito Edi Nugroho** as the person in charge (PIC).

## Research Approach

The proposed **AI-enabled Local Wisdom Extractor** investigates disaster-related YouTube videos as a source of community knowledge. Automatic speech recognition (ASR) converts Indonesian-language audio into text, while natural language processing (NLP) helps identify and organize relevant local practices and observations.

The research considers improving ASR for regional and disaster-related terms. Extracted knowledge would be validated with disaster experts, anthropologists, and local communities to assess its accuracy, relevance, and social context.

## Related Direction

A related concept, the **Natural Disaster Local Wisdom Generator**, uses multi-query retrieval and retrieval-augmented generation (RAG) to find relevant knowledge in a curated collection of local-wisdom data. Proposed inputs include local-wisdom statements, Indonesian speech transcripts, and YouTube videos.

## Try the Proof of Concept

Try the [LocalWisdom proof of concept](https://wisdom.context.my.id/) by entering a local-wisdom statement heard in a community, then selecting **Analyze**. Add the location where you heard it when the location input is available. The aim is to assess whether scientific publications support the observation, with references shown alongside the analysis.

**Example prompt:** “Ikan menggelepar merupakan pertanda akan terjadinya tsunami.”

The broader research workflow is to transcribe spoken content with ASR, extract relevant local knowledge with NLP, retrieve matching information from a curated collection, and use RAG to support a contextual response. Voice and YouTube video inputs are part of the proposed direction; they are not exposed in the current proof-of-concept interface.

## How the Proof of Concept Works

The workflow starts with a community observation and the place where it was heard:

```mermaid
flowchart TD
    A[Enter local wisdom heard in the community] --> B[Add where it was heard]
    B --> C[Find relevant scientific publications]
    C --> D[Compare the observation with the evidence]
    D --> E[Show an assessment and references]
```

The location provides context for the claim being assessed. When available, a location-based hazard index can provide additional context; it does not by itself confirm the local wisdom. Processing speech and YouTube videos remains a research direction rather than a feature of the current proof of concept.

This deployment is an exploratory proof of concept; its impact on disaster mitigation has not yet been established in the available project information.
