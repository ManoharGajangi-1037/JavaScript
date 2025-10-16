Event Loop & Asynchronous JavaScript
🧠 What is the Event Loop?

The Event Loop is what allows JavaScript to be non-blocking and asynchronous, meaning it can handle multiple operations (like reading files or making API requests) without freezing the program.

    JavaScript is single-threaded. This means it can only do one thing at a time.

    But, with asynchronous operations (like callbacks, promises, and setTimeout), the Event Loop helps JavaScript to perform background tasks while still responding to user actions.

🌟 Key Components of Event Loop:

    Call Stack: Where functions are executed.

    Web APIs: Built-in JavaScript functions (like setTimeout, fetch, setInterval) that run asynchronously.

    Callback Queue: Queue where functions wait to be executed (after their asynchronous task completes).

    Event Loop: The manager that pushes functions from the callback queue to the call stack when it’s empty.

⚡ How It Works Step-by-Step (Visualizing)

    Call Stack starts executing code line by line.

    If it encounters an asynchronous task (like a setTimeout()), it sends that task to the Web API.

    Once the Web API finishes its task, it pushes the callback to the Callback Queue.

    The Event Loop checks if the Call Stack is empty. When it is, the Event Loop pushes the callback from the queue to the call stack, where it gets executed.

🧑‍🏫 Example of Asynchronous Code & Event Loop

Let’s look at an example to visualize how the Event Loop works:

console.log("Start");

setTimeout(() => {
  console.log("Timeout 1");
}, 2000);

setTimeout(() => {
  console.log("Timeout 2");
}, 1000);

console.log("End");

How it works:

    First Line (console.log("Start")): Goes into the call stack and executes immediately. Output: "Start".

    setTimeout(1): JavaScript sends this function to Web APIs. It has a 2000ms delay before executing.

    setTimeout(2): Similarly, this function is sent to Web APIs, with a 1000ms delay.

    Second Line (console.log("End")): Gets executed next in the call stack. Output: "End".

    After 1000ms: Web API for Timeout 2 finishes and pushes it to the Callback Queue.

    After 2000ms: Web API for Timeout 1 finishes and pushes it to the Callback Queue.

    Event Loop: Moves both callbacks from the queue to the call stack one by one, after the call stack is empty.

Output Sequence:

Start
End
Timeout 2
Timeout 1

🧠 Key Interview Points to Explain:

    Single-threaded, but non-blocking: JavaScript runs on a single thread but uses the Event Loop to handle async operations.

    Call Stack: Where code is executed line by line.

    Web APIs: Functions that run in the background asynchronously (e.g., setTimeout, fetch).

    Callback Queue: Holds callbacks waiting for the stack to be clear.

    Event Loop: Moves callbacks from the queue to the call stack when it’s empty