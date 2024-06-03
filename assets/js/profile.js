auth.onAuthStateChanged((user) => {
    if(!user) window.location.replace("auth.html");
});
let reviewsCollection = firestore.collection("review");
let reviews;
reviewsCollection.onSnapshot((querySnapshot) =>{
    reviews = querySnapshot;
});

function forgorPassword(event) {
    event.preventDefault();
    auth.sendPasswordResetEmail(document.querySelector("#email-reset").value).then((result) => {
        window.location.reload();
    });
}

function changeName(event) {
    event.preventDefault();
    const credential = firebase.auth.EmailAuthProvider.credential(document.querySelector("#email").value, document.querySelector("#password").value);
    currentUser.reauthenticateWithCredential(credential).then((result) => {
        let name = document.querySelector("#name").value;
        currentUser.updateProfile({
            displayName: name
        }).then((res) => {
            reviews.forEach((val) => {
                let data = val.data();
                if(currentUser.uid==data.uid) {
                    val.ref.update({
                        name: name
                    });
                }
            });
            window.location.reload();
        });
    }).catch((err) => {
        console.log(err);
    });
}

function delProfile(event) {
    event.preventDefault();
    const credential = firebase.auth.EmailAuthProvider.credential(document.querySelector("#email-del").value, document.querySelector("#password-del").value);
    currentUser.reauthenticateWithCredential(credential).then((result) => {
        currentUser.delete().then((result) => {
            window.location.replace("auth.html");
        });
    }).catch((err) => {
        console.log(err);
    });

}