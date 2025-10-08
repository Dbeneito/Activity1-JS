function multiplyArray(array) {
    let product = 1;
    for (let i = 0; i < array.length; i++) {
      product *= arr[i];
    }
    return product;
  }
  
  console.log(multiplyArray([1, 2, 3, 4]));