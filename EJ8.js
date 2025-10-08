function sumEvens(x) {
    let sum = 0;
    for (let i = 2; i <= x; i += 2) {
      sum += i;
    }
    return sum;
  }
  
  console.log(sumEvens(10));
  