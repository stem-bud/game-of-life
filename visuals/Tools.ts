class Tools
{

    static numArray:string[] = ['-','+','0','1','2','3','4','5','6','7','8','9','.','e'];

    static round(num:number,pos:number)
    {
        return Math.round(num*Math.pow(10,pos))/Math.pow(10,pos);
    }
    

    static modulo(div:number,divby:number)
    {
        return div-Math.floor(div/divby)*divby
    }

    static moduloZigZag(div:number,divby:number)
    {
        return (this.modulo(div,divby)*Math.pow(-1,Math.floor(div/divby))+(-Math.pow(-1,Math.floor(div/divby))+1)/(2/divby));
    }

    static findNumber(lowRange:number,highRange:number,seekedNumberIsbigger:(numberFound:number)=>boolean,toStop:{toStop:boolean,number:number},print = false):number
    {

        if(toStop.toStop)
        {
            toStop.toStop = false;
            return toStop.number
        }

        let numFound = (lowRange+highRange)*0.5
        if(print)
        {
            console.log(numFound);
        }        
        if(seekedNumberIsbigger(numFound))
        {
            return Tools.findNumber(numFound,highRange,seekedNumberIsbigger,toStop,print);
        }else
        {
            return Tools.findNumber(lowRange,numFound,seekedNumberIsbigger,toStop,print);
        }
    }

    static getOffset(el:HTMLElement|null)
    {
        const rect = el!.getBoundingClientRect();
        let b = 
        {
          x: rect.left + window.scrollX,
          y: rect.top + window.scrollY
        }
        return b;
    }

    static random(r1:number = 0,r2:number = 1)
    {
        return Tools.map(Math.random(),0,1,r1,r2);
    }
    static map(num:number,ra1:number,ra2:number,rb1:number,rb2:number)
    {
        return (((num-ra1)/(ra2-ra1))*(rb2-rb1))+rb1;
    }

    static quadraticFormula(a:number,b:number,c:number)
    {
        let root = Math.sqrt(b*b-4*a*c);
        return {x1:(-b-root)/(2*a),x2:(-b+root)/(2*a)};
    }

    static isDigitChar(character = '')
    {
        return (character.charCodeAt(0)-'0'.charCodeAt(0) <= 9)
    }

    static log(base:number,num:number)
    {
        return Math.log(num)/Math.log(base);
    }

    static GCF(num1:number,num2:number)
    {
        for(let  i = num1%num2; i!=0; i = num1%num2)
        {
            num1 = num2;
            num2 = i;
        }
        return num2;
    }

    static LCM(num1:number,num2:number)
    {
        return Math.abs(num1*num2)/Tools.GCF(num1,num2);
    }
}
export default Tools