class Review{
    #uid
    #review;
    #rating;
    #id;
    #name;
    #email;
    constructor(uid,review,rating, id, name, email){
        this.setUid(uid);
        this.setReview(review);
        this.setRating(rating);
        this.setId(id);
        this.setName(name);
        this.setEmail(email);
    }
    setUid(uid){
        this.#uid=uid;
    }
    setId(id){
        this.#id=id;
    }
    setReview(review){
        this.#review = review;
    }
    setRating(rating){
        this.#rating=rating;
    }
    setEmail(email){
        this.#email=email;
    }
    setName(name){
        this.#name=name;
    }
    getUid(){
        return this.#uid;
    }
    getReview(){
        return this.#review;
    }
    getRating(){
        return this.#rating;
    }
    getId(){
        return this.#id;
    }
    getEmail(){
        return this.#email;
    }
    getName() {
        return this.#name;
    }
    toString(){
        return "UID: "+ this.getUid() +"\nVélemény: "+this.getReview()+"\nÉrtékelés: "+this.getRating();    
    }
}