class Serie{
    #title;
    #classification;
    #ageLimit;
    #picture;
    #id;
    #releaseDate;
    #description;
    constructor(title,classification,ageLimit,picture, description,releaseDate,id){
        this.setTitle(title);
        this.setClassification(classification);
        this.setAgeLimit(ageLimit);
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
    setReleaseDate(releaseDate){
        this.#releaseDate=releaseDate;
    }
    setAgeLimit(ageLimit){
        this.#ageLimit = ageLimit;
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
    getReleaseDate(){
        return this.#releaseDate;
    }
    getTitle(){
        return this.#title;
    }
    getClassification(){
        return this.#classification;
    }
    getAgeLimit(){
        return this.#ageLimit;
    }
    getPicture(){
        return this.#picture;
    }
    getDescription(){
        return this.#description;
    }
    getId(){
        return this.#id;
    }
    toString(){
        return "Cím: "+this.getTitle()+"\nBesorolás: "+this.getClassification()+"\nHossz (percben): "+this.getDuration()+"\nKorhatár: "+this.getAgeLimit()+"\n"+this.getPicture()+"\nMegjelenési dátum:"+this.getReleaseDate()+"\nId: "+this.getId();
    }
}