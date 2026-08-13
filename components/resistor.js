
import Drawable from "./drawable.js";

export default class Resistor extends Drawable{

    constructor(id,x,y,angle =0){

        super(id);

        this.x=x;
        this.y=y;
        this.angle=angle;

    }

    draw(svg){

        const ns="http://www.w3.org/2000/svg";

        this.group=document.createElementNS(ns,"g");

        this.group.style.opacity=0;

        this.applyTransform();

        let line1=document.createElementNS(ns,"line");

        line1.setAttribute("x1",this.x);

        line1.setAttribute("y1",this.y);

        line1.setAttribute("x2",this.x+40);

        line1.setAttribute("y2",this.y);

        line1.setAttribute("stroke","black");

        line1.setAttribute("stroke-width","3");

        this.group.appendChild(line1);

        let zig=document.createElementNS(ns,"polyline");

        zig.setAttribute(

        "points",

        `${this.x+40},${this.y}
         ${this.x+50},${this.y-10}
         ${this.x+60},${this.y+10}
         ${this.x+70},${this.y-10}
         ${this.x+80},${this.y+10}
         ${this.x+90},${this.y-10}
         ${this.x+100},${this.y+10}
         ${this.x+110},${this.y}`

        );

        zig.setAttribute("fill","none");

        zig.setAttribute("stroke","black");

        zig.setAttribute("stroke-width","3");

        this.group.appendChild(zig);
        const line2 = document.createElementNS(ns, "line");

        line2.setAttribute("x1", this.x + 110);
        line2.setAttribute("y1", this.y);
        line2.setAttribute("x2", this.x + 150);
        line2.setAttribute("y2", this.y);
        line2.setAttribute("stroke", "black");
        line2.setAttribute("stroke-width", "3");

        this.group.appendChild(line2);



        svg.appendChild(this.group);

    }
    

}