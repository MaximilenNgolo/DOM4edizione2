const articles = [
    { id: 1, title: "Articolo 1", description: "Descrizione breve dell'articolo 1." },
    { id: 2, title: "Articolo 2", description: "Descrizione breve dell'articolo 2." },
    { id: 3, title: "Articolo 3", description: "Descrizione breve dell'articolo 3." },
    { id: 4, title: "Articolo 4", description: "Descrizione breve dell'articolo 4." },
    { id: 5, title: "Articolo 5", description: "Descrizione breve dell'articolo 5." },
    { id: 6, title: "Articolo 6", description: "Descrizione breve dell'articolo 6." },
    { id: 7, title: "Articolo 7", description: "Descrizione breve dell'articolo 7." },
    { id: 8, title: "Articolo 8", description: "Descrizione breve dell'articolo 8." },
    { id: 9, title: "Articolo 9", description: "Descrizione breve dell'articolo 9." }
];



let cardscontainer = document.querySelector(`#cardscontainer`);

let loadBtn = document.querySelector (`#loadBtn`);
let resetBtn = document.querySelector (`#resetBtn`);
let endmessages = document.querySelector (`#endmessages`);


let currentIndex = 0;
let articlePerow = 3;

function createCard(article) {

    let card = document.createElement(`div`)
    card.classList.add(`col-4`, `my-5`)

    card.innerHTML = `



        <div class="card">
            <div class="card-body">
              <h5 class="card-title">${article.title}</h5>

              <p> ${article.description}</p>
            </div>
        </div>
    
    
    `;

    cardscontainer.appendChild(card)
    
}




loadBtn.addEventListener(`click`, ()=>{
    let nextArticles = articles.slice(currentIndex, currentIndex + articlePerow);

    currentIndex += nextArticles.length;


    nextArticles.forEach(cards => {

        createCard(cards)
        
    });


    if (currentIndex >= articles.length) {

        endmessages.classList.remove(`d-none`);

          loadBtn.classList.add(`d-none`)


        
    }
})



resetBtn.addEventListener(`click`, ()=>{

    cardscontainer.innerHTML = ``;

     endmessages.classList.add(`d-none`);

    loadBtn.classList.remove(`d-none`)

    currentIndex = 0;



    
})










//dom2
/* let input = document.querySelector(`input`)
let text = document.querySelector(`textarea`)
let btn = document.querySelector(`button`)
let container = document.querySelector(`.container`)


btn.addEventListener(`click`, ()=>{

    let date = new Date()
    let formatDate = date.toLocaleDateString()

    if (input.value == `` || text.value == ``) {

        alert (`i campi sono vuoti, non puoi creare il tuo articolo`)
        
    }else{
        let div = document.createElement (`div`)
        div.style.backgroundColor = `#d3d3d3`
        div.style.padding = `20px`
        div.style.marginTop = `20px`
        div.style.border = `2px solid black`
        div.innerHTML = `<h2>${input.value}</h2>, <p>${text.value}</p>, <i>${formatDate}</i>`
        
        container.appendChild(div)

        input.value = ``
        text.value = ``
    }
})




 */






/* let paragrafi = document.querySelectorAll('p');

let btnColor = document.querySelector(`#btnColor`)
let btnBold = document.querySelector (`#btnBold`)
let btnHide = document.querySelector(`#btnHide`)



btnColor.addEventListener('click', ()=>{
    paragrafi.forEach(paragrafo => {
        let r = Math.floor(Math.random()* 256)
        let g = Math.floor(Math.random()* 256)
        let b = Math.floor(Math.random()* 256)

        paragrafo.style.color = `rgb(${r},${g},${b})`
        
    });
})



btnBold.addEventListener(`click`, ()=>{
    paragrafi.forEach(paragrafo =>{
        paragrafo.style.fontWeight = `bold`
    })
})


btnHide.addEventListener(`click`, ()=>{

    paragrafi.forEach(paragrafo =>{
            if ( paragrafo.style.display ==`block`) {

            paragrafo.style.display =`none`
            
        }else{

            paragrafo.style.display =`block`

        }
       
    })

})





 


 

 let bowling = {

     Players : [

        {name : `maxi`, scores : []},
        {name : `gabro`, scores : []},
        {name : `alessandro`, scores : []},
        {name : `alessio`, scores : []},
        {name : `exauce`, scores : []},
        {name : `jibril`, scores : []},
        {name : `nathan`, scores : []},
        {name : `jonathan`, scores : []}





    ],
 

     creaPunteggio   : function () {
        this.Players.forEach(giocatore =>{
            for (let i = 0; i <= 10; i++) {
                giocatore.scores.push(Math.floor(Math.random() *(10 - 1 + 1) + 1))
                
            } 
             console.log(giocatore.scores); 
            
        })
    },
 
    nuovoGiocatore : function (nome) {
        let newPlayer = { name : nome, scores : []}
        for (let i = 0; i <= 10; i++) {
                newPlayer.scores.push(Math.floor(Math.random() *(10 - 1 + 1) + 1))
                
        
    }
    this.Players.push(newPlayer) 
     console.log(newPlayer.scores); 
    

 }, 

 punteggioFinale :  function () {

    this.Players.forEach(giocatore =>{
        let tot = giocatore.scores.reduce((acc, num)=> acc + num)
        giocatore.totale = tot 

        console.log(giocatore.totale); 
         
    })
    this.Players.sort((a,b)=> b.totale - a.totale)
    
 }, 

  vincitore   : function () {
    let winner =this.Players[0]
    console.log(`IL VINCITORE è ${winner.name}, con ${winner.totale}`);
    
    
 },
 
 CLASSIFICA   :  function () {
    console.log(`CLASSIFICA FINALE :` );
    this.Players.forEach(giocatore =>{
        console.log(`${giocatore.name} con ${giocatore.totale}`);
        
    }) 
    

  } 
   

  }



 bowling.creaPunteggio()

bowling.nuovoGiocatore(`Mario`)
bowling.punteggioFinale()
bowling.vincitore()
bowling.CLASSIFICA()




 








 let name =`maxi`
let number = 12548769; 


 let check =number(prompt(premi 1 se vuoi eliminare o aggiungere un numero \n, premi 2 se vuoi modificare un contatto)) 



 let rubrica = {
    listaContatti : [
        {name: `maxi`, number: 1245782},
        {name: `sarah`, number: 12658983},
        {name: `kolbe`, number: 9586282}
    ],
    showAllContact:function () {
        this.listaContatti.forEach(contatto =>{
            console.log(`${contatto.name} : ${contatto.number}`);
            
        })
    },

    showContact: function (nome) {

        let contatto = this.listaContatti.find(contatto => contatto.name == nome
        )

        if (contatto) {

            console.log(`CONTATTO TROVATO : ${contatto.name} : ${contatto.number}`);
            
            
        }else{
            console.log(`CONTATTO NON TROVATO`);
            
        }
        
    },

    removeAddContacts: function (nome, numero) {

        let contatto = this.listaContatti.find(contatto => contatto.name == nome )
        let index = this.listaContatti.indexOf(contatto)

        if (contatto) {
            this.listaContatti.splice(index, 1)

            console.log(`CONTATTO ELIMINATO`);
            
            
        } else{
            this.listaContatti.push({name:nome , number:numero})

            console.log(`CONTATTO AGGIUNTO`);
            
        }

        
    },

    editContacts :function (nome, Newnumber) {
        let contatto = this.listaContatti.find(contatto =>contatto.name == nome)

        if (contatto) {

            console.log(`CONTATTO MODIFICATO`);
            contatto.number = Newnumber
            
            
        }else{
            console.log(`CONTATTO NON TROVATO`);
            
        }
        
    }
}


rubrica.showAllContact()
rubrica.showContact(`maxi`)
rubrica.removeAddContacts(name, number)
rubrica.editContacts()

rubrica.showAllContact()
 

 rubrica.showContact(name)



switch (check) {
    case 1:
        name = prompt(`inserisci il nome del contatto`)
        number = prompt(`inserisci il numero del contatto`)
        rubrica.removeAddContacts(name, number)
        
        
    break;

    case 2 : 

        name = prompt(`inserisci il nome del contatto`)
        number = prompt(`inserisci il numero del contatto`)
        rubrica.editContacts(name, number)

}


rubrica.showAllContact()















 let persona = {
    nome: `maxi`,
    cognome: `ngolo`,
    eta: 25,

    presentarci: function () {
        console.log(`ciao, mi chiamo ${this.nome} ${this.cognome} e ho ${this.eta} anni`);
        
        
    }
}

persona.presentarci()
 





 let numbers =[3, 5, 10 , 2 , 8];

let somma = numbers.reduce((acc, num)=> acc + num)


console.log(somma);



let media = somma / numbers.length

let valoriMinoriMedia = numbers.filter(num => num < media)

console.log(valoriMinoriMedia);







 let numbers =[3,7, -2,5,8,1,2,6,-4, 4];

let sorted = numbers.sort((a, b)=> a -b)

console.log(sorted);

let sorted1 = numbers.sort((a, b)=> b -a);

console.log(sorted1); 







  function kolbe(n) {
    n = prompt(`inserisci il numero`)
    if (n < 10) {
        return`1 cifra`
        
    } else if (n<100){
        return`2 cifre`
    } else if ( n < 1000){
        return `3 cifre`
    } else if ( n < 10000){
        return `4 cifre`
    } else {
        return`numero troppo grande`
    }
    
}

n = 20;

console.log(kolbe(n)); 

 












  function kolbe(n) {
    for (let i = 0; i <= n; i++) {
        if (i % 3 == 0 ) {
            console.log(`fizz`);
            
            
        } else if( i % 5 == 0){
            console.log(`buzz`);
            
        } else if(i % 15 == 0){
            console.log(`fizzbuzz`);
            
        } else{
            console.log(i);
            
        }
            
        
        
        
    
    
}

}

kolbe(200) 

























 let array_1 = [
  ['un', 'per', 'incatenarli.'],
  ['Anello', 'trovarli,'],
  ['ghermirli', 'e'],
  ['gondor', 'mark'],
];

let array_2 = [
  [['trovarli,']],
  ['tu,', 'sciocchi'],
  ['tu,', 'sciocchi', ['padron', 'Sauron']],
  ['nel', ['fuggite', 'gandalf']],
  [['domarli,', 'passare'], 'buio']
];



console.log(
    array_1[0][0],
    array_1[1][0],
    array_1[0][1],
    array_2[4][0][0],
    array_1[0][0],
    array_1[1][0],
    array_1[0][1],
    array_1[1][1],
    array_1[0][0],
    array_1[1][0],
    array_1[0][1],
    array_1[2][0],
     array_1[2][1],
     array_2[3][0],
     array_2[4][1],
     array_1[0][2]


);
 

































 function isPalindromo(letter) {
    letter = letter .replace(/\W/g, "");
    let kolbe = letter .split ('').reverse().join('')

    if (letter == kolbe){
        return true
    } else{
        return false
    }
    
}



console.log(isPalindromo('kayak'));





























 function playGame(tiri) {
    let player1 =0;
    let player2 =0;

    for (let i = 0; i < tiri; i++) {
        let player1Roll = Math.floor(Math.random() *6) + 1;

         let player2Roll = Math.floor(Math.random() *6) + 1;

         player1 =player1 + player1Roll;
         player2 = player2 + player2Roll
        
    }

    if (player1 > player2) {
        return `player1 ha vinto con un punteggio pari a ${player1}`
        
    }else if (player2 > player1) {

          return `player2 ha vinto con un punteggio pari a ${player2}`


        
    }else{
        return `pareggio con un punteggio con un punteggio ${player1}`
    }
    
}




let tiri = Number(prompt(`quanti tiri devono effetuare i giocatori`))

let result = playGame(tiri);

console.log(result);








































 let scelta;


do{
    scelta = Number( prompt(`inserisci il numero corrispondente alla bevanda desiderata: 1 - acqua, 2 - coca cola , 3 - aranciata`));

    switch (scelta) {
        case 1:
            console.log(`è stata selezionata l'acqua`);
            break;

        case 2:
            console.log(`è stata selezionata coca cola`);
            break; 
            
            
        case 3:
            console.log(`è stata selezionata l'aranciata`);
            break;    
    
        default:
            console.log(`la scelta inserita non è valida, riprova`);
            
            break;
    }
}while (scelta < 1 || scelta > 3)

































  let num = Number(prompt(`inserisci il tuo numero per ottenere la tabellina `))

 let accoumulator = 0;
 let counter = 0;



 for (let i = 1 ; i <= num; i++) {
    if (i % 2 == 0) {
        console.log(i);
        
        
    } else{
        accoumulator = accoumulator + i;
        counter ++
    }
    
    
 }


 console.log(`accoumulator = ${accoumulator}`);
  console.log(`counter = ${counter}`);
   console.log(`risultato = ${accoumulator / counter} `);
 



if (temperatura <= -10) {

    console.log(`copriti, perche fa mplto freddo`);
    
    
}else if (temperatura <= 0) {

    console.log(`oggi non fa freddo`);
    
    
} else if (temperatura < 20) {

    console.log(`non ci sono piu le mezze stagioni`);
    
    
} else if (temperatura < 30) {

    console.log(`mi dia qualcosa da bere`);
    
    
} else {

    console.log(`lu sole lu mare lu ientu`);
    
    
}  



    let description;


    switch (true) {
        case temperatura <= -10:
            description = `copriti, fa molto freddo`
             break;


        case temperatura <= 0:
            description = `oggi non fa molto freddo`
            break;

        case temperatura < 20:
            description = `non ci stanno le mezze stagione`
            break;

        case temperatura < 30:
            description = `mi dia da bere`
            break;


        
    
    
    
        default:
              description = `lu mare , lu sole, lu ientu`


        
    }

    console.log(description); */