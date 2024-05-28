let films = firestore.collection("films");
let series = firestore.collection("series");
let filmsArray = [];
let seriesArray = [];
films.onSnapshot((querySnapshot) =>{
    querySnapshot.forEach((doc) =>{
        let data = doc.data();
        //console.log(data)
        filmsArray.push(new Film(data.title, data.classification, data.age_limit, data.duration, data.picture, data.id, data.releaseDate));
    });
});
series.onSnapshot((querySnapshot) =>{
    querySnapshot.forEach((doc) =>{
        let data = doc.data();
        //console.log(data)
        seriesArray.push(new Serie(data.title, data.classification, data.age_limit, data.picture, data.id, data.releaseDate));
    });
});

filmsArray.sort((a, b) => a.sortThing(b));
console.log(filmsArray);
