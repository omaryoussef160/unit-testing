const { removeDuplicates, stringReverse } = require("../src/tasks");


// Problem 2
describe("removeDuplicates function:", () => {


  it("should return type array", () => {
    let result = removeDuplicates([1, 2, 2, 3]);
    expect(result).toBeInstanceOf(Array);
  });


  it("should return array with correct length after removing duplicates", () => {
    let result = removeDuplicates([1, 2, 2, 3]);
    expect(result).toHaveSize(3);
  });


  it("should return array with unique elements only", () => {
    let result = removeDuplicates([1, 2, 2, 3]);
    expect(result).toEqual([1, 2, 3]);
  });

});

// Problem 5
describe("stringReverse function:", () => {


  it("should return type string", () => {
    let result = stringReverse("Ali");
    expect(typeof result).toBe("string");
  });


  it('should return "ilA" when passing "Ali"', () => {
    let result = stringReverse("Ali");
    expect(result).toBe("ilA");
  });


  it("should return string with same number of characters as input", () => {
    let input = "hello";
    let result = stringReverse(input);
    expect(result.length).toBe(input.length);
  });

});
