class grid_manager
{
    private static instance:grid_manager;
    private active_cells:Map<string,{x:number,y:number}>;
    private active:{x:number,y:number}[];
    private next_state:boolean[];
    private potential_active:Map<string,{x:number,y:number,neighbors:number}>;
    private constructor()
    {
        this.potential_active = new Map<string,{x:number,y:number,neighbors:number}>();
        this.next_state = [];
        grid_manager.instance = this;
        this.active = [];
        this.active_cells = new Map<string,{x:number,y:number}>();
    }
    
    static get_instance():grid_manager
    {
        if(!grid_manager.instance)
        {
            new grid_manager();
        }
        return grid_manager.instance!;
    }

    isActive(index:{x:number,y:number}):boolean
    {
        return this.active_cells.has(JSON.stringify(index));
    }

    set_state(cell:{x:number,y:number},state:boolean)
    {
        let key = JSON.stringify({x:cell.x,y:cell.y});
        if(state == true)
        {
            this.active_cells.set(key,{x:cell.x,y:cell.y});
        }else
        {
            this.active_cells.delete(key);
        }
    }

    toggle(cell:{x:number,y:number})
    {
        this.set_state(cell,!this.isActive(cell));
    }
    
    next_step()
    {
        this.active = grid_manager.get_instance().get_active_cells();
        this.next_state = [];
        for(let i = 0; i < this.active.length; i++)
        {
            let count:number = 0;
            for(let j = -1; j < 2; j++)
            {
                for(let k = -1; k < 2; k++)
                {
                    if(j == 0 && k == 0)
                    {
                        continue;
                    }
                    if(grid_manager.get_instance().isActive({x:this.active[i]!.x+j,y:this.active[i]!.y+k}))
                    {
                        count++;
                    }else
                    {  
                        let key = JSON.stringify({x:this.active[i]!.x+j,y:this.active[i]!.y+k});
                        if(this.potential_active.has(key))
                        {
                            let value = this.potential_active.get(key)!;
                            this.potential_active.set(key,{x:value.x,y:value.y,neighbors:value.neighbors+1});
                        }else
                        {
                            this.potential_active.set(key,{x:this.active[i]!.x+j,y:this.active[i]!.y+k,neighbors:1});
                        }
                    }
                }
            }
            if(count < 2 || count > 3)
            {
                this.next_state[i] = false;
            }else
            {
                this.next_state[i] = true;
            }
        }
        this.potential_active.forEach((index:{x:number,y:number,neighbors:number})=>
        {
            grid_manager.get_instance().set_state({x:index.x,y:index.y},index.neighbors == 3);
        })

        this.potential_active.clear();
        for(let i = 0; i < this.active.length; i++)
        {
            grid_manager.get_instance().set_state(this.active[i]!,this.next_state[i]!);
        }
    }

    /*draw(camera_position:{x:number,y:number},zoom:number)
    {
        let cells:number[] = [];
        this.active_cells.forEach((cell:{x:number,y:number},key:string)=>
        {
            cells.push(cell.x);
            cells.push(cell.y);
        })
    }*/

    get_active_cells():{x:number,y:number}[]
    {
        let cells:{x:number,y:number}[] = [];
        this.active_cells.forEach((cell:{x:number,y:number})=>
        {
            cells.push({x:cell.x,y:cell.y});
        })
        return cells;
    }
}

export default grid_manager