export default class SceneManager{

    constructor(svg){

        this.svg=svg;

        this.objects={};

    }

    async add(obj){

        await obj.draw(this.svg);

        this.objects[obj.id]=obj;

    }

    show(id){

        this.objects[id].show();

    }

    hide(id){

        this.objects[id].hide();

    }

    move(id,x,y){

        this.objects[id].move(x,y);

    }

    highlight(id){

        this.objects[id].highlight();

    }

}
