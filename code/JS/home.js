const dropdown = document.querySelector('.dropdown');
const menu = document.querySelector('.menu');
const header = document.querySelector('.header');
let dropdownOpen = false;

dropdown.addEventListener('click', () => {
    menu.classList.toggle('active');
    if(dropdownOpen == false){
        header.style.backgroundColor = 'rgba(20, 20, 15, 0.9)';
        dropdownOpen = true;
    }
    else {
        header.style.backgroundColor = 'rgba(20, 20, 15, 0.5)';
        dropdownOpen = false;
    }

});

function goToSClass(){
    window.location.href = ('s-class.html')
}
function goToAClass(){
    window.location.href = ('a-class.html')
}
function goToBClass(){
    window.location.href = ('b-class.html')
}
function goToCClass(){
    window.location.href = ('c-class.html')
}
function goToDClass(){
    window.location.href = ('d-class.html')
}

function validateData(){
    var fname = document.getElementById("firstname");
    var lname = document.getElementById("lastname");
    var email = document.getElementById("email");
    var dob = document.getElementById("date");
    var male = document.getElementById("male");
    var female = document.getElementById("female");
    var agree = document.getElementById("TnC");

    if(fname.value.length < 1 || lname.value.length < 1){
        alert("Name cannot be empty");
    }else if(!email.value.endsWith("@gmail.com")){
        alert("Email must ends with @gmail.com");
    }else if(new Date(dob) >= new Date){
        alert("Date of Birth cannot be today!");
    }else if(!male.checked && !female.checked){
        alert("Gender must be selected!");
    }else if(!agree.checked){
        alert("Terms and Conditions must be checked");
    }else{
        alert("Successfully subscribed");
    }
}

var icons = document.querySelectorAll(".icon");

icons.forEach((icon) => {
    icon.addEventListener('mouseover', () => {
        icon.children[0].style.opacity = 0;
        icon.children[1].style.opacity = 1;
    });
    icon.addEventListener('mouseleave', () => {
        icon.children[0].style.opacity = 1;
        icon.children[1].style.opacity = 0;
    });
});