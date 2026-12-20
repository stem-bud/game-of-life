import Tools from "./Tools.ts" ;
import Vector from "./Vector.ts" ;



class PixelRectWrapper
{
    private elem:HTMLElement;
    private size:Vector = new Vector();
    private position:Vector = new Vector();
    public readonly readSize = this.size;
    private positionXType:string = "px";
    private positionYType:string = "px";
    private sizeXType:string = "px";
    private sizeYType:string = "px";

    constructor(elem:HTMLElement)
    {
        this.elem = elem;
    }

    getElem()
    {
        return this.elem;
    }

    static create<K extends keyof HTMLElementTagNameMap>(name:K)
    {
        return new PixelRectWrapper(document.createElement(name));
    }

    static getElement(elem:HTMLElement)
    {
        return new PixelRectWrapper(elem);
    }

    setText(text:string)
    {
        this.elem.textContent = text;
    }

    setTextColor(color:string)
    {
        this.elem.style.color = color;
    }

    setPositionType<K extends keyof {"absolute":any,"relative":any,"static":any,"fixed":any}>(type:K)
    {
        this.elem.style.position = type;
    }

    setMargin<K extends keyof CSSUnits, I extends keyof MarginPositions>(value:number,unit:K,component:I)
    {
        if(component == 'all')
        {
            this.elem.style.margin = `${value}${unit}`;
            return;
        }
        this.elem.style[component as any] = `${value}${unit}`;
    }

    setPadding<K extends keyof CSSUnits, I extends keyof PaddingPositions>(value:number,unit:K,component:I)
    {
        if(component == 'all')
        {
            this.elem.style.padding = `${value}${unit}`;
            return;
        }
        this.elem.style[component as any] = `${value}${unit}`;
    }

    setPosition(place:Vector|{x:number,y:number})
    {
        this.position.set(place);
        this.elem.style.left = `${place.x}${this.positionXType}`;
        this.elem.style.top = `${place.y}${this.positionYType}`;
        return this;
    }

    setParent(element:HTMLElement|PixelRectWrapper)
    {
        element.appendChild(this.elem);
        return this;
    }

    appendChild(node:Node)
    {
        this.elem.appendChild(node);
    }

    /*deParent()
    {
        this.elem.parentNode
    }*/

    addEventListener<K extends keyof HTMLElementEventMap>(name: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions)
    {
        this.elem.addEventListener(name,listener);
    }

    removeEventListener<K extends keyof HTMLElementEventMap>(name: K, listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions)
    {
        this.elem.removeEventListener(name,listener);
    }

    setSize(size:Vector|{x:number,y:number})
    {
        this.size.set(size);
        this.elem.style.width = `${size.x}${this.sizeXType}`;
        this.elem.style.height = `${size.y}${this.sizeYType}`;
        return this;
    }

    setZIndex(num:number)
    {
        this.elem.style.zIndex = `${num}`;
        return this;
    }
    
    scrollToBottom()
    {
        this.elem.scrollTop = this.elem.scrollHeight;
    }

    setBackgroundColor(name:string)
    {
        this.elem.style.backgroundColor = name;
        return this;
    }

    getSize()
    {
        return {x:this.size.x,y:this.size.y};
    }

    getSizeInPixel()
    {
        let rect = this.elem.getBoundingClientRect();
        return {x:rect.width,y:rect.height};

    }

    getPosition()
    {
        return Tools.getOffset(this.elem);
    }

    getContextPosition()
    {
        return this.position.getData();
    }

    setCursor<K extends keyof MOUSECURSOR>(type:K)
    {
        this.elem.style.cursor = type;
        return this;
    }

    setDisplay<K extends keyof Displays>(type:K)
    {
        this.elem.style.display = type;
        return this;
    }

    /*applyCSSClass<K extends keyof CSSClasses>(name:string)
    {
        this.elem.className = name
    }*/

    setSizeUnit<K extends keyof CSSUnits>(sizeType:K)
    {
        this.setSizeXUnit(sizeType);
        this.setSizeYUnit(sizeType);
        return this;
    }

    setSizeXUnit<K extends keyof CSSUnits>(sizeType:K)
    {
        this.sizeXType = sizeType;
        return this;
    }

    setSizeYUnit<K extends keyof CSSUnits>(sizeType:K)
    {
        this.sizeYType = sizeType;
    }

    setPositionUnit<K extends keyof CSSUnits>(positionType:K)
    {
        this.setPositionXUnit(positionType);
        this.setPositionYUnit(positionType);
    }

    focus()
    {
        this.elem.focus();
    }

    setPositionXUnit<K extends keyof CSSUnits>(unit:K)
    {
        this.positionXType = unit;
    }
    setPositionYUnit<K extends keyof CSSUnits>(unit:K)
    {
        this.positionYType = unit;
    }

    setOverflow<K extends keyof {"hidden":any,"scroll":any,"auto":any}>(type:K)
    {
        this.elem.style.overflow = type;
    }

    setOverflowX<K extends keyof {"hidden":any,"scroll":any,"auto":any}>(type:K)
    {
        this.elem.style.overflowX = type;
    }

    setOverflowY<K extends keyof {"hidden":any,"scroll":any,"auto":any}>(type:K)
    {
        this.elem.style.overflowY = type;
    }
    create_elem_tree()
    {

    }
}


interface MarginPositions
{
    "marginLeft":any;
    "marginTop":any;
    "marginBottom":any;
    "marginRight":any;
    "all":any
}

interface PaddingPositions
{
    "paddingLeft":any;
    "paddingTop":any;
    "paddingBottom":any;
    "paddingRight":any;
    "all":any
}

interface CSSUnits
{
    "%":any;
    "px":any;
    "em":any;
    "vw":any;
    "vh":any;
}


interface Displays
{
    "block":any;
    "inline":any;
    "inline-block":any;
    "flex":any;
    "inline-flex":any;
    "grid":any;
    "inline-grid":any;
    "flow-root":any;
    "none":any;
    "contents":any;
    "block flex":any;
    "block flow":any;
    "block flow-root":any;
    "block grid":any;
    "inline flex":any;
    "inline flow":any;
    "inline flow-root":any;
    "inline grid":any;
    "table":any;
    "table-row":any;
    "list-item":any;
    "inherit":any;
    "initial":any;
    "revert":any;
    "revert-layer":any;
    "unset":any;
}



interface MOUSECURSOR
{
    "default":any;
    "se-resize":any;
    "pointer":any;
    "grab":any;
    "grabbing":any;
}

export default PixelRectWrapper;