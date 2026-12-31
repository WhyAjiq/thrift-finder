const ix=buildIndex(ITEMS);
const $=id=>document.getElementById(id);
CATS.forEach(c=>$("cat").add(new Option(c,c)));

function mark(text,terms){
  return text.replace(/[A-Za-z0-9]+/g,w=>terms.has(tokenize(w)[0])?`<mark>${w}</mark>`:w);
}
function render(){
  const q=$("q").value.trim(),terms=new Set(tokenize(q));
  let list=q?search(ix,q).map(h=>({...ITEMS[h.id],...h})):ITEMS.slice();
  if($("cat").value)list=list.filter(i=>i.cat===$("cat").value);
  const s=$("sort").value;
  if(s!=="score")list.sort((a,b)=>s==="low"?a.price-b.price:b.price-a.price);
  $("status").textContent=list.length?`${list.length} item(s) found`:"No items found. Try fewer or different words, or choose All categories.";
  $("results").innerHTML=list.map(i=>`<article><h2>${mark(i.title,terms)}</h2>
    <div class="price">RM${i.price}</div><p>Size ${i.size}<br>${mark(i.desc,terms)}</p>
    ${i.why?`<details><summary>Why this result? Score ${i.score.toFixed(2)}</summary>${i.why.join("<br>")}</details>`:""}</article>`).join("");
}
["q","cat","sort"].forEach(id=>$(id).addEventListener("input",render));
render();
