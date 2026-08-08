# Planer — Product Blueprint V1

Status: Implementation / V0.1 baseline
Branch: `develop`

## 1. Product Definition

Planer is a lightweight visual planning, drawing, and explanation workspace for Windows.

Primary goal:

> Open → Draw → Connect → Organize → Explain → Export

Planer is not intended to be a full design suite, a complete Miro replacement, or a heavyweight project-management system. The product should remain fast, local-first, and focused on visual thinking.

## 2. Product Principles

1. Canvas-first: the workspace should maximize usable canvas area.
2. Lightweight by default: no cloud, accounts, team permissions, or realtime collaboration in V1.
3. Professional tools, small surface area: keep the toolset compact but capable.
4. Local-first: projects save locally and remain usable offline.
5. Structured planning: Planer must offer more than free drawing by adding boards, smart planning nodes, templates, and quick connections.
6. Clean visual language: professional and minimal by default; hand-drawn appearance can exist as an optional style rather than defining the whole product.
7. Progressive disclosure: properties and advanced controls appear when relevant instead of occupying permanent screen space.

## 3. Core Use Cases

### A. Visual Planning
- Project maps
- Roadmaps
- Brainstorming
- Feature planning
- Content planning

### B. Technical Explanation
- System architecture
- User flows
- API flows
- Database flows
- Process diagrams

### C. Media / Production Planning
- Broadcast signal chains
- Studio workflows
- Production pipelines
- Content workflows

### D. General Explanation
- Flowcharts
- Mind maps
- Organizational diagrams
- Annotated visual explanations

## 4. MVP Toolset

### Drawing Tools
- Select
- Hand / Pan
- Rectangle
- Rounded Rectangle
- Ellipse
- Diamond
- Arrow
- Connector
- Line
- Free Draw / Pen
- Text
- Image
- Eraser
- Frame
- Sticky Note

### Editing Tools
- Multi-select
- Group / Ungroup
- Lock / Unlock
- Duplicate
- Bring Forward / Send Backward
- Align
- Distribute
- Snap
- Grid
- Undo / Redo
- Copy / Paste
- Zoom / Pan
- Keyboard shortcuts

## 5. Planer-Specific Differentiator

Planer should not become an Excalidraw skin.

The product-specific layer is structured planning.

### Smart Node Types
- Project
- Task
- Idea
- Service
- System
- Database
- User
- Decision
- Process
- Note

Smart nodes should support quick connection and later automatic layout without changing the underlying canvas model.

## 6. Project / Board Model

A Planer project contains multiple boards.

Example:

```text
Website Redesign
├── Overview
├── User Flow
├── Architecture
├── Content Map
└── Notes
```

This board model is a core product capability and should exist before advanced features.

## 7. Information Architecture

```text
Planer
│
├── Home
│   ├── Recent Projects
│   ├── New Project
│   └── Templates
│
└── Workspace
    ├── Top Bar
    ├── Canvas
    ├── Floating Toolbar
    ├── Context Properties
    └── Board Bar
```

### Home

#### Recent Projects
- Project name
- Last modified
- Quick open

#### New Project
- Blank
- Template
- Import

#### Templates
Initial categories:
- Planning
- Software
- Media
- General

### Workspace

#### Top Bar
- App / project identity
- Current board name
- Undo / redo
- Export
- More menu

#### Canvas
- Infinite canvas
- Pan / zoom
- Grid / snap
- Selection
- Drawing and editing

#### Floating Toolbar
Primary tools only. Must remain compact.

#### Context Properties
Appears only when an element is selected.
Potential controls:
- Fill
- Stroke
- Stroke width
- Line style
- Opacity
- Font size
- Alignment
- Corner radius
- Layer order

#### Board Bar
- Current project boards
- Add board
- Rename
- Reorder
- Duplicate
- Delete

## 8. Wireframe Blueprint

```text
┌────────────────────────────────────────────────────────────┐
│ Planer      Project / Architecture       74%    Export  ⋯ │
├────────────────────────────────────────────────────────────┤
│                                                            │
│      ┌──────────── Floating Toolbar ────────────┐           │
│      │ ↖  ✋  □  ○  ◇  →  —  ✎  T  ▣         │           │
│      └──────────────────────────────────────────┘           │
│                                                            │
│                                                            │
│                     INFINITE CANVAS                        │
│                                                            │
│              ┌──────────────┐                              │
│              │   NAS APP    │                              │
│              └──────┬───────┘                              │
│                     ↓                                      │
│             ┌───────────────┐                              │
│             │  App Shell    │                              │
│             └───────────────┘                              │
│                                                            │
│                                                            │
├────────────────────────────────────────────────────────────┤
│ Boards: Overview | Architecture | User Flow | +            │
└────────────────────────────────────────────────────────────┘
```

### Wireframe Rules
- No permanent left sidebar in the default workspace.
- The canvas remains the dominant surface.
- Toolbars should float or collapse.
- Context properties should appear only when needed.
- Boards remain accessible without consuming excessive vertical space.
- Advanced controls should live in contextual menus rather than primary chrome.

## 9. Technical Architecture

Recommended architecture:

```text
Tauri v2
  │
React + TypeScript
  │
Planer AppShell
  │
@excalidraw/excalidraw
  │
Planer Extension Layer
  ├── Projects
  ├── Boards
  ├── Smart Nodes
  ├── Templates
  ├── Search
  ├── Export
  └── Local Persistence
```

### Core Technology Choices

| Layer | Choice |
|---|---|
| Desktop | Tauri v2 |
| Frontend | React |
| Language | TypeScript |
| Build | Vite |
| Canvas | `@excalidraw/excalidraw` |
| State | Zustand |
| Persistence | Tauri FS / local indexed storage as required |
| Icons | Lucide |
| Project format | JSON-based `.planer` |
| CI | GitHub Actions |

## 10. Data Model — Initial

```text
Project
├── id
├── name
├── createdAt
├── updatedAt
├── activeBoardId
├── settings
└── boards[]

Board
├── id
├── name
├── order
├── sceneData
├── appState
└── files
```

The model should remain intentionally small until the base workflow is stable.

## 11. File / Persistence Strategy

Local-first project format:

```text
*.planer
```

V1 export targets:
- `.planer`
- `.excalidraw`
- PNG
- SVG
- PDF
- Clipboard

Autosave is required.

## 12. Initial Templates

### Planning
- Blank Canvas
- Brainstorm
- Project Plan
- Roadmap

### Software
- System Architecture
- User Flow
- Database Flow
- API Flow

### Media
- Production Workflow
- Broadcast Chain
- Content Workflow
- Studio Signal Flow

### General
- Flowchart
- Mind Map
- Org Chart

## 13. Explicit Non-Goals for V1

Do not implement in V1:
- Accounts
- Cloud sync
- Team permissions
- Realtime collaboration
- Video calls
- Chat
- AI generation
- Plugin marketplace
- Database backend
- Kanban system
- Full project management
- 3D
- Animation editor
- Presentation engine

These features are intentionally deferred to protect startup speed, implementation clarity, and product focus.

## 14. MVP Acceptance Criteria

V0.1 is considered usable only when the user can:

1. Create a project.
2. Create multiple boards.
3. Open an infinite canvas.
4. Draw core shapes.
5. Add text.
6. Free draw.
7. Create arrows/connectors.
8. Add images.
9. Group, lock, and arrange elements.
10. Undo/redo reliably.
11. Zoom and pan smoothly.
12. Autosave locally.
13. Save and reopen `.planer` projects.
14. Export PNG/SVG/PDF.
15. Switch light/dark appearance.
16. Run as a lightweight Windows desktop application.

## 15. Development Gates

The implementation must follow these gates:

1. Product Definition — complete
2. Architecture Blueprint — complete
3. Information Architecture — complete
4. Wireframe — complete
5. Visual Mockup / Prototype — approved
6. AppShell implementation — complete for V0.1 baseline
7. Data + project/board CRUD — baseline complete
8. Local persistence — IndexedDB baseline complete
9. Canvas integration — baseline complete
10. Export
11. CI / build stabilization
12. Packaging

No production implementation should begin before the visual prototype is explicitly approved.

## 16. Repository Strategy

- `develop` is the source of truth for development.
- `main` remains stable.
- Existing draw.io-derived repository files are considered legacy import material and should not be treated as Planer architecture.
- Cleanup of legacy files should occur only after the planning/prototype gate is approved.

## 17. Next Required Step

Stabilize the V0.1 desktop baseline on Windows:

1. Run the Windows installer workflow.
2. Install and launch the generated package.
3. Verify project creation, board CRUD, autosave, reopen, and canvas editing.
4. Confirm `.planer` and `.excalidraw` exports.
5. Address only baseline defects before adding advanced planning features.
