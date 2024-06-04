class Film {
    #title;
    #classification;
    #ageLimit;
    #duration;
    #picture;
    #description
    #id;
    #releaseDate;
    constructor(title, classification, ageLimit, duration, picture, description, releaseDate, id) {
        this.setTitle(title);
        this.setClassification(classification);
        this.setAgeLimit(ageLimit);
        this.setDuration(duration);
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
    setAgeLimit(ageLimit) {
        this.#ageLimit = ageLimit;
    }
    setDuration(duration) {
        this.#duration = duration;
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
    setReleaseDate(releaseDate) {
        this.#releaseDate = releaseDate;
    }
    getTitle() {
        return this.#title;
    }
    getReleaseDate() {
        return this.#releaseDate;
    }
    getClassification() {
        return this.#classification;
    }
    getAgeLimit() {
        return this.#ageLimit;
    }
    getDuration() {
        return this.#duration;
    }
    getDescription() {
        return this.#description;
    }
    getPicture() {
        return this.#picture;
    }
    getId() {
        return this.#id;
    }
    toString() {
        return "Cím: " + this.getTitle() + "\nBesorolás: " + this.getClassification() + "\nHossz (percben): " + this.getDuration() + "\nKorhatár: " + this.getAgeLimit() + "\n" + this.getPicture() + "\nMegjelenési dátum:" + this.getReleaseDate() + "\nId: " + this.getId();
    }
    toReviewString(avg) {
        return `
      <div class="card mb-3 col-sm-12 mx-auto">
          <div class="row g-0">
              <div class="col-md-4">
                  <img src="./assets/images/${this.getPicture()}" class="img-fluid rounded-start" alt="${this.getTitle()}">
              </div>
              <div class="col-md-8">
                    <div class="card-body">
                        <h3 class="card-title text-center">${this.getTitle()}</h3>                      
                        <div class="d-flex justify-content-between">
                        <p class="card-text">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#FFD700" class="bi bi-star" viewBox="0 0 16 16">
                        <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z"/>
                        </svg> ${avg}</p>
                            <div class="card-text"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-exclamation-circle" viewBox="0 0 16 16">
                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
                            <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0M7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z"/>
                          </svg> ${this.getAgeLimit()}</div>
                        </div>
                        <p class="card-text">${this.getClassification()}</p>
                        <p class="card-text">${this.getDescription()}</p>
                        <p class="card-text"><small class="text-light">${this.getDuration()} perc</small></p>
                        <div class="d-flex">
                            <p class="card-text"><small class="text-light">Megjelenés: ${this.getReleaseDate()}</small></p>
                        </div>
                    </div>
                </div>
          </div>
      </div>
      ${auth.currentUser ? `
      <form class="reviewer card col-sm-6 mb-3">
      <div class="card-body">
      <div class="mb-3 col-4">
        <label for="rating" class="form-label card-text">Értékelés</label>
        <input type="number" class="form-control" min="1" max="10" id="rating" name="rating" required>
      </div>
      <div class="form-floating mb-3 col-8">
        <textarea class="form-control" id="review" name="review" placeholder="Vélemény" required></textarea>
        <label for="review">Vélemény</label>
      </div>
      <button class="btn btn-secondary">Szerkesztés</button>
      <p class="text-danger err"></p>
    </div>
      </form>
      `: ""}
      `;
    }

    toEntryString(avg) {
        return `
        <div class="card mb-3 col-sm-10 mx-auto">
        <div class="row g-0">
            <div class="col-md-4">
                <img src="./assets/images/${this.getPicture()}" class="img-fluid rounded-start" alt="${this.getTitle()}">
            </div>
            <div class="col-md-8">
                  <div class="card-body">
                      <h3 class="card-title text-center">${this.getTitle()}</h3>
                      <div class="d-flex justify-content-between">
                      <p class="card-text">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#FFD700" class="bi bi-star" viewBox="0 0 16 16">
                      <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z"/>
                      </svg> ${avg}</p>
                      <div class="card-text"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-exclamation-circle" viewBox="0 0 16 16">
                          <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
                          <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0M7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z"/>
                        </svg> ${this.getAgeLimit()}</div>
                      </div>
                          <p class="card-text">${this.getClassification()}</p>
                      <p class="card-text">${this.getDescription().length>100?this.getDescription().split(" ").slice(0, 20).reduce((acc, val) => acc + " "+val)+"...":this.getDescription()}</p>
                      <p class="card-text"><small class="text-light">${this.getDuration()} perc</small></p>
                      <div class="d-flex">
                          <p class="card-text"><small class="text-light">Megjelenés: ${this.getReleaseDate()}</small></p>
                          <button class="btn btn-primary ms-3" onclick="getDetails(${this.getId()})">Részletek</button>
                      </div>
                  </div>
              </div>
        </div>
    </div>
        `
    }

}
