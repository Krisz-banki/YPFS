seriesCollection.onSnapshot((querySnapshot) =>{
    querySnapshot.forEach((doc) =>{
        let data = doc.data();
        series.push(new Serie(data.title, data.classification, data.age_limit, data.picture, data.description, data.releaseDate, data.id));
    });
    series.sort((a, b) => a.getReleaseDate()<b.getReleaseDate()?1:-1);
    updateEntries(series);
});
