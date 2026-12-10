import Vector from "./Vector.ts";

class Camera
{
    center:Vector = new Vector();
    scale = 1
    positionOnScreen:Vector = new Vector();
    expZBase:number = 0.5;
    expZPower:number = 0;
    appendedPoint:Vector = new Vector();
    flip:{x:number,y:number} = {x:1,y:1};
    axisScale:{x:number,y:number} = {x:1,y:1};
    reverseAxisScale:{x:number,y:number} = {x:1/this.axisScale.x,y:1/this.axisScale.y};
    
    setAxisScale(scaleVector = {x:1,y:1})
    {
        this.axisScale = scaleVector;
        this.reverseAxisScale = {x:1/this.axisScale.x,y:1/this.axisScale.y};
    }
    
    setScale(num:number)
    {
        this.scale = num
        this.expZPower = Math.log(this.scale)/Math.log(this.expZBase);
    }

    zoomChange(num:number)
    {
        if(Number.isFinite(num))
        {
            this.expZPower+=num;
        }
        this.scale = Math.pow(this.expZBase,this.expZPower);
    }

    flipY()
    {
        this.flip.y*=-1;
    }

    flipX()
    {
        this.flip.x*=-1;
    }
    
    /**
     * reverse of recalculatedPosition()
     * @param vec 
     * @returns void
     *
     */
    trueDistance(vec:Vector|{x:number,y:number})
    {
        let distance = Vector.staticSub(vec,this.recalculatePosition(this.center));
        distance.flipAxis(this.flip);
        distance.div(this.scale);
        distance.add(this.center);
        distance.flipAxis(this.reverseAxisScale);
        return distance;
    }

    setPositionOnScreen(vec:Vector|{x:number,y:number})
    {
        this.positionOnScreen.set(vec)
    }

    setCenter(vec:Vector|{x:number,y:number})
    {
        this.center.set(vec)
    }
    /**
     * gets a position on a canvas will adjust to where it would show on the screen
     * @param position
     * @returns position on screen
    */
    recalculatePosition(position:Vector|{x:number,y:number}):Vector
    {
        let copyPos = new Vector();
        copyPos.set(position);
        copyPos.flipAxis(this.axisScale);
        let distance = Vector.staticSub(copyPos,this.center);
        distance.flipAxis(this.flip);
        distance.mult(this.scale)
        distance.add(this.positionOnScreen);
        return distance;
    }

    recalculateScale(scale:number)
    {
        return scale*this.scale;
    }

    screenShow()
    {
        return Vector.staticSub(this.center,this.positionOnScreen);
    }

    showPointAt(pivotPoint:Vector|{x:number,y:number} = this.center,place:Vector|{x:number,y:number})
    {
        let placeOnCanvas = this.trueDistance(place);
        let placeToBe = Vector.staticAdd(this.center,Vector.staticSub(pivotPoint,placeOnCanvas));
        return placeToBe;
    }
    exponentialZoomFactor(num:number)
    {
        this.expZBase = num;
    }

    getExponentialZoomFactor()
    {
        return this.expZBase;
    }

    getZoom()
    {
        return this.expZPower;
    }
    
    appendPoint(pointOnCanvas:Vector|{x:number,y:number})
    {
        let recalc = this.trueDistance(pointOnCanvas)
        this.appendedPoint.set(recalc);
    }
}


export default Camera