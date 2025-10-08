function counterFrom(start) {
    let count = start;
    return function() {
      count++;
      return count;
    };
  }
  
  const countFrom5 = counterFrom(5);
  
  console.log(countFrom5());
  console.log(countFrom5());  