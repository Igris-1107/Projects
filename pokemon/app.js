//  https://raw.githubusercontent.com/PokeApi/sprites/master/sprites/pokemon/3.png 

//  https://raw.githubusercontent.com/PokeApi/sprites/master/sprites/pokemon/2.png  

// https://raw.githubusercontent.com/PokeApi/sprites/master/sprites/pokemon/34.png 

const container = document.querySelector('#container');
const baseUrl = 'https://raw.githubusercontent.com/PokeApi/sprites/master/sprites/pokemon/'   

// newImg.src = 'https://raw.githubusercontent.com/PokeApi/sprites/master/sprites/pokemon/3.png';

for(let i = 1 ; i < 1000 ; i++){
    const newImg = document.createElement('img');
    newImg.src = `${baseUrl}${i}.png`;
    container.appendChild(newImg)

}

