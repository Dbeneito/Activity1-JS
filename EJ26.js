function idGenerator() {
    let id = 0;
    return function() {
      id++;
      return id;
    };
  }
  
  const newID = idGenerator();
  
  console.log(newID());
  console.log(newID());
  console.log(newID());
  