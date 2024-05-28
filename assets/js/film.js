class Film{
    #title;
    #classification;
    #ageLimit;
    #duration;
    #picture;
    #description
    #id;
    #releaseDate;
    constructor(title,classification,ageLimit,duration,picture, description,releaseDate,id){
        this.setTitle(title);
        this.setClassification(classification);
        this.setAgeLimit(ageLimit);
        this.setDuration(duration);
        this.setPicture(picture);
        this.setDescription(description);
        this.setId(id);
        this.setReleaseDate(releaseDate);
    }
    setTitle(title){
        this.#title = title;
    }
    setClassification(classification){
        this.#classification = classification;
    }
    setAgeLimit(ageLimit){
        this.#ageLimit = ageLimit;
    }
    setDuration(duration){
        this.#duration = duration;
    }
    setPicture(picture){
        this.#picture = picture;
    }
    setDescription(description){
        this.#description = description;
    }
    setId(id){
        this.#id=id;
    }
    setReleaseDate(releaseDate){
        this.#releaseDate=releaseDate;
    }
    getTitle(){
        return this.#title;
    }
    getReleaseDate(){
        return this.#releaseDate;
    }
    getClassification(){
        return this.#classification;
    }
    getAgeLimit(){
        return this.#ageLimit;
    }
    getDuration(){
        return this.#duration;
    }
    getDescription(){
        return this.#description;
    }
    getPicture(){
        return this.#picture;
    }
    getId(){
        return this.#id;
    }
    toString(){
        return "Cím: "+this.getTitle()+"\nBesorolás: "+this.getClassification()+"\nHossz (percben): "+this.getDuration()+"\nKorhatár: "+this.getAgeLimit()+"\n"+this.getPicture()+"\nMegjelenési dátum:"+this.getReleaseDate()+"\nId: "+this.getId();
    }

    sortThing(b) {
        console.log(this.#releaseDate.localeCompare(b.#releaseDate));
        return this.#releaseDate.localeCompare(b.#releaseDate);
    }
}