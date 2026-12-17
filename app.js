const coverScreen=document.getElementById("coverScreen");
const readerScreen=document.getElementById("readerScreen");
const openBook=document.getElementById("openBook");
const backToCover=document.getElementById("backToCover");
const pickerToggle=document.getElementById("pagePickerToggle");
const picker=document.getElementById("pagePicker");
const pageInput=document.getElementById("pageInput");
const goPage=document.getElementById("goPage");
const pageTitle=document.getElementById("pageTitle");
const pageText=document.getElementById("pageText");
const pageNumber=document.getElementById("pageNumber");
const chapterLabel=document.getElementById("chapterLabel");

// The reader shell is ready; the full 20-chapter manuscript will replace this
// introductory placeholder once the season text and page artwork are complete.
const pages=[
 {chapter:"ÖN SÖZ",title:"Bu kitap hazırlanıyor",text:"Bu dijital kitap için bölüm metinleri ve sahneye özel görseller hazırlanıyor. Tamamlanan kitap, bu okuyucuya sayfa sayfa eklenecek."}
];
let current=Number(localStorage.getItem("mademap-page")||1);
const maxPage=pages.length;
function render(){
 const p=pages[Math.max(0,Math.min(current-1,pages.length-1))];
 chapterLabel.textContent=p.chapter;
 pageTitle.textContent=p.title;
 pageText.textContent=p.text;
 pageNumber.textContent=String(current);
 pageInput.value=current;
 pageInput.max=maxPage;
}
function openReader(){coverScreen.classList.add("hidden");readerScreen.classList.remove("hidden");render();}
function showCover(){readerScreen.classList.add("hidden");coverScreen.classList.remove("hidden");picker.classList.add("hidden");}
function move(delta){current=Math.max(1,Math.min(maxPage,current+delta));localStorage.setItem("mademap-page",String(current));render();}
openBook.addEventListener("click",openReader);
backToCover.addEventListener("click",showCover);
pickerToggle.addEventListener("click",()=>picker.classList.toggle("hidden"));
goPage.addEventListener("click",()=>{const n=Math.max(1,Math.min(maxPage,Number(pageInput.value)||1));current=n;localStorage.setItem("mademap-page",String(current));render();picker.classList.add("hidden");});
let startX=0,startY=0;
const spread=document.getElementById("bookSpread");
spread.addEventListener("touchstart",e=>{startX=e.changedTouches[0].screenX;startY=e.changedTouches[0].screenY;},{passive:true});
spread.addEventListener("touchend",e=>{const dx=e.changedTouches[0].screenX-startX;const dy=e.changedTouches[0].screenY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){move(dx<0?1:-1);}},{passive:true});
document.addEventListener("keydown",e=>{if(readerScreen.classList.contains("hidden"))return;if(e.key==="ArrowLeft")move(1);if(e.key==="ArrowRight")move(-1);});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
