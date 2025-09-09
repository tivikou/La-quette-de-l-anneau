window.onload = function(){
const b = document.body;
const butplay = document.getElementById("play");
butplay.addEventListener("click",page1);

function page1(){
    document.body.innerHTML="";
    //Crée un nouvel élément 
    var div1 = document.createElement("div") ;
    var div2 = document.createElement("div") ;
    var div3 = document.createElement("div") ;
    var div4 = document.createElement("div") ;
    var div5 = document.createElement("div") ;
    var text = document.createElement("p");
    var prendre = document.createElement("button");
    var refuser = document.createElement("button");
    var image = document.createElement("img");
    image.className="fit-picture";
    image.src="https://addons-media.operacdn.com/media/CACHE/images/themes/95/134995/1.0-rev1/images/5c6903e5-e991-49f5-944b-d5b46c0a07c5/2b360f01a5fb47a75dc1780f6ce6a031.jpg";
    image.alt="Gandalf";
    prendre.type="button";
    refuser.type="button";
    prendre.className="but";
    refuser.className="but";
    prendre.id="p1";
    refuser.id="r1";
    prendre.innerHTML="Prendre l'aneau";
    refuser.innerHTML="Refuser";
    text.className="ecriture";
    text.innerHTML="Bienvenu cher hobbit vous avez pour devoir de detuire l'aneau !<br>Pour cela vous devrez vous rendre dans le volcan le plus proche.";
    div1.className="box";
    div2.className="subox";
    div3.className="text";
    div4.className="choix";
    div5.className="fit-picture";

    b.prepend(div1);
    div1.append(div2);
    div3.append(text);
    div2.append(div3);
    div2.append(div4);
    div4.append(prendre);
    div4.append(refuser);
    div1.append(div5);
    div5.append(image);
    b.style.backgroundColor= "bisque";
    b.style.backgroundImage="none";

    const p = document.getElementById("p1");
    const r = document.getElementById("r1")
    p.addEventListener("click",page2);
    r.addEventListener("click",abandon);
}
function page2(){
    document.body.innerHTML="";
    //Crée un nouvel élément 
    var div1 = document.createElement("div") ;
    var div2 = document.createElement("div") ;
    var div3 = document.createElement("div") ;
    var div4 = document.createElement("div") ;
    var div5 = document.createElement("div") ;
    var text = document.createElement("p");
    var gauche = document.createElement("button");
    var droite = document.createElement("button");
    var image = document.createElement("img");
    image.className="fit-picture";
    image.src="https://media.istockphoto.com/id/672711360/fr/photo/de-direction.jpg?s=612x612&w=0&k=20&c=rAWYxO3pj3k7gg_4UGhdF7G1t5P_ELmY04ua-rnjEAw=";
    image.alt="deux-chemin";
    gauche.type="button";
    droite.type="button";
    gauche.className="but";
    droite.className="but";
    gauche.id="g";
    droite.id="d";
    gauche.innerHTML="Aller a gauche";
    droite.innerHTML="Aller a droite";
    text.className="ecriture";
    text.innerHTML="Vous avez pris l'aneau et commencer votre periple vers le volcan, vous arriver a un croisement!<br>";
    div1.className="box";
    div2.className="subox";
    div3.className="text";
    div4.className="choix";
    div5.className="fit-picture";

    b.prepend(div1);
    div1.append(div2);
    div3.append(text);
    div2.append(div3);
    div2.append(div4);
    div4.append(gauche);
    div4.append(droite);
    div1.append(div5);
    div5.append(image);
    const g = document.getElementById("g");
    const d = document.getElementById("d")
    g.addEventListener("click",forest);
    d.addEventListener("click",gobelin);
    
}
function abandon(){
    document.body.innerHTML = `
    <div class="box1">
        <div>
            <h1 class = "haut">
                Vous avez abandonner et grâce à cela vous avez évité bien des problèmes mais le monde dans le quel vous vivez n'en dira pas autant!<br>
            </h1>
        </div>

        <div>
            <img
              alt="game over"
              class="pic"
              src="exploser.webp"
              width="1000"
              height="600"
            >
        </div>

        <div>
            <br>
            <button id="replay" type="button" class="but"> Recommencer</button>
            <button id="menu" type="button" class="but">Menu</button>
        </div>
    </div>
    `;
    const replay = document.getElementById("replay");
    replay.addEventListener("click",page1);
    const menuu = document.getElementById("menu");
    menuu.addEventListener("click",menu);

}
function forest(){
    document.body.innerHTML = `
    <div class="box">
        <div class="subox">
            <div>
                La nuit tombe et vous n'avez trouvé aucun abri pour la nuit <br> 
                (il est inconcevable de passer la nuit dehors avec le froid hivernal)<br>
            </div>
            <div>
                <button id="g1"  type="button" class="but">continuer malgré tout</button>
                <button id="d1" type="button" class="but">Faire demi-tour</button>
            </div>
        </div>
        <img
          alt="chemin"
          class="pic"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcUgAFsqQof7NTxhOgeFI0zcw0yFPP9gE80A&usqp=CAU"
          width="400"
          height="300"
        >
    </div>
    `;

    const g1=document.getElementById("g1");
    const d1=document.getElementById("d1");
    g1.addEventListener("click",mort_froid);
    d1.addEventListener("click",mort_froid);
}
function gobelin(){
    document.body.innerHTML = `
    <div class="box">

        <div class="subox">
            <div>
                <p>
                    Vous avez trouvé une auberge pour la nuit !<br>
                    Vous poursuivez votre chemin dans les montagnes.<br>
                    Sur le chemin, vous rencontrez un gobelin qui vous propose d'acheter votre anneau à un bon prix<br>
                </p>
            </div>

            <div>
                <button id="attaquer" type="button" class="but">Attaquer le gobelin</button><br><br>
                <button id="refuser" type="button" class="but">Refuser l'offre et continuer le périple</button><br><br>
                <button id="Accepter" type="button" class="but">Accepter l'offre et repartir avec une coquette somme</button>
            </div>
        </div>

        <img
          alt="gobelin"
          class="pic"
          src="https://www.smfcorp.net/images/artworks/big/4234.jpg">
    </div>
    `;
    const g2=document.getElementById("attaquer");
    const d2=document.getElementById("refuser");
    const c2=document.getElementById("Accepter");
    g2.addEventListener("click",minijeu);
    d2.addEventListener("click",grotte);
    c2.addEventListener("click",fin_riche);
}
function mort_froid(){
    document.body.innerHTML = `
    <div class="box1">
        <div>
            <h1 class="haut">
                Le froid a eu raison de vous !<br>
                Vous êtes mort<br>
            </h1>
        </div>
        <div>
            <img
              alt="game over"
              class="pic"
              src="https://cdn.pixabay.com/photo/2020/10/15/07/00/game-over-5656173_1280.jpg">
        </div>
        <div>
            <br><br>
            <button id="replay" type="button" class="but"> Recommencer</button>
            <button id="menu" type="button" class="but">Menu</button>
        </div>
    </div>
    `;const replay = document.getElementById("replay");
    replay.addEventListener("click",page1);
    const menuu = document.getElementById("menu");
    menuu.addEventListener("click",menu);
}

function minijeu() {
    // Générer deux nombres aléatoires
    const num1 = Math.floor(Math.random() * 100) + 1;  // Un nombre entre 1 et 100
    const num2 = Math.floor(Math.random() * 100) + 1;  // Un autre nombre entre 1 et 100
    const result = num1 + num2;  // Calculer le résultat de l'addition

    document.body.innerHTML = `
        <h1>Le gobelin vous lance un quiz de math !!!</h1>
        Quel est le résultat de ${num1} + ${num2} ?
        <input type="number" id="answer" placeholder="Votre réponse">
        <button id="verif">Vérifier</button>
        <p id="result"></p>
    `;

    const chek = document.getElementById("verif");
    chek.addEventListener("click", checkAnswer);

    function checkAnswer() {
        const answer = document.getElementById("answer").value;
        if (parseInt(answer) === result) {
            grotte();  // Appeler la fonction "grotte" si la réponse est correcte
        } else {
            document.getElementById("result").textContent = "Mauvaise réponse. Réessayez ! ❌";
            document.getElementById("result").style.color = "red";
        }
    }
}
  

function cible() {
    document.body.innerHTML = `
    <div class="box1">
        <h1 class="titre">Page d'Accueil</h1>
        <p>Cliquez sur le bouton ci-dessous pour lancer le jeu de cible.</p>
        <button id="playe" class="but">Lancer le Jeu</button>
        <div id="score">Score: 0</div> <!-- Affichage du score -->
    </div>`;

    // Fonction pour lancer le jeu de cibles
    const mini = document.getElementById("playe");
    mini.addEventListener("click", startGame);

    // Variables du jeu
    let score = 0;
    let gameInterval;

    // Fonction pour générer une position aléatoire
    function getRandomPosition() {
        const x = Math.floor(Math.random() * (window.innerWidth - 50));
        const y = Math.floor(Math.random() * (window.innerHeight - 50));
        return { x, y };
    }

    // Fonction pour créer une cible
    function createTarget() {
        // Créer un élément div pour la cible
        const target = document.createElement("div");
        target.classList.add("target");

        // Positionner la cible à une position aléatoire
        const { x, y } = getRandomPosition();
        target.style.left = `${x}px`; // Position correcte
        target.style.top = `${y}px`; // Position correcte

        // Ajouter un événement pour cliquer sur la cible
        target.addEventListener("click", function () {
            score++;  // Augmenter le score
            document.getElementById("score").innerHTML = "Score: " + score; // Mettre à jour le score

            // Si le score atteint 10, arrêter le jeu et appeler la fonction volcan
            if (score === 10) {
                clearInterval(gameInterval);  // Arrêter la création des cibles
                volcan();  // Appeler la fonction volcan
            }

            target.remove();  // Supprimer la cible après un clic
        });

        // Ajouter la cible au body
        document.body.appendChild(target);
    }

    // Fonction pour démarrer le jeu
    function startGame() {
        // Créer une cible toutes les 2 secondes
        gameInterval = setInterval(createTarget, 2000);
        mini.disabled = true;  // Désactiver le bouton "Lancer le Jeu"
    }
}


function grotte(){
    document.body.innerHTML = `
    <div class="box">
        <div class="subox">
            <div>
                <p>Vous arrivez dans le repère d'une araignée géante, par manque de chance vous la rencontrez rapidement après avoir pénétré son territoire.<br></p>
            </div>
            <div>
                <button id="g3" type="button" class="but">Attaquer!</button>
                <button id="d3" type="button" class="but">Faire le mort</button>
            </div>
        </div>
        <div>
            <img
              id="grotteImage"
              class="fit-picture"
              src="https://fr.web.img3.acsta.net/r_1280_720/newsv7/22/06/21/17/20/5045947.jpg"
              alt="grotte">
        </div>
    </div>
    `;
    const g3=document.getElementById("g3");
    const d3=document.getElementById("d3");
    const image = document.getElementById("grotteImage");
    g3.addEventListener("click",cible);
    d3.addEventListener("click",mort_sp);
    image.addEventListener("click", (event) => {
        const rect = image.getBoundingClientRect(); // Obtenir la position de l'image
        const x = event.clientX - rect.left; // Coordonnée x du clic
        const y = event.clientY - rect.top; // Coordonnée y du clic

        // Définir la zone cliquable
        const x1 = 30, y1 = 30, x2 = 270, y2 = 180; // La zone du rectangle à cliquer

        // Vérifier si le clic est dans la zone cliquable
        if (x >= x1 && x <= x2 && y >= y1 && y <= y2) {
            volcan();  // Appeler la fonction volcan si le clic est dans la zone
        }
    });
}
function fin_riche(){
    document.body.innerHTML = `
    <div class="box1">
        <div>
            <h1 class="haut">
                Vous êtes maintenant riche, mais la fin de ce monde est proche, donc quel intérêt ?<br>
            </h1>
        </div>
        <div>
            <img
                alt="victoire?"
                class="pic"
                src="https://img.pixers.pics/pho_wat(s3:700/FO/18/44/19/59/700_FO18441959_8e2cb64fcfa97f86350eaea942fb7d2c.jpg,700,523,cms:2018/10/5bd1b6b8d04b8_220x50-watermark.png,over,480,473,jpg)/stickers-fin-film.jpg.jpg">
        </div>

        <div>
            <br><br>
            <button id="replay" type="button" class="but"> Recommencer</button>
            <button id="menu" type="button" class="but">Menu</button>
        </div>
    </div>
    `;
    const replay = document.getElementById("replay");
    replay.addEventListener("click",page1);
    const menuu = document.getElementById("menu");
    menuu.addEventListener("click",menu);
}
function mort_cb(){
    document.body.innerHTML = `
    <div class="box1">
        <div>
            <h1 class="haut">
                L'ennemi était bien plus fort que vous !<br>
                Vous avez péri...<br>
            </h1>
        </div>
        <div>
            <img
                alt="game over"
                class="pic"
                src="https://www.creativefabrica.com/wp-content/uploads/2022/05/06/Game-Over-Graphics-30114494-1-1-580x386.jpg">
        </div>

        <div>
            <br><br>
            <button id="replay" type="button" class="but"> Recommencer</button>
            <button id="menu" type="button" class="but">Menu</button>
        </div>
    </div>
    `;
    const replay = document.getElementById("replay");
    replay.addEventListener("click",page1);
    const menuu = document.getElementById("menu");
    menuu.addEventListener("click",menu);
}
function mort_sp(){
    document.body.innerHTML = `
    <div class="box1">
        <div>
            <h1 class="haut">
                Que vous soyez mort ou pas, l'araignée a faim et dans tous les cas, elle vous mangera !<br> 
                Vous êtes mort<br>
            </h1>
        </div>
        <div>
            <img
                alt="game over"
                class="pic"
                src="https://static.vecteezy.com/system/resources/previews/014/524/970/non_2x/game-over-typography-free-png.png"
                width="600"
                height="600">
        </div>

        <div>
            <button id="replay" type="button" class="but"> Recommencer</button>
            <button id="menu" type="button" class="but">Menu</button>
        </div>
    </div>
    `;
    const replay = document.getElementById("replay");
    replay.addEventListener("click",page1);
    const menuu = document.getElementById("menu");
    menuu.addEventListener("click",menu);
}
function volcan(){
    document.body.innerHTML = `
    <div class="box">
        <div class="subox">
            <div>
                <h1>
                    Vous êtes arrivés à la destination finale!<br>
                </h1>
            </div>
            <div>
                <button id="win" type="button" class="but">Jeter l'anneau</button>
                <button id="avaris" type="button" class="but">Garder l'anneau</button>
            </div>
        </div>
        <div>
            <img
              class="pic"
              src="https://dab57h0r8ahff.cloudfront.net/586382/uploads/a492ba50-4089-11ed-a6c9-d12969df4096_800_420.jpeg"
              alt="volcan">
        </div>
    </div>
    `;
    const winer= document.getElementById("win");
    const ava = document.getElementById("avaris");
    winer.addEventListener("click",fin);
    ava.addEventListener("click",avaris);

}
function fin(){
    document.body.innerHTML = `
    <div class="box1">

        <div>
            <h1 class="haut">
                Félicitation, vous avez accompli la mission!<br>
            </h1>
        </div>
        
        <div>
            <img
                alt="Victoire"
                class="pic"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz4oSC8R3HCoYaAIeRtKcqCrUr-z_aO9-GBh8Id1NbE0eP38_Z8oUDjafnplqccGP813E&usqp=CAU"
                width="500"
                height="500">
        </div>

        <div>
            <br><br>
            <button id="replay" type="button" class="but"> Recommencer</button>
            <button id="menu" type="button" class="but">Menu</button>
        </div>

    </div>
    `;
    const replay = document.getElementById("replay");
    replay.addEventListener("click",page1);
    const menuu = document.getElementById("menu");
    menuu.addEventListener("click",menu);
}
function avaris(){
    document.body.innerHTML = `
    <div class="box1">
        <div>
            <h1 class="haut">La fin du monde vous importe peu ! <br> L'anneau est à vous et c'est tout ce qui compte !</h1>
        </div>
        <div>
            <img class="pic" src="gollum.webp" alt="gollum" width="600" height="500">
        </div>
        <div> 
            <br>
            <button id="replay" type="button" class="but"> Recommencer</button>
            <button id="menu" type="button" class="but">Menu</button>
        </div>
    </div>
    `;
    const replay = document.getElementById("replay");
    replay.addEventListener("click",page1);
    const menuu = document.getElementById("menu");
    menuu.addEventListener("click",menu);
}
function menu(){
    document.body.innerHTML = `
    <h1 class="titre">La quête de l'anneau <br></h1>
    <br><br><br>
    <div class="butt">
        <button id="play" type="button"> JOUER !</button>
    </div>
    `;
    b.style.backgroundImage="url('image1.webp')";
    const butplay = document.getElementById("play");
    butplay.addEventListener("click",page1);
}
}

