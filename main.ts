import {app,Menu,BrowserWindow} from "electron"

app.whenReady().then(()=>
{
    let win = new BrowserWindow
    (
        {
            webPreferences:
            {
                nodeIntegration:true,
                contextIsolation:true
            }
        }
    )
    win.loadFile("index.html");
})
