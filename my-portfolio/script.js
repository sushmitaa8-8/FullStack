const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let snake = [
  {x:150, y:150}, //head
  {x:140, y: 150}, 
  {x:130, y: 150}, 
  {x:120, y: 150}, 
  {x:110, y:150},//tail
];
function drawSnakePart(snakePart){
  ctx.fillStyle='lightgreen'; 
  ctx.strokeStyle='darkgreen';
  ctx.fillRect(snakePart.x, snakePart.y, 10, 10); 
  ctx.strokeRect(snakePart.x, snakePart.y, 10, 10);
}
function drawSnake(){
  snake.forEach(drawSnakePart);
}

drawSnake();

function advanceSnake(){
  const head={x:snake[0].x+DOMException, y:snake[0].y};
}
