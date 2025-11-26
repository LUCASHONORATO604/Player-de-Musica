
let musica = document.querySelector('audio')

let duracaomusica = document.querySelector('.fim');

let imagem = document.querySelector('.img1')
let nomedamusica = document.querySelector('.descricao h2');
let nomeartista = document.querySelector('.descricao i');
duracaomusica.textContent = segundosparaminutos(Math.floor(musica.duration));


//eventos
document.querySelector('.play').addEventListener('click', tocarmusica);
document.querySelector('.pause').addEventListener('click', pararmusica);
musica.addEventListener('timeupdate', atualizarbarra)


// funçoes
function tocarmusica() {
    musica.play();
    document.querySelector('.pause').style.display = 'block';
    document.querySelector('.play').style.display = 'none';

}



function pararmusica() {

    musica.pause();

    document.querySelector('.pause').style.display = 'none';
    document.querySelector('.play').style.display = 'block';

}


function atualizarbarra() {
    let barra = document.querySelector('progress');

    barra.style.width = Math.floor((musica.currentTime / musica.duration) * 100) + "%";

    let segundos = document.querySelector('.inicio');
    segundos.textContent = segundosparaminutos(Math.floor(musica.currentTime));
}

function segundosparaminutos(segundos) {
    let campominuto = Math.floor(segundos / 60);

    let camposegundo = segundos % 60;
    if (camposegundo < 10) {
        camposegundo = '0' + camposegundo

    }

    return campominuto + ':' + camposegundo;


}


//min:34