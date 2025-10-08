function getColor(number) {
    switch (number) {
      case 1:
        return "Red";
      case 2:
        return "Green";
      case 3:
        return "Blue";
      default:
        return "Unknown color";
    }
  }

  console.log(getColor(1));
  console.log(getColor(3)); 
  console.log(getColor(5)); 
  