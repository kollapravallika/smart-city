const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data.json");
const UPLOAD_DIR = path.join(__dirname, "uploads");

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({
    users: [], complaints: [], feedback: [], notifications: [], complaintNumber: 1
  }, null, 2));
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Serve ONLY the three front-end files (previously the whole project folder, including data.json, was public).
app.get("/", (_, res) => res.sendFile(path.join(__dirname, "index.html")));
["index.html", "style.css", "script.js"].forEach(f => app.get("/" + f, (_, res) => res.sendFile(path.join(__dirname, f))));
app.use("/uploads", express.static(UPLOAD_DIR));

const readData = () => JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
const saveData = d => fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2));
const now = () => new Date().toISOString();
const hash = s => crypto.createHash("sha256").update(String(s)).digest("hex");

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, UPLOAD_DIR),
  filename: (_, file, cb) => cb(null, Date.now() + "-" + crypto.randomBytes(5).toString("hex") + path.extname(file.originalname))
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_, file, cb) => {
    const ok = ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype);
    cb(ok ? null : new Error("Only JPG, PNG and WebP images are allowed."), ok);
  }
});

const rules = [
  { category:"Roads & Potholes", department:"Roads Department", words:["road","pothole","broken road","road damage","రోడ్డు","గుంత","सड़क","गड्ढा"] },
  { category:"Water Supply", department:"Water Supply Department", words:["water","water supply","water leakage","tap","నీరు","నీటి","पानी","जल"] },
  { category:"Electricity", department:"Electricity Department", words:["electricity","power cut","electric wire","current","విద్యుత్","కరెంట్","बिजली"] },
  { category:"Waste Management", department:"Waste Management Department", words:["garbage","waste","dustbin","trash","చెత్త","कचरा"] },
  { category:"Drainage", department:"Drainage Department", words:["drain","drainage","sewage","కాలువ","మురుగు","नाली"] },
  { category:"Streetlights", department:"Streetlight Department", words:["streetlight","street light","lamp","light not working","వీధి దీపం","स्ट्रीट लाइट"] },
  { category:"Sanitation", department:"Sanitation Department", words:["sanitation","toilet","dirty","hygiene","పరిశుభ్రత","स्वच्छता"] }
];

function classify(text="") {
  const input = text.toLowerCase();
  let best = { category:"Other Civic Issue", department:"Municipal Administration", confidence:.35 };
  let high = 0;
  for (const rule of rules) {
    let score = 0;
    for (const word of rule.words) if (input.includes(word.toLowerCase())) score += word.length > 6 ? 2 : 1;
    if (score > high) {
      high = score;
      best = { category:rule.category, department:rule.department, confidence:Math.min(.55 + score*.08, .98) };
    }
  }
  return best;
}

// Demo project administrator account. For real deployment, use environment secrets and a database.
const ADMIN_EMAIL = "pravallika@gmail.com";
const ADMIN_PASSWORD = "kolla";
const adminSessions = new Set();
const userSessions = new Map();
let data = readData();
// Remove the previous demo administrator so only the requested account has admin role.
data.users = data.users.filter(u => !(u.role === "admin" && u.email.toLowerCase() !== ADMIN_EMAIL));
let adminUser = data.users.find(u => u.email.toLowerCase() === ADMIN_EMAIL);
if (!adminUser) {
  data.users.push({ id:"admin-pravallika", name:"Pravallika (Administrator)", email:ADMIN_EMAIL,
    phone:"", password:hash(ADMIN_PASSWORD), role:"admin", createdAt:now() });
} else {
  adminUser.role = "admin";
  adminUser.password = hash(ADMIN_PASSWORD);
}
saveData(data);

function requireSession(req, res, next) {
  const token = req.get("x-session-token");
  const session = token && userSessions.get(token);
  if (!session) return res.status(401).json({ message:"Please login again to continue." });
  req.session = session;
  next();
}
function requireCitizen(req, res, next) {
  requireSession(req, res, () => {
    if (req.session.role !== "citizen") {
      return res.status(403).json({ message: "Citizen account required." });
    }
    // Do not trust a client-supplied userId. The authenticated session is the source of truth.
    next();
  });
}
function requireOwnUser(req, res, next) {
  requireSession(req, res, () => {
    const requestedId = req.params.userId || req.params.id;
    if (req.session.role !== "citizen" || requestedId !== req.session.id)
      return res.status(403).json({ message:"You can only access your own citizen records." });
    next();
  });
}
function requireAdmin(req, res, next) {
  const token = req.get("x-admin-token");
  const session = token && userSessions.get(token);
  if (!session || session.role !== "admin" || !adminSessions.has(token))
    return res.status(403).json({ message:"Administrator login required." });
  req.session = session;
  next();
}

app.post("/api/signup", (req,res) => {
  const {name,email,phone,password} = req.body;
  if (!name || !email || !password) return res.status(400).json({message:"Name, email and password are required."});
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) return res.status(400).json({message:"Please enter a valid email address."});
  if (String(password).length < 4) return res.status(400).json({message:"Password must be at least 4 characters."});
  const d=readData();
  if (String(email).toLowerCase() === ADMIN_EMAIL) return res.status(403).json({message:"This email is reserved for the administrator login."});
  if (d.users.some(u=>u.email.toLowerCase()===email.toLowerCase())) return res.status(409).json({message:"Email already registered."});
  const user={id:crypto.randomUUID(),name,email:email.toLowerCase(),phone:phone||"",password:hash(password),role:"citizen",createdAt:now()};
  d.users.push(user); saveData(d);
  res.json({message:"Registration successful.",user:{id:user.id,name:user.name,email:user.email,phone:user.phone,role:user.role}});
});

app.post("/api/login",(req,res)=>{
  const {email,password}=req.body; const d=readData();
  const normalizedEmail=String(email||"").trim().toLowerCase();
  // The admin account only accepts the exact requested email/password pair.
  if (normalizedEmail === ADMIN_EMAIL && String(password) !== ADMIN_PASSWORD)
    return res.status(401).json({message:"Invalid administrator email or password."});
  const user=d.users.find(u=>u.email.toLowerCase()===normalizedEmail && u.password===hash(password));
  if(!user) return res.status(401).json({message:"Invalid email or password."});
  const safeUser={id:user.id,name:user.name,email:user.email,phone:user.phone,role:user.role};
  const token=crypto.randomBytes(32).toString("hex");
  userSessions.set(token, {id:user.id, role:user.role});
  safeUser.sessionToken=token;
  if(user.role === "admin") { adminSessions.add(token); safeUser.adminToken=token; }
  res.json({message:"Login successful.",user:safeUser});
});

app.post("/api/classify",(req,res)=>res.json(classify(req.body.text||"")));

// Multer must parse multipart/form-data before middleware reads req.body.
app.post("/api/complaints", requireCitizen, upload.single("image"), (req,res)=>{
  // Multer parses multipart fields; guard against a missing body and derive identity from session.
  const body = req.body || {};
  if(!String(body.description||"").trim()){
    if(req.file) fs.unlink(req.file.path,()=>{});
    return res.status(400).json({message:"Write your complaint first."});
  }
  const d=readData();
  const user=d.users.find(u=>u.id===req.session.id);
  if(!user) return res.status(401).json({message:"Please login first."});
  const ai=classify(body.description||"");
  const n=d.complaintNumber++;
  const id="SC-"+new Date().getFullYear()+"-"+String(n).padStart(6,"0");
  const complaint={
    id,userId:user.id,citizenName:user.name,citizenEmail:user.email,citizenPhone:user.phone,
    originalText:body.originalText||body.description||"",
    displayText:body.description||"",
    language:body.language||"en",
    category:body.category||ai.category,department:body.department||ai.department,
    confidence:Number(body.confidence||ai.confidence),priority:body.priority||"Medium",
    locationText:body.locationText||"",latitude:body.latitude||null,longitude:body.longitude||null,
    image:req.file?"/uploads/"+req.file.filename:null,resolutionImage:null,status:"Registered",adminRemarks:"",
    submittedAt:now(),updatedAt:now(),
    timeline:[{status:"Registered",remark:"Complaint submitted by citizen.",at:now()}]
  };
  d.complaints.unshift(complaint);
  d.notifications.unshift({id:crypto.randomUUID(),userId:user.id,complaintId:id,title:"Complaint Registered",message:`Your complaint ${id} has been registered.`,read:false,createdAt:now()});
  saveData(d); res.json({message:"Complaint submitted successfully.",complaint});
});

app.get("/api/complaints/:userId",requireOwnUser,(req,res)=>{
  const d=readData(); res.json(d.complaints.filter(c=>c.userId===req.params.userId));
});

// Single-complaint details are restricted to the administrator console.
app.get("/api/complaint/:id",requireAdmin,(req,res)=>{
  const d=readData(); const c=d.complaints.find(x=>x.id===req.params.id);
  if(!c) return res.status(404).json({message:"Complaint not found."});
  res.json(c);
});

app.get("/api/profile/:id",requireOwnUser,(req,res)=>{
  const d=readData(); const u=d.users.find(x=>x.id===req.params.id);
  if(!u) return res.status(404).json({message:"User not found."});
  const cs=d.complaints.filter(c=>c.userId===u.id);
  res.json({user:{id:u.id,name:u.name,email:u.email,phone:u.phone,role:u.role},complaintCount:cs.length,resolvedCount:cs.filter(c=>c.status==="Resolved").length});
});

app.get("/api/notifications/:userId",requireOwnUser,(req,res)=>{
  const d=readData(); res.json(d.notifications.filter(n=>n.userId===req.params.userId));
});

app.patch("/api/notifications/:id/read",requireSession,(req,res)=>{
  const d=readData(); const n=d.notifications.find(x=>x.id===req.params.id);
  if(!n) return res.status(404).json({message:"Notification not found."});
  if(req.session.role !== "citizen" || n.userId !== req.session.id) return res.status(403).json({message:"You can only update your own notifications."});
  n.read=true; saveData(d); res.json(n);
});

app.get("/api/admin/complaints",requireAdmin,(_,res)=>res.json(readData().complaints));

app.patch("/api/admin/complaints/:id",requireAdmin,upload.single("resolutionPhoto"),(req,res)=>{
  const d=readData(); const c=d.complaints.find(x=>x.id===req.params.id);
  if(!c) return res.status(404).json({message:"Complaint not found."});
  const old=c.status;
  // Uploading an explicitly labelled after-repair photo confirms the repair is complete.
  // Resolve the complaint on the server even if the form still carried an old status.
  const requestedStatus = req.file ? "Resolved" : (req.body.status || c.status);
  if(requestedStatus === "Resolved" && !req.file && !c.resolutionImage)
    return res.status(400).json({message:"Upload an after-repair photo before marking this complaint Resolved."});
  if(req.file) c.resolutionImage="/uploads/"+req.file.filename;
  c.status=requestedStatus;
  c.department=req.body.department||c.department;
  c.priority=req.body.priority||c.priority;
  c.adminRemarks=req.body.adminRemarks||"";
  c.updatedAt=now();
  if(old!==c.status || c.adminRemarks){
    const resolutionNote = c.status === "Resolved" ? " Repair completed; after-repair photo uploaded." : "";
    c.timeline.push({status:c.status,remark:(c.adminRemarks||`Status changed to ${c.status}.`)+resolutionNote,at:now(),photo:c.status === "Resolved" ? c.resolutionImage : null});
    d.notifications.unshift({
      id:crypto.randomUUID(),userId:c.userId,complaintId:c.id,title:"Complaint Updated",
      message:`${c.id} is now ${c.status}.${c.adminRemarks ? " Admin: "+c.adminRemarks : ""}`,
      read:false,createdAt:now()
    });
  }
  if(old!=="Resolved" && c.status==="Resolved"){
    d.notifications.unshift({id:crypto.randomUUID(),userId:c.userId,complaintId:c.id,title:"Complaint Resolved",
      message:`Your complaint ${c.id} has been resolved. Please rate the repair.`,read:false,createdAt:now()});
  }
  saveData(d); res.json({message:"Complaint updated successfully.",complaint:c});
});

const REVIEW_TAGS=["fixed","quick","quality","clean","polite","slow","notfixed","poor","messy","noresp"];
// requireCitizen runs first (it only needs the session header) so unauthenticated uploads are never written to disk.
app.post("/api/feedback",requireCitizen,upload.single("reviewPhoto"),(req,res)=>{
  const drop=()=>{ if(req.file) fs.unlink(req.file.path,()=>{}); };
  const {userId,complaintId,rating,comment,fixed,tags}=req.body||{}; const d=readData();
  if(userId !== req.session.id){drop();return res.status(403).json({message:"You can only submit feedback for your own account."});}
  const c=d.complaints.find(x=>x.id===complaintId&&x.userId===userId);
  if(!c){drop();return res.status(404).json({message:"Complaint not found."});}
  if(c.status!=="Resolved"){drop();return res.status(400).json({message:"Feedback is available after resolution."});}
  if(d.feedback.some(f=>f.complaintId===complaintId)){drop();return res.status(409).json({message:"Feedback already submitted."});}
  const stars=Number(rating);
  if(!Number.isInteger(stars)||stars<1||stars>5){drop();return res.status(400).json({message:"Please select a rating between 1 and 5."});}
  let tagList=[]; try{tagList=JSON.parse(tags||"[]")}catch(e){}
  tagList=Array.isArray(tagList)?[...new Set(tagList.filter(x=>REVIEW_TAGS.includes(x)))].slice(0,6):[];
  const f={id:crypto.randomUUID(),userId,complaintId,rating:stars,comment:String(comment||"").slice(0,500),
    fixed:["yes","partial","no"].includes(fixed)?fixed:"",tags:tagList,
    reviewImage:req.file?"/uploads/"+req.file.filename:null,createdAt:now()};
  d.feedback.unshift(f); saveData(d); res.json({message:"Thank you for your feedback.",feedback:f});
});

app.get("/api/admin/feedback",requireAdmin,(_,res)=>{
  const d=readData();
  res.json(d.feedback.map(f=>({...f,citizenName:(d.users.find(u=>u.id===f.userId)||{}).name||""})));
});
app.get("/api/feedback/:userId",requireOwnUser,(req,res)=>{
  const d=readData(); res.json(d.feedback.filter(f=>f.userId===req.params.userId));
});

app.use((err,req,res,next)=>{
  if(err instanceof multer.MulterError || err) return res.status(400).json({message:err.message});
  next();
});

app.listen(PORT,()=>console.log(`Smart City Platform: http://localhost:${PORT}`));
