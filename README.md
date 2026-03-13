# Stack Messaging Demo

## Overview

Stack Messaging Demo is a **React + TypeScript visualization project** that demonstrates how the **Stack Data Structure (LIFO – Last In First Out)** works using a **chat messaging interface**.

When messages are sent, they are **pushed onto the stack**, and when a message is removed, it is **popped from the stack**. The application also provides a **visual representation of the stack** to help understand how stack operations work internally.

This project is useful for **learning data structures visually**, especially for students studying **Stacks and Linked Lists**.

---

## Features

* Send messages using a **chat interface**
* Messages are stored using a **Stack implemented with Linked List**
* **Push operation** when a message is sent
* **Pop operation** when removing the latest message
* **Stack visualization panel** showing stack elements
* **Operation logs** showing stack operations
* Built with **React, TypeScript, and Vite**

---

## Technologies Used

* React
* TypeScript
* Vite
* HTML5
* CSS3

---

## Project Structure

```
stack-messaging-demo
│
├── components
│   ├── ChatWindow.tsx        # Chat UI for sending and displaying messages
│   └── StackVisualizer.tsx   # Visual representation of the stack
│
├── linkedListStack.ts        # Stack implementation using Linked List
├── types.ts                  # TypeScript interfaces and types
│
├── App.tsx                   # Main application logic
├── index.tsx                 # React entry point
├── index.html                # HTML template
│
├── package.json              # Project dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── vite.config.ts            # Vite configuration
└── README.md                 # Project documentation
```

---

## How the Stack Works in This Project

### Push Operation

When a user sends a message:

1. The message is added to the stack using **push()**
2. The message becomes the **top element**
3. The stack visualization updates

### Pop Operation

When a message is removed:

1. The top message is removed using **pop()**
2. The previous message becomes the new **top**
3. The UI updates accordingly

---

## Stack Implementation

The stack is implemented using a **Linked List**.

Basic operations used:

* `push()` – Insert message on top of stack
* `pop()` – Remove latest message
* `peek()` – View the top message
* `isEmpty()` – Check if stack is empty

This helps demonstrate how **dynamic memory allocation works in stacks**.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/stack-messaging-demo.git
```

Go to the project directory:

```bash
cd stack-messaging-demo
```

Install dependencies:

```bash
npm install
```

---

## Running the Project

Start the development server:

```bash
npm run dev
```

Open your browser and go to:

```
http://localhost:5173
```

---

## Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## Educational Purpose

This project helps understand:

* Stack data structure
* LIFO principle
* Linked List implementation
* React state updates
* Data structure visualization

It is useful for **Data Structures and Algorithms (DSA) learning**.

---

## Future Improvements

* Add animation for push/pop operations
* Add queue visualization
* Allow multiple users
* Store messages using backend
* Improve UI design

---

## Author

Rajesh S

---

## License

This project is created for **educational purposes**.

