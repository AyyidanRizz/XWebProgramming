function calculateCuboid(length, width, height) {
  let baseArea = length * width;
  let volume = length * width * height;
  
  return [baseArea, volume];
}

let result = calculateCuboid(5, 4, 3);
console.log("Array hasil [Luas Alas, Volume]:", result);
console.log("Luas Alas:", result[0]);
console.log("Volume:", result[1]);