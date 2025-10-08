function classifyAge(age) {
    if (age <= 12) {
      return "Child";
    } else if (age <= 17) {
      return "Teen";
    } else if (age <= 64) {
      return "Adult";
    } else {
      return "Senior";
    }
  }
  
  console.log(classifyAge(10));
  console.log(classifyAge(15));
  console.log(classifyAge(30)); 
  console.log(classifyAge(70));
