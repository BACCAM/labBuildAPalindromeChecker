const textInput = document.getElementById("text-input");
const checkBtn = document.getElementById("check-btn");
const result = document.getElementById("result");
const palRegex = /[a-zA-Z0-9]/;

checkBtn.addEventListener("click", () => {
  const string = textInput.value;
  const stringArr = textInput.value.split("");
  const alphanumArr = [];

  if(string === "") {
    alert("Please input a value");
  }

  if(palRegex.test(string)) {
    result.textContent = `${string} is a palindrome`;
  }
  
  stringArr.filter((char) => {
    if(palRegex.test(char)) {
      alphanumArr.push(char.toLowerCase());
    }
  });
  
  if(alphanumArr.length % 2 === 0) {
    for(let i = 0; i < alphanumArr.length/2; i++) {
      if(alphanumArr[i] === alphanumArr[alphanumArr.length - 1 - i]) {
        if(i < alphanumArr.length/2 - 1) {
          continue;
        }
      }else {
        result.textContent = `${string} is not a palindrome`;
        break;
      }
      result.textContent = `${textInput.value} is a palindrome`;
    }
  }else {
    for(let i = 0; i < (alphanumArr.length-1)/2; i++) {
      if(alphanumArr[i] === alphanumArr[alphanumArr.length - 1 - i]) {
        if(i < alphanumArr.length/2 - 2) {
          continue;
        }
      }else {
        result.textContent = `${string} is not a palindrome`;
        break;
      }
      result.textContent = `${textInput.value} is a palindrome`;  
    }
  }
  textInput.value = "";
});
