const puppeteer=require('puppeteer-core');
const fs=require('fs');
const {pathToFileURL}=require('url');
(async()=>{
  const browser=await puppeteer.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-dev-shm-usage']});
  try{
    const page=await browser.newPage();
    await page.setViewport({width:1420,height:1100,deviceScaleFactor:1});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(pathToFileURL('D:/aieditvideo2/output/Dingo_PhanTich_Tung_Frame.html').href,{waitUntil:'load',timeout:60000});
    await page.waitForFunction(()=>document.getElementById('video').readyState>=2,{timeout:60000});
    await page.click('.beat[data-id="9"]');
    await page.waitForFunction(()=>!document.getElementById('video').seeking&&document.getElementById('frame').value==='237');
    await page.click('#next');
    await page.waitForFunction(()=>!document.getElementById('video').seeking&&document.getElementById('frame').value==='238');
    await page.click('#prev');
    await page.waitForFunction(()=>!document.getElementById('video').seeking&&document.getElementById('frame').value==='237');
    const meta=await page.evaluate(()=>({width:video.videoWidth,height:video.videoHeight,duration:video.duration,frame:document.getElementById('frame').value,beatCount:document.querySelectorAll('.beat').length,detailCount:document.querySelectorAll('details').length,currentTitle:document.getElementById('current-title').textContent,overflow:document.documentElement.scrollWidth>innerWidth}));
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.screenshot({path:'D:/aieditvideo2/jobs/dingo_review/report_desktop.png'});
    await page.setViewport({width:390,height:844,deviceScaleFactor:1});
    await page.evaluate(()=>window.scrollTo(0,0));
    const mobileOverflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
    await page.screenshot({path:'D:/aieditvideo2/jobs/dingo_review/report_mobile.png'});
    await page.evaluate(()=>seek(1862));
    await page.waitForFunction(()=>!video.seeking&&document.getElementById('frame').value==='1862');
    const last=await page.evaluate(()=>({time:video.currentTime,text:document.getElementById('current-title').textContent}));
    if(errors.length||meta.beatCount!==48||meta.detailCount!==11||meta.overflow||mobileOverflow||meta.width!==1080||meta.height!==1920)throw new Error(JSON.stringify({errors,meta,mobileOverflow}));
    const result={errors,meta,mobileOverflow,last};
    fs.writeFileSync('D:/aieditvideo2/jobs/dingo_review/report_check.json',JSON.stringify(result,null,2));
    console.log(JSON.stringify(result));
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
