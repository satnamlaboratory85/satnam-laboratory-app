import { firebaseConfig, ADMIN_UID } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getFirestore, collection, addDoc, getDocs, deleteDoc, doc, updateDoc,
  query, orderBy, limit, serverTimestamp, where
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {
  getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const PHONE = "917626877534";
const configured = !!firebaseConfig?.apiKey &&
  firebaseConfig.apiKey !== "PASTE_API_KEY" &&
  !!firebaseConfig?.projectId && firebaseConfig.projectId !== "YOUR_PROJECT_ID";
let db, auth, currentUser = null;
const $ = id => document.getElementById(id);
const isAdmin = () => !!currentUser && currentUser.uid === ADMIN_UID &&
  ADMIN_UID !== "PASTE_ADMIN_USER_UID";

if (configured) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
  onAuthStateChanged(auth, async user => {
    currentUser = user;
    $("adminDashboard").classList.toggle("hidden", !isAdmin());
    $("logoutBtn").classList.toggle("hidden", !isAdmin());
    if (isAdmin()) {
      await Promise.all([loadBookings(), loadAdminCatalog(), loadAdminCentres()]);
    }
  });
} else {
  $("bookingStatus").textContent = "Online booking setup pending. WhatsApp booking is available.";
  $("adminStatus").textContent = "Firebase setup pending. Check firebase-config.js.";
}

const translations = {
 en:{welcome:"WELCOME TO",tagline:"Quality laboratory testing with convenient home sample collection.",bookHome:"Book Home Collection",viewTests:"View Tests",tests:"Tests",packages:"Packages",booking:"Booking",location:"Location",explore:"EXPLORE",testsMenu:"Tests Menu",searchTests:"Search tests…",loading:"Loading…",valueCare:"VALUE & CARE",healthPackages:"Health Packages & Panels",convenient:"CONVENIENT & SIMPLE",bookCollection:"Book Home Collection",bookingIntro:"Send a booking request online or continue through WhatsApp.",fullName:"Full name",mobile:"Mobile number",address:"Collection address",selectTests:"Tests / package required",preferredDate:"Preferred date",preferredTime:"Preferred time",notes:"Additional note (optional)",privacy:"Please do not enter reports, diagnoses, payment details or other sensitive medical information in this form.",submitOnline:"Submit Online Booking",sendWhatsApp:"Send via WhatsApp",visitUs:"VISIT US",labLocation:"Laboratory Location",labAddress:"Opposite Office of Nagar Council, Near Government Hospital Chowk, Tanda Urmar, Hoshiarpur, Punjab.",getDirections:"Get Directions ↗",phoneLabel:"Phone / WhatsApp:",hours:"Working hours:",services:"Services:",servicesText:"Laboratory tests, home sample collection and ECG (confirm availability before booking).",directory:"DIRECTORY",nablDirectory:"NABL Laboratory & Collection Centre Directory",adminAccess:"Laboratory Admin",adminLogin:"Admin Login",logout:"Log out",footerNote:"Information and prices should be confirmed with the laboratory before a visit."},
 pa:{welcome:"ਜੀ ਆਇਆਂ ਨੂੰ",tagline:"ਭਰੋਸੇਯੋਗ ਲੈਬ ਟੈਸਟ ਅਤੇ ਘਰ ਤੋਂ ਸੈਂਪਲ ਕਲੈਕਸ਼ਨ ਦੀ ਸੁਵਿਧਾ।",bookHome:"ਘਰ ਤੋਂ ਸੈਂਪਲ ਬੁੱਕ ਕਰੋ",viewTests:"ਟੈਸਟ ਵੇਖੋ",tests:"ਟੈਸਟ",packages:"ਪੈਕੇਜ",booking:"ਬੁਕਿੰਗ",location:"ਟਿਕਾਣਾ",explore:"ਜਾਣਕਾਰੀ",testsMenu:"ਟੈਸਟ ਸੂਚੀ",searchTests:"ਟੈਸਟ ਖੋਜੋ…",loading:"ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…",valueCare:"ਸਿਹਤ ਅਤੇ ਸਹੂਲਤ",healthPackages:"ਹੈਲਥ ਪੈਕੇਜ ਅਤੇ ਪੈਨਲ",convenient:"ਆਸਾਨ ਸੇਵਾ",bookCollection:"ਘਰ ਤੋਂ ਸੈਂਪਲ ਕਲੈਕਸ਼ਨ ਬੁੱਕ ਕਰੋ",bookingIntro:"ਆਨਲਾਈਨ ਬੁਕਿੰਗ ਭੇਜੋ ਜਾਂ WhatsApp ਰਾਹੀਂ ਸੰਪਰਕ ਕਰੋ।",fullName:"ਪੂਰਾ ਨਾਮ",mobile:"ਮੋਬਾਈਲ ਨੰਬਰ",address:"ਸੈਂਪਲ ਲੈਣ ਦਾ ਪਤਾ",selectTests:"ਲੋੜੀਂਦੇ ਟੈਸਟ / ਪੈਕੇਜ",preferredDate:"ਪਸੰਦੀਦਾ ਮਿਤੀ",preferredTime:"ਪਸੰਦੀਦਾ ਸਮਾਂ",notes:"ਵਾਧੂ ਜਾਣਕਾਰੀ (ਵਿਕਲਪਿਕ)",privacy:"ਇਸ ਫਾਰਮ ਵਿੱਚ ਰਿਪੋਰਟਾਂ, ਬਿਮਾਰੀ ਦੀ ਜਾਣਕਾਰੀ ਜਾਂ ਭੁਗਤਾਨ ਵੇਰਵੇ ਨਾ ਭਰੋ।",submitOnline:"ਆਨਲਾਈਨ ਬੁਕਿੰਗ ਭੇਜੋ",sendWhatsApp:"WhatsApp ਰਾਹੀਂ ਭੇਜੋ",visitUs:"ਸਾਡੇ ਕੋਲ ਆਓ",labLocation:"ਲੈਬ ਦਾ ਪਤਾ",labAddress:"ਦਫਤਰ ਨਗਰ ਕੌਂਸਲ ਦੇ ਸਾਹਮਣੇ, ਸਰਕਾਰੀ ਹਸਪਤਾਲ ਚੌਕ ਨੇੜੇ, ਟਾਂਡਾ ਉੜਮੁੜ, ਹੁਸ਼ਿਆਰਪੁਰ, ਪੰਜਾਬ।",getDirections:"ਰਸਤਾ ਵੇਖੋ ↗",phoneLabel:"ਫੋਨ / WhatsApp:",hours:"ਕੰਮ ਦਾ ਸਮਾਂ:",services:"ਸੇਵਾਵਾਂ:",servicesText:"ਲੈਬ ਟੈਸਟ, ਘਰ ਤੋਂ ਸੈਂਪਲ ਕਲੈਕਸ਼ਨ ਅਤੇ ECG।",directory:"ਡਾਇਰੈਕਟਰੀ",nablDirectory:"NABL ਲੈਬ ਅਤੇ ਕਲੈਕਸ਼ਨ ਸੈਂਟਰ ਡਾਇਰੈਕਟਰੀ",adminAccess:"ਲੈਬ ਐਡਮਿਨ",adminLogin:"ਐਡਮਿਨ ਲਾਗਇਨ",logout:"ਲਾਗ ਆਉਟ",footerNote:"ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਜਾਣਕਾਰੀ ਅਤੇ ਕੀਮਤਾਂ ਦੀ ਲੈਬ ਤੋਂ ਪੁਸ਼ਟੀ ਕਰੋ।"},
 hi:{welcome:"आपका स्वागत है",tagline:"विश्वसनीय लैब जांच और घर से सैंपल कलेक्शन की सुविधा।",bookHome:"होम कलेक्शन बुक करें",viewTests:"टेस्ट देखें",tests:"टेस्ट",packages:"पैकेज",booking:"बुकिंग",location:"लोकेशन",explore:"जानकारी",testsMenu:"टेस्ट सूची",searchTests:"टेस्ट खोजें…",loading:"लोड हो रहा है…",valueCare:"स्वास्थ्य और सुविधा",healthPackages:"हेल्थ पैकेज और पैनल",convenient:"आसान सुविधा",bookCollection:"होम सैंपल कलेक्शन बुक करें",bookingIntro:"ऑनलाइन बुकिंग भेजें या WhatsApp से संपर्क करें।",fullName:"पूरा नाम",mobile:"मोबाइल नंबर",address:"सैंपल लेने का पता",selectTests:"आवश्यक टेस्ट / पैकेज",preferredDate:"पसंदीदा तारीख",preferredTime:"पसंदीदा समय",notes:"अतिरिक्त जानकारी (वैकल्पिक)",privacy:"इस फॉर्म में रिपोर्ट, बीमारी की जानकारी या भुगतान विवरण न भरें।",submitOnline:"ऑनलाइन बुकिंग अनुरोध भेजें",sendWhatsApp:"WhatsApp से भेजें",visitUs:"हमसे मिलें",labLocation:"लैब का पता",labAddress:"नगर काउंसिल कार्यालय के सामने, सरकारी अस्पताल चौक के पास, टांडा उर्मुर, होशियारपुर, पंजाब।",getDirections:"रास्ता देखें ↗",phoneLabel:"फोन / WhatsApp:",hours:"कार्य समय:",services:"सेवाएं:",servicesText:"लैब टेस्ट, होम सैंपल कलेक्शन और ECG।",directory:"डायरेक्टरी",nablDirectory:"NABL लैब और कलेक्शन सेंटर डायरेक्टरी",adminAccess:"लैब एडमिन",adminLogin:"एडमिन लॉगिन",logout:"लॉग आउट",footerNote:"आने से पहले जानकारी और कीमतों की लैब से पुष्टि करें।"}
};
function applyLanguage(){
  const lang=$("language").value; document.documentElement.lang=lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n; if(translations[lang]?.[key]) el.textContent=translations[lang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    const key=el.dataset.i18nPlaceholder; if(translations[lang]?.[key]) el.placeholder=translations[lang][key];
  });
}
$("language").addEventListener("change",applyLanguage);

const sampleTests=[
 {name:"Complete Blood Count (CBC)",category:"Haematology",details:"Price to be confirmed",active:true},
 {name:"Blood Glucose",category:"Diabetes",details:"Price to be confirmed",active:true},
 {name:"Thyroid Profile",category:"Hormones",details:"Price to be confirmed",active:true},
 {name:"Liver Function Test (LFT)",category:"Biochemistry",details:"Price to be confirmed",active:true},
 {name:"Kidney Function Test (KFT)",category:"Biochemistry",details:"Price to be confirmed",active:true},
 {name:"Lipid Profile",category:"Biochemistry",details:"Price to be confirmed",active:true},
 {name:"Urine Routine Examination",category:"Clinical Pathology",details:"Price to be confirmed",active:true}
];
const samplePackages=[
 {name:"Basic Health Check-up",details:"Example package — confirm included parameters and price with the laboratory.",active:true},
 {name:"Diabetes Screening",details:"Example package — confirm included parameters and price with the laboratory.",active:true}
];
let testsCache=[],packagesCache=[],centresCache=[];
const esc = value => String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function priceText(item){
  const p=item.price!==undefined && item.price!=="" ? `₹${esc(item.price)}` : "";
  const m=item.mrp!==undefined && item.mrp!=="" ? `MRP ₹${esc(item.mrp)}` : "";
  return [m,p].filter(Boolean).join(" · ");
}
function renderCard(item,type){
  const article=document.createElement("article");article.className="catalog-card";
  const title=document.createElement("h3");title.textContent=item.name||"Unnamed item";article.append(title);
  const meta=document.createElement("p");meta.textContent=type==="tests" ? [item.category||"General",item.sampleType||"",item.details||""].filter(Boolean).join(" · ") : [item.category||"",item.details||""].filter(Boolean).join(" · ");article.append(meta);
  const price=priceText(item);if(price){const p=document.createElement("p");p.className="price-line";p.textContent=price;article.append(p);}
  return article;
}
async function loadCatalog(){
  try{
    if(configured){
      const [ts,ps]=await Promise.all([getDocs(collection(db,"tests")),getDocs(collection(db,"packages"))]);
      testsCache=ts.docs.map(d=>({id:d.id,...d.data()}));
      packagesCache=ps.docs.map(d=>({id:d.id,...d.data()}));
    }else{testsCache=sampleTests;packagesCache=samplePackages;}
    renderCatalog();
  }catch(e){
    $("testsList").textContent="Could not load tests. Check Firestore rules and connection.";
    $("packagesList").textContent="Could not load packages.";
  }
}
function renderCatalog(){
  const term=($("testSearch").value||"").toLowerCase();
  const activeTests=testsCache.filter(x=>x.active!==false && `${x.name||""} ${x.details||""} ${x.category||""} ${x.sampleType||""}`.toLowerCase().includes(term));
  $("testsList").replaceChildren();
  activeTests.forEach(x=>$("testsList").append(renderCard(x,"tests")));
  if(!activeTests.length)$("testsList").textContent="No matching tests found.";
  $("packagesList").replaceChildren();
  const activePackages=packagesCache.filter(x=>x.active!==false);
  activePackages.forEach(x=>$("packagesList").append(renderCard(x,"packages")));
  if(!activePackages.length)$("packagesList").textContent="No packages available.";
}
$("testSearch").addEventListener("input",renderCatalog);
loadCatalog();

function bookingData(form){
  const d=new FormData(form);
  return {name:String(d.get("name")).trim(),phone:String(d.get("phone")).trim(),address:String(d.get("address")).trim(),selection:String(d.get("selection")).trim(),date:String(d.get("date")),time:String(d.get("time")),notes:String(d.get("notes")||"").trim()};
}
function validBooking(b){return b.name.length>=2 && /^[+0-9 ()-]{8,15}$/.test(b.phone) && b.address.length>=5 && b.selection.length>=2 && b.date && b.time;}
function whatsappText(b){return `SATNAM LABORATORY — Home Collection Request\nName: ${b.name}\nMobile: ${b.phone}\nAddress: ${b.address}\nTests/Package: ${b.selection}\nPreferred date: ${b.date}\nPreferred time: ${b.time}\nNote: ${b.notes||"None"}\nPlease confirm availability and charges.`;}
$("whatsappSubmit").addEventListener("click",()=>{
  const form=$("bookingForm");if(!form.reportValidity())return;const b=bookingData(form);
  if(!validBooking(b)){$("bookingStatus").textContent="Please check the details and mobile number.";return;}
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(whatsappText(b))}`,"_blank","noopener");
});
$("bookingForm").addEventListener("submit",async e=>{
  e.preventDefault();const b=bookingData(e.currentTarget),status=$("bookingStatus");
  if(!validBooking(b)){status.textContent="Please check the details and mobile number.";return;}
  if(!configured){status.textContent="Online booking is not connected. Please use WhatsApp booking.";return;}
  try{await addDoc(collection(db,"bookings"),{...b,status:"new",createdAt:serverTimestamp()});status.textContent="Booking request submitted. The laboratory will contact you to confirm.";e.currentTarget.reset();}
  catch(err){status.textContent="Could not submit. Please use WhatsApp booking or call the laboratory.";}
});

$("loginForm").addEventListener("submit",async e=>{
  e.preventDefault();const f=new FormData(e.currentTarget);
  if(!configured){$("adminStatus").textContent="Firebase is not configured. Check firebase-config.js.";return;}
  try{await signInWithEmailAndPassword(auth,String(f.get("email")),String(f.get("password")));$("adminStatus").textContent="Signed in.";}
  catch(err){$("adminStatus").textContent="Login failed. Check credentials and Firebase Authentication setup.";}
});
$("logoutBtn").addEventListener("click",()=>signOut(auth));

async function loadBookings(){
  if(!isAdmin())return;const root=$("adminBookings");root.replaceChildren();
  try{
    const snap=await getDocs(query(collection(db,"bookings"),orderBy("createdAt","desc"),limit(100)));
    if(snap.empty){root.textContent="No booking requests yet.";return;}
    snap.forEach(s=>{
      const b=s.data(),row=document.createElement("div");row.className="admin-row";
      const strong=document.createElement("strong");strong.textContent=`${b.name} · ${b.phone}`;row.append(strong);
      const p=document.createElement("p");p.textContent=`${b.date||""} ${b.time||""} | ${b.selection||""} | ${b.address||""}`;row.append(p);
      const a=document.createElement("a");a.href=`tel:${encodeURIComponent(b.phone||"")}`;a.textContent="Call customer";row.append(a);root.append(row);
    });
  }catch(e){root.textContent="Unable to load booking requests.";}
}

function formObject(form){
  const f=new FormData(form),o={};for(const [k,v] of f.entries())o[k]=String(v).trim();return o;
}
function numberOrNull(v){return v===""?null:Number(v);}
function clearCatalogForm(){
  $("catalogForm").reset();$("catalogForm").elements.itemId.value="";
  $("catalogSave").textContent="Save item";
}
$("catalogCancel").addEventListener("click",clearCatalogForm);
$("catalogForm").addEventListener("submit",async e=>{
  e.preventDefault();if(!isAdmin())return;
  const o=formObject(e.currentTarget),type=o.type,id=o.itemId;
  if(!["tests","packages"].includes(type)){ $("adminStatus").textContent="Invalid item type.";return;}
  const data={name:o.name,category:o.category||"",sampleType:o.sampleType||"",mrp:numberOrNull(o.mrp),price:numberOrNull(o.price),details:o.details||"",active:o.active==="true",updatedAt:serverTimestamp()};
  try{
    if(id)await updateDoc(doc(db,type,id),data);
    else await addDoc(collection(db,type),{...data,createdAt:serverTimestamp()});
    clearCatalogForm();await loadCatalog();await loadAdminCatalog();$("adminStatus").textContent="Catalogue item saved.";
  }catch(err){$("adminStatus").textContent="Could not save item. Check Firestore rules and connection.";}
});
async function loadAdminCatalog(){
  if(!isAdmin())return;const root=$("adminCatalog");root.replaceChildren();
  for(const type of ["tests","packages"]){
    const snap=await getDocs(collection(db,type));
    snap.forEach(s=>{
      const x=s.data(),row=document.createElement("div");row.className="admin-row";
      const title=document.createElement("strong");title.textContent=`${type}: ${x.name||"Unnamed"} ${x.active===false?"(Inactive)":""}`;row.append(title);
      const p=document.createElement("p");p.textContent=`Category: ${x.category||"—"} | Sample: ${x.sampleType||"—"} | ${priceText(x)||"Price not set"}`;row.append(p);
      const edit=document.createElement("button");edit.className="btn outline";edit.type="button";edit.textContent="Edit";
      edit.addEventListener("click",()=>{
        const f=$("catalogForm");f.elements.itemId.value=s.id;f.elements.type.value=type;
        f.elements.name.value=x.name||"";f.elements.category.value=x.category||"";
        f.elements.sampleType.value=x.sampleType||"";f.elements.mrp.value=x.mrp??"";
        f.elements.price.value=x.price??"";f.elements.details.value=x.details||"";
        f.elements.active.value=x.active===false?"false":"true";
        $("catalogSave").textContent="Update item";$("catalogForm").scrollIntoView({behavior:"smooth"});
      });row.append(edit);
      const del=document.createElement("button");del.className="btn outline";del.type="button";del.textContent="Delete";
      del.addEventListener("click",async()=>{if(confirm(`Delete ${x.name||"this item"}?`)){await deleteDoc(doc(db,type,s.id));await loadCatalog();await loadAdminCatalog();}});
      row.append(del);root.append(row);
    });
  }
}
function parseActive(v){return !["false","no","0","inactive"].includes(String(v??"true").toLowerCase());}
function normalizeImportRow(r){
  const lower={};Object.entries(r).forEach(([k,v])=>lower[String(k).trim().toLowerCase().replace(/[\s_-]+/g,"")]=v);
  return {
    type:String(lower.type||"tests").trim().toLowerCase(),
    name:String(lower.name||"").trim(),
    category:String(lower.category||"").trim(),
    sampleType:String(lower.sampletype||"").trim(),
    mrp:lower.mrp===""||lower.mrp==null?null:Number(lower.mrp),
    price:lower.price===""||lower.price==null?null:Number(lower.price),
    details:String(lower.details||lower.preparation||"").trim(),
    active:parseActive(lower.active)
  };
}
$("bulkUploadBtn").addEventListener("click",async()=>{
  if(!isAdmin())return;
  const file=$("catalogFile").files[0],status=$("bulkStatus");status.textContent="";
  if(!file){status.textContent="Please choose an Excel or CSV file first.";return;}
  try{
    if(!window.XLSX)throw new Error("Excel reader did not load. Check your internet connection and try again.");
    const bytes=await file.arrayBuffer();
    const workbook=window.XLSX.read(bytes,{type:"array"});
    const first=workbook.SheetNames[0];
    if(!first)throw new Error("The file has no worksheet.");
    const rows=window.XLSX.utils.sheet_to_json(workbook.Sheets[first],{defval:""});
    if(!rows.length)throw new Error("No data rows found.");
    const items=rows.map(normalizeImportRow);
    const invalid=items.filter(x=>!x.name||!["tests","packages"].includes(x.type)||
      (x.mrp!==null&&(!Number.isFinite(x.mrp)||x.mrp<0))||
      (x.price!==null&&(!Number.isFinite(x.price)||x.price<0)));
    if(invalid.length)throw new Error(`${invalid.length} row(s) have missing names, invalid type, or invalid price. No rows were uploaded.`);
    if(items.length>400)throw new Error("Maximum 400 rows per upload. Split the file into smaller batches.");
    let added=0;
    for(let i=0;i<items.length;i+=400){
      const batch=items.slice(i,i+400);
      for(const item of batch){
        const {type,...data}=item;
        await addDoc(collection(db,type),{...data,createdAt:serverTimestamp(),updatedAt:serverTimestamp()});
        added++;
      }
    }
    status.textContent=`Successfully added ${added} catalogue item(s).`;
    $("catalogFile").value="";await loadCatalog();await loadAdminCatalog();
  }catch(err){status.textContent=`Upload failed: ${err.message||"Please check the file."}`;}
});
$("downloadTemplateBtn").addEventListener("click",()=>{
  const csv="type,name,category,sampleType,mrp,price,details,active\n"+
    'tests,Complete Blood Count (CBC),Haematology,EDTA Blood,500,300,Complete blood count,true\n'+
    'packages,Basic Health Check-up,Health Package,,2299,1499,"FBS; CBC; LFT; KFT",true\n';
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="satnam-laboratory-catalog-template.csv";a.click();URL.revokeObjectURL(url);
});

function clearCentreForm(){$("centreForm").reset();$("centreForm").elements.centreId.value="";$("centreForm").elements.state.value="Punjab";}
$("centreCancel").addEventListener("click",clearCentreForm);
$("centreForm").addEventListener("submit",async e=>{
  e.preventDefault();if(!isAdmin())return;
  const o=formObject(e.currentTarget),id=o.centreId;
  const data={labName:o.labName,centreName:o.centreName,state:o.state,district:o.district,city:o.city,pincode:o.pincode,address:o.address,phone:o.phone,certificate:o.certificate,validUntil:o.validUntil,mapsUrl:o.mapsUrl,verified:o.verified==="true",active:o.active==="true",updatedAt:serverTimestamp()};
  try{
    if(id)await updateDoc(doc(db,"nabl_centres",id),data);
    else await addDoc(collection(db,"nabl_centres"),{...data,createdAt:serverTimestamp()});
    clearCentreForm();await loadCentres();await loadAdminCentres();$("adminStatus").textContent="Collection centre saved.";
  }catch(err){$("adminStatus").textContent="Could not save centre. Check Firestore rules.";}
});
async function loadCentres(){
  const root=$("centresList");root.replaceChildren();
  try{
    if(!configured){root.textContent="Directory will appear after Firebase is connected and verified centres are added.";return;}
    const snap=await getDocs(query(collection(db,"nabl_centres"),
      where("verified","==",true),where("active","==",true)));
    centresCache=snap.docs.map(d=>({id:d.id,...d.data()}));
    renderCentres();
  }catch(e){root.textContent="Could not load directory. Check Firestore rules.";}
}
function renderCentres(){
  const q=($("centreSearch").value||"").trim().toLowerCase(),root=$("centresList");root.replaceChildren();
  const list=centresCache.filter(x=>[x.labName,x.centreName,x.city,x.district,x.state,x.pincode,x.address].join(" ").toLowerCase().includes(q));
  if(!list.length){root.textContent="No verified collection centres found for this search.";return;}
  list.forEach(x=>{
    const card=document.createElement("article");card.className="catalog-card";
    const h=document.createElement("h3");h.textContent=x.centreName||x.labName;card.append(h);
    const p=document.createElement("p");p.textContent=`${x.labName} · ${x.city}, ${x.district}, ${x.state} ${x.pincode||""}`;card.append(p);
    const a=document.createElement("p");a.textContent=x.address||"";card.append(a);
    if(x.certificate){const c=document.createElement("p");c.textContent=`NABL reference: ${x.certificate}${x.validUntil?" · Valid until: "+x.validUntil:""}`;card.append(c);}
    const badge=document.createElement("p");badge.textContent="✓ Verified directory entry";badge.className="small-note";card.append(badge);
    if(x.phone){const call=document.createElement("a");call.href=`tel:${encodeURIComponent(x.phone)}`;call.textContent="Call centre";card.append(call);}
    if(x.mapsUrl){const map=document.createElement("a");map.href=x.mapsUrl;map.target="_blank";map.rel="noopener";map.textContent=" · Directions";card.append(map);}
    root.append(card);
  });
}
$("centreSearch").addEventListener("input",renderCentres);
async function loadAdminCentres(){
  if(!isAdmin())return;const root=$("adminCentres");root.replaceChildren();
  try{
    const snap=await getDocs(collection(db,"nabl_centres"));
    snap.forEach(s=>{
      const x=s.data(),row=document.createElement("div");row.className="admin-row";
      const h=document.createElement("strong");h.textContent=`${x.centreName||"Centre"} — ${x.labName||""}`;row.append(h);
      const p=document.createElement("p");p.textContent=`${x.city||""}, ${x.district||""}, ${x.state||""} ${x.pincode||""} · Verified: ${x.verified===true?"Yes":"No"} · Active: ${x.active===true?"Yes":"No"}`;row.append(p);
      const edit=document.createElement("button");edit.className="btn outline";edit.type="button";edit.textContent="Edit";
      edit.addEventListener("click",()=>{
        const f=$("centreForm");f.elements.centreId.value=s.id;
        ["labName","centreName","state","district","city","pincode","address","phone","certificate","validUntil","mapsUrl"].forEach(k=>f.elements[k].value=x[k]||"");
        f.elements.verified.value=x.verified===true?"true":"false";f.elements.active.value=x.active===false?"false":"true";
        f.scrollIntoView({behavior:"smooth"});
      });row.append(edit);
      const del=document.createElement("button");del.className="btn outline";del.type="button";del.textContent="Delete";
      del.addEventListener("click",async()=>{if(confirm("Delete this centre?")){await deleteDoc(doc(db,"nabl_centres",s.id));await loadCentres();await loadAdminCentres();}});
      row.append(del);root.append(row);
    });
  }catch(e){root.textContent="Unable to load centres. Check Firestore rules.";}
}
loadCentres();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
