function checkTemperature(temp) {
    if (temp >= 30) {
      return "Hot";
    } else {
      return "Cold";
    }
  }

  console.log(checkTemperature(32));
  console.log(checkTemperature(20));