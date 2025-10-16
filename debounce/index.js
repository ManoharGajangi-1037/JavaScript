function debounce(func, delay) {
    let timer;
    return function(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  }
  
  const debouncedFunction = debounce(() => {
    console.log("Debounced: User stopped typing");
  }, 500);
  
  debouncedFunction();
  debouncedFunction();
  debouncedFunction();