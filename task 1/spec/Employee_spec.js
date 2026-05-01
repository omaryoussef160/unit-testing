const Employee = require("../src/Employee");

describe("Employee class:", () => {
  let employee;

  beforeEach(() => {
    employee = new Employee("Ahmed", 25, 3);
  });

  // calculateSalary
  describe("calculateSalary function:", () => {

    it("should return 5000 when yearsOfExp is <= 5", () => {

      let emp = new Employee("Ali", 28, 3);
      let salary = emp.calculateSalary();
      expect(salary).toBe(5000);
    });

    it("should return 9000 when yearsOfExp is > 5", () => {
      let emp = new Employee("Mona", 35, 8);
      let salary = emp.calculateSalary();
      expect(salary).toBe(9000);
    });

    it("should return type number", () => {
      let salary = employee.calculateSalary();
      expect(typeof salary).toBe("number");
    });

  });

  // setSkills
  describe("setSkills function:", () => {

    it("should return type array", () => {
      let result = employee.setSkills("JS", "React");
      expect(result).toBeInstanceOf(Array);
    });

    it("should return array containing the passed skills", () => {
      let result = employee.setSkills("JS", "React", "Node");
      expect(result).toContain("JS");
      expect(result).toContain("React");
      expect(result).toContain("Node");
    });

    it("should return array with correct size", () => {
      let result = employee.setSkills("JS", "React", "Node");
      expect(result).toHaveSize(3);
    });

  });


  // requestTimeOff
  describe("requestTimeOff function:", () => {

    it("should return denied message when validateDays returns false", () => {
      let hrSystem = jasmine.createSpyObj(["validateDays", "submitRequest"]);
      hrSystem.validateDays.and.returnValue(false);

      let result = employee.requestTimeOff(10, hrSystem);

      expect(result).toBe("Time off request denied: invalid number of days.");
    });

    it("should return success message when validateDays returns true", () => {

      let hrSystem = jasmine.createSpyObj(["validateDays", "submitRequest"]);
      hrSystem.validateDays.and.returnValue(true); 

      let result = employee.requestTimeOff(5, hrSystem);

      expect(result).toBe("Time off request submitted successfully");
    });

    it("should call submitRequest with employee name and days when request is valid", () => {

      let hrSystem = jasmine.createSpyObj(["validateDays", "submitRequest"]);
      hrSystem.validateDays.and.returnValue(true);

      employee.requestTimeOff(5, hrSystem);

      expect(hrSystem.submitRequest).toHaveBeenCalledWith("Ahmed", 5);
    });

    it("should NOT call submitRequest when request is denied", () => {

      let hrSystem = jasmine.createSpyObj(["validateDays", "submitRequest"]);
      hrSystem.validateDays.and.returnValue(false);

      employee.requestTimeOff(10, hrSystem);

      expect(hrSystem.submitRequest).not.toHaveBeenCalled();
    });

  });

});
