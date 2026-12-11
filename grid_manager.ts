class grid_manager
{
    private static instance:grid_manager;
    private active_cells:Map<string,{x:number,y:number,next_state:boolean}>;
    private active:{x:number,y:number}[];
    private active_initialized = false;
    private potential_active:Map<string,{x:number,y:number,neighbors:number}>;
    private constructor()
    {
        this.potential_active = new Map<string,{x:number,y:number,neighbors:number}>();
        grid_manager.instance = this;
        this.active_cells = new Map<string,{x:number,y:number,next_state:boolean}>();
        this.active = [];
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
        return this.active_cells.has(this.get_key(index));
    }

    set_state(cell:{x:number,y:number},state:boolean)
    {
        let key = this.get_key(cell); //JSON.stringify({x:cell.x,y:cell.y});
        if(state == true)
        {
            this.active_cells.set(key,{x:cell.x,y:cell.y,next_state:true});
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
        //this.active = grid_manager.get_instance().get_active_cells();
        //this.next_state = [];
        this.active_cells.forEach((square:{x:number,y:number,next_state:boolean},key:string)=>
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
                    if(grid_manager.get_instance().isActive({x:square.x+j,y:square.y+k}))
                    {
                        count++;
                    }else
                    {  
                        let potential_active_key = JSON.stringify({x:square.x+j,y:square.y+k});
                        if(this.potential_active.has(potential_active_key))
                        {
                            let value = this.potential_active.get(potential_active_key)!;
                            this.potential_active.set(potential_active_key,{x:value.x,y:value.y,neighbors:value.neighbors+1});
                        }else
                        {
                            this.potential_active.set(potential_active_key,{x:square.x+j,y:square.y+k,neighbors:1});
                        }
                    }
                }
            }
            if(count < 2 || count > 3)
            {
                //this.next_state[i] = false;
                square.next_state = false;
            }else
            {
                //this.next_state[i] = true;
                square.next_state = true;
            }
        })

        /*for(let i = 0; i < this.active.length; i++)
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
        }*/

        /*for(let i = 0; i < this.active.length; i++)
        {
            grid_manager.get_instance().set_state(this.active[i]!,this.next_state[i]!);
        }*/
        this.active_cells.forEach((square:{x:number,y:number,next_state:boolean})=>
        {
            grid_manager.get_instance().set_state({x:square.x,y:square.y},square.next_state);
        })

        this.potential_active.forEach((index:{x:number,y:number,neighbors:number})=>
        {
            grid_manager.get_instance().set_state({x:index.x,y:index.y},index.neighbors == 3);
        })
        this.potential_active.clear();
        this.post_active_cells();
    }

    private post_active_cells()
    {
        this.active = [];
        this.active_cells.forEach((cell:{x:number,y:number})=>
        {
            this.active.push({x:cell.x,y:cell.y});
        })
        this.active_initialized = true;
    }

    get_active_cells():readonly{x:number,y:number}[]
    {
        if(!this.active_initialized)
        {
            this.post_active_cells();
        }
        return this.active;
    }

    get_key(square:{x:number,y:number})
    {
        return `${square.x} ${square.y}`;
    }
}

export default grid_manager