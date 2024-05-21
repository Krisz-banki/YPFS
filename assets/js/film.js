class Film{
    #title;
    #classification;
    #ageLimit;
    #duration;
    #picture;
    #id;
    constructor(title,classification,ageLimit,duration,picture,id){
        this.setTitle(title);
        this.setClassification(classification);
        this.setAgeLimit(ageLimit);
        this.setDuration(duration);
        this.setPicture(picture);
        this.setId(id);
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
    setId(id){
        this.#id=id;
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
    getDuration(){
        return this.#duration;
    }
    getPicture(){
        return this.#picture;
    }
    getId(){
        return this.#id;
    }
    toString(){
        return "Cím: "+this.getTitle()+"\nBesorolás: "+this.getClassification()+"\nHossz (percben): "+this.getDuration()+"\nKorhatár: "+this.getAgeLimit()+"\n"+this.getPicture()+"\nId: "+this.getId();
    }
}