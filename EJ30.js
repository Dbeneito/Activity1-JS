const group = [
    { name: 'Ana', age: 25 },
    { name: 'Luis', age: 30 },
    { name: 'Eva', age: 30 }
  ];
  
  function averageAge(people) {
    const ages = people.map(p => p.age);
    const total = ages.reduce((acc, val) => acc + val, 0);
    return total / ages.length;
  }
  
  console.log(averageAge(group));
  