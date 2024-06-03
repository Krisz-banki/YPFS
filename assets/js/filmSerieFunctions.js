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

filmsCollection.onSnapshot((querySnapshot) =>{
  querySnapshot.forEach((doc) =>{
      let data = doc.data();
      films.push(new Film(data.title, data.classification, data.age_limit, data.duration, data.picture, data.description, data.releaseDate, data.id ));
  });
  films.sort((a, b) => a.getReleaseDate()<b.getReleaseDate()?1:-1);
  updateEntries(films);
});

seriesCollection.onSnapshot((querySnapshot) =>{
  querySnapshot.forEach((doc) =>{
      let data = doc.data();
      series.push(new Serie(data.title, data.classification, data.age_limit, data.picture, data.description, data.releaseDate, data.id));
  });
  series.sort((a, b) => a.getReleaseDate()<b.getReleaseDate()?1:-1);
  updateEntries(series);
});


function getDetails(id) {
  let kinalat = document.querySelector(".kinalat");
  let szuro = document.querySelector(".szuro");
  if(szuro!=null) szuro.remove;
  kinalat.innerHTML = "";
  let filmsAndSeries = films.concat(series);
  let entry = filmsAndSeries.find((val) => val.getId()==id);
  let reviewAvg = getRatingAverage(id);
  kinalat.innerHTML += entry.toReviewString(reviewAvg!=null?reviewAvg:"-");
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
  let reviewer = document.querySelector(".reviewer");
  if (reviewer) reviewer.addEventListener(("submit"), function (event) {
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
  let currentReviews, reviewAvg;
  kinalat.innerHTML = "";
  for(let i = 0; i< entries.length;i++) {
      reviewAvg = getRatingAverage(entries[i].getId());
      kinalat.innerHTML += entries[i].toEntryString(reviewAvg!=undefined?reviewAvg:`-`);
  }
}

function getRatingAverage(id) {
  let reviewAvg;
  currentReviews = reviews.filter((val) => val.getId()==id).map((val) => val.getRating());
  if (currentReviews.length > 0) {
    reviewAvg = currentReviews.reduce((acc, val) => parseInt(acc)+parseInt(val));
    reviewAvg = reviewAvg/currentReviews.length;
  }
  return reviewAvg;
}

var indexKinalatok = document.querySelector(".indexKinalatok");
indexKinalatok.innerHTML+=`<div class="card col-12 col-lg-9 col-xxl-8 mx-auto">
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
    <img src="./assets/images/beaver.webp" title="A hód élet" alt="A hód élet" class="w-50">
    <p class="card-text mt-3">
      A hód élet (2024.03.12)
    </p>
    <a href="films.html" class="btn btn-primary col-6 mt-5">Érdekel</a>
  </div>
  <div class="card-body col-md-3 text-center mt-5">
    <img src="./assets/images/utopia.webp" title="Utópia" alt="Utópia" class="w-50">
    <p class="card-text mt-3">
      Utópia (2024.05.20)
    </p>
    <a href="films.html" class="btn btn-primary col-6 mt-5">Érdekel</a>
  </div>
</div>
<div class="row">
  <div class="card-body col-md-4 mt-5 text-center">
    <img src="./assets/images/thelastrace.webp" title="Egy utolsó hajsza" alt="Egy utolsó hajsza"
      class="w-50">
    <p class="card-text mt-3">
      Egy utolsó hajsza (2024.06.01)
    </p>
    <a href="films.html" class="btn btn-primary col-6 mt-5">Érdekel</a>
  </div>
  <div class="card-body col-md-4 mt-5 text-center">
    <img src="./assets/images/suffering.webp" title="Szenvedés" alt="Szenvedés" class="w-50">
    <p class="card-text mt-3">
      Szenvedés (2024.01.03)
    </p>
    <a href="films.html" class="btn btn-primary col-6 mt-5">Érdekel</a>
  </div>
  <div class="card-body col-md-4 mt-5 text-center">
    <img src="./assets/images/antiheroes.webp" title="Az Antihősök" alt="Az Antihősök" class="w-50">
    <p class="card-text mt-3">
      Az Antihősök (2023. 12. 21. - 2025.)
    </p>
    <a href="series.html" class="btn btn-primary col-6 mt-5 mb-3">Érdekel</a>
  </div>
</div>
</div>`;