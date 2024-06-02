filmsCollection.onSnapshot((querySnapshot) =>{
    querySnapshot.forEach((doc) =>{
        let data = doc.data();
        films.push(new Film(data.title, data.classification, data.age_limit, data.duration, data.picture, data.description, data.releaseDate, data.id ));
    });
    films.sort((a, b) => a.getReleaseDate()<b.getReleaseDate()?1:-1);
    updateEntries(films);
});
