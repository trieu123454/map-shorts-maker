const p=require('puppeteer-core'),fs=require('fs'),dir=__dirname
;(async()=>{const b=await p.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-gpu','--allow-file-access-from-files','--hide-scrollbars']})
try{const a=await b.newPage();await a.setViewport({width:1920,height:1080})
 a.on('pageerror',console.error)
 await a.goto('file:///'+dir.replaceAll('\\','/')+'/index.html')
 for(let tab of ['overview','timecode','results']){
 await a.click('#'+tab)
 if(tab==='timecode')await a.click('#word2')
 await a.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
 await a.screenshot({path:dir+'/'+tab+'.jpg',type:'jpeg',quality:93})}
}finally{await b.close()}})()
