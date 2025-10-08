const colors=['#ff6b6b','#feca57','#48dbfb','#1dd1a1','#5f27cd','#ff9ff3'];
const target=document.getElementById('targetColor');
const buttonsContainer=document.getElementById('colorButtons');
const message=document.getElementById('message');

function getRandomColor(){
    return colors[Math.floor(Math.random()*colors.length)];
}

function setUpGame(){
    message.textContent='';
    buttonsContainer.innerHTML='';
    const correctColor=getRandomColor();
    target.style.backgroundColor=correctColor;
    const colorOptions=[correctColor];
    while (colorOptions.length<6){
        const color=getRandomColor();
        if (!colorOptions.includes(color)){
            colorOptions.push(color);
        }
    }
    colorOptions.sort(()=>0.5-Math.random());
    colorOptions.forEach(color=>{
        const btn=document.createElement('div');
        btn.classList.add('color-btn');
        btn.style.backgroundColor=color;
        btn.addEventListener('click', ()=>{
            if (color===correctColor){
                message.textContent='CORRECT!!';
                message.style.color='green';
                setTimeout(setUpGame,1000);
            }
            else{
                message.textContent='TRY AGAIN!!';
                message.style.color='red';
            }
        });
        buttonsContainer.appendChild(btn);
    });
}

setUpGame();