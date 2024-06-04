let filmsCollection = firestore.collection("films");
let films = [];
let seriesCollection = firestore.collection("series");
let series = [];
let reviewsCollection = firestore.collection("review");
let reviews = [];
let admins = [];

firestore.collection("admin_accounts").onSnapshot((querySnapshot) => {
  admins = [];
  querySnapshot.forEach((doc) => {
    let data = doc.data();
    admins.push(data.uid);
  });
});

reviewsCollection.onSnapshot((querySnapshot) =>{
  reviews = [];
  querySnapshot.forEach((doc) =>{
    let data = doc.data();
    reviews.push(new Review(data.uid, data.review, data.rating, data.for, data.name, data.email));
  });
});

function filmsOnSnapshot() {
  filmsCollection.onSnapshot((querySnapshot) =>{
    films = [];
    querySnapshot.forEach((doc) =>{
      let data = doc.data();
      films.push(new Film(data.title, data.classification, data.age_limit, data.duration, data.picture, data.description, data.releaseDate, data.id ));
    });
    films.sort((a, b) => a.getReleaseDate()<b.getReleaseDate()?1:-1);
    updateEntries(films);
  }); 
}

function seriesOnSnapshot() {
  seriesCollection.onSnapshot((querySnapshot) =>{
    series = [];
    querySnapshot.forEach((doc) =>{
        let data = doc.data();
        series.push(new Serie(data.title, data.classification, data.age_limit, data.picture, data.description, data.releaseDate, data.id));
    });
    series.sort((a, b) => a.getReleaseDate()<b.getReleaseDate()?1:-1);
    updateEntries(series);
  });
}

function getDetails(id) {
  let kinalat = document.querySelector(".kinalat");
  if (!kinalat) return;
  let szuro = document.querySelector(".szuro");
  if(szuro!=null) szuro.remove();
  kinalat.innerHTML = "";
  let filmsAndSeries = films.concat(series);
  let entry = filmsAndSeries.find((val) => val.getId()==id);
  let reviewAvg = getRatingAverage(id);
  kinalat.innerHTML += entry.toReviewString(reviewAvg!=null?reviewAvg:"-");
  let searchedReviews = reviews.filter((value)=> value.getId()==id); 

  if(currentUser&&searchedReviews.find((val) => val.getUid()==currentUser.uid)) {
    document.querySelector(".reviewer").remove();
  }

  searchedReviews.forEach((value) => {
      kinalat.innerHTML += 
      `
      <div class="card mb-3 rounded-5 col-11 shadow-none">
        <div class="card-body">
          <h4 class="card-title text-start">${value.getName()} nevű felhasználó ${isAdmin()?"("+value.getEmail()+")":""}</h4>
          <p class="card-text">${value.getRating()}/10 -re értékelte</p>
          <p class="card-text">${value.getReview()}</p>
          ${currentUser&&currentUser.uid==value.getUid()?`
          <button class="btn btn-secondary" onclick="editReview(${value.getId()}, '${value.getUid()}', event)">Szerkesztés</button>
          <button class="btn btn-danger" onclick="deleteReview(${value.getId()}, '${value.getUid()}')">Törlés</button>
          `:""}
          ${isAdmin()&&value.getUid()!=currentUser.uid?`
          <button class="btn btn-danger" onclick="deleteReview(${value.getId()}, '${value.getUid()}')">Törlés</button>
          `:""}
        </div>
      </div>
      `;
  });
  let reviewer = document.querySelector(".reviewer");
  if (reviewer) reviewer.addEventListener(("submit"), function (event) {
      event.preventDefault();
      let rating = document.querySelector("#rating").value;
      let review = document.querySelector("#review").value
      reviewsCollection.add({
          email: currentUser.email,
          name: currentUser.displayName,
          for: id,
          rating: rating,
          review: review,
          uid: currentUser.uid
      }).then((result) => {
          getDetails(id);
      }).catch((err) => {
          document.querySelector(".err").innerHTML = "Valami hiba történt";
      });
  });
}

function updateEntries(entries) {
  let kinalat = document.querySelector(".kinalat");
  if (!kinalat) return;
  let reviewAvg;
  kinalat.innerHTML = "";
  for(let i = 0; i< entries.length;i++) {
      reviewAvg = getRatingAverage(entries[i].getId());
      kinalat.innerHTML += entries[i].toEntryString(reviewAvg!=undefined?reviewAvg:`-`);
  }
}

function getRatingAverage(id) {
  let currentReviews, reviewAvg;
  currentReviews = reviews.filter((val) => val.getId()==id).map((val) => val.getRating());
  if (currentReviews.length > 0) {
    reviewAvg = currentReviews.reduce((acc, val) => parseInt(acc)+parseInt(val));
    reviewAvg = reviewAvg/currentReviews.length;
  }
  return reviewAvg;
}

function featuredFilmsSeries() {
  filmsOnSnapshot();
  seriesOnSnapshot();
  setTimeout(function () {
    let indexKinalatok = document.querySelector(".indexKinalatok");
    indexKinalatok.innerHTML = `
    <div class="card col-12 col-lg-9 col-xxl-8 mx-auto">
    <div class="row">
    <h2 class="card-title mt-3">Legújabb kínálataink</h2>
    <div class="card-body col-md-3 mt-5 text-center">
      <img src="./assets/images/${films[0].getPicture()}" title="${films[0].getTitle()}" alt="${films[0].getTitle()}" class="w-50">
      <p class="card-text mt-3">
      ${films[0].getTitle()} (${films[0].getReleaseDate()})
      </p>
      <a href="films.html" class="btn btn-primary col-6 mt-5">Érdekel</a>
    </div>
    <div class="card-body col-md-3 mt-5 text-center">
    <img src="./assets/images/${films[1].getPicture()}" title="${films[1].getTitle()}" alt="${films[1].getTitle()}" class="w-50">
    <p class="card-text mt-3">
    ${films[1].getTitle()} (${films[1].getReleaseDate()})
    </p>
      <a href="films.html" class="btn btn-primary col-6 mt-5">Érdekel</a>
    </div>
    <div class="card-body col-md-3 text-center mt-5">
    <img src="./assets/images/${films[2].getPicture()}" title="${films[2].getTitle()}" alt="${films[2].getTitle()}" class="w-50">
    <p class="card-text mt-3">
    ${films[2].getTitle()} (${films[2].getReleaseDate()})
    </p>
      <a href="films.html" class="btn btn-primary col-6 mt-5">Érdekel</a>
    </div>
  </div>
  <div class="row">
    <div class="card-body col-md-4 mt-5 text-center">
    <img src="./assets/images/${series[0].getPicture()}" title="${series[0].getTitle()}" alt="${series[0].getTitle()}" class="w-50">
    <p class="card-text mt-3">
    ${series[0].getTitle()} (${series[0].getReleaseDate()})
    </p>
      <a href="series.html" class="btn btn-primary col-6 mt-5">Érdekel</a>
    </div>
    <div class="card-body col-md-4 mt-5 text-center">
    <img src="./assets/images/${series[1].getPicture()}" title="${series[1].getTitle()}" alt="${series[1].getTitle()}" class="w-50">
    <p class="card-text mt-3">
    ${series[1].getTitle()} (${series[1].getReleaseDate()})
    </p>
      <a href="films.html" class="btn btn-primary col-6 mt-5">Érdekel</a>
    </div>
    <div class="card-body col-md-4 mt-5 text-center">
    <img src="./assets/images/${series[2].getPicture()}" title="${series[2].getTitle()}" alt="${series[2].getTitle()}" class="w-50">
    <p class="card-text mt-3">
    ${series[2].getTitle()} (${series[2].getReleaseDate()})
    </p>
      <a href="series.html" class="btn btn-primary col-6 mt-5 mb-3">Érdekel</a>
    </div>
  </div>
  </div>
    `
  }, 500);
}

function filterFilms(event) {
  event.preventDefault();
  let mufaj = document.querySelector(".mufaj").value;
  let korhatar = document.querySelector(".korhatar").value;
  let idotartam = document.querySelector(".idotartam").value;

  let filter = (val) => {
    if(mufaj != "none"&&!val.getClassification().includes(mufaj)) return false;
    if(korhatar != ""&&parseInt(val.getAgeLimit())>korhatar) return false;
    return !(idotartam != ""&&parseInt(val.getDuration())>idotartam);
  }

  let filteredFilms = films.filter((val) => filter(val));
  updateEntries(filteredFilms);
}

function filterSeries(event) {
  event.preventDefault();
  let mufaj = document.querySelector(".mufaj").value;
  let korhatar = document.querySelector(".korhatar").value;

  let filter = (val) => {
    if(mufaj != "none"&&!val.getClassification().includes(mufaj)) return false;
    return !(korhatar != ""&&parseInt(val.getAgeLimit())>korhatar);;
  }

  let filteredSeries = series.filter((val) => filter(val));
  updateEntries(filteredSeries);
}

function deleteReview(filmId,uid) {
  reviewsCollection.where("uid", "==", uid).get().then((querySnapshot) => {
    querySnapshot.forEach((doc) => {
      if(doc.data().for==filmId) {
        doc.ref.delete().then(() =>getDetails(filmId));
      }
    });
  });
}

function updateReview(filmId, uid) {
  let rating = document.querySelector("#rating").value;
  let review = document.querySelector("#review").value
  reviewsCollection.where("uid", "==", uid).get().then((querySnapshot) => {
    querySnapshot.forEach((doc) => {
      if(doc.data().for==filmId) {
        doc.ref.update({
          rating: rating,
          review: review
        }).then((result) => {
          getDetails(filmId);
        });
      }
    });
  });
}

function editReview(filmId, uid, event) {
  let review = reviews.find((val) => val.getId()==filmId&&val.getUid()==uid);
  let container = event.target.parentElement;
  container.innerHTML = `
  <div class="mb-3 col-4">
  <label for="rating" class="form-label card-text">Értékelés</label>
  <input type="number" class="form-control" min="1" max="10" id="rating" name="rating" required>
  </div>
  <div class="form-floating mb-3 col-8">
    <textarea class="form-control" id="review" name="review" placeholder="Vélemény" required></textarea>
    <label for="review">Vélemény</label>
  </div>
  <button class="btn btn-secondary" onclick="${filmId}, '${uid}'">Szerkesztés</button>
  <p class="text-danger err"></p>
  `
}

function isAdmin() {
  return currentUser&&admins.includes(currentUser.uid);
}