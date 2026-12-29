const pinta = `
x.fillStyle='#e6b08f';x.fillRect(0,0,1000,1000);
const mancha=(c,a,X,Y,r)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');x.globalAlpha=a;x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r);x.globalAlpha=1;};
mancha('#d0604a',.35,180,375,45);mancha('#d0604a',.16,290,400,95);mancha('#d0604a',.45,450,330,60);
x.filter='blur(9px)';x.fillStyle='rgba(120,112,108,.8)';
x.beginPath();x.moveTo(330,20);x.bezierCurveTo(300,80,290,130,318,165);x.bezierCurveTo(345,190,352,215,356,250);x.bezierCurveTo(362,290,368,320,374,352);x.lineTo(396,348);x.bezierCurveTo(395,270,430,250,470,275);x.bezierCurveTo(500,310,485,370,470,400);x.bezierCurveTo(500,440,540,470,600,470);x.lineTo(720,400);x.lineTo(720,20);x.fill();
x.fillStyle='rgba(120,100,92,.30)';x.beginPath();x.moveTo(372,310);x.lineTo(400,390);x.lineTo(350,560);x.lineTo(180,560);x.lineTo(190,470);x.lineTo(255,480);x.lineTo(262,435);x.lineTo(200,425);x.lineTo(200,405);x.lineTo(270,415);x.lineTo(345,400);x.fill();
x.filter='blur(2px)';x.fillStyle='rgba(186,108,90,.55)';x.beginPath();x.ellipse(222,449,26,17,0,0,7);x.fill();
x.filter='blur(3px)';x.strokeStyle='#75655c';x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(212,262);x.quadraticCurveTo(240,250,285,268);x.stroke();x.filter='none';
for(let i=0;i<9000;i++){const X=300+Math.random()*360,Y=40+Math.random()*430;const d=x.getImageData(X*2.048,Y*2.048,1,1).data;if(d[0]<185){x.fillStyle=Math.random()<.5?'rgba(235,230,225,.28)':'rgba(60,52,50,.28)';x.fillRect(X,Y,1.3,3.2);}}
`;
module.exports = {base: {w: 2000, h: 2000, pinta}, gris: {w: 2000, h: 2000}};
