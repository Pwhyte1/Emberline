const hamburger = document.querySelector('.hamburger');
const navlinks = document.querySelector('.nav-links')

hamburger.addEventListener('click', ()=>{
    hamburger.classList.toggle('active')
    navlinks.classList.toggle('open1')
})
navlinks.querySelectorAll('a').forEach(function(button){
    button.addEventListener('click', function(){
        navlinks.classList.remove('open1')
        hamburger.classList.remove('active')
    })
})