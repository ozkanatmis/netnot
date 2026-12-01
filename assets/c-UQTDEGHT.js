import{b as o,e as i,f as c}from"./c-ZLYTAJFN.js";import"./c-SW5IIW4H.js";import"./c-J2KPRB2B.js";import"./c-DRPJZSIQ.js";async function m(f,t){let{pdf:r,fonts:a}=await c(),n=t?"courier":"arial",s=t?11:11.5;await a.ensure([{fam:n,text:"x"}]);let e=new i(r,a,{w:595.28,h:841.89,left:64,top:64,right:64,bottom:64});return e.ensurePage(),f.replace(/\r\n/g,`
`).replace(/\r/g,`
`).split("\f").forEach((l,p)=>{p>0&&e.newPage();for(let g of l.split(`
`)){let u=o(a,[{text:g||" ",fam:n,size:s,b:!1,i:!1}],{width:e.contentW,align:0,lineMult:t?1:.96,baseSize:s,baseFam:n});e.drawLines(u,e.marginL)}}),r.save()}export{m as textToPdf};
