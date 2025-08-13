// Declaring variables
const expandBtn = document.querySelectorAll('button');

// Adding events for expand button
document.addEventListener('DOMContentLoaded', () => {
    expandBtn.forEach(btn => {
        btn.addEventListener('click', () => {
            const parent = btn.parentElement.parentElement;
            const answer = parent.querySelector('.answer');
            const img = btn.querySelector('img');

            answer.classList.toggle('active');
            img.src = answer.classList.contains('active')
                ? './images/icon-minus.svg'
                : './images/icon-plus.svg';
        });
    });
});
