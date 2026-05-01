class Employee {
  constructor(name, age, yearsOfExp) {
    this.name = name;
    this.age = age;
    this.yearsOfExp = yearsOfExp;
  }

  calculateSalary() {
    this.salary = this.yearsOfExp <= 5 ? 5000 : 9000;
    return this.salary;
  }

  setSkills(...skills) {
    this.skills = skills;
    return this.skills;
  }

  requestTimeOff(days, hrSystem) {
    if (!hrSystem.validateDays(days)) {
      return "Time off request denied: invalid number of days.";
    }
    hrSystem.submitRequest(this.name, days);
    return `Time off request submitted successfully`;
  }
}

module.exports = Employee;
