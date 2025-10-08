const salariesList = employees.map(emp => emp.salary);

console.log("Salaries are:", salariesList);

let total = 0;
salariesList.forEach(s => total += s);

console.log("The total sum of salaries is:", total);