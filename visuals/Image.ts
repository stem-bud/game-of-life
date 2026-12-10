class CanvasImage
{
    ratio:number = 1;
    element:HTMLImageElement;
    onZero:number;
    constructor(src:string,onZero:number = 0)
    {

        this.element = document.createElement("img");
        this.element.src = src;
        this.onZero = onZero;
        let t:HTMLImageElement|null = new Image;
        t!.src = src;
        t!.onload = ()=>
        {
            this.ratio = t!.naturalHeight/t!.naturalWidth;
            t!.onload = null;
            t = null;
        }
    }
}

export default CanvasImage