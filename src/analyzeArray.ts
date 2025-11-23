export function analyzeArray(arr: number[]) {
  const arrLength = arr.length;
  const arrAverage = arr.reduce((sum, num) => sum + num) / arrLength;
  const  arrMin = Math.min(...arr); 
  const arrMax = Math.max(...arr)
  return { average: arrAverage, min: arrMin, max: arrMax, length: arrLength };
}
