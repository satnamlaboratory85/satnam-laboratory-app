import { firebaseConfig, ADMIN_UID } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, query, orderBy, limit, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const PHONE = "917626877534";
const configured = firebaseConfig.apiKey !== "PASTE_API_KEY" && firebaseConfig.projectId !== "YOUR_PROJECT_ID";
let db, auth, currentUser = null;
if (configured) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
  onAuthStateChanged(auth, user => {
    currentUser = user;
    const isAdmin = !!user && user.uid === ADMIN_UID && ADMIN_UID !== "PASTE_ADMIN_USER_UID";
    document.getElementById("adminDashboard").classList.toggle("hidden", !isAdmin);
    document.getElementById("logoutBtn").classList.toggle("hidden", !isAdmin);
    if (isAdmin) { loadBookings(); loadAdminCatalog(); }
  });
} else {
  document.getElementById("bookingStatus").textContent = "Online booking setup pending: connect Firebase using README instructions. WhatsApp booking is available now.";
  document.getElementById("adminStatus").textContent = "Admin setup pending: connect Firebase using README instructions.";
}

const translations = {
 en:{welcome:"WELCOME TO",tagline:"Quality laboratory testing with convenient home sample collection.",bookHome:"Book Home Collection",viewTests:"View Tests",tests:"Tests",packages:"Packages",booking:"Booking",location:"Location",explore:"EXPLORE",testsMenu:"Tests Menu",searchTests:"Search tests…",loading:"Loading…",valueCare:"VALUE & CARE",healthPackages:"Health Packages & Panels",convenient:"CONVENIENT & SIMPLE",bookCollection:"Book Home Collection",bookingIntro:"Send a booking request online or continue through WhatsApp.",fullName:"Full name",mobile:"Mobile number",address:"Collection address",selectTests:"Tests / package required",preferredDate:"Preferred date",preferredTime:"Preferred time",notes:"Additional note (optional)",privacy:"Please do not enter reports, diagnoses, payment details or other sensitive medical information in this form.",submitOnline:"Submit Online Booking",sendWhatsApp:"Send via WhatsApp",visitUs:"VISIT US",labLocation:"Laboratory Location",labAddress:"Opposite Office of Nagar Council, Near Government Hospital Chowk, Tanda Urmar, Hoshiarpur, Punjab.",getDirections:"Get Directions ↗",phoneLabel:"Phone / WhatsApp:",hours:"Working hours:",hoursToConfirm:"To be confirmed by laboratory",services:"Services:",servicesText:"Laboratory tests, home sample collection and ECG (confirm availability before booking).",directory:"DIRECTORY",nablDirectory:"NABL Laboratory Directory",nablIntro:"Use the official NABL directory to verify each laboratory, its current accreditation status and accredited test scope. A collection point is not automatically an accredited laboratory.",officialNabl:"Open Official NABL Website ↗",adminAccess:"Laboratory Admin",adminLogin:"Admin Login",logout:"Log out",bookingRequests:"Online booking requests",manageCatalog:"Manage tests & packages",itemType:"Type",itemName:"Name",itemPrice:"Price (₹)",itemDetails:"Details",addItem:"Add item",footerNote:"Information and prices should be confirmed with the laboratory before a visit."},
 pa:{welcome:"ਜੀ ਆਇਆਂ ਨੂੰ",tagline:"ਭਰੋਸੇਯੋਗ ਲੈਬ ਟੈਸਟ ਅਤੇ ਘਰ ਤੋਂ ਸੈਂਪਲ ਕਲੈਕਸ਼ਨ ਦੀ ਸੁਵਿਧਾ।",bookHome:"ਘਰ ਤੋਂ ਸੈਂਪਲ ਬੁੱਕ ਕਰੋ",viewTests:"ਟੈਸਟ ਵੇਖੋ",tests:"ਟੈਸਟ",packages:"ਪੈਕੇਜ",booking:"ਬੁਕਿੰਗ",location:"ਟਿਕਾਣਾ",explore:"ਜਾਣਕਾਰੀ",testsMenu:"ਟੈਸਟ ਸੂਚੀ",searchTests:"ਟੈਸਟ ਖੋਜੋ…",loading:"ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…",valueCare:"ਸਿਹਤ ਅਤੇ ਸਹੂਲਤ",healthPackages:"ਹੈਲਥ ਪੈਕੇਜ ਅਤੇ ਪੈਨਲ",convenient:"ਆਸਾਨ ਸੇਵਾ",bookCollection:"ਘਰ ਤੋਂ ਸੈਂਪਲ ਕਲੈਕਸ਼ਨ ਬੁੱਕ ਕਰੋ",bookingIntro:"ਆਨਲਾਈਨ ਬੁਕਿੰਗ ਭੇਜੋ ਜਾਂ WhatsApp ਰਾਹੀਂ ਸੰਪਰਕ ਕਰੋ।",fullName:"ਪੂਰਾ ਨਾਮ",mobile:"ਮੋਬਾਈਲ ਨੰਬਰ",address:"ਸੈਂਪਲ ਲੈਣ ਦਾ ਪਤਾ",selectTests:"ਲੋੜੀਂਦੇ ਟੈਸਟ / ਪੈਕੇਜ",preferredDate:"ਪਸੰਦੀਦਾ ਮਿਤੀ",preferredTime:"ਪਸੰਦੀਦਾ ਸਮਾਂ",notes:"ਵਾਧੂ ਜਾਣਕਾਰੀ (ਵਿਕਲਪਿਕ)",privacy:"ਇਸ ਫਾਰਮ ਵਿੱਚ ਰਿਪੋਰਟਾਂ, ਬਿਮਾਰੀ ਦੀ ਜਾਣਕਾਰੀ, ਭੁਗਤਾਨ ਵੇਰਵੇ ਜਾਂ ਹੋਰ ਸੰਵੇਦਨਸ਼ੀਲ ਮੈਡੀਕਲ ਜਾਣਕਾਰੀ ਨਾ ਭਰੋ।",submitOnline:"ਆਨਲਾਈਨ ਬੁਕਿੰਗ ਭੇਜੋ",sendWhatsApp:"WhatsApp ਰਾਹੀਂ ਭੇਜੋ",visitUs:"ਸਾਡੇ ਕੋਲ ਆਓ",labLocation:"ਲੈਬ ਦਾ ਪਤਾ",labAddress:"ਦਫਤਰ ਨਗਰ ਕੌਂਸਲ ਦੇ ਸਾਹਮਣੇ, ਸਰਕਾਰੀ ਹਸਪਤਾਲ ਚੌਕ ਨੇੜੇ, ਟਾਂਡਾ ਉੜਮੁੜ, ਹੁਸ਼ਿਆਰਪੁਰ, ਪੰਜਾਬ।",getDirections:"ਰਸਤਾ ਵੇਖੋ ↗",phoneLabel:"ਫੋਨ / WhatsApp:",hours:"ਕੰਮ ਦਾ ਸਮਾਂ:",hoursToConfirm:"ਲੈਬ ਤੋਂ ਪੁਸ਼ਟੀ ਬਾਕੀ",services:"ਸੇਵਾਵਾਂ:",servicesText:"ਲੈਬ ਟੈਸਟ, ਘਰ ਤੋਂ ਸੈਂਪਲ ਕਲੈਕਸ਼ਨ ਅਤੇ ECG (ਬੁਕਿੰਗ ਤੋਂ ਪਹਿਲਾਂ ਉਪਲਬਧਤਾ ਪੁੱਛੋ)।",directory:"ਡਾਇਰੈਕਟਰੀ",nablDirectory:"NABL ਲੈਬ ਡਾਇਰੈਕਟਰੀ",nablIntro:"ਹਰ ਲੈਬ ਦੀ ਮੌਜੂਦਾ ਮਾਨਤਾ ਅਤੇ ਟੈਸਟਾਂ ਦੀ ਸੂਚੀ ਸਰਕਾਰੀ NABL ਡਾਇਰੈਕਟਰੀ ਤੋਂ ਜਾਂਚੋ। ਹਰ ਕਲੈਕਸ਼ਨ ਸੈਂਟਰ ਆਪਣੇ ਆਪ ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਲੈਬ ਨਹੀਂ ਹੁੰਦਾ।",officialNabl:"ਅਧਿਕਾਰਤ NABL ਵੈੱਬਸਾਈਟ ਖੋਲ੍ਹੋ ↗",adminAccess:"ਲੈਬ ਐਡਮਿਨ",adminLogin:"ਐਡਮਿਨ ਲਾਗਇਨ",logout:"ਲਾਗ ਆਉਟ",bookingRequests:"ਆਨਲਾਈਨ ਬੁਕਿੰਗ ਬੇਨਤੀਆਂ",manageCatalog:"ਟੈਸਟ ਅਤੇ ਪੈਕੇਜ ਸੰਭਾਲੋ",itemType:"ਕਿਸਮ",itemName:"ਨਾਮ",itemPrice:"ਕੀਮਤ (₹)",itemDetails:"ਵੇਰਵਾ",addItem:"ਆਈਟਮ ਜੋੜੋ",footerNote:"ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਜਾਣਕਾਰੀ ਅਤੇ ਕੀਮਤਾਂ ਦੀ ਲੈਬ ਤੋਂ ਪੁਸ਼ਟੀ ਕਰੋ।"},
 hi:{welcome:"आपका स्वागत है",tagline:"विश्वसनीय लैब जांच और घर से सैंपल कलेक्शन की सुविधा।",bookHome:"होम कलेक्शन बुक करें",viewTests:"टेस्ट देखें",tests:"टेस्ट",packages:"पैकेज",booking:"बुकिंग",location:"लोकेशन",explore:"जानकारी",testsMenu:"टेस्ट सूची",searchTests:"टेस्ट खोजें…",loading:"लोड हो रहा है…",valueCare:"स्वास्थ्य और सुविधा",healthPackages:"हेल्थ पैकेज और पैनल",convenient:"आसान सुविधा",bookCollection:"होम सैंपल कलेक्शन बुक करें",bookingIntro:"ऑनलाइन बुकिंग भेजें या WhatsApp से संपर्क करें।",fullName:"पूरा नाम",mobile:"मोबाइल नंबर",address:"सैंपल लेने का पता",selectTests:"आवश्यक टेस्ट / पैकेज",preferredDate:"पसंदीदा तारीख",preferredTime:"पसंदीदा समय",notes:"अतिरिक्त जानकारी (वैकल्पिक)",privacy:"इस फॉर्म में रिपोर्ट, बीमारी की जानकारी, भुगतान विवरण या अन्य संवेदनशील मेडिकल जानकारी न भरें।",submitOnline:"ऑनलाइन बुकिंग भेजें",sendWhatsApp:"WhatsApp से भेजें",visitUs:"हमसे मिलें",labLocation:"लैब का पता",labAddress:"नगर काउंसिल कार्यालय के सामने, सरकारी अस्पताल चौक के पास, टांडा उर्मुर, होशियारपुर, पंजाब।",getDirections:"रास्ता देखें ↗",phoneLabel:"फोन / WhatsApp:",hours:"कार्य समय:",hoursToConfirm:"लैब से पुष्टि बाकी",services:"सेवाएं:",servicesText:"लैब टेस्ट, होम सैंपल कलेक्शन और ECG (बुकिंग से पहले उपलब्धता पूछें)।",directory:"डायरेक्टरी",nablDirectory:"NABL लैब डायरेक्टरी",nablIntro:"हर लैब की वर्तमान मान्यता और मान्यता प्राप्त टेस्ट का दायरा आधिकारिक NABL डायरेक्टरी से जांचें। हर कलेक्शन सेंटर अपने आप मान्यता प्राप्त लैब नहीं होता।",officialNabl:"आधिकारिक NABL वेबसाइट खोलें ↗",adminAccess:"लैब एडमिन",adminLogin:"एडमिन लॉगिन",logout:"लॉग आउट",bookingRequests:"ऑनलाइन बुकिंग अनुरोध",manageCatalog:"टेस्ट और पैकेज प्रबंधित करें",itemType:"प्रकार",itemName:"नाम",itemPrice:"कीमत (₹)",itemDetails:"विवरण",addItem:"आइटम जोड़ें",footerNote:"आने से पहले जानकारी और कीमतों की लैब से पुष्टि करें।"}
};
let lang = "en";
function applyLanguage() {
  lang = document.getElementById("language").value;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { const key=el.dataset.i18n; if(translations[lang][key]) el.textContent=translations[lang][key]; });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { const key=el.dataset.i18nPlaceholder; if(translations[lang][key]) el.placeholder=translations[lang][key]; });
}
document.getElementById("language").addEventListener("change",applyLanguage);

const sampleTests = [
 ["Complete Blood Count (CBC)","Haematology",""],
 ["Blood Glucose","Diabetes",""],
 ["Thyroid Profile","Hormones",""],
 ["Liver Function Test (LFT)","Biochemistry",""],
 ["Kidney Function Test (KFT)","Biochemistry",""],
 ["Lipid Profile","Biochemistry",""],
 ["Urine Routine Examination","Clinical Pathology",""]
];
const samplePackages = [
 ["Basic Health Check-up","Example package — confirm included parameters and price with the laboratory.",""],
 ["Diabetes Screening","Example package — confirm included parameters and price with the laboratory.",""]
];
let testsCache=[], packagesCache=[];
function card(item, type) {
 const div=document.createElement("article"); div.className="catalog-card";
 const h=document.createElement("h3"); h.textContent=item.name; div.append(h);
 const p=document.createElement("p"); p.textContent=item.details || (type==="tests"?"Category: "+(item.category||"General"):""); div.append(p);
 if(item.price!==undefined && item.price!==""){const price=document.createElement("div");price.className="price";price.textContent="₹"+item.price;div.append(price);}
 return div;
}
async function loadCatalog() {
 try {
  if(configured){const [ts,ps]=await Promise.all([getDocs(collection(db,"tests")),getDocs(collection(db,"packages"))]);testsCache=ts.docs.map(d=>({id:d.id,...d.data()}));packagesCache=ps.docs.map(d=>({id:d.id,...d.data()}));}
  else {testsCache=sampleTests.map(x=>({name:x[0],category:x[1],details:"Price to be confirmed"}));packagesCache=samplePackages.map(x=>({name:x[0],details:x[1]}));}
  renderCatalog();
 } catch(e){document.getElementById("testsList").textContent="Could not load catalogue. Please try again later.";document.getElementById("packagesList").textContent="Could not load packages.";}
}
function renderCatalog(){
 const term=(document.getElementById("testSearch").value||"").toLowerCase();
 const tl=document.getElementById("testsList");tl.replaceChildren();
 testsCache.filter(x=>(x.name+" "+(x.details||"")+" "+(x.category||"")).toLowerCase().includes(term)).forEach(x=>tl.append(card(x,"tests")));
 if(!tl.children.length)tl.textContent="No matching tests found.";
 const pl=document.getElementById("packagesList");pl.replaceChildren();packagesCache.forEach(x=>pl.append(card(x,"packages")));
}
document.getElementById("testSearch").addEventListener("input",renderCatalog);
loadCatalog();

function bookingData(form){const d=new FormData(form);return {name:String(d.get("name")).trim(),phone:String(d.get("phone")).trim(),address:String(d.get("address")).trim(),selection:String(d.get("selection")).trim(),date:String(d.get("date")),time:String(d.get("time")),notes:String(d.get("notes")||"").trim()};}
function validBooking(b){return b.name.length>=2 && /^[+0-9 ()-]{8,15}$/.test(b.phone) && b.address.length>=5 && b.selection.length>=2 && b.date && b.time;}
function whatsappText(b){return `SATNAM LABORATORY — Home Collection Request\nName: ${b.name}\nMobile: ${b.phone}\nAddress: ${b.address}\nTests/Package: ${b.selection}\nPreferred date: ${b.date}\nPreferred time: ${b.time}\nNote: ${b.notes||"None"}\nPlease confirm availability and charges.`;}
document.getElementById("whatsappSubmit").addEventListener("click",()=>{
 const form=document.getElementById("bookingForm");if(!form.reportValidity())return;const b=bookingData(form);if(!validBooking(b)){document.getElementById("bookingStatus").textContent="Please check the details and mobile number.";return;}
 window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(whatsappText(b))}`,"_blank","noopener");
});
document.getElementById("bookingForm").addEventListener("submit",async e=>{
 e.preventDefault();const b=bookingData(e.currentTarget);const status=document.getElementById("bookingStatus");
 if(!validBooking(b)){status.textContent="Please check the details and mobile number.";return;}
 if(!configured){status.textContent="Online booking is not connected yet. Please use WhatsApp booking until Firebase setup is complete.";return;}
 try{await addDoc(collection(db,"bookings"),{...b,status:"new",createdAt:serverTimestamp()});status.textContent="Booking request submitted. The laboratory will contact you to confirm.";e.currentTarget.reset();}
 catch(err){status.textContent="Could not submit. Please try WhatsApp booking or call the laboratory.";}
});

document.getElementById("loginForm").addEventListener("submit",async e=>{
 e.preventDefault();const f=new FormData(e.currentTarget);const status=document.getElementById("adminStatus");
 if(!configured){status.textContent="Firebase is not configured. Follow README first.";return;}
 try{await signInWithEmailAndPassword(auth,String(f.get("email")),String(f.get("password")));status.textContent="Signed in."; }
 catch(err){status.textContent="Login failed. Check credentials and Firebase Authentication setup.";}
});
document.getElementById("logoutBtn").addEventListener("click",()=>signOut(auth));
async function loadBookings(){
 if(!currentUser || currentUser.uid!==ADMIN_UID)return;
 const root=document.getElementById("adminBookings");root.replaceChildren();
 try{const snap=await getDocs(query(collection(db,"bookings"),orderBy("createdAt","desc"),limit(100)));
 if(snap.empty){root.textContent="No booking requests yet.";return;}
 snap.forEach(s=>{const b=s.data(),row=document.createElement("div");row.className="admin-row";
 const strong=document.createElement("strong");strong.textContent=`${b.name} · ${b.phone}`;row.append(strong);
 const p=document.createElement("p");p.textContent=`${b.date||""} ${b.time||""} | ${b.selection||""} | ${b.address||""} | ${b.notes||""}`;row.append(p);
 const a=document.createElement("a");a.href=`tel:${b.phone}`;a.textContent="Call customer";row.append(a);root.append(row);});
 }catch(e){root.textContent="Unable to load booking requests.";}
}
document.getElementById("catalogForm").addEventListener("submit",async e=>{
 e.preventDefault();if(!currentUser||currentUser.uid!==ADMIN_UID)return;
 const f=new FormData(e.currentTarget),type=String(f.get("type"));
 try{await addDoc(collection(db,type),{name:String(f.get("name")).trim(),price:Number(f.get("price")),details:String(f.get("details")||"").trim(),createdAt:serverTimestamp()});e.currentTarget.reset();await loadCatalog();await loadAdminCatalog();}
 catch(err){document.getElementById("adminStatus").textContent="Could not save item. Check Firestore rules.";}
});
async function loadAdminCatalog(){
 if(!currentUser||currentUser.uid!==ADMIN_UID)return;
 const root=document.getElementById("adminCatalog");root.replaceChildren();
 for(const type of ["tests","packages"]){const snap=await getDocs(collection(db,type));snap.forEach(s=>{
  const row=document.createElement("div");row.className="admin-row";row.textContent=`${type}: ${s.data().name} — ₹${s.data().price??"not set"} `;
  const btn=document.createElement("button");btn.className="btn outline";btn.type="button";btn.textContent="Delete";
  btn.addEventListener("click",async()=>{if(confirm("Delete this catalogue item?")){await deleteDoc(doc(db,type,s.id));await loadCatalog();await loadAdminCatalog();}});
  row.append(btn);root.append(row);
 });}
}
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
