const fs=require('fs'),vm=require('vm');
const file=process.argv[2], out=process.argv[3];
const html=fs.readFileSync(file,'utf8');
const m=html.match(/<script>([\s\S]*?)<\/script>/);
const code=m[1];
function Node(tag){this.tag=tag;this.attrs={};this.children=[];this.textContent='';
  this.appendChild=function(c){this.children.push(c);return c;};
  this.setAttribute=function(k,v){this.attrs[k]=v;};}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function serialize(n){
  let a='';
  for(const k in n.attrs){ if(n.attrs[k]!==null&&n.attrs[k]!==undefined){a+=' '+k+'="'+String(n.attrs[k]).replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'"';} }
  return '<'+n.tag+a+'>'+n.children.map(serialize).join('')+(n.textContent?esc(n.textContent):'')+'</'+n.tag+'>';
}
const rootEl=new Node('svg');
const document={getElementById(){return rootEl;},createElementNS(ns,tag){return new Node(tag);},fonts:{ready:Promise.resolve()}};
const sandbox={document,console,Math,Promise};
vm.createContext(sandbox);
vm.runInContext(code,sandbox,{timeout:5000});
rootEl.attrs['xmlns']='http://www.w3.org/2000/svg';
rootEl.attrs['width']='2400';rootEl.attrs['height']='1600';
fs.writeFileSync(out,'<?xml version="1.0" encoding="UTF-8"?>\n'+serialize(rootEl));
console.log('bytes',fs.statSync(out).size);
