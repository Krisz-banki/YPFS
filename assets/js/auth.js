auth.onAuthStateChanged((user) => {
    if(user) window.location.replace("profile.html");
});

let loginForm = document.querySelector("form.login");
let registerForm = document.querySelector("form.register");

document.querySelector(".to-login").addEventListener("click", function () {
    loginForm.classList.remove("d-none");
    registerForm.classList.add("d-none");
});
document.querySelector(".to-register").addEventListener("click", function () {
    registerForm.classList.remove("d-none");
    loginForm.classList.add("d-none");
});

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let error = document.querySelector(".error-login");
    error.innerHTML = "";
    auth.signInWithEmailAndPassword(document.querySelector("#email-login").value, document.querySelector("#password-login").value).then((result)=> {
        console.log("login: "+result);
    }).catch((err) => {
        error.innerHTML = "Helytelen e-mail vagy jelszó!";
    });
});

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let error = document.querySelector(".error-register");
    error.innerHTML = "";
    let password = document.querySelector("#password").value;
    if(password!=document.querySelector("#password-repeat").value) {
        error.innerHTML = "Nem egyezik a megadott jelszó!";
        return;
    }
    auth.createUserWithEmailAndPassword(document.querySelector("#email").value, password).then((result)=> {
        const user = auth.currentUser;
        user.updateProfile({
            displayName: document.querySelector("#username").value
        })
    }).catch((err) => {
        error.innerHTML = "Ez az e-mail már használatban van!";
        console.log("error: "+err);
    });
});