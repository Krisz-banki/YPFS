if(auth.currentUser) window.location.replace("profile.html");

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
        window.location.replace("profile.html");
    }).catch((err) => {
        error.innerHTML = "Helytelen e-mail vagy jelszó!";
    });
});

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let error = document.querySelector(".error-register");
    error.innerHTML = "";
    let password = document.querySelector("#password").value;
    if(password.length<6) {
        error.innerHTML = "A jelszónak legalább 6 karakterből kell állnia!";
        return;
    }
    if(password!=document.querySelector("#password-repeat").value) {
        error.innerHTML = "Nem egyezik a két megadott jelszó!";
        return;
    }
    if(!document.querySelector(".captcha-checkbox").checked) {
        error.innerHTML = "Kérjük töltse ki a captcha-t!";
        return;
    }
    auth.createUserWithEmailAndPassword(document.querySelector("#email").value, password).then((result)=> {
        const user = auth.currentUser;
        user.updateProfile({
            displayName: document.querySelector("#username").value
        }).then((res) =>{
            window.location.replace("profile.html");
        });
    }).catch((err) => {
        error.innerHTML = "Ez az e-mail már használatban van!";
        console.log("error: "+err);
    });
});

let captchas = [
    {
        difficulty: 1,
        name: "zebra",
        description: "zebrák"
    }
]

document.querySelector(".captcha-checkbox").addEventListener("change", function (event) {
    let checkbox = event.target;
    checkbox.checked = false;
    checkbox.disabled = true;
    document.querySelector(".captcha-container").classList.remove("d-none");
    createCaptcha(captchas[Math.floor(Math.random()*captchas.length)]);
});

function createCaptcha(captchaJSON) {
    let captchaBody = document.querySelector(".captcha-body");
    let rand;
    captchaBody.innerHTML = "";
    for(let i = 0; i < 9;i++) {
        rand = Math.floor(Math.random()*2)==0?"correct":"incorrect";
        captchaBody.innerHTML += `<img src="./assets/images/captcha/${captchaJSON.name}/${rand}/${i+1}.jpg" class="${rand}">`
    } 
    document.querySelector(".captcha-header h3").innerHTML = captchaJSON.description+" találhatók"
    document.querySelectorAll(".captcha-body img").forEach((img) =>{
        img.selected = false;
        img.addEventListener("click", function () {
            if(img.selected == false) {
                img.style.width = "90%";
            }
            else img.style.width = "100%";
            img.selected = !img.selected;
        });
    });
}

function checkCaptcha() {
    let passed = true;
    document.querySelectorAll(".captcha-body img").forEach((img) =>{
        if(img.classList.contains("correct")&&img.selected==false) {
            document.querySelector(".error-register").innerHTML = "Sikertelen ellenőrzés. Kérjük próbálja újra!";
            document.querySelector(".captcha-checkbox").disabled = false;
            passed = false;
        }else if (img.classList.contains("incorrect")&&img.selected==true) {
            document.querySelector(".error-register").innerHTML = "Sikertelen ellenőrzés. Kérjük próbálja újra!";
            document.querySelector(".captcha-checkbox").disabled = false;
            passed = false;
        }
    });
    if(passed) {
        document.querySelector(".captcha-checkbox").checked = true;
        document.querySelector(".error-register").innerHTML = "";
    }
    document.querySelector(".captcha-container").classList.add("d-none");
}