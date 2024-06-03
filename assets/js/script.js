const firebaseConfig = {
  apiKey: "AIzaSyD0MSwnxQj6lLY0ShZD_8-D-Kdv8hsrZpk",
  authDomain: "gmkprojekt2024.firebaseapp.com",
  projectId: "gmkprojekt2024",
  storageBucket: "gmkprojekt2024.appspot.com",
  messagingSenderId: "1085577400828",
  appId: "1:1085577400828:web:ee34a2cf0200b14bba2279"
};

const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const firestore = firebase.firestore(app);
let currentUser = auth.currentUser;

auth.onAuthStateChanged((user) => {
  if (user) {
    var uid = user.uid;
    currentUser = user;
  }
});

let logOut = document.querySelector(".log-out");
if (logOut) logOut.addEventListener("click", function () {
  auth.signOut();
  location.reload();
});
