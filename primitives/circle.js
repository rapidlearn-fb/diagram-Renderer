import Drawable from "../components/drawable.js";

/** An SVG circle that can be managed by SceneManager. */
export default class Circle extends Drawable {
    constructor(id, cx, cy, radius, color = "black", width = 2, fill = "none", angle = 0) {
        super(id, cx, cy, angle);
        this.radius = radius;
        this.color = color;
        this.width = width;
        this.fill = fill;
    }

    draw(svg) {
        const ns = "http://www.w3.org/2000/svg";
        this.group = document.createElementNS(ns, "g");
        this.group.style.opacity = 0;
        this.applyTransform();

        const circle = document.createElementNS(ns, "circle");
        circle.setAttribute("cx", this.x);
        circle.setAttribute("cy", this.y);
        circle.setAttribute("r", this.radius);
        circle.setAttribute("stroke", this.color);
        circle.setAttribute("stroke-width", this.width);
        circle.setAttribute("fill", this.fill);

        this.group.appendChild(circle);
        svg.appendChild(this.group);
    }
}
