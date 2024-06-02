let filmsCollection = firestore.collection("films");
let films = [];
let seriesCollection = firestore.collection("series");
let series = [];
let reviewsCollection = firestore.collection("review");
let reviews = [];

reviewsCollection.onSnapshot((querySnapshot) =>{
  reviews = [];
  querySnapshot.forEach((doc) =>{
    let data = doc.data();
    reviews.push(new Review(data.uid, data.review, data.rating, data.for, data.name, data.email));
  });
});

function getDetails(id) {
  let kinalat = document.querySelector(".kinalat");
  let szuro = document.querySelector(".szuro");
  if(szuro!=null) szuro.remove;
  kinalat.innerHTML = "";
  let filmsAndSeries = films.concat(series);
  let entry = filmsAndSeries.find((val) => val.getId()==id);
  kinalat.innerHTML += entry.toReviewString();
  let searchedReviews = reviews.filter((value)=> value.getId()==id);

  searchedReviews.forEach((value) => {
      kinalat.innerHTML += 
      `
      <div class="bg-warning">
          <h4>${value.getName()}</h4>
          <p>${value.getRating()}</p>
          <p>${value.getReview()}</p>
      </div>
      `;
  });

  document.querySelector(".reviewer").addEventListener(("submit"), function (event) {
      event.preventDefault();
      let user = auth.currentUser;
      let rating = document.querySelector("#rating").value;
      let review = document.querySelector("#review").value
      reviewsCollection.add({
          email: user.email,
          name: user.displayName,
          for: id,
          rating: rating,
          review: review,
          uid: user.uid
      }).then((result) => {
          getDetails(id);
      }).catch((err) => {
          document.querySelector(".err").innerHTML = "Valami hiba történt";
      });
  });
}

function updateEntries(entries) {
  let kinalat = document.querySelector(".kinalat");
  kinalat.innerHTML = "";
  for(let i = 0; i< entries.length;i++) {
      kinalat.innerHTML += entries[i].toEntryString();
  }
}