import {Vector,Camera,Canvas} from "./Visuals.ts"
import Tools from "./Tools.ts";
import PixelRectWrapper from "./DomWrapper.ts";
import { ReadonlyVector } from "./Vector.ts";


class Setup
{
    private myCanvas:Canvas
    private myCamera:Camera
    private mouse:Vector
    private mouseOnCanvas: Vector
    private mouseDown = false;
    private allowedToFocus:boolean = false;
    private constantDiff:Vector
    private scrollTrack:Vector;
    private touch1:Vector;
    private center:Vector;
    private touch2:Vector;
    constructor(color:string,position:Vector|{x:number,y:number} = {x:0,y:0},size:Vector|{x:number,y:number} = {x:screen.width,y:screen.height})
    {
        this.mouse = new Vector();
        this.myCanvas = new Canvas(color,position,size);
        this.myCamera = new Camera();
        this.mouseOnCanvas = this.myCamera.trueDistance(this.mouse);
        this.constantDiff = new Vector();
        this.scrollTrack = new Vector();
        this.touch1 = new Vector();
        this.touch2 = new Vector();
        this.center = new Vector();
    }

    wheelEvent = (e:WheelEvent)=>
    {
        e.preventDefault();
        this.myCamera.zoomChange((((e.deltaY > 0) as unknown as number)*2)-1); 
        this.myCamera.setCenter(this.myCamera.showPointAt(this.mouseOnCanvas,Vector.staticAdd(Vector.staticSub(this.mouse,this.constantDiff),this.scrollTrack)));
    }

    allowfocus()
    {
        this.allowedToFocus = true;
    }

    mouseMoveEvent = (e:MouseEvent)=>
    {   
        if(this.allowedToFocus)
        {
            let mouseBefore = new Vector();
            mouseBefore.set(this.mouse);
            this.myCamera.appendPoint(this.mouse);
            let offSet = Tools.getOffset(this.myCanvas.getCanvas().parentElement);
            offSet.x+=this.myCanvas.position.x;
            offSet.y+=this.myCanvas.position.y;
            let realMouse = {x:e.clientX,y:e.clientY};
            
            this.mouse.set(Vector.staticSub(realMouse,offSet));
            let difference = Vector.staticSub(this.mouse,mouseBefore);
            
            difference.mult(-1/this.myCamera.scale);

            let diff = Vector.staticSub(realMouse,this.mouse);
            this.constantDiff.set(Vector.staticSub(Tools.getOffset(this.myCanvas.getCanvas()),diff));
            this.scrollTrack.set({x:window.scrollX,y:window.scrollY});
            this.mouseOnCanvas.set(this.myCamera.trueDistance(Vector.staticAdd(Vector.staticSub(this.mouse,this.constantDiff),this.scrollTrack)));
            if(this.mouseDown)
            {
                this.myCamera.setCenter(Vector.staticAdd(this.myCamera.center,difference));
            }
        }
    }

    setup<K extends keyof {"absolute":any,"relative":any,"static":any,"fixed":any}>(parent:HTMLElement|PixelRectWrapper = document.body,positionType:K = 'absolute' as K)
    {   

        let distanceSet = false;
        let capturedDistance = 0;
        let capturedScale = 0;
        this.myCamera.exponentialZoomFactor(0.98);
        this.myCanvas.setParent(parent);
        this.myCanvas.createCanvas(positionType);
        this.myCanvas.setTranslateAndScale(this.myCamera);
        this.myCanvas.getCanvas().addEventListener("wheel",this.wheelEvent,{passive:false});


        this.myCanvas.getCanvas().addEventListener("mouseleave",(e:MouseEvent)=>
        {
            this.mouseDown = false;
        })
        this.myCanvas.getCanvas().addEventListener("mousemove",this.mouseMoveEvent)
            
        this.myCanvas.getCanvas().addEventListener("mousedown",(e:MouseEvent)=>
        {
            this.mouseDown = true;
        })

        this.myCanvas.getCanvas().addEventListener("mouseup",()=>
        {
            this.mouseDown = false;
        })

        this.myCanvas.getCanvas().addEventListener("touchstart",(e)=>
        {
            this.touch1.set(Vector.staticSub({x:e.touches[0]!.clientX,y:e.touches[0]!.clientY},this.constantDiff));
            this.center.set(this.touch1);
            if(e.touches.length == 2)
            {
                if(!distanceSet)
                {
                    this.touch2.set(Vector.staticSub({x:e.touches[1]!.clientX,y:e.touches[1]!.clientY},this.constantDiff));
                    this.center.set(Vector.staticMult(Vector.staticAdd(this.touch1,this.touch2),0.5));
                    let offset = Tools.getOffset(this.myCanvas.getCanvas().parentElement);
                    offset.x+=this.myCanvas.position.x;
                    offset.y+=this.myCanvas.position.y;
                    this.mouse.set(Vector.staticSub(this.center,offset));
                    this.mouseOnCanvas.set(this.myCamera.trueDistance(this.mouse));
                    capturedDistance = Vector.distance(this.touch1,this.touch2);
                    capturedScale = this.myCamera.scale;
                    distanceSet = true;
                }
            }
            this.mouse.set(this.center);
        })

        this.myCanvas.getCanvas().addEventListener("touchend",(e)=>
        {
            distanceSet = false;
        })

        this.myCanvas.getCanvas().addEventListener("touchmove",(e)=>
            {
                e.preventDefault();
                let originalt1 = new Vector().set(this.center);
                this.touch1.set(Vector.staticSub({x:e.touches[0]!.clientX,y:e.touches[0]!.clientY},this.constantDiff));
                this.center.set(this.touch1);
                if(e.touches.length == 2)
                {
                    this.touch2.set(Vector.staticSub({x:e.touches[1]!.clientX,y:e.touches[1]!.clientY},this.constantDiff));
                    this.center.set(Vector.staticMult(Vector.staticAdd(this.touch1,this.touch2),0.5));  
                    if(!distanceSet)
                    {
                        capturedDistance = Vector.distance(this.touch1,this.touch2);
                        capturedScale = this.myCamera.scale;
                        distanceSet = true;
                    }
                    let offset = Tools.getOffset(this.myCanvas.getCanvas().parentElement);
                    offset.x+=this.myCanvas.position.x;
                    offset.y+=this.myCanvas.position.y;
                    this.mouse.set(Vector.staticSub(this.center,offset));
                    this.mouseOnCanvas.set(this.myCamera.trueDistance(this.mouse));
                    
                    this.myCamera.setScale(capturedScale*(Vector.distance(this.touch1,this.touch2)/capturedDistance));
                    this.myCamera.setCenter(this.myCamera.showPointAt(this.mouseOnCanvas,Vector.staticAdd(Vector.staticSub(this.mouse,this.constantDiff),{x:0,y:0}/*this.scrollTrack*/)));
                }

                let difference = Vector.staticSub(this.center,originalt1).mult(-1/this.myCamera.scale);
                
                this.myCamera.setCenter(Vector.staticAdd(this.myCamera.center,difference));
            },{passive:false});
    }

    overridemouseMoveEvent(func:(e:MouseEvent)=>void)
    {
        this.mouseMoveEvent = func;
    }

    overrideWheelEvent(func:(e:WheelEvent)=>void)
    {
        this.wheelEvent = func;
    }
    
    getCamera()
    {
        return this.myCamera;
    }

    getMouse():ReadonlyVector
    {
        return this.mouse;
    }

    getMouseOnCanvas():ReadonlyVector
    {
        return this.mouseOnCanvas;
    }

    getCanvas()
    {
        return this.myCanvas;
    }
}

export default Setup