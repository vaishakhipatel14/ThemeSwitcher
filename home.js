const button = document.getElementById('theme-toggle');
const body = document.body;

button.addEventListener('click', () => {
    console.log(body);
    body.classList.toggle('dark');
    body.classList.toggle('light');
    if(body.classList.contains('dark')){
        button.textContent = 'Switch to Light Mode';
    }
    else {
        button.textContent = 'Switch to Dark Mode';
    }
});