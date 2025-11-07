let fristUi = document.querySelector(".fristUi");
 let fristInput = document.querySelector(".fristInput");
 let fristInputBtn = document.querySelector(".fristInputBtn");
 let fristUiError = document.querySelector(".fristUiError");

 let secondUi = document.querySelector(".secondUi");
 let secondInput = document.querySelector(".secondInput");
 let secondInputBtn = document.querySelector(".secondInputBtn");
 let secondHeading = document.querySelector(".secondHeading");
 let secondUiError = document.querySelector(".secondUiError");
 let thirdUiHeading = document.querySelector(".thirdUiHeading");
 
 let thridUi = document.querySelector(".thridUi");


 fristInputBtn.addEventListener("click",()=>{
    let value = Number(fristInput.value);
    if (value) {
        fristUiError.innerHTML = "Please Enter Your Name";
    }else if (value == " "){
        fristUiError.innerHTML = "Please Fill The Input";
    }else {
        fristUi.style.display = "none";
        secondUi.style.display = "block";
        secondHeading.innerHTML = " Wellcome Mr "  + fristInput.value;

    }  

 })
 secondInputBtn.addEventListener("click",()=>{
    let value = Number(secondInput.value);
    if (!value) {
        secondUiError.innerHTML = "Please Enter Your Id Number";
    }else if (value == " "){
        secondUiError.innerHTML = "Please Fill The Input";

    }else if (value > 10 || value <= 0) {
        secondUiError.innerHTML = "Enter The Value Of 1 To 10";

        
    }else{
        secondUi.style.display = "none";
        thridUi.style.display = "block";
        thirdUiHeading.innerHTML = " This is Last Step ";

    }  

 })