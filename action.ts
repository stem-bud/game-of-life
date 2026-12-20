import grid_manager from "./grid_manager.ts";
import Setup from "./visuals/Setup.ts";
import Tools from "./visuals/Tools.ts";
import PixelRectWrapper from "./visuals/DomWrapper.ts";


let active:{x:number,y:number}[] = [{x:1,y:0},{x:2,y:1},{x:0,y:2},{x:1,y:2},{x:2,y:2}];


for(let i = 0; i < active.length; i++)
{
    grid_manager.get_instance().set_state(active[i]!,true);
}

let paused = false;
let setup = new Setup("white",{x:0,y:0});

setup.setup(document.body,"absolute");

setup.allowfocus();
setup.getCamera().exponentialZoomFactor(0.97)
setup.getCamera().setScale(50);
const canvas = setup.getCanvas();
const canvasMouse = setup.getMouseOnCanvas();
let header = PixelRectWrapper.create("div");

header.setParent(document.body)
header.setPositionType("absolute");
header.setSizeXUnit("%");
header.setSizeYUnit("px");
header.setBackgroundColor("black");
header.setSize({x:100,y:100});

let play_pause_button = PixelRectWrapper.create("img");
play_pause_button.setParent(header);
play_pause_button.setSize({x:100,y:100});
play_pause_button.setBackgroundColor("blue");

let next_step = PixelRectWrapper.create("img");
next_step.setParent(header);
next_step.setSize({x:100,y:100});
next_step.setBackgroundColor("red");
function draw()
{
    canvas.clear();
    canvas.fill("blue");

    let cells = grid_manager.get_instance().get_active_cells();
    for(let i = 0; i < cells.length; i++)
    {
        let square:{x:number,y:number}[] = []
        square[0] = cells[i]!;
        square[1] = {x:cells[i]!.x+1,y:cells[i]!.y};
        square[2] = {x:cells[i]!.x+1,y:cells[i]!.y+1};
        square[3] = {x:cells[i]!.x,y:cells[i]!.y+1};
        canvas.polygon(canvas.calculatePolygons(square),true);
    }
    requestAnimationFrame(draw);
}
draw();
setInterval(()=>
    {
        if(!paused)
        {
            grid_manager.get_instance().next_step();
        }
    },200);

canvas.getCanvas().addEventListener("mouseup",()=>
{
    grid_manager.get_instance().toggle({x:Math.floor(canvasMouse.x),y:Math.floor(canvasMouse.y)});
})


addEventListener("keyup",(e:KeyboardEvent)=>
{
    if(e.key == "Enter")
    {
        paused = !paused;
    }
})

next_step.getElem().addEventListener("mouseup",()=>
{
    if(paused)
    {
        grid_manager.get_instance().next_step();
    }
})

play_pause_button.getElem().addEventListener("mouseup",()=>
{
    paused = !paused;
})