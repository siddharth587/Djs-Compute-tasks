const loginbtn = document.querySelector(".login-btn");
const modellogin = document.querySelector(".model-login");
const closebtn = document.querySelector(".close-btn");
const loginbtnn = document.querySelector(".submited");
const daml = document.querySelector(".box1");
const closebtnn = document.querySelector(".close");
const closebtnn2 = document.querySelector(".close2");
const webdev = document.querySelector(".box2");
const closebtnn3 = document.querySelector(".close3");
const design = document.querySelector(".box3");
const closebtnn4 = document.querySelector(".close4");
const operation = document.querySelector(".box4");
loginbtn.addEventListener("click",()=>{
  modellogin.style.display = "block";
});

closebtn.addEventListener("click",()=>{
  modellogin.style.display = "none";
});

 loginbtnn.addEventListener("click",()=>{
const username = document.querySelector(".Username").value.trim();
const password = document.querySelector(".password-in").value.trim();

  if (!username || !password) {
    alert("Please fill both fields");
  } 
  else if (username.length < 8) {
    alert("Username must be at least 8 characters long");
  } 
  else if (password.length < 8) {
    alert("Password must be at least 8 characters long");
  } 
  else {
    modellogin.style.display = "none";
    alert("Login Successful");
  }
 });

 daml.addEventListener("click",()=>{
  document.querySelector(".info-container1").style.display = "block";
 });
 closebtnn.addEventListener("click",()=>{
  document.querySelector(".info-container1").style.display = "none";
 });
  webdev.addEventListener("click",()=>{
  document.querySelector(".info-container2").style.display = "block";
 });
  closebtnn2.addEventListener("click",()=>{
  document.querySelector(".info-container2").style.display = "none";
 });
 design.addEventListener("click",()=>{
  document.querySelector(".info-container3").style.display = "block";
 });
 closebtnn3.addEventListener("click",()=>{
  document.querySelector(".info-container3").style.display = "none";
 });
  operation.addEventListener("click",()=>{
  document.querySelector(".info-container4").style.display = "block";
 });
 closebtnn4.addEventListener("click",()=>{
  document.querySelector(".info-container4").style.display = "none";
 });
     document.getElementById("instagram").addEventListener("click", function() {
      window.open("https://www.instagram.com/djscompute/?hl=en", "_blank");
    });

    document.getElementById("linkedin").addEventListener("click", function() {
      window.open("https://www.linkedin.com/company/djscompute/", "_blank");
    });

    document.getElementById("github").addEventListener("click", function() {
      window.open("https://github.com/djscompute", "_blank");
    });