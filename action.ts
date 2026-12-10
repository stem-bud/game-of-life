import grid_manager from "./grid_manager.ts";
import Setup from "./visuals/Setup.ts";


let active:{x:number,y:number}[] = [{x:1,y:0},{x:2,y:1},{x:0,y:2},{x:1,y:2},{x:2,y:2}];


for(let i = 0; i < active.length; i++)
{
    grid_manager.get_instance().set_state(active[i]!,true);
}

let setup = new Setup("white",{x:0,y:0});

setup.setup(document.body,"absolute");

setup.allowfocus();
setup.getCamera().exponentialZoomFactor(0.97)

const canvas = setup.getCanvas();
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
    //console.log(grid_manager.get_instance().get_active_cells());   
    setTimeout(draw,30);
}
draw();
setInterval(()=>{grid_manager.get_instance().next_step()},200);
//setInterval(action,30);
