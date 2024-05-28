let films = firestore.collection("films");

films.onSnapshot((querySnapshot) =>{
    let films = [];
    querySnapshot.forEach((doc) =>{
        let data = doc.data();
        console.log(data)
        films.push(new Film(data.title, data.classification, data.age_limit, data.duration, data.picture, data.description, data.releaseDate, data.id ));
    });
    updateFilms(films);
});

function updateFilms(films) {
    let kinalat = document.querySelector(".kinalat");
    kinalat.innerHTML = "";
    for(let i = 0; i< films.length;i++) {
        kinalat.innerHTML += 
        `
        <div class="card mb-3 col-sm-10 mx-auto">
            <div class="row g-0">
                <div class="col-md-2">
                    <img src="./assets/images/${films[i].getPicture()}" class="img-fluid rounded-start" alt="${films[i].getTitle()}">
                </div>
                <div class="col-md-10">
                    <div class="card-body">
                        <h5 class="card-title">${films[i].getTitle()}</h5>
                        <p class="card-text">Ez egy ${films[i].getClassification()} (klasszifikációjú film), ami ${films[i].getAgeLimit()} éven aluliaknak nem ajánlott.</p>
                        <p class="card-text">${films[i].getDescription()}</p>
                        <p class="card-text"><small class="text-light">${films[i].getDuration()} perc</small></p>
                    </div>
                </div>
            </div>
        </div>
        `
    }
}