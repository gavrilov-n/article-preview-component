const buttonShare = document.getElementById('share');

const shareArea = document.querySelector('.info');

buttonShare.addEventListener('click', () => shareArea.classList.toggle('active'));