const form = document.getElementById('form');
const personalInfo = document.getElementById('personal-info');
const productInfo = document.getElementById('product-info');
const complaintsGroup = document.getElementById('complaints-group');
const complaintDescription = document.getElementById('complaint-description-container');
const solutionsGroup = document.querySelectorAll('#solutions-group input[type="radio"]');
const solutionDescription = document.getElementById('solution-description-container');
const button = document.getElementById('submit-btn');
const messageBox = document.getElementById('message-box');

const fullName = document.getElementById('full-name');
const email = document.getElementById('email');
const orderNumber = document.getElementById('order-no');
  const productCode = document.getElementById('product-code');
  const quantity = document.getElementById('quantity');
  const complaintDescValue = document.getElementById('complaint-description');
  // const complaintsChecked = document.querySelectorAll('#complaints-group input[type="checkbox"]:checked');
  // const selectedSolution = document.querySelector('#solutions-group input[type="radio"]:checked');


const solutionDescTextArea = document.getElementById('solution-description');

complaintDescription.classList.add("hide");
solutionDescription.classList.add("hide")


  const complaintOther = document.getElementById('other-complaint');

const otherSolution = document.getElementById('other-solution'); 


const isValidEmail = (str)=>{
  const regex = /^\S+@\S+.\S+/;
  return regex.test(str);
}


const isValidOrder = (str)=>{
  const regex = /^(2024)\d{6}/;
  return regex.test(str);
}

const isValidProductCode=(str)=>{
  const regex = /[a-zA-Z]{2}\d{2}-[a-zA-Z]\d{3}-[a-zA-Z]{2}\d/;
  return regex.test(str);
}

function onFormChange(){
  const result = validateForm();
  updateBorder(result);
}

function validateForm(){
  let newObj = {};
const fullName = document.getElementById('full-name').value.trim();
  const email = document.getElementById('email').value.trim();
  const orderNumber = document.getElementById('order-no').value.trim();
  const productCode = document.getElementById('product-code').value.trim();
  const quantity = document.getElementById('quantity').value.trim();
  const complaintDescValue = document.getElementById('complaint-description').value.trim();
  const solutionDescValue = document.getElementById('solution-description').value.trim();
  const complaintsChecked = document.querySelectorAll('#complaints-group input[type="checkbox"]:checked');
  const selectedSolution = document.querySelector('#solutions-group input[type="radio"]:checked');

const isFullNameValid = fullName.length>0;
const isComplaintDescValid = complaintDescValue.length >= 20;
const isSolutionDescValid = solutionDescValue.length >= 20


  newObj['full-name']= isFullNameValid;
  newObj.email = isValidEmail(email);
  newObj['order-no']= isValidOrder(orderNumber)
  newObj['product-code']= isValidProductCode(productCode);
  newObj.quantity = quantity>0;
  newObj['complaints-group']= complaintsChecked.length >0;
newObj['solutions-group']= selectedSolution !== null;  // or !!selectedSolution

if(complaintOther.checked){
  newObj['complaint-description'] = isComplaintDescValid;
}
if(selectedSolution && selectedSolution.value === 'other'){
  newObj['solution-description']= isSolutionDescValid;
}

  // newObj['complaint-description']= isComplaintDescValid;
  
  // newObj['solution-description']= isSolutionDescValid;
console.log(newObj)
return newObj
}

function isValid(obj=validateForm()){

  for(let key in obj){
    if(!obj[key]){
      return false;
    }
  }
  return true;
}

function updateBorder(obj){

const map = {
  "full-name": document.getElementById('full-name'),
  email: document.getElementById('email'),
   'order-no':document.getElementById('order-no'),
   'product-code': document.getElementById('product-code'),
   quantity: document.getElementById('quantity'),
   'complaints-group': document.getElementById('complaints-group'),
   'complaint-description': document.getElementById('complaint-description'),
   'solutions-group': document.getElementById('solutions-group'),
   'solution-description': document.getElementById('solution-description')
}
 
 for(let key in obj){
   const element = map[key];
   const isFieldValid = obj[key];

   if(!element){
     console.log('No element', key)
     continue;
   }

   if(isFieldValid){
     element.style.borderColor = 'green'
   }else{
     element.style.borderColor = 'red'
   }
  

 }
}


[fullName,email, orderNumber,productCode,quantity,complaintDescription, solutionDescription].forEach(input => {
    input.addEventListener('change', onFormChange)
 
  });

  // complaintDescription.addEventListener('input', onFormChange)
  // solutionDescTextArea.addEventListener('input', onFormChange)


complaintOther.addEventListener('change', ()=>{
  if(complaintOther.checked){
   complaintDescription.classList.remove("hide")
  }
    else{
 complaintDescription.classList.add("hide")
    }
})



solutionsGroup.forEach(radio => {
  radio.addEventListener('change', ()=>{
 if(radio.checked && radio.value=== 'other'){
  solutionDescription.classList.remove("hide")
  }
    else{
 solutionDescription.classList.add("hide")
    }
})
})

complaintsGroup.addEventListener('change', onFormChange)

solutionsGroup.forEach(radio => {
  radio.addEventListener('change', onFormChange)
  })


form.addEventListener('submit', (e)=> {
  e.preventDefault();
const result = validateForm();
updateBorder(result)
const formIsValid = isValid(result);
if(!formIsValid){
  messageBox.textContent = 'Please, fill out the required fields correctly before submitting.'
  return;
}else{
 alert('form submitted successfully')
}
})