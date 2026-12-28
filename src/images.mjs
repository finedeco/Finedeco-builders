// Makes the responsive WebP copies in /photos/r/ and records every photo's size.
// Run after adding or changing a photo: npm run images
import sharp from 'sharp';import fs from 'node:fs';
const out={};fs.mkdirSync('photos/r',{recursive:true});
for(const f of fs.readdirSync('photos').filter(f=>/\.(jpg|png)$/.test(f)).sort()){
  const n=f.replace(/\.\w+$/,''),{width:w,height:h}=await sharp('photos/'+f).metadata();
  const widths=n=='logo'?[208,320]:[480,800,1200,1600].filter(x=>x<w*.92);if(n!='logo'&&w<=1900)widths.push(Math.min(w,1600));
  const v=[...new Set(widths)];out[n]={file:f,w,h,v};
  for(const x of v)await sharp('photos/'+f).rotate().resize({width:x}).webp({quality:n=='logo'?90:x>1000?70:74,effort:6}).toFile(`photos/r/${n}-${x}.webp`)}
fs.writeFileSync('src/images.json',JSON.stringify(out,null,1));console.log(Object.keys(out).length+' photos');
