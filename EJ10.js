function askPassword(attempts) {
    let i = 0;
    let password;
    do {
      password = attempts[i];
      console.log("Attempt:", password);
      i++;
    } while (password !== 'admin' && i < attempts.length);
  
    if (password === 'admin') {
      console.log("Access granted!");
    } else {
      console.log("Access denied!");
    }
  }
  
  const attempts = ['1234', 'qwerty', 'admin'];
  askPassword(attempts);  