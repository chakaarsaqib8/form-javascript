function stopAnim(e){
    document.getElementById("box").classList.add("stop-animation");
    e.stopPropagation();
}
function resumeAnimation(){
    document.getElementById("box").classList.remove("stop-animation");
}
function formSubmition(){
   let isValid = true;
    var get = document.getElementById("name");
    var error = document.getElementById("error1");
    if(get.value.trim().length == 0){
        error.textContent = "Please Enter Valid Name"
        error.style.color = "red"
        isValid = false;
    }else{
       error.textContent = "";
       
    }

    var gett = document.getElementById("email");
    var errors = document.getElementById("error2");
    if(gett.value.trim().length == 0 || gett.value.indexOf("@") < 1){
        errors.textContent = "Please Enter Valid Email"
        errors.style.color = "red"
        isValid = false;
    }else{
       errors.textContent = "";
       
    }
    var ask = document.getElementById("cnic").value.trim();
    var error1 = document.getElementById("error3");
    if(ask.length !== 13|| isNaN(ask)){
        error1.textContent = "Please Enter Valid Cnic"
        error1.style.color = "red"
        isValid = false;
    }else{
      error1.textContent = "";
       
    }
    var askUser = document.getElementById("number").value.trim();
    var erroring = document.getElementById("error4");
    if( askUser.length !== 11 ||isNaN(askUser)){
        erroring.textContent = "Please Enter Valid Number"
        erroring.style.color = "red"
       isValid = false;
    }else{
      erroring.textContent = "";
       
    }
    var asking = document.getElementById("select");
    var errorss = document.getElementById("error5");
    if(asking.value.trim() === ""){
        errorss.textContent = "Please Enter Course "
        errorss.style.color = "red"
         isValid = false;
    }else{
      errorss.textContent = "";
      
    }
    var askss = document.getElementById("zip").value.trim();
    var errorsss = document.getElementById("error6");
    if(askss.length !== 5|| isNaN(askss) ){
        errorsss.textContent = "Please Enter Correct Zip(1-5) "
        errorsss.style.color = "red"
         isValid = false;
    }else{
      errorsss.textContent = "";
      
    }

if(isValid == true){
   alert("Your Form Is Submitted!");
   return true;
} else{
   return false;
}
}