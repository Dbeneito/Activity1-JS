function multiply(a, b) {
    return a * b;
  }
  
  function applyAdvancedOperation(a, b, operation) {
    return operation(a, b);
  }
  
  console.log(applyAdvancedOperation(3, 4, multiply));  