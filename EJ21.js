const bank = {
    balance: 1000,
    deposit(amount) {
      this.balance += amount;
      return this.balance;
    },
    withdraw(amount) {
      this.balance -= amount;
      return this.balance;
    },
    checkBalance() {
      return this.balance;
    }
  };
  
  console.log(bank.deposit(500));
  console.log(bank.withdraw(200));
  console.log(bank.checkBalance());  