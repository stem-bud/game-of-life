import {app,Menu,BrowserWindow} from "electron"

app.whenReady().then(()=>
{
    let win = new BrowserWindow
    (
        {
            webPreferences:
            {
                nodeIntegration:false,
                contextIsolation:true
            }
        }
    )
    win.loadFile("index.html");
})
