# Observer Pattern

## Definition
The Observer Pattern is a behavioral design pattern that defines a one-to-many dependency between objects so that when one object (the subject or publisher) changes state, all of its registered dependents (observers or subscribers) are notified automatically.

## Intent
- To broadcast state changes or events to multiple listeners without tightly coupling the publisher to concrete subscriber classes.
- To let subscribers join or leave dynamically at runtime.

## Problem
- One object produces events (e.g., an order status change or release notification) that several other components (email, Slack, analytics, audit logs) care about.
- Hardcoding calls to every dependent inside the producer creates tight coupling and forces edits every time a listener is added or removed.

## Solution
- Define a shared `Observer` interface with an `update(event)` method.
- Have the `Subject` maintain a list/set of subscribed observers and expose `subscribe()`, `unsubscribe()`, and `notify()`.
- Broadcast updates by iterating over active subscribers and calling `update()`.

## Key Components
- **Observer Interface:** Common contract (`update`) implemented by all subscribers.
- **Concrete Observers:** Components that react independently when notified.
- **Subject (Publisher):** Stores subscribers and notifies them whenever state changes.

## Structure
```mermaid
classDiagram
    class Observer~T~ {
        <<interface>>
        +update(event: T) void
    }
    class EventChannel~T~ {
        -observers: Set~Observer~T~~
        +subscribe(observer: Observer~T~) void
        +unsubscribe(observer: Observer~T~) void
        +notify(event: T) void
    }
    class EmailSubscriber {
        -address: string
        +received: string[]
        +update(event: string) void
    }
    class SlackSubscriber {
        -channel: string
        +received: string[]
        +update(event: string) void
    }
    Observer~string~ <|.. EmailSubscriber
    Observer~string~ <|.. SlackSubscriber
    EventChannel~T~ o-- Observer~T~ : notifies
```

## Implementation
- Code: [observer.ts](./observer.ts)

## When to Use
- When a change to one object should automatically trigger updates across multiple decoupled objects.
- When the set of listeners can change dynamically at runtime.
- When building UI event handlers, reactive state stores, or in-process pub/sub notifications.

## Benefits
- **Open/Closed Principle:** Add new subscribers without modifying the publisher.
- **Loose Coupling:** The subject knows only the `Observer` interface, not concrete listener details.
- **Dynamic Subscriptions:** Observers can subscribe and unsubscribe at any time.

## When to Avoid
- When notification order matters strongly and implicit fan-out makes debugging difficult.
- When long-lived subjects retain forgotten subscribers, causing memory leaks.

## Summary
The Observer Pattern decouples event producers from consumers by maintaining a dynamic list of subscribers and notifying them automatically whenever an event occurs.

## What to Prepare for Interview
- **Definition and Use Case:** Explain the one-to-many notification model (e.g., DOM events, RxJS observables, stock tickers, notification fan-out).
- **Code Example:** Implement a `Subject` with `subscribe`, `unsubscribe`, and `notify`, plus at least two concrete observers.
- **Observer vs Pub/Sub:** Explain that in classic Observer the subject tracks observers directly, whereas Pub/Sub usually routes messages through an intermediary broker/event bus.
- **Memory Leaks & Ordering:** Discuss unsubscribing to avoid leaks and challenges with cascading updates or undefined notification order.
