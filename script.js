const buttons = document.querySelectorAll('.question')
buttons.forEach(function(button){
    button.addEventListener('click', function() {
        const answer = button.nextElementSibling;
        answer.classList.toggle('open')
        const plusIcon = button.querySelector('.plus');
        const minusIcon = button.querySelector('.minus');
        plusIcon.classList.toggle('hidden')
        minusIcon.classList.toggle('hidden')
    })})