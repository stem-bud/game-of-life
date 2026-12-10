import grid_manager from "./grid_manager.ts";
import {Canvas} from "./visuals/Visuals.ts"
import Setup from "./visuals/Setup.ts";


let active:{x:number,y:number}[] = [{x:1,y:1},{x:2,y:1},{x:1,y:2},{x:2,y:2}];


for(let i = 0; i < active.length; i++)
{
    grid_manager.get_instance().set_state(active[i]!,true);
}

let setup = new Setup("white",{x:0,y:0});

setup.setup(document.body,"absolute");

setup.allowfocus();
setup.getCamera().exponentialZoomFactor(0.97)

const canvas = setup.getCanvas();
function action()
{
    canvas.clear();
    canvas.fill("blue");
    canvas.polygon(canvas.calculatePolygons([{x:0,y:0},{x:100,y:0},{x:100,y:100},{x:0,y:100}]),true);
    
    grid_manager.get_instance().next_step();
    //console.log(grid_manager.get_instance().get_active_cells());   
    setTimeout(action,10);
}
action();
//setInterval(action,30);
