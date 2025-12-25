document.addEventListener("DOMContentLoaded", function() {
    let form = document.querySelector("form");
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        if (validateForm()) {
            window.location.href = "index5.html"; 
        }
        
    });
    
});

function validateForm(){
    let fname=document.getElementById("Cfname").value;
    let lname=document.getElementById("Clname").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let confirmPassword=document.getElementById("confirmPassword").value;

    let namePattern=/^[A-Za-z]+$/;
    let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let passwordPattern=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/;

    if (!namePattern.test(fname)||!namePattern.test(lname)){
        alert("First and Last Name should contain only letters.");
        return false;
    }
    if (!emailPattern.test(email)){
        alert("Enter a valid email address.");
        return false;
    }
    if (!passwordPattern.test(password)){
        alert("Password must be at least 8 characters long and contain Both letters,numbers and Special Character");
        return false;
    }
    if (password!==confirmPassword){
        alert("Passwords do not match.");
        return false;
    }
    sessionStorage.setItem("profileName",fname);
    return true;

}


// document.addEventListener("DOMContentLoaded",function() {
//     let profileName=sessionStorage.getItem("profileName");
//     if (profileName) {
//         document.getElementById("signupTitle").textContent = profileName;
//     }
// });