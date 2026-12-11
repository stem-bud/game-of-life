import Camera from "./Camera.ts";
import PixelRectWrapper from "./DomWrapper.ts";
import CanvasImage from "./Image.ts";
import Vector from "./Vector.ts";


class Canvas
{
    ctx:CanvasRenderingContext2D|undefined
    myCanvas:HTMLCanvasElement
    size:{x:number,y:number}
    position:{x:number,y:number}
    color:string
    ableToMove:boolean|undefined
    fontSize:string = '12px';
    fontStyle:string = 'arial';

    images:any =
    {

    }

    constructor(color:string,position:Vector|{x:number,y:number},size:Vector|{x:number,y:number})
    {
        this.myCanvas = document.createElement("canvas");
        this.position = position;
        this.size = size;
        this.color = color;
    }

    noStroke()
    {
        this.ctx!.strokeStyle = "transparent";
    }

    setFontSize(num:number = 13)
    {
        this.fontSize = num+'px';
        this.ctx!.font = this.fontSize+' '+this.fontStyle;
    }

    setFontFamily(style:string)
    {
        this.fontStyle = style;
        this.ctx!.font = this.fontStyle+' '+this.fontStyle;
    }

    setCanvas(color:string,size:{x:number,y:number},position = this.position)
    {
        this.color = color;
        this.size = size;
        this.position = position;
    }

    createCanvas<K extends keyof {"absolute":any,"relative":any,"static":any,"fixed":any}>(positionType:K = 'absolute' as K)
    {
        this.myCanvas.style.position = positionType

        this.ctx = this.myCanvas.getContext("2d")!

        this.myCanvas.style.left = `${this.position.x}px`;
        this.myCanvas.style.top = `${this.position.y}px`;
        this.myCanvas.width = this.size.x;
        this.myCanvas.height = this.size.y;
        this.myCanvas.style.backgroundColor = this.color;
        this.ctx.font = this.fontSize+' '+this.fontStyle;
    }

    setParent(parent:HTMLElement|PixelRectWrapper)
    {
        parent.appendChild(this.myCanvas);
    }
    fill(r:string)
    {
        this.ctx!.fillStyle = r
    }

    strokeStyle(style = "black")
    {
        this.ctx!.strokeStyle = style;
    }

    lineWidth(width:number)
    {
        this.ctx!.lineWidth = width;
    }

    getCanvas()
    {
        return this.myCanvas
    }

    rect(x:number,y:number,w:number,h:number)
    {
        this.ctx!.beginPath();
        this.ctx!.rect(x,y,w,h);
        this.ctx!.fill();
    }

    ellipse(x:number,y:number,w:number,h:number)
    {
        this.ctx!.beginPath();
        this.ctx!.ellipse(x,y,w/2,h/2,0,0,Math.PI*2);
        this.ctx!.stroke();
        this.ctx!.fill();
    }

    addImage(name:string,src:string,onZero:number = 10)
    {
        //Object.defineProperty(this.images,name,{value:new CanvasImage(src,onZero)})
        this.images[name] = new CanvasImage(src,onZero);
    }

    drawImage(name:string,position:{x:number,y:number},scale:boolean = true)
    {
        if(!scale)
        {
            this.ctx!.drawImage(this.images[name].element,position.x,position.y,this.images[name].onZero,this.images[name].onZero*this.images[name].ratio);
            return;
        }
        let pos = this.translateAndScale(position);
        console.log(this.basicRescale!(1));
        this.ctx!.drawImage(this.images[name].element,pos.x,pos.y,this.images[name].onZero*this.basicRescale!(1),this.images[name].onZero*this.images[name].ratio*this.basicRescale!(1));
    }

    text(t:string,x:number,y:number,onCanvas:boolean = false)
    {
        if(onCanvas)
        {
            let mappedOnCanvas = this.translateAndScale({x:x,y:y});
            this.ctx!.fillText(t,mappedOnCanvas.x,mappedOnCanvas.y);
            return;
        }   
        this.ctx!.fillText(t,x,y);
    }

    point(x:number,y:number)
    {
        this.rect(x,y,1,1);
    }

    clear()
    {
        this.ctx!.clearRect(0,0,this.myCanvas.width,this.myCanvas.height)
    }

    line(x1:number,y1:number,x2:number,y2:number)
    {
        this.polygon([{x:x1,y:y1},{x:x2,y:y2}])
    }

    polygon(arr:Vector[]|{x:number,y:number}[],complete:boolean = false)
    {
        this.ctx!.beginPath();
        //let translated = this.translateAndScale(vector.staticAdd(arr[0],offset));
        this.ctx!.moveTo(arr[0]!.x,arr[0]!.y);
        for(let i = 1; i < arr.length; i++)
        {
            //translated = this.translateAndScale(vector.staticAdd(arr[i],offset));
            this.ctx!.lineTo(arr[i]!.x,arr[i]!.y);
        }
        if(complete)
        {
            this.ctx!.lineTo(arr[0]!.x,arr[0]!.y);
        }
        this.ctx!.fill();
        this.ctx!.stroke();
    }

    rotatePolygon(arr:Vector[]|{x:number,y:number}[],angle:number,center:Vector|{x:number,y:number} = {x:0,y:0})
    {
        let retArr = [];
        for(let i = 0; i < arr.length; i++)
        {
            retArr[i] = Vector.staticRotateAround(arr[i]!,center,angle,false);
        }
        return retArr
    }

    translateAndScale(vec:Vector|{x:number,y:number})
    {
        return {x:vec.x,y:vec.y}
    }
    
    calculatePolygons(arr:Vector[]|{x:number,y:number}[],offset:{x:number,y:number} = {x:0,y:0})
    {
        let calcArr:{x:number,y:number}[] = [];
        for(let i = 0; i < arr.length; i++)
        {
            calcArr[i] = this.translateAndScale(Vector.staticAdd(arr[i]!,offset));
        }
        return calcArr;
    }

    resetSize(size:{x:number,y:number} = {x:500,y:400})
    {
        this.size = size
        //let parent = this.myCanvas.parentElement;
        //this.myCanvas.remove();
        //this.myCanvas = null;
        //this.myCanvas = document.createElement("canvas");
        //this.myCanvas.style.position = 'absolute';
        //this.ctx = this.myCanvas.getContext('2d');
        //this.myCanvas.style.left = this.position.x;
        //this.myCanvas.style.top = this.position.y;
        this.myCanvas.width = this.size.x;
        this.myCanvas.height = this.size.y;
        //this.myCanvas.style.backgroundColor = this.color;
        //this.ctx.font = this.fontSize+' '+this.fontStyle;
        //parent.appendChild(this.myCanvas);
    }

    setTranslateAndScale(camera:Camera)
    {
        this.translateAndScale = (vec:Vector|{x:number,y:number})=>{return camera.recalculatePosition(vec)};
        this.setbasicShapeRedraw(camera);
    }
    setbasicShapeRedraw(camera:Camera)
    {
        this.basicRedraw = (vec)=>{return camera.recalculatePosition(vec)};
        this.basicRescale = (size)=>{return camera.scale*size};
    }
    basicRedraw:((vec:Vector|{x:number,y:number})=>Vector|{x:number,y:number})|undefined;

    basicRescale:((size:number)=>number)|undefined;
}

export default Canvas