//26
//A: 65 ... Z:90
//a: 97 ... z: 122
export function caesarCipher(input: string, shift: number) {
  let caesar = [];
  const upper = 65;
  const lower = 97;

  for (let c of input) {
    let code = c.charCodeAt(0);

    if (isUpperCase(code)) {
      let shiftMov = code - upper;
      shiftMov = shiftMov + shift;
      shiftMov = ((shiftMov % 26) + 26) % 26;
      caesar.push(String.fromCharCode(shiftMov + upper));
    } else if (isLowerCase(code)) {
      let shiftMov = code - lower;
      shiftMov = shiftMov + shift;
      shiftMov = ((shiftMov % 26) + 26) % 26;
      caesar.push(String.fromCharCode(shiftMov + lower));
    } else {
      caesar.push(String.fromCharCode(code));
    }

  }

  return caesar.join("");
}

function isUpperCase(code: number): boolean {
  if (code >= 65 && code <= 90) return true;
  return false;
}
function isLowerCase(code: number): boolean {
  if (code >= 97 && code <= 122) return true;
  return false;
}
