// Web IR core: tokenise -> stop words -> synonyms -> stemming -> inverted index -> BM25
const STOP=new Set("a an and the for of in on to with".split(" "));
const SYN={jaket:"jacket",seluar:"pants",trousers:"pants",kasut:"shoes",sneakers:"shoes",beg:"bag",baju:"baju",tee:"shirt",biru:"blue",hitam:"black"};
const stem=w=>w.length>3?w.replace(/ies$/,"y").replace(/(?<!s)s$/,""):w;
const norm=w=>stem(SYN[w]||w);
const tokenize=t=>(t.toLowerCase().replace(/'s\b/g,"").match(/[a-z0-9]+/g)||[]).filter(w=>!STOP.has(w)).map(norm);

function buildIndex(docs){
  const index=new Map(),len=[];
  docs.forEach(d=>{
    const terms=tokenize(`${d.title} ${d.title} ${d.cat} ${d.size} ${d.desc}`); // title counts twice
    len[d.id]=terms.length;
    for(const t of terms){
      if(!index.has(t))index.set(t,new Map());
      index.get(t).set(d.id,(index.get(t).get(d.id)||0)+1);
    }
  });
  return {index,len,N:docs.length,avg:len.reduce((a,b)=>a+b,0)/docs.length};
}

function search(ix,query,k=1.2,b=.75){
  const hits=new Map();
  for(const term of new Set(tokenize(query))){
    const post=ix.index.get(term);
    if(!post)continue;
    const idf=Math.log(1+(ix.N-post.size+.5)/(post.size+.5));
    for(const [id,tf] of post){
      const s=idf*tf*(k+1)/(tf+k*(1-b+b*ix.len[id]/ix.avg));
      const h=hits.get(id)||{id,score:0,why:[]};
      h.score+=s;h.why.push(`${term}: ${s.toFixed(2)}`);
      hits.set(id,h);
    }
  }
  return [...hits.values()].sort((x,y)=>y.score-x.score);
}
if(typeof module!=="undefined")module.exports={tokenize,buildIndex,search};
