---
title: Delivery Framework
order: 1
id: 314d1b7a-91fb-490a-8642-a71af4926413
---

**Delivery Framework** is primarily a structured approach to solving system design problems in interviews. By structuring your interview in this way, you'll stay focused on the bits that are most important to your interviewer. An added benefit is that you'll have a clear path to fall back if you're overwhelmed.

It is divided into 6 sections that will be described.

# Requirements

This is where you define what you're building and what the system is expected to achieve.

Usually, requirements are divided into three parts:

## Functional Requirements

Describe **what the system must do** from the user's perspective. These are the core and basic features of the system.

For example, if you were designing a system like Spotify, you might have the following functional requirements:

- Users can register and log in.
- Users can search for songs and artists.
- Users can create and manage playlists.
- Users can stream songs.
- Artists can upload music.

> Keep your requirements targeted! The main objective in the remaining part of the interview is to develop a system that meets the requirements you've identified -- so it's crucial to be strategic in your prioritization. Many of these systems have hundreds of features, but it's your job to identify and prioritize the top 3. Having a long list of requirements will hurt you more than it will help you and many top FAANGs directly evaluate you on your ability to focus on what matters.

## Non-functional Requirements

Describe **how well the system must perform** and what qualities it must have. These can be phrased as "The system should be able to..." or "The system should be..." statements. For example, portability, maintainability, reliability, scalability, security, etc.

Examples:

- Search results should return within 200ms at p95.
- The system should have 99.9% availability.
- The system should support 100,000 concurrent listeners.
- User data must be protected.
- The system should recover from service failures.
- The system should be highly available, prioritizing availability over consistency.

Think of functional requirements as features and NFRs as quality expectations and constraints.

> It's important that non-functional requirements are put in the context of the system and, where possible, are quantified. For example, "the system should be low latency" is obvious and not very meaningful -- nearly all systems should be low latency. "The system should have low latency search, < 500ms," is much more useful as it identifies the part of the system that most needs to be low latency and provides a target.

Here is a checklist of things to consider that might help you identify the most important non-functional requirements for your system. You'll want to identify the top 3-5 that are most relevant to your system.

1. **CAP Theorem:** Should your system prioritize consistency or availability? Note, partition tolerance is a given in distributed systems.
2. **Environment Constraints:** Are there any constraints on the environment in which your system will run? For example, are you running on a mobile device with limited battery life? Running on devices with limited memory or limited bandwidth (e.g. streaming video on 3G)?
3. **Scalability:** All systems need to scale, but does this system have unique scaling requirements? For example, does it have bursty traffic at a specific time of day? Are there events, like holidays, that will cause a significant increase in traffic? Also consider the read vs write ratio here. Does your system need to scale reads or writes more?
4. **Latency:** How quickly does the system need to respond to user requests? Specifically consider any requests that require meaningful computation. For example, low latency search when designing Yelp.
5. **Durability:** How important is it that the data in your system is not lost? For example, a social network might be able to tolerate some data loss, but a banking system cannot.
6. **Security:** How secure does the system need to be? Consider data protection, access control, and compliance with regulations.
7. **Fault Tolerance:** How well does the system need to handle failures? Consider redundancy, failover, and recovery mechanisms.
8. **Compliance:** Are there legal or regulatory requirements the system needs to meet? Consider industry standards, data protection laws, and other regulations.

## Extended requirements

These are additional requirements that are useful to consider but aren't necessarily part of the initial core functionality.

For example:

- Our system should record metrics and analytics.
- Service health and performance monitoring.
- Recommendations based on listening history.
- Offline music downloads.
- Collaborative playlists.
- Music sharing between users.
- Personalized playlists.

They help you identify future architectural requirements without unnecessarily complicating your initial design.

## Capacity Estimation

Estimate the scale of the system and how much traffic, storage, bandwidth, and computational resources it needs.

It is important to ask questions such as:

- What is the desired scale that this system will need to handle?
- What is the read/write ratio of our system?
- How many requests per second?
- How much storage will be needed?

For example, assume:

- 100,000 daily active users.
- Each listens to 20 songs daily.
- Each song averages 4 MB.

Daily audio delivery:

\[
100,000 \times 20 \times 4MB = 8,000,000MB
\]

That's approximately 8 TB of daily audio delivery, before accounting for caching and other overhead.

This helps you make architectural decisions, such as using object storage and a CDN instead of serving audio directly through Django.

# Data Model Design

Determine what information your system needs to store and how different entities relate to each other.

A couple useful questions to ask yourself to help identify core entities:

- Who are the actors in the system? Are they overlapping?
- What are the nouns or resources necessary to satisfy the functional requirements?

For a music streaming platform, you might have:

- `User`
- `Artist`
- `Track`
- `Album`
- `Playlist`
- `PlaylistTrack`
- `ListeningHistory`

For example:

```mermaid
erDiagram
    User ||--o| Artist : registers
    Artist ||--o{ Track : publishes
    User ||--o{ Playlist : creates
    Playlist ||--o{ PlaylistTrack : has
    PlaylistTrack }o--|| Track : has

    User {
        uuid id PK
        string name
        string email UK
    }
    Artist {
        uuid id PK
        uuid user_id FK, UK
        string username UK
    }
    Playlist {
        uuid id PK
        uuid user_id FK
        string title
    }
    PlaylistTrack {
        integer id PK
        uuid playlist_id FK
        uuid track_id FK
        integer position
    }
    Track {
        uuid id PK
        uuid artist_id FK
        string title
        integer duration "In seconds"
    }
```

You should also consider:

- Relationships and cardinality.
- Primary and foreign keys.
- Indexes and unique constraints.
- Which database technology fits the data.
- Which service owns each entity in a microservices architecture.

For example, a playlist may contain thousands of tracks, so indexing `playlist_id` and enforcing uniqueness on `(playlist_id, track_id)` might be appropriate, depending on your requirements.

Remember that in a distributed architecture, this isn't necessarily one giant database schema. Each service should have clearly defined data ownership.

# API or System Interface Design

Define how users and other services interact with your system. Oftentimes, this maps directly to the functional requirements you've already identified (but not always!). You don't have to write any code, just a simple interface defining the API requirements such as parameters, functions, classes, types, entities, etc.

For example, your Catalog Service might expose:

| Method | Endpoint                            | Purpose          |
| ------ | ----------------------------------- | ---------------- |
| GET    | `/tracks/{id}`                      | Retrieve a track |
| GET    | `/tracks/search`                    | Search tracks    |
| POST   | `/playlists`                        | Create playlist  |
| POST   | `/playlists/{id}/tracks`            | Add track        |
| DELETE | `/playlists/{id}/tracks/{track_id}` | Remove track     |

You should define:

- HTTP methods and endpoints.
- Request and response structures.
- Authentication and authorization.
- Validation and error responses.
- Pagination and filtering.
- Rate limits where appropriate.

For inter-service communication, also define event contracts.

For example:

`TrackProcessed`:

```json
{
  "event_id": "uuid",
  "event_type": "track.processed",
  "track_id": "uuid",
  "status": "ready"
}
```

The API design describes the system's external and internal contracts, not just URLs.

# Data Flow (Optional)

Describe how data moves through your system, from the moment an operation starts until it finishes.

For example, consider uploading a song:

```mermaid
flowchart TD
    Artist@{shape: person}
    MediaSrvc(Media Service)
    Storage@{shape: bucket, label: "Object Storage"}
    Broker(Kafka)
    Transcoder@{shape: processes, label: "Audio Processing Workers"}
    CatalogSrvc(Catalog Service)

    Artist -- Uploads Audio --> MediaSrvc
    MediaSrvc -- Stores Audio --> Storage
    Storage -- TrackUploaded Event --> Broker
    Broker -- TrackUploaded Event --> Transcoder
    Transcoder -- TrackProcessed Event --> Broker
    Broker -- TrackProcessed Event --> CatalogSrvc

    c1@{shape: comment, label: "Converts audio into streaming formats"}
    Transcoder --> c1
    c2@{shape: comment, label: "track.status = 'READY'"}
    CatalogSrvc --> c2
```

You can use:

- Sequence diagrams.
- Flowcharts.
- Activity diagrams.

Data flow is particularly useful when dealing with asynchronous processing, event-driven architecture, and distributed transactions.

# High-Level Design

This is where you design the overall architecture of the system.

You identify the major components, their responsibilities, and how they communicate. Components are basic building blocks like servers, databases, caches, etc.

Your primary goal is to design an architecture that satisfies the API you've designed and, thus, the requirements you've identified.

For a music streaming platform, you might identify:

- API Gateway
- User Service
- Catalog Service
- Playlist Service
- Playback Service
- Media Processing Service
- PostgreSQL
- Redis
- Kafka
- Object Storage
- CDN

Your HLD should answer:

1. What are the major components?
2. What responsibilities does each component have?
3. How do components communicate (HTTP, gRPC, Kafka)?
4. Which databases and infrastructure components are needed?
5. How does a typical request travel through the system?
6. Is it best to design a monolithic or a microservices architecture?

**The main deliverable is an architecture diagram.**

This is where the C4 model can help, particularly its Context and Container diagrams.

# Detailed Design

HLD tells us what components exist. LLD (Low-Level Design) explains how individual components work internally.

For example, suppose you're designing the Playlist Service.

You could document:

- Database schema and indexes.
- Internal classes and modules.
- API implementation details.
- Playlist creation and modification logic.
- Transaction boundaries.
- Concurrent modification handling.
- Caching strategy.

Consider two users modifying the same playlist simultaneously. How do you prevent lost updates?

You might investigate optimistic locking using a version column.

Another example: how does the Media Processing Service handle duplicate Kafka messages? You might implement an idempotent consumer.

You don't need to document every class or function. Focus on important components and technically challenging operations.



So for example, one of our non-functional requirements for Twitter was that our system needs to scale to >100M DAU. We could then lead a discussion oriented around horizontal scaling, the introduction of caches, and database sharding -- updating our design as we go. Another was that feeds need to be fetched with low latency. In the case of Twitter, this is actually the most interesting problem. We'd lead a discussion about fanout-on-read vs fanout-on-write and the use of caches.

# Identify and Resolve Bottlenecks

Identify potential performance and reliability problems, then propose solutions.

A bottleneck is a component or resource that limits the overall system's performance or reliability.

For example:

| Potential bottleneck            | Possible solution                           |
| ------------------------------- | ------------------------------------------- |
| Too many database reads         | Redis caching                               |
| Slow music delivery             | CDN                                         |
| Database overloaded             | Read replicas, indexing, query optimization |
| Kafka consumers falling behind  | Increase consumer capacity                  |
| Expensive search queries        | Dedicated search engine                     |
| One service becoming overloaded | Horizontal scaling and load balancing       |

But don't just write down a problem and a technology.

Explain:

1. What is the problem?
2. Why does it happen?
3. How would you detect it?
4. What solution would you choose?
5. What trade-offs does that solution introduce?

For example, Redis can reduce database load, but introduces cache invalidation problems and potentially stale data.

Also consider failure bottlenecks, not just performance bottlenecks. A single database instance might become a single point of failure even if its performance is excellent.

# Additional Sections

Those seven sections are a good foundation. However, for a portfolio intended to demonstrate production-oriented architecture knowledge, I'd add these:

## Reliability and Fault Tolerance

Explain how the system behaves when components fail.

Examples:

- retries
- timeouts
- circuit breakers
- idempotency
- dead-letter queues
- replication
- disaster recovery

## Security Design

Explain authentication, authorization, data protection, secret management, and service-to-service authentication.

Example: JWT-based authentication and signed URLs for private audio files.

## Deployment and Infrastructure Design

Explain how the system runs in different environments.

Examples:

- Docker
- Kubernetes
- networking
- load balancing
- CI/CD
- configuration
- secrets management

## Observability

Explain how you monitor and troubleshoot the system.

Examples:

- Prometheus metrics
- Grafana dashboards
- centralized logging
- distributed tracing
- alerting

## Architecture Decision Records (ADRs)

Document important decisions, alternatives, reasons, and consequences.

Example: Why did you choose Kafka instead of synchronous HTTP communication for media-processing jobs?

## Testing Strategy

Explain how you would verify the system.

Examples:

- unit tests
- integration tests
- contract tests
- load tests
- chaos/failure testing

# Interview Assessment

Each company will have a different rubric for system design, but regardless of level these rubrics have strong themes that are common across all interviews: Problem Navigation, Solution Design, Technical Excellence, and Communication and Collaboration.

## Problem Navigation

Break down the problem into smaller, more manageable pieces, prioritize the most important ones, and then navigate through those pieces to a solution.

The most common ways that candidates fail with this competency are:

- Insufficiently exploring the problem and gathering requirements.
- Focusing on uninteresting/trivial aspects of the problem vs the most important ones.
- Getting stuck on a particular piece of the problem and not being able to move forward.
- Failing to deliver a working system.

## Solution Design

You should be able to describe how you would solve each piece of the problem, and how those pieces fit together into a cohesive whole.

The most common ways that candidates fail with this competency are:

- Not having a strong enough understanding of the core concepts to solve the problem.
- Ignoring scaling and performance considerations.
- "Spaghetti design" - a solution that is not well-structured and difficult to understand.

## Technical Excellence

To be able to design a great system, you'll need to know about best practices, current technologies, and how to apply them. You should be able to describe how you would use current technologies, with well-recognized patterns, to solve the problems.

The most common ways that candidates fail with this competency are:

- Not knowing about available technologies.
- Using antiquated approaches or being constrained by outdated hardware constraints.
- Not knowing how to apply those technologies to the problem at hand.
- Not recognizing common patterns and best practices.

## Communication and Collaboration

Technical interviews are also a way to get to know what it would be like to work with you as a colleague. Interviews are frequently collaborative, and your interviewer will be looking to see how you work with them to solve the problem. This will include your ability to communicate complex concepts, respond to feedback and questions, and in some cases work together with the interviewer to solve the problem.

The most common ways that candidates fail with this competency are:

- Not being able to communicate complex concepts clearly.
- Being defensive or argumentative when receiving feedback.
- Getting lost in the weeds and not being able to work with the interviewer to solve the problem.

# Final Words

Don't treat this as a rigid sequence. For example, discovering a database bottleneck might cause you to revise your data model or high-level architecture.

**Architecture is iterative**. You design, identify problems, reconsider decisions, and improve the design.
