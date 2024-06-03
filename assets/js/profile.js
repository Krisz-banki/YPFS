auth.onAuthStateChanged((user) => {
    if(!user) window.location.replace("auth.html");
});

function forgorPassword(event) {

}

function changeName(event) {

}

function changeEmail(event) {
    event.preventDefault();
    const credential = firebase.auth.EmailAuthProvider.credential(document.querySelector("#email").value, document.querySelector("#password").value);
    currentUser.reauthenticateWithCredential(credential).then((result) => {
        console.log(result);
    }).catch((err) => {
        console.log(err);
    });
}

function delProfile(event) {

}