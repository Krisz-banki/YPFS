let series = firestore.collection("series");

series.onSnapshot((querySnapshot) =>{
    let series = [];
    querySnapshot.forEach((doc) =>{
        let data = doc.data();
        console.log(data)
        series.push(new Serie(data.title, data.classification, data.age_limit, data.picture, data.description, data.releaseDate, data.id));
    });
    updateSeries(series);
});

function updateSeries(series) {
    let kinalat = document.querySelector(".kinalat");
    kinalat.innerHTML = "";
    for(let i = 0; i< series.length;i++) {
        kinalat.innerHTML += 
        `
        <div class="card mb-3 col-sm-10 mx-auto">
            <div class="row g-0">
                <div class="col-md-4">
                    <img src="./assets/images/${series[i].getPicture()}" class="img-fluid rounded-start" alt="${series[i].getTitle()}">
                </div>
                <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title">${series[i].getTitle()}</h5>
                        <p class="card-text">Ez egy ${series[i].getClassification()} (klasszifikációjú film), ami ${series[i].getAgeLimit()} éven aluliaknak nem ajánlott.</p>
                        <p class="card-text">${series[i].getDescription()}</p>
                        <p class="card-text"><small class="text-light">Megjelenés: ${series[i].getReleaseDate()}</small></p>
                    </div>
                </div>
            </div>
        </div>
        `
        console.log(series[i].getReleaseDate())
    }
}