/**
 * Base class for every object that can be drawn on the SVG canvas.
 *
 * A component such as Resistor extends this class, builds its own SVG shapes
 * in draw(), and stores those shapes inside this.group. The shared methods
 * below can then show, hide, move, or highlight the entire component at once.
 */
export default class Drawable {

    /**
     * @param {string} id Unique name used by SceneManager (for example, "R1").
     * @param {number} x X-coordinate of the component's starting point.
     * @param {number} y Y-coordinate of the component's starting point.
     * @param {number} angle Rotation in degrees. 0 is horizontal; 90 is vertical.
     * @param {number} scale Size multiplier. 1 is normal size.
     */
    constructor(id, x, y, angle = 0, scale = 1) {
        // SceneManager uses this id to find the object later.
        this.id=id;

        // Position and rotation shared by all drawable components.
        this.x=x;
        this.y=y;
        this.angle=angle;
        this.scale=scale;

        // The SVG <g> element containing all parts of this component.
        // It is created by the child class inside its draw(svg) method.
        this.group=null;

        // Current movement offset, relative to the component's original position.
        this.offsetX=0;
        this.offsetY=0;
    }

    /**
     * Create this component's SVG markup. Child classes override this method.
     * @param {SVGSVGElement} svg The SVG canvas to append the component to.
     */
    draw(svg) {}

    /** Make every element in the group visible. */
    show() {
        this.group.style.opacity=1;
    }

    /** Hide the group without removing it from the SVG canvas. */
    hide() {
        this.group.style.opacity=0;
    }

    /**
     * Move the whole group relative to its original drawing position.
     * Calling move() again replaces the previous translation.
     * @param {number} dx Horizontal distance in SVG pixels.
     * @param {number} dy Vertical distance in SVG pixels.
     */
    move(dx,dy) {
        this.offsetX=dx;
        this.offsetY=dy;
        this.applyTransform();
    }

    /**
     * Resize the component around its original x/y anchor point.
     * @param {number} scale 1 is normal size; 0.5 is half; 2 is double.
     */
    setScale(scale) {
        this.scale=scale;
        this.applyTransform();
    }

    /** Apply the component's movement and rotation to its SVG group. */
    applyTransform() {
        this.group.setAttribute("transform", this.getTransform());
    }

    /**
     * Return this component's SVG transform string.
     * Rotation occurs about the component's x/y starting point.
     */
    getTransform() {
        return `translate(${this.offsetX},${this.offsetY}) ` +
            `rotate(${this.angle} ${this.x} ${this.y}) ` +
            `translate(${this.x} ${this.y}) scale(${this.scale}) translate(${-this.x} ${-this.y})`;
    }

    /**
     * Highlight every SVG shape inside the group.
     * This permanently changes its current stroke until another method changes it.
     */
    highlight() {
        this.group.querySelectorAll("*").forEach(e=>{
            e.setAttribute("stroke","red");
            e.setAttribute("stroke-width","4");
        });
    }
}
