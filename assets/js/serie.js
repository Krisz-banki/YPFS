class Serie {
    #title;
    #classification;
    #ageLimit;
    #picture;
    #id;
    #releaseDate;
    #description;
    constructor(title, classification, ageLimit, picture, description, releaseDate, id) {
        this.setTitle(title);
        this.setClassification(classification);
        this.setAgeLimit(ageLimit);
        this.setPicture(picture);
        this.setDescription(description);
        this.setId(id);
        this.setReleaseDate(releaseDate);
    }
    setTitle(title) {
        this.#title = title;
    }
    setClassification(classification) {
        this.#classification = classification;
    }
    setReleaseDate(releaseDate) {
        this.#releaseDate = releaseDate;
    }
    setAgeLimit(ageLimit) {
        this.#ageLimit = ageLimit;
    }
    setPicture(picture) {
        this.#picture = picture;
    }
    setDescription(description) {
        this.#description = description;
    }
    setId(id) {
        this.#id = id;
    }
    getReleaseDate() {
        return this.#releaseDate;
    }
    getTitle() {
        return this.#title;
    }
    getClassification() {
        return this.#classification;
    }
    getAgeLimit() {
        return this.#ageLimit;
    }
    getPicture() {
        return this.#picture;
    }
    getDescription() {
        return this.#description;
    }
    getId() {
        return this.#id;
    }
    toString() {
        return "Cím: " + this.getTitle() + "\nBesorolás: " + this.getClassification() + "\nHossz (percben): " + this.getDuration() + "\nKorhatár: " + this.getAgeLimit() + "\n" + this.getPicture() + "\nMegjelenési dátum:" + this.getReleaseDate() + "\nId: " + this.getId();
    }
    toEntryString() {
        return `
        <div class="card mb-3 col-sm-10 mx-auto">
            <div class="row g-0">
                <div class="col-md-4">
                    <img src="./assets/images/${this.getPicture()}" class="img-fluid rounded-start" alt="${this.getTitle()}">
                </div>
                <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title">${this.getTitle()}</h5>
                        <p class="card-text">Ez egy ${this.getClassification()} (klasszifikációjú serie), ami ${this.getAgeLimit()} éven aluliaknak nem ajánlott.</p>
                        <p class="card-text">${this.getDescription()}</p>
                        <p class="card-text"><small class="text-light">Megjelenés: ${this.getReleaseDate()}</small></p>
                    </div>
                    <button class="btn btn-primary ms-3" onclick="getDetails(${this.getId()})">Részletek</button>
                </div>
            </div>
        </div>
        `;
    }
    toReviewString() {
        return `
        <div class="card mb-3 col-sm-10 mx-auto">
            <div class="row g-0">
                <div class="col-md-4">
                    <img src="./assets/images/${this.getPicture()}" class="img-fluid rounded-start" alt="${this.getTitle()}">
                </div>
                <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title">${this.getTitle()}</h5>
                        <p class="card-text">Ez egy ${this.getClassification()} (klasszifikációjú serie), ami ${this.getAgeLimit()} éven aluliaknak nem ajánlott.</p>
                        <p class="card-text">${this.getDescription()}</p>
                        <p class="card-text"><small class="text-light">Megjelenés: ${this.getReleaseDate()}</small></p>
                    </div>
                </div>
            </div>
        </div>
        ${auth.currentUser ? `
        <form class="reviewer bg-success">
            <input type="number" min="1" max="10" id="rating" name="rating" required><label for="rating">Nem végső</label><br>
            <textarea id="review" name="review" placeholder="Vélemény" required></textarea>
            <button type="submit">Küldés</button>
            <p class="text-danger err"></p>
        </form>
        `: ""}
        `;
    }
}