document.getElementById('year').textContent = new Date().getFullYear();


function reserve(item){
alert('Has seleccionado: ' + item + '\nNuestro equipo te contactará pronto.');
}


const form = document.getElementById('contactForm');
form.addEventListener('submit', function(e){
e.preventDefault();
const data = new FormData(form);
alert('Gracias ' + data.get('name') + '! Hemos recibido tu mensaje.');
form.reset();
});