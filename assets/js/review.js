class Review{
    #uid
    #opinion;
    #rating;
    constructor(uid,opinion,rating){
        this.setUsername(username);
        this.setEmail(email);
        this.setOpinion(opinion);
        this.setRating(rating);
    }
    setUid(uid){
        this.#uid=uid;
    }
    setOpinion(opinion){
        this.#opinion = opinion;
    }
    setRating(rating){
        this.#rating=rating;
    }
    getUid(){
        return this.#uid;
    }
    getOpinion(){
        return this.#opinion;
    }
    getRating(){
        return this.#rating;
    }
    toString(){
        return "UID: "+ this.getUid() +"\nVélemény: "+this.getOpinion()+"\nÉrtékelés: "+this.getRating();    
    }
}