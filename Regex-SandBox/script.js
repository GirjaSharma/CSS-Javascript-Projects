const regexPattern = document.getElementById('pattern');

const stringToTest= document.getElementById('test-string');

const testButton= document.getElementById('test-btn');

const testResult= document.getElementById('result');

const caseInsensitiveFlag= document.getElementById('i');

const globalFlag= document.getElementById('g');

const flagContainer = document.getElementById('flags-container');

function getFlags(){
  // flagContainer.filter(flag => flag.checked ? flag : '')
  if(caseInsensitiveFlag.checked && globalFlag.checked) {
  return 'ig';
  }  

else if(globalFlag.checked) {
    return 'g';
    }
    else if(caseInsensitiveFlag.checked){
      return ("i");
    }
  else return ''
}

function getMatches(){
  const flags = getFlags();
  const pattern = new RegExp(regexPattern.value, flags)
  const originalString= stringToTest.textContent;
  const match = originalString.match(pattern);
  
  if(match){
    testResult.innerHTML= match.join(', ');
    stringToTest.innerHTML = originalString.replace(pattern,(content) => `<span class="highlight">${content}</span>`);
}else{
   testResult.innerHTML= 'no match';
   stringToTest.textContent= originalString;
}
}

testButton.addEventListener('click', getMatches);