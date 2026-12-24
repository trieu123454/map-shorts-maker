module.exports=({swap,replace,read})=>{
swap('function map(){','at(540,890,z,rot,()=>{',read('intro.js')+`
function map(){
const rot=pi*(1-travel(2.87,3.96,.31))
const z=.791*Math.exp(.0305*t+.316*travel(5.14,6.98,.38)+.052*travel(7.41,9.75)+.445*travel(9.56,12.06,.34))
const f=travel(7.84,10.55,.34),cx=X(134-13.2*f),cy=Y(-25-2*f)+9*(t-2)*(1-S(4,7))
`)
swap('if(t<5.7)at(', 'if(t>2.23', `
if(t<5.88)at(540,890,z,rot,()=>{
 g.translate(X(134)-cx,Y(-25)-cy)
 plate('AUSTRALIA',0,-4,70,'#fff5cf')
},1-S(4.97,5.83))`)
replace("let b=S(2.25,2.94)*(1-S(3.78,4.43))","let b=travel(2.25,2.92,.36)*(1-travel(3.91,4.58,.37))")
replace('t>2.23&&t<4.5','t>2.23&&t<4.62')
replace("at(535,265,pop(10.96,11.48),-.035,()=>txt('1,800+ km',0,0,105,gold))","at(535,265+18*(1-S(10.96,11.42)),.86+.14*S(10.96,11.46),-.035,()=>plate('1,800+ km',0,0,105,gold),S(10.96,11.32))")
replace("let dx=1150*(slide-1),dy=49*sin(pi*slide),leave=S(10.51,11.36),focus=S(9.54,10.33)","let dx=1150*(slide-1),dy=31*sin(pi*slide),leave=travel(10.52,11.44,.38),focus=travel(9.43,10.58,.36)")
replace("let z=1+.22*focus+.085*(t-6)-.91*leave","let z=(1+.076*(t-6))*(1+.19*focus)*(1+.267/.733*S(9.58,10.11))*Math.exp(-.84*leave)")
replace('let side=2470+2500*leave','let side=2470+2600*leave')
replace('if(t>9.64)at(-1,-107,pop(9.64,9.97),.055,()=>txt(\'Fence\',0,0,58,\'white\',\'Comic Sans MS\'))',"if(t>9.64)at(-1,-107,.83+.17*S(9.64,9.97),.055,()=>plate('Fence',0,0,58,'white','Comic Sans MS'),S(9.64,9.9))")
replace('let u=S(5.36,6.42),slide=S(8.07,9.11),dive=S(9.58,10.47),settle=S(6.11,6.58)','let u=travel(5.36,6.45,.38),slide=travel(7.99,9.18,.34),dive=travel(9.48,10.60,.39),settle=S(6.25,6.81)')
replace('54*S(6.29,7.93)-96*sin(pi*slide)','54*S(6.29,7.93)-53*sin(pi*slide)')
replace('let r=393+54*u+14*S(6.64,7.94)+22*slide+1070*dive','let r=(393+54*u+14*S(6.64,7.94)+22*slide)*Math.exp(1.19*dive)')
replace('let power=S(6.26,6.54)*(.302+.115*sin(pi*slide)+.06*sin(pi*settle))*(1-S(9.57,9.98))','let power=S(6.27,6.80)*(.267+.046*sin(pi*slide))*(1-S(9.58,10.11))')
replace('const show=S(6.38,6.65)','const show=S(6.35,6.91)')
replace('g.translate(520-x,840-y);detail(slide,dive)','g.translate((520-x)*(1-dive),(840-y)*(1-dive));detail(slide,dive)')
replace('if(power>0||t<9.55){','if(t<10.32){')
swap('if(power>0||t<9.55)g.drawImage','if(dive<.68)',`
if(t<10.32)g.drawImage(glass.canvas,-r,-r,2*r,2*r)
if(t>10.11){
 g.save()
 g.globalAlpha*=S(10.11,10.32)
 g.translate((520-x)*(1-dive),(840-y)*(1-dive));detail(slide,dive);g.restore()
}
`)
replace('if(dive<.68){','if(dive<.95){g.save();g.globalAlpha*=1-S(.48,.94,dive)')
replace('4.41-theta);g.stroke();g.restore()}','4.41-theta);g.stroke();g.restore();g.restore()}')
replace("g.restore()\nif(r<1390)at", "g.restore()\nif(r<1510)at")
replace('if(t<13.28){map();lens()}','if(t<13.28){opening()}')
replace('function caption(){',read('captions.js')+'\nfunction caption(){\nif(t<20.22){introCaption();return}')
}
