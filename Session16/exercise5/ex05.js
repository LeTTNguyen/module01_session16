function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}
let inputString = prompt("Nhập vào một chuỗi:");
if (isPalindrome(inputString)) {
  alert("Chuỗi đối xứng");
} else {
  alert("Chuỗi không đối xứng");
}
