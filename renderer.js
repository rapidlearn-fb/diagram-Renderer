import Battery from "./components/battery.js";
import Resistor from "./components/resistor.js";
import Capacitor from "./components/capacitor.js";
import Inductor from "./components/inductor.js";
import Switch from "./components/switch.js";
import AcSource from "./components/acSource.js";
import Wire from "./components/wire.js";
import Text from "./primitives/text.js";
import Arrow from "./primitives/arrow.js";
import Latex from "./primitives/latex.js";

// Maps a component type written in diagram data to its Drawable class.
const componentTypes = {
    battery: Battery,
    resistor: Resistor,
    capacitor: Capacitor,
    inductor: Inductor,
    switch: Switch,
    acSource: AcSource,
    text: Text
};

/**
 * Create all components and wires described by a diagram definition.
 *
 * @param {SceneManager} scene The SceneManager that owns the SVG canvas.
 * @param {object} diagram Diagram data containing components and wires arrays.
 */
export default async function renderDiagram(scene, diagram) {
    for (const item of diagram.components) {
        const Component = componentTypes[item.type];

        if (!Component) {
            throw new Error(`Unknown component type: ${item.type}`);
        }

        const object = item.type === "text"
            ? new Text(
                item.id,
                item.x,
                item.y,
                item.text,
                item.fontSize ?? 18,
                item.color ?? "black",
                item.angle ?? 0
            )
            : new Component(item.id, item.x, item.y, item.angle ?? 0);

        object.scale=item.scale ?? 1;
        await scene.add(object);

        // Diagram objects are visible by default. Set visible: false in the
        // diagram data when an animation should reveal an object later.
        if (item.visible !== false) {
            scene.show(item.id);
        }
    }

    for (const wire of diagram.wires ?? []) {
        const wireObject = new Wire(
                wire.id,
                wire.x1,
                wire.y1,
                wire.x2,
                wire.y2,
                wire.color ?? "black",
                wire.width ?? 2
            );
        wireObject.scale=wire.scale ?? 1;
        await scene.add(wireObject);

        if (wire.visible !== false) {
            scene.show(wire.id);
        }
    }

    for (const arrow of diagram.arrows ?? []) {
        const arrowObject = new Arrow(
                arrow.id,
                arrow.x1,
                arrow.y1,
                arrow.x2,
                arrow.y2,
                arrow.color ?? "black",
                arrow.width ?? 2,
                arrow.headSize ?? 12,
                arrow.angle ?? 0
            );
        arrowObject.scale=arrow.scale ?? 1;
        await scene.add(arrowObject);

        if (arrow.visible !== false) {
            scene.show(arrow.id);
        }
    }

    for (const equation of diagram.equations ?? []) {
        const equationObject = new Latex(
                equation.id,
                equation.x,
                equation.y,
                equation.latex,
                equation.angle ?? 0
            );
        equationObject.scale=equation.scale ?? 1;
        await scene.add(equationObject);

        if (equation.visible !== false) {
            scene.show(equation.id);
        }
    }
}
