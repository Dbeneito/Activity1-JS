function canVote(age, nationality) {
    if (age >= 18 && nationality === 'yes') {
      return true;
    } else {
      return false;
    }
  }
  
  console.log(canVote(20, 'yes'));
  console.log(canVote(16, 'yes'));
  console.log(canVote(25, 'no'));  