const fs=require('fs');
class Node{
  constructor(tag){this.tag=tag;this.attrs={};this.children=[];this.textContent='';}
  setAttribute(k,v){this.attrs[k]=String(v);}
  appendChild(n){this.children.push(n);return n;}
}
const svg=new Node('svg');
svg.attrs={viewBox:'0 0 2400 1600',xmlns:'http://www.w3.org/2000/svg'};
global.document={createElementNS:(ns,tag)=>new Node(tag),getElementById:()=>svg};
global.window={};
const src=fs.readFileSync('maptest.js','utf8');
eval(src);
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function ser(n){
  let a='';
  for(const k in n.attrs){a+=' '+k+'="'+esc(n.attrs[k])+'"';}
  let inner=n.children.map(ser).join('');
  if(n.textContent) inner+=esc(n.textContent);
  return '<'+n.tag+a+'>'+inner+'</'+n.tag+'>';
}
fs.writeFileSync('out.svg',ser(svg));
console.log('nodes', svg.children.length);
