function getSquare(num: number) {
  // this is PURE function because we call this function multiple
  //  times by passing 5 it will give same  result
  debugger;
  const squareResult = num * num;
  return squareResult;
}

function getSum(num1: number, num2: number) {
  return num1 + num2;
}

// export { getSquare,getSum };
export { getSquare };
export { getSum };
