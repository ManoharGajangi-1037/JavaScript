function outerFunction() {
    let name = "John"; // <- Outer variable
  
    function innerFunction() {
      console.log("Hello " + name); // <- inner function uses outer variable
    }
  
    return innerFunction;
  }
  
const myFunc = outerFunction(); 
myFunc(); // Output: "Hello John"
  
/*
  A closure is when a function remembers and has access to variables from its outer (enclosing) function, even after that outer function has finished running.

  🛖 Visual Real-Life Example

Imagine:

    You live in a house (outer function).

    You pack some snacks (variables) in your bag (closure).

    Then you leave the house (outer function finishes).

    But you still have your snacks in your bag — that's Closure! 🎒

✅ Even when the "house" is gone, you still have access to the "snacks."
  */