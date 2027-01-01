# Bridge Pattern

## Definition
The Bridge Pattern is a structural design pattern that splits a large class or closely related set of classes into two separate hierarchies — **abstraction** and **implementation** — so both can vary and evolve independently through composition.

## Intent
- To decouple an abstraction from its implementation so the two can change independently.
- To avoid a combinatorial explosion of subclasses when extending across two orthogonal dimensions (e.g., remotes × devices, or notifications × channels).

## Problem
- Suppose you have two independent dimensions: remote types (`Basic`, `Smart`) and target devices (`TV`, `Smart Speaker`).
- Using inheritance for every combination (`BasicTvRemote`, `SmartTvRemote`, `BasicSpeakerRemote`, `SmartSpeakerRemote`) causes subclass counts to multiply (`M × N`) and duplicates logic across classes.

## Solution
- Extract the device-specific behavior into an **Implementor** interface (`Device`) with concrete implementations (`TvDevice`, `SpeakerDevice`).
- Keep a reference to `Device` inside the **Abstraction** (`RemoteControl`) and delegate low-level operations to it.
- Extend the abstraction (`SmartRemote`) without touching concrete devices, and add new devices without modifying remote classes.

## Key Components
- **Abstraction (`RemoteControl`):** Defines high-level control operations and holds a reference (`bridge`) to a `Device`.
- **Refined Abstraction (`SmartRemote`):** Extends the abstraction with extra capabilities (such as `mute()`).
- **Implementor (`Device`):** Declares the low-level interface shared by all concrete implementations.
- **Concrete Implementors (`TvDevice`, `SpeakerDevice`):** Provide platform- or hardware-specific behavior.

## Structure
```mermaid
classDiagram
    class RemoteControl {
        #device: Device
        +togglePower() string
        +volumeUp(step?: number) string
        +volumeDown(step?: number) string
    }
    class SmartRemote {
        +mute() string
    }
    class Device {
        <<interface>>
        +name: string
        +isPowered() boolean
        +powerOn() void
        +powerOff() void
        +getVolume() number
        +setVolume(percent: number) void
    }
    class TvDevice {
        +name: string
        -powered: boolean
        -volume: number
    }
    class SpeakerDevice {
        +name: string
        -powered: boolean
        -volume: number
    }
    RemoteControl <|-- SmartRemote
    RemoteControl o-- Device : bridges to
    Device <|.. TvDevice
    Device <|.. SpeakerDevice
```

## Implementation
- Code: [bridge.ts](./bridge.ts)

## When to Use
- When you want to divide a monolithic class with multiple orthogonal variants (e.g., UI controls across OS backends, or shapes across rendering engines).
- When you need to extend a class across two independent dimensions without subclass proliferation.
- When you want to swap implementations at runtime without changing client code.

## Benefits
- **Independent Extensibility:** Add new abstractions or new implementations without modifying existing ones (Open/Closed Principle).
- **Eliminates Subclass Explosion:** Replaces `M × N` inheritance combinations with `M + N` composable classes.
- **Platform Isolation:** Clients interact only with the high-level abstraction, shielded from low-level implementation details.

## When to Avoid
- When there is only a single implementation and no foreseeable second dimension of variation, as the extra abstraction layer adds unnecessary indirection.

## Summary
The Bridge Pattern replaces rigid multi-dimensional inheritance with composition between an abstraction hierarchy and an implementation hierarchy, keeping both sides clean and independently extensible.

## What to Prepare for Interview
- **Definition and Use Case:** Explain how Bridge separates two independent axes of change (e.g., `RemoteControl` × `Device`, `Shape` × `Renderer`, `Notification` × `Sender`).
- **Code Example:** Show an abstraction holding an implementor reference and delegating calls, plus a refined abstraction.
- **Bridge vs Adapter:** Adapter makes incompatible interfaces work together *after* design; Bridge is designed *up front* so abstraction and implementation evolve separately.
- **Bridge vs Strategy:** Both use composition/delegation, but Strategy swaps an interchangeable algorithm inside a context, whereas Bridge connects two full hierarchies (abstractions and implementations) across independent dimensions.
