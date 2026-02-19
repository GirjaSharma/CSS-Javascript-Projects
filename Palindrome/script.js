const checkButton = document.getElementById('check-btn');

const textInput = document.getElementById('text-input');

const result= document.getElementById('result');

function isPalindrome(str){
  let re = /[^a-zA-Z0-9]/g;
   const cleaned = str.toLowerCase().replace(re, '');
const reversed = cleaned.split('').reverse().join('');
return cleaned === reversed;
   

//  using while
//    let left = 0;
//    let right = str.length-1

//   while(left<right){
//  if(str[left]!== str[right]){
//     return false
//   }
//   left++;
//   right--
//   }
//  return true;
}


function handleButton(){
  let value= textInput.value;
  if(value === ''){
    alert('Please input a value')
  }
  else if(!isPalindrome(value)){
    result.innerText= `${value} is not a palindrome`;
  }else{
    result.innerText= `${value} is a palindrome`;
  }
}

checkButton.addEventListener('click', handleButton()
)