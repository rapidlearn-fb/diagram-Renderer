const svg = document.getElementById("canvas");
/*
// create one SVG line
const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
line.setAttribute("x1", 100);
line.setAttribute("y1", 100);
line.setAttribute("x2", 300);
line.setAttribute("y2", 100);
line.setAttribute("stroke", "red");
line.setAttribute("stroke-width", 2);

const line1 = document.createElementNS("http://www.w3.org/2000/svg", "line");
line1.setAttribute("x1", 300);      
line1.setAttribute("y1", 100);
line1.setAttribute("x2", 325);
line1.setAttribute("y2", 150);
line1.setAttribute("stroke", "red");
line1.setAttribute("stroke-width", 2);

const line2 = document.createElementNS("http://www.w3.org/2000/svg", "line");
line2.setAttribute("x1", 325);
line2.setAttribute("y1", 150);          
line2.setAttribute("x2", 350);
line2.setAttribute("y2", 50);
line2.setAttribute("stroke", "red");
line2.setAttribute("stroke-width", 2);

const line3 = document.createElementNS("http://www.w3.org/2000/svg", "line");
line3.setAttribute("x1", 350);
line3.setAttribute("y1", 50);               
line3.setAttribute("x2", 375);      
line3.setAttribute("y2", 150);
line3.setAttribute("stroke", "red");
line3.setAttribute("stroke-width", 2);

const line4 = document.createElementNS("http://www.w3.org/2000/svg", "line");
line4.setAttribute("x1", 375);
line4.setAttribute("y1", 150);          
line4.setAttribute("x2", 400);
line4.setAttribute("y2", 50);
line4.setAttribute("stroke", "red");
line4.setAttribute("stroke-width", 2);  

const line5 = document.createElementNS("http://www.w3.org/2000/svg", "line");
line5.setAttribute("x1", 400);
line5.setAttribute("y1", 50);
line5.setAttribute("x2", 425);
line5.setAttribute("y2", 150);
line5.setAttribute("stroke", "red");
line5.setAttribute("stroke-width", 2);

const line6 = document.createElementNS("http://www.w3.org/2000/svg", "line");
line6.setAttribute("x1", 425);
line6.setAttribute("y1", 150);      
line6.setAttribute("x2", 450);
line6.setAttribute("y2", 50);
line6.setAttribute("stroke", "red");
line6.setAttribute("stroke-width", 2);

const line7 = document.createElementNS("http://www.w3.org/2000/svg", "line");
line7.setAttribute("x1", 450);
line7.setAttribute("y1", 50);           
line7.setAttribute("x2", 475);
line7.setAttribute("y2", 100);
line7.setAttribute("stroke", "red");
line7.setAttribute("stroke-width", 2);      

const line8 = document.createElementNS("http://www.w3.org/2000/svg", "line");   
line8.setAttribute("x1", 475);
line8.setAttribute("y1", 100);           
line8.setAttribute("x2", 675);
line8.setAttribute("y2", 100);
line8.setAttribute("stroke", "red");
line8.setAttribute("stroke-width", 2);

svg.appendChild(line);
svg.appendChild(line1);
svg.appendChild(line2); 
svg.appendChild(line3);     
svg.appendChild(line4);     
svg.appendChild(line5);     
svg.appendChild(line6);     
svg.appendChild(line7);  
svg.appendChild(line8);  
*/

function drawLine(x1, y1, x2, y2, color = "black", width = 2) {

    const line = document.createElementNS(SVG_NS, "line");

    line.setAttribute("x1", x1);
    line.setAttribute("y1", y1);
    line.setAttribute("x2", x2);
    line.setAttribute("y2", y2);

    line.setAttribute("stroke", color);
    line.setAttribute("stroke-width", width);

    svg.appendChild(line);

    return line;
}

function drawPolyline(points, color = "black", width = 2, fill = "none") {

    const polyline = document.createElementNS(SVG_NS, "polyline");

    const pointString = points
        .map(p => `${p[0]},${p[1]}`)
        .join(" ");

    polyline.setAttribute("points", pointString);

    polyline.setAttribute("stroke", color);
    polyline.setAttribute("stroke-width", width);
    polyline.setAttribute("fill", fill);

    svg.appendChild(polyline);

    return polyline;
}

function drawText(
    x,
    y,
    text,
    fontSize = 18,
    color = "black"
){

    const txt = document.createElementNS(SVG_NS, "text");

    txt.setAttribute("x", x);
    txt.setAttribute("y", y);

    txt.setAttribute("font-size", fontSize);

    txt.setAttribute("fill", color);

    txt.textContent = text;

    svg.appendChild(txt);

    return txt;
}
