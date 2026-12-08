let currentUser=JSON.parse(localStorage.getItem("smartCityUser")||"null");
let currentLanguage=localStorage.getItem("smartCityLanguage")||"en";
let aiResult=null, latitude=null, longitude=null, selectedRating=0;

const T={
en:{heroTitle:"Report. Track. Resolve.",heroText:"Describe any civic problem and receive AI-based category, department and submission guidance.",reportBtn:"Report a Problem",aiGuidance:"AI Guidance",aiGuidanceText:"Understand where your complaint belongs before submitting.",locationEvidence:"Location & Evidence",locationEvidenceText:"Use GPS and upload an image to provide useful evidence.",liveTracking:"Live Tracking",liveTrackingText:"Follow department action, remarks and resolution timeline.",assistantTitle:"Citizen Assistant",complaintTitle:"Register a Complaint",complaintSub:"Write first, change language anytime, get AI guidance, then submit.",problemLabel:"Describe your problem",aiButton:"Get AI Guidance",translateButton:"Update Language",detailsTitle:"Complaint Details",categoryLabel:"Category",departmentLabel:"Department",priorityLabel:"Priority",locationLabel:"Location / Area",gpsButton:"Use My GPS Location",evidenceTitle:"Evidence",imageLabel:"Upload a problem image",beforeSubmit:"Before You Submit",guide1:"Clearly describe what happened.",guide2:"Add area or GPS location.",guide3:"Upload a clear image when possible.",guide4:"Review the AI category and department.",guide5:"You can change language after writing.",submitButton:"Submit Complaint",trackingTitle:"Complaint Tracking",trackingSub:"See status, department, remarks and complete timeline.",profileTitle:"My Profile"},
te:{heroTitle:"ఫిర్యాదు చేయండి. ట్రాక్ చేయండి. పరిష్కరించండి.",heroText:"మీ పౌర సమస్యను వివరించండి. AI వర్గం, శాఖ మరియు సమర్పణ మార్గదర్శకత్వాన్ని అందిస్తుంది.",reportBtn:"సమస్యను నివేదించండి",aiGuidance:"AI మార్గదర్శకత్వం",aiGuidanceText:"సమర్పించే ముందు మీ ఫిర్యాదు ఏ శాఖకు చెందుతుందో తెలుసుకోండి.",locationEvidence:"స్థానం & ఆధారం",locationEvidenceText:"GPS మరియు చిత్రాన్ని ఉపయోగించి సమస్యకు ఆధారం ఇవ్వండి.",liveTracking:"లైవ్ ట్రాకింగ్",liveTrackingText:"శాఖ చర్య, వ్యాఖ్యలు మరియు పరిష్కార టైమ్‌లైన్‌ను చూడండి.",assistantTitle:"పౌర సహాయకుడు",complaintTitle:"ఫిర్యాదు నమోదు",complaintSub:"ముందుగా రాయండి, భాషను ఎప్పుడైనా మార్చండి, AI మార్గదర్శకత్వం పొందండి, తర్వాత సమర్పించండి.",problemLabel:"మీ సమస్యను వివరించండి",aiButton:"AI మార్గదర్శకత్వం పొందండి",translateButton:"భాషను నవీకరించండి",detailsTitle:"ఫిర్యాదు వివరాలు",categoryLabel:"వర్గం",departmentLabel:"శాఖ",priorityLabel:"ప్రాధాన్యత",locationLabel:"స్థానం / ప్రాంతం",gpsButton:"నా GPS స్థానం ఉపయోగించండి",evidenceTitle:"ఆధారం",imageLabel:"సమస్య చిత్రాన్ని అప్‌లోడ్ చేయండి",beforeSubmit:"సమర్పించే ముందు",guide1:"ఏం జరిగిందో స్పష్టంగా వివరించండి.",guide2:"ప్రాంతం లేదా GPS స్థానం జోడించండి.",guide3:"సాధ్యమైనప్పుడు స్పష్టమైన చిత్రాన్ని అప్‌లోడ్ చేయండి.",guide4:"AI వర్గం మరియు శాఖను తనిఖీ చేయండి.",guide5:"రాసిన తర్వాత కూడా భాషను మార్చవచ్చు.",submitButton:"ఫిర్యాదు సమర్పించండి",trackingTitle:"ఫిర్యాదు ట్రాకింగ్",trackingSub:"స్థితి, శాఖ, వ్యాఖ్యలు మరియు పూర్తి టైమ్‌లైన్ చూడండి.",profileTitle:"నా ప్రొఫైల్"},
hi:{heroTitle:"रिपोर्ट करें। ट्रैक करें। समाधान पाएं।",heroText:"अपनी नागरिक समस्या बताएं और AI से श्रेणी, विभाग और जमा करने का मार्गदर्शन प्राप्त करें।",reportBtn:"समस्या रिपोर्ट करें",aiGuidance:"AI मार्गदर्शन",aiGuidanceText:"जमा करने से पहले जानें कि आपकी शिकायत किस विभाग से संबंधित है।",locationEvidence:"स्थान और प्रमाण",locationEvidenceText:"GPS और फोटो के माध्यम से उपयोगी प्रमाण दें।",liveTracking:"लाइव ट्रैकिंग",liveTrackingText:"विभाग की कार्रवाई, टिप्पणियां और समाधान टाइमलाइन देखें।",assistantTitle:"नागरिक सहायक",complaintTitle:"शिकायत दर्ज करें",complaintSub:"पहले लिखें, कभी भी भाषा बदलें, AI मार्गदर्शन लें और फिर जमा करें।",problemLabel:"अपनी समस्या बताएं",aiButton:"AI मार्गदर्शन लें",translateButton:"भाषा अपडेट करें",detailsTitle:"शिकायत विवरण",categoryLabel:"श्रेणी",departmentLabel:"विभाग",priorityLabel:"प्राथमिकता",locationLabel:"स्थान / क्षेत्र",gpsButton:"मेरा GPS स्थान उपयोग करें",evidenceTitle:"प्रमाण",imageLabel:"समस्या की फोटो अपलोड करें",beforeSubmit:"जमा करने से पहले",guide1:"घटना को स्पष्ट रूप से बताएं।",guide2:"क्षेत्र या GPS स्थान जोड़ें।",guide3:"संभव हो तो स्पष्ट फोटो अपलोड करें।",guide4:"AI श्रेणी और विभाग जांचें।",guide5:"लिखने के बाद भी भाषा बदल सकते हैं।",submitButton:"शिकायत जमा करें",trackingTitle:"शिकायत ट्रैकिंग",trackingSub:"स्थिति, विभाग, टिप्पणियां और पूरी टाइमलाइन देखें।",profileTitle:"मेरी प्रोफाइल"}
};

/* ================= EXTENDED TRANSLATIONS (whole website) ================= */
const X={
en:{tagline:"AI-Enabled Citizen Grievance & Urban Governance",tabLogin:"Login",tabSignup:"Create Account",lblEmail:"Email",lblPassword:"Password",lblName:"Full Name",lblPhone:"Phone",phEmail:"Enter email",phPassword:"Enter password",phName:"Your name",phPhone:"Phone number",phNewPassword:"Create password",btnLogin:"Login",btnSignup:"Create Account",adminLogin:"Administrator Login",
navHome:"Home",navComplaint:"Complaint",navTracking:"Tracking",navProfile:"Profile",navFeedback:"Feedback",navAdmin:"Admin",logout:"Logout",notifTitle:"Notifications",
eyebrowHome:"SMART CITY • CITIZEN FIRST",eyebrowAssistant:"AI ASSISTANT",online:"Online",botGreeting:"👋 Tell me your civic problem. I can suggest a category and department.",chatPh:"Example: water is leaking near my street",send:"Send",
eyebrowService:"CITIZEN SERVICE",descPh:"Example: There is a large pothole near the college...",locPh:"Area or landmark",gpsNone:"GPS not selected",eyebrowMy:"MY SERVICES",eyebrowAccount:"ACCOUNT",eyebrowVoice:"CITIZEN VOICE",
fbPageTitle:"Complaint Feedback",fbPageSub:"Rate the repair after the administrator marks your complaint as resolved.",
eyebrowAdmin:"SECURE GOVERNANCE CONSOLE",adminTitle:"Admin Complaint Management",adminSub:"Review citizen reports, assign departments, add remarks, and upload after-repair evidence before resolving complaints.",queueTitle:"Complaint Queue",refresh:"↻ Refresh Queue",adminFbTitle:"Citizen Feedback",adminFbSub:"Ratings and comments after resolution.",
"v:Low":"Low","v:Medium":"Medium","v:High":"High","v:Emergency":"Emergency",
noComplaints:"No complaints yet.",noComplaintsSub:"Your submitted complaints will appear here.",latestRemark:"Latest Admin Remark",timelineTitle:"Progress Timeline",noGps:"GPS location not provided",afterPhoto:"After-repair photo",confidence:"Confidence",aiTitle:"AI Guidance",phoneNone:"Phone not provided",totalComplaints:"Total complaints",statTotal:"Total",citizenLbl:"Citizen",aiConf:"AI confidence",submitted:"Submitted",viewCitizenPhoto:"View citizen problem photo",viewAfterPhoto:"View after-repair photo",statusLbl:"Status",afterPhotoLbl:"After-repair photo",requiredNote:"(required when status is Resolved)",remarkLbl:"Admin Remark",remarkPh:"Describe the action taken and repair completed...",saveUpdate:"✓ Save Update & Notify Citizen",noQueue:"No complaints in queue.",markRead:"Mark read",noNotif:"No notifications.",locationWord:"Location",
tLoginOk:"Login successful",tReserved:"This email is reserved for the administrator.",tWrite:"Write your complaint first.",tAiDone:"AI guidance generated.",tNoGps:"GPS is not supported.",tGpsOk:"GPS location captured.",tGpsDenied:"Location permission was denied.",tLangChanged:"Language changed",tRegistered:"Complaint {id} registered.",tPhotoSel:"After-repair photo selected. Status set to Resolved. Click Save Update & Notify Citizen.",tNeedPhoto:"Upload an after-repair photo before marking this complaint Resolved.",tAdminReq:"Administrator login required.",tDenied:"Admin access denied.",tPickRating:"Please select a rating.",tLoginFirst:"Please login first.",tBigFile:"Image is too large (maximum 5 MB).",
noResolved:"No completed complaints yet",noResolvedSub:"The feedback form becomes available after the administrator marks a complaint Resolved and uploads the after-repair photo.",viewTracking:"View Tracking",afterEvidence:"After-repair evidence",loginAgain:"Please login again to view feedback.",
rateBtn:"⭐ Rate this resolution",rateTitle:"Rate your experience",rateSub:"How was the repair of your complaint?",r1:"Very Bad",r2:"Bad",r3:"Okay",r4:"Good",r5:"Excellent",fixedQ:"Was your problem fixed?",fx_yes:"Yes, fully",fx_partial:"Partially",fx_no:"No",tagsPos:"What went well?",tagsNeg:"What went wrong?",tagsMix:"Tell us more",tag_fixed:"Problem fixed completely",tag_quick:"Quick action",tag_quality:"Good quality work",tag_clean:"Area left clean",tag_polite:"Polite staff",tag_slow:"Took too long",tag_notfixed:"Not fully fixed",tag_poor:"Poor quality work",tag_messy:"Area left messy",tag_noresp:"No response",reviewLbl:"Write a review (optional)",reviewPh:"Was the issue fixed? Share your experience...",addPhoto:"📷 Add a photo (optional)",submitReview:"Submit Review",later:"Maybe later",yourReview:"Your review",noComment:"No comment added.",avgRating:"Average rating",reviewsWord:"reviews",problemFixed:"Problem fixed",noFeedback:"No feedback submitted yet.",resolvedBanner:"Your complaint is resolved! Please rate the repair.",
n_reg:"Your complaint {id} has been registered.",n_res:"Your complaint {id} has been resolved. Please rate the repair.",n_now:"{id} is now {st}.",n_admin:" Admin: ",tl_submitted:"Complaint submitted by citizen.",tl_changed:"Status changed to {st}.",tl_repair:"Repair completed; after-repair photo uploaded.",nt_reg:"Complaint Registered",nt_upd:"Complaint Updated",nt_res:"Complaint Resolved",
m_badEmail:"Please enter a valid email address.",m_shortPw:"Password must be at least 4 characters.",m_required:"Name, email and password are required.",m_exists:"Email already registered.",m_regOk:"Registration successful.",m_badAdmin:"Invalid administrator email or password.",m_badLogin:"Invalid email or password.",m_relogin:"Please login again to continue.",m_citizenReq:"Citizen account required.",m_ownRecords:"You can only access your own citizen records.",m_submitted:"Complaint submitted successfully.",m_notFound:"Complaint not found.",m_userNF:"User not found.",m_notifNF:"Notification not found.",m_ownNotif:"You can only update your own notifications.",m_updated:"Complaint updated successfully.",m_fbAfter:"Feedback is available after resolution.",m_fbDup:"Feedback already submitted.",m_thanks:"Thank you for your feedback.",m_imgType:"Only JPG, PNG and WebP images are allowed.",m_tooLarge:"File too large",m_ownFb:"You can only submit feedback for your own account."},

te:{tagline:"AI ఆధారిత పౌర ఫిర్యాదు & పట్టణ పాలన",tabLogin:"లాగిన్",tabSignup:"ఖాతా సృష్టించండి",lblEmail:"ఇమెయిల్",lblPassword:"పాస్‌వర్డ్",lblName:"పూర్తి పేరు",lblPhone:"ఫోన్",phEmail:"ఇమెయిల్ నమోదు చేయండి",phPassword:"పాస్‌వర్డ్ నమోదు చేయండి",phName:"మీ పేరు",phPhone:"ఫోన్ నంబర్",phNewPassword:"పాస్‌వర్డ్ సృష్టించండి",btnLogin:"లాగిన్",btnSignup:"ఖాతా సృష్టించండి",adminLogin:"అడ్మినిస్ట్రేటర్ లాగిన్",
navHome:"హోమ్",navComplaint:"ఫిర్యాదు",navTracking:"ట్రాకింగ్",navProfile:"ప్రొఫైల్",navFeedback:"అభిప్రాయం",navAdmin:"అడ్మిన్",logout:"లాగ్ అవుట్",notifTitle:"నోటిఫికేషన్లు",
eyebrowHome:"స్మార్ట్ సిటీ • పౌరులే ముందు",eyebrowAssistant:"AI సహాయకుడు",online:"ఆన్‌లైన్",botGreeting:"👋 మీ పౌర సమస్యను చెప్పండి. నేను వర్గం మరియు శాఖను సూచిస్తాను.",chatPh:"ఉదా: మా వీధి దగ్గర నీరు లీక్ అవుతోంది",send:"పంపండి",
eyebrowService:"పౌర సేవ",descPh:"ఉదా: కళాశాల దగ్గర పెద్ద గుంత ఉంది...",locPh:"ప్రాంతం లేదా గుర్తు",gpsNone:"GPS ఎంచుకోలేదు",eyebrowMy:"నా సేవలు",eyebrowAccount:"ఖాతా",eyebrowVoice:"పౌరుల అభిప్రాయం",
fbPageTitle:"ఫిర్యాదు అభిప్రాయం",fbPageSub:"అడ్మిన్ మీ ఫిర్యాదును పరిష్కరించినట్లు గుర్తించిన తర్వాత మరమ్మత్తును రేట్ చేయండి.",
eyebrowAdmin:"సురక్షిత పాలన కన్సోల్",adminTitle:"అడ్మిన్ ఫిర్యాదు నిర్వహణ",adminSub:"పౌరుల నివేదికలను సమీక్షించండి, శాఖలను కేటాయించండి, వ్యాఖ్యలు జోడించండి, పరిష్కరించే ముందు మరమ్మత్తు తర్వాత ఆధారాన్ని అప్‌లోడ్ చేయండి.",queueTitle:"ఫిర్యాదుల వరుస",refresh:"↻ వరుసను రిఫ్రెష్ చేయండి",adminFbTitle:"పౌరుల అభిప్రాయం",adminFbSub:"పరిష్కారం తర్వాత రేటింగ్‌లు మరియు వ్యాఖ్యలు.",
"v:Low":"తక్కువ","v:Medium":"మధ్యస్థం","v:High":"అధికం","v:Emergency":"అత్యవసరం",
"v:Registered":"నమోదైంది","v:Assigned":"కేటాయించబడింది","v:Under Review":"సమీక్షలో ఉంది","v:In Progress":"ప్రక్రియలో ఉంది","v:Resolved":"పరిష్కరించబడింది","v:citizen":"పౌరుడు","v:admin":"అడ్మిన్",
"v:Roads & Potholes":"రోడ్లు & గుంతలు","v:Water Supply":"నీటి సరఫరా","v:Electricity":"విద్యుత్","v:Waste Management":"వ్యర్థాల నిర్వహణ","v:Drainage":"డ్రైనేజీ","v:Streetlights":"వీధి దీపాలు","v:Sanitation":"పారిశుద్ధ్యం","v:Other Civic Issue":"ఇతర పౌర సమస్య",
"v:Roads Department":"రోడ్ల శాఖ","v:Water Supply Department":"నీటి సరఫరా శాఖ","v:Electricity Department":"విద్యుత్ శాఖ","v:Waste Management Department":"వ్యర్థాల నిర్వహణ శాఖ","v:Drainage Department":"డ్రైనేజీ శాఖ","v:Streetlight Department":"వీధి దీపాల శాఖ","v:Sanitation Department":"పారిశుద్ధ్య శాఖ","v:Municipal Administration":"మున్సిపల్ పరిపాలన",
noComplaints:"ఇంకా ఫిర్యాదులు లేవు.",noComplaintsSub:"మీరు సమర్పించిన ఫిర్యాదులు ఇక్కడ కనిపిస్తాయి.",latestRemark:"తాజా అడ్మిన్ వ్యాఖ్య",timelineTitle:"పురోగతి టైమ్‌లైన్",noGps:"GPS స్థానం ఇవ్వలేదు",afterPhoto:"మరమ్మత్తు తర్వాత ఫోటో",confidence:"నమ్మకం",aiTitle:"AI మార్గదర్శకత్వం",phoneNone:"ఫోన్ ఇవ్వలేదు",totalComplaints:"మొత్తం ఫిర్యాదులు",statTotal:"మొత్తం",citizenLbl:"పౌరుడు",aiConf:"AI నమ్మకం",submitted:"సమర్పించిన సమయం",viewCitizenPhoto:"పౌరుడి సమస్య ఫోటో చూడండి",viewAfterPhoto:"మరమ్మత్తు తర్వాత ఫోటో చూడండి",statusLbl:"స్థితి",afterPhotoLbl:"మరమ్మత్తు తర్వాత ఫోటో",requiredNote:"(స్థితి పరిష్కరించబడింది అయితే తప్పనిసరి)",remarkLbl:"అడ్మిన్ వ్యాఖ్య",remarkPh:"తీసుకున్న చర్య మరియు పూర్తయిన మరమ్మత్తును వివరించండి...",saveUpdate:"✓ నవీకరణ సేవ్ చేసి పౌరుడికి తెలియజేయండి",noQueue:"వరుసలో ఫిర్యాదులు లేవు.",markRead:"చదివినట్లు గుర్తించండి",noNotif:"నోటిఫికేషన్లు లేవు.",locationWord:"స్థానం",
tLoginOk:"లాగిన్ విజయవంతమైంది",tReserved:"ఈ ఇమెయిల్ అడ్మిన్ కోసం రిజర్వ్ చేయబడింది.",tWrite:"ముందుగా మీ ఫిర్యాదు రాయండి.",tAiDone:"AI మార్గదర్శకత్వం సిద్ధమైంది.",tNoGps:"GPS మద్దతు లేదు.",tGpsOk:"GPS స్థానం తీసుకోబడింది.",tGpsDenied:"స్థానం అనుమతి తిరస్కరించబడింది.",tLangChanged:"భాష మార్చబడింది",tRegistered:"ఫిర్యాదు {id} నమోదైంది.",tPhotoSel:"మరమ్మత్తు తర్వాత ఫోటో ఎంచుకోబడింది. స్థితి పరిష్కరించబడింది గా మారింది. 'నవీకరణ సేవ్ చేసి పౌరుడికి తెలియజేయండి' నొక్కండి.",tNeedPhoto:"ఈ ఫిర్యాదును పరిష్కరించినట్లు గుర్తించే ముందు మరమ్మత్తు తర్వాత ఫోటో అప్‌లోడ్ చేయండి.",tAdminReq:"అడ్మినిస్ట్రేటర్ లాగిన్ అవసరం.",tDenied:"అడ్మిన్ యాక్సెస్ తిరస్కరించబడింది.",tPickRating:"దయచేసి రేటింగ్ ఎంచుకోండి.",tLoginFirst:"దయచేసి ముందు లాగిన్ అవ్వండి.",tBigFile:"చిత్రం చాలా పెద్దది (గరిష్టంగా 5 MB).",
noResolved:"ఇంకా పూర్తయిన ఫిర్యాదులు లేవు",noResolvedSub:"అడ్మిన్ ఫిర్యాదును పరిష్కరించినట్లు గుర్తించి, మరమ్మత్తు తర్వాత ఫోటో అప్‌లోడ్ చేసిన తర్వాత అభిప్రాయ ఫారం అందుబాటులోకి వస్తుంది.",viewTracking:"ట్రాకింగ్ చూడండి",afterEvidence:"మరమ్మత్తు తర్వాత ఆధారం",loginAgain:"అభిప్రాయం చూడటానికి దయచేసి మళ్లీ లాగిన్ అవ్వండి.",
rateBtn:"⭐ ఈ పరిష్కారాన్ని రేట్ చేయండి",rateTitle:"మీ అనుభవాన్ని రేట్ చేయండి",rateSub:"మీ ఫిర్యాదు మరమ్మత్తు ఎలా ఉంది?",r1:"చాలా చెడ్డది",r2:"చెడ్డది",r3:"పర్వాలేదు",r4:"బాగుంది",r5:"అద్భుతం",fixedQ:"మీ సమస్య పరిష్కారమైందా?",fx_yes:"అవును, పూర్తిగా",fx_partial:"కొంతవరకు",fx_no:"లేదు",tagsPos:"ఏం బాగుంది?",tagsNeg:"ఏం సరిగా లేదు?",tagsMix:"మరింత చెప్పండి",tag_fixed:"సమస్య పూర్తిగా పరిష్కారమైంది",tag_quick:"త్వరిత చర్య",tag_quality:"మంచి నాణ్యమైన పని",tag_clean:"ప్రాంతం శుభ్రంగా ఉంచారు",tag_polite:"మర్యాదగల సిబ్బంది",tag_slow:"చాలా ఆలస్యమైంది",tag_notfixed:"పూర్తిగా పరిష్కారం కాలేదు",tag_poor:"నాణ్యత తక్కువ",tag_messy:"ప్రాంతం అపరిశుభ్రంగా వదిలారు",tag_noresp:"స్పందన లేదు",reviewLbl:"సమీక్ష రాయండి (ఐచ్ఛికం)",reviewPh:"సమస్య పరిష్కారమైందా? మీ అనుభవాన్ని పంచుకోండి...",addPhoto:"📷 ఫోటో జోడించండి (ఐచ్ఛికం)",submitReview:"సమీక్ష సమర్పించండి",later:"తర్వాత",yourReview:"మీ సమీక్ష",noComment:"వ్యాఖ్య జోడించలేదు.",avgRating:"సగటు రేటింగ్",reviewsWord:"సమీక్షలు",problemFixed:"సమస్య పరిష్కారం",noFeedback:"ఇంకా అభిప్రాయాలు లేవు.",resolvedBanner:"మీ ఫిర్యాదు పరిష్కరించబడింది! దయచేసి మరమ్మత్తును రేట్ చేయండి.",
n_reg:"మీ ఫిర్యాదు {id} నమోదు చేయబడింది.",n_res:"మీ ఫిర్యాదు {id} పరిష్కరించబడింది. దయచేసి మరమ్మత్తును రేట్ చేయండి.",n_now:"{id} ఇప్పుడు: {st}.",n_admin:" అడ్మిన్: ",tl_submitted:"పౌరుడు ఫిర్యాదు సమర్పించారు.",tl_changed:"స్థితి {st} గా మారింది.",tl_repair:"మరమ్మత్తు పూర్తయింది; మరమ్మత్తు తర్వాత ఫోటో అప్‌లోడ్ చేయబడింది.",nt_reg:"ఫిర్యాదు నమోదైంది",nt_upd:"ఫిర్యాదు నవీకరించబడింది",nt_res:"ఫిర్యాదు పరిష్కరించబడింది",
m_badEmail:"దయచేసి సరైన ఇమెయిల్ చిరునామా నమోదు చేయండి.",m_shortPw:"పాస్‌వర్డ్ కనీసం 4 అక్షరాలు ఉండాలి.",m_required:"పేరు, ఇమెయిల్ మరియు పాస్‌వర్డ్ అవసరం.",m_exists:"ఈ ఇమెయిల్ ఇప్పటికే నమోదు చేయబడింది.",m_regOk:"నమోదు విజయవంతమైంది.",m_badAdmin:"అడ్మినిస్ట్రేటర్ ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పు.",m_badLogin:"ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పు.",m_relogin:"కొనసాగడానికి దయచేసి మళ్లీ లాగిన్ అవ్వండి.",m_citizenReq:"పౌరుడి ఖాతా అవసరం.",m_ownRecords:"మీరు మీ స్వంత రికార్డులను మాత్రమే చూడగలరు.",m_submitted:"ఫిర్యాదు విజయవంతంగా సమర్పించబడింది.",m_notFound:"ఫిర్యాదు కనుగొనబడలేదు.",m_userNF:"వినియోగదారు కనుగొనబడలేదు.",m_notifNF:"నోటిఫికేషన్ కనుగొనబడలేదు.",m_ownNotif:"మీరు మీ స్వంత నోటిఫికేషన్లను మాత్రమే నవీకరించగలరు.",m_updated:"ఫిర్యాదు విజయవంతంగా నవీకరించబడింది.",m_fbAfter:"పరిష్కారం తర్వాత మాత్రమే అభిప్రాయం ఇవ్వవచ్చు.",m_fbDup:"అభిప్రాయం ఇప్పటికే సమర్పించబడింది.",m_thanks:"మీ అభిప్రాయానికి ధన్యవాదాలు.",m_imgType:"JPG, PNG మరియు WebP చిత్రాలు మాత్రమే అనుమతించబడతాయి.",m_tooLarge:"ఫైల్ చాలా పెద్దది",m_ownFb:"మీరు మీ స్వంత ఖాతా కోసం మాత్రమే అభిప్రాయం ఇవ్వగలరు."},

hi:{tagline:"AI-सक्षम नागरिक शिकायत और शहरी प्रशासन",tabLogin:"लॉगिन",tabSignup:"खाता बनाएं",lblEmail:"ईमेल",lblPassword:"पासवर्ड",lblName:"पूरा नाम",lblPhone:"फोन",phEmail:"ईमेल लिखें",phPassword:"पासवर्ड लिखें",phName:"आपका नाम",phPhone:"फोन नंबर",phNewPassword:"पासवर्ड बनाएं",btnLogin:"लॉगिन",btnSignup:"खाता बनाएं",adminLogin:"एडमिनिस्ट्रेटर लॉगिन",
navHome:"होम",navComplaint:"शिकायत",navTracking:"ट्रैकिंग",navProfile:"प्रोफाइल",navFeedback:"फीडबैक",navAdmin:"एडमिन",logout:"लॉग आउट",notifTitle:"सूचनाएं",
eyebrowHome:"स्मार्ट सिटी • नागरिक पहले",eyebrowAssistant:"AI सहायक",online:"ऑनलाइन",botGreeting:"👋 अपनी नागरिक समस्या बताएं। मैं श्रेणी और विभाग सुझा सकता हूं।",chatPh:"उदाहरण: मेरी गली के पास पानी लीक हो रहा है",send:"भेजें",
eyebrowService:"नागरिक सेवा",descPh:"उदाहरण: कॉलेज के पास सड़क पर बड़ा गड्ढा है...",locPh:"क्षेत्र या लैंडमार्क",gpsNone:"GPS चुना नहीं गया",eyebrowMy:"मेरी सेवाएं",eyebrowAccount:"खाता",eyebrowVoice:"नागरिक की आवाज़",
fbPageTitle:"शिकायत फीडबैक",fbPageSub:"एडमिन द्वारा शिकायत हल घोषित करने के बाद मरम्मत को रेट करें।",
eyebrowAdmin:"सुरक्षित प्रशासन कंसोल",adminTitle:"एडमिन शिकायत प्रबंधन",adminSub:"नागरिकों की रिपोर्ट देखें, विभाग सौंपें, टिप्पणी जोड़ें और हल करने से पहले मरम्मत के बाद का प्रमाण अपलोड करें।",queueTitle:"शिकायत कतार",refresh:"↻ कतार रीफ्रेश करें",adminFbTitle:"नागरिक फीडबैक",adminFbSub:"समाधान के बाद रेटिंग और टिप्पणियां।",
"v:Low":"निम्न","v:Medium":"मध्यम","v:High":"उच्च","v:Emergency":"आपातकालीन",
"v:Registered":"दर्ज","v:Assigned":"सौंपा गया","v:Under Review":"समीक्षाधीन","v:In Progress":"प्रगति में","v:Resolved":"हल हो गया","v:citizen":"नागरिक","v:admin":"एडमिन",
"v:Roads & Potholes":"सड़कें और गड्ढे","v:Water Supply":"जल आपूर्ति","v:Electricity":"बिजली","v:Waste Management":"कचरा प्रबंधन","v:Drainage":"जल निकासी","v:Streetlights":"स्ट्रीट लाइट","v:Sanitation":"स्वच्छता","v:Other Civic Issue":"अन्य नागरिक समस्या",
"v:Roads Department":"सड़क विभाग","v:Water Supply Department":"जल आपूर्ति विभाग","v:Electricity Department":"बिजली विभाग","v:Waste Management Department":"कचरा प्रबंधन विभाग","v:Drainage Department":"जल निकासी विभाग","v:Streetlight Department":"स्ट्रीट लाइट विभाग","v:Sanitation Department":"स्वच्छता विभाग","v:Municipal Administration":"नगर प्रशासन",
noComplaints:"अभी कोई शिकायत नहीं।",noComplaintsSub:"आपकी दर्ज की गई शिकायतें यहां दिखेंगी।",latestRemark:"एडमिन की ताज़ा टिप्पणी",timelineTitle:"प्रगति टाइमलाइन",noGps:"GPS स्थान नहीं दिया गया",afterPhoto:"मरम्मत के बाद की फोटो",confidence:"विश्वसनीयता",aiTitle:"AI मार्गदर्शन",phoneNone:"फोन नहीं दिया गया",totalComplaints:"कुल शिकायतें",statTotal:"कुल",citizenLbl:"नागरिक",aiConf:"AI विश्वसनीयता",submitted:"जमा किया गया",viewCitizenPhoto:"नागरिक की समस्या की फोटो देखें",viewAfterPhoto:"मरम्मत के बाद की फोटो देखें",statusLbl:"स्थिति",afterPhotoLbl:"मरम्मत के बाद की फोटो",requiredNote:"(स्थिति हल होने पर अनिवार्य)",remarkLbl:"एडमिन टिप्पणी",remarkPh:"की गई कार्रवाई और पूरी हुई मरम्मत का विवरण लिखें...",saveUpdate:"✓ अपडेट सहेजें और नागरिक को सूचित करें",noQueue:"कतार में कोई शिकायत नहीं।",markRead:"पढ़ा हुआ मानें",noNotif:"कोई सूचना नहीं।",locationWord:"स्थान",
tLoginOk:"लॉगिन सफल",tReserved:"यह ईमेल एडमिन के लिए आरक्षित है।",tWrite:"पहले अपनी शिकायत लिखें।",tAiDone:"AI मार्गदर्शन तैयार है।",tNoGps:"GPS समर्थित नहीं है।",tGpsOk:"GPS स्थान मिल गया।",tGpsDenied:"स्थान की अनुमति अस्वीकार की गई।",tLangChanged:"भाषा बदल गई",tRegistered:"शिकायत {id} दर्ज हो गई।",tPhotoSel:"मरम्मत के बाद की फोटो चुनी गई। स्थिति हल कर दी गई। 'अपडेट सहेजें और नागरिक को सूचित करें' दबाएं।",tNeedPhoto:"इस शिकायत को हल घोषित करने से पहले मरम्मत के बाद की फोटो अपलोड करें।",tAdminReq:"एडमिनिस्ट्रेटर लॉगिन आवश्यक है।",tDenied:"एडमिन पहुंच अस्वीकार की गई।",tPickRating:"कृपया रेटिंग चुनें।",tLoginFirst:"कृपया पहले लॉगिन करें।",tBigFile:"फोटो बहुत बड़ी है (अधिकतम 5 MB)।",
noResolved:"अभी कोई पूरी हुई शिकायत नहीं",noResolvedSub:"एडमिन द्वारा शिकायत हल घोषित करने और मरम्मत के बाद की फोटो अपलोड करने के बाद फीडबैक फॉर्म उपलब्ध होगा।",viewTracking:"ट्रैकिंग देखें",afterEvidence:"मरम्मत के बाद का प्रमाण",loginAgain:"फीडबैक देखने के लिए कृपया फिर से लॉगिन करें।",
rateBtn:"⭐ इस समाधान को रेट करें",rateTitle:"अपने अनुभव को रेट करें",rateSub:"आपकी शिकायत की मरम्मत कैसी रही?",r1:"बहुत खराब",r2:"खराब",r3:"ठीक-ठाक",r4:"अच्छा",r5:"बहुत बढ़िया",fixedQ:"क्या आपकी समस्या हल हुई?",fx_yes:"हां, पूरी तरह",fx_partial:"आंशिक रूप से",fx_no:"नहीं",tagsPos:"क्या अच्छा रहा?",tagsNeg:"क्या गलत रहा?",tagsMix:"और बताएं",tag_fixed:"समस्या पूरी तरह हल हुई",tag_quick:"त्वरित कार्रवाई",tag_quality:"अच्छी गुणवत्ता का काम",tag_clean:"जगह साफ छोड़ी",tag_polite:"विनम्र स्टाफ",tag_slow:"बहुत देर लगी",tag_notfixed:"पूरी तरह हल नहीं हुई",tag_poor:"खराब गुणवत्ता",tag_messy:"जगह गंदी छोड़ी",tag_noresp:"कोई जवाब नहीं",reviewLbl:"समीक्षा लिखें (वैकल्पिक)",reviewPh:"क्या समस्या हल हुई? अपना अनुभव साझा करें...",addPhoto:"📷 फोटो जोड़ें (वैकल्पिक)",submitReview:"समीक्षा जमा करें",later:"बाद में",yourReview:"आपकी समीक्षा",noComment:"कोई टिप्पणी नहीं जोड़ी गई।",avgRating:"औसत रेटिंग",reviewsWord:"समीक्षाएं",problemFixed:"समस्या हल",noFeedback:"अभी कोई फीडबैक नहीं।",resolvedBanner:"आपकी शिकायत हल हो गई है! कृपया मरम्मत को रेट करें।",
n_reg:"आपकी शिकायत {id} दर्ज हो गई है।",n_res:"आपकी शिकायत {id} हल हो गई है। कृपया मरम्मत को रेट करें।",n_now:"{id} अब: {st}।",n_admin:" एडमिन: ",tl_submitted:"नागरिक द्वारा शिकायत दर्ज की गई।",tl_changed:"स्थिति बदलकर {st} हुई।",tl_repair:"मरम्मत पूरी हुई; मरम्मत के बाद की फोटो अपलोड की गई।",nt_reg:"शिकायत दर्ज हुई",nt_upd:"शिकायत अपडेट हुई",nt_res:"शिकायत हल हुई",
m_badEmail:"कृपया सही ईमेल पता लिखें।",m_shortPw:"पासवर्ड कम से कम 4 अक्षरों का होना चाहिए।",m_required:"नाम, ईमेल और पासवर्ड आवश्यक हैं।",m_exists:"यह ईमेल पहले से पंजीकृत है।",m_regOk:"पंजीकरण सफल।",m_badAdmin:"एडमिनिस्ट्रेटर ईमेल या पासवर्ड गलत है।",m_badLogin:"ईमेल या पासवर्ड गलत है।",m_relogin:"जारी रखने के लिए कृपया फिर से लॉगिन करें।",m_citizenReq:"नागरिक खाता आवश्यक है।",m_ownRecords:"आप केवल अपने रिकॉर्ड देख सकते हैं।",m_submitted:"शिकायत सफलतापूर्वक दर्ज हो गई।",m_notFound:"शिकायत नहीं मिली।",m_userNF:"उपयोगकर्ता नहीं मिला।",m_notifNF:"सूचना नहीं मिली।",m_ownNotif:"आप केवल अपनी सूचनाएं अपडेट कर सकते हैं।",m_updated:"शिकायत सफलतापूर्वक अपडेट हो गई।",m_fbAfter:"फीडबैक समाधान के बाद ही उपलब्ध है।",m_fbDup:"फीडबैक पहले ही जमा किया जा चुका है।",m_thanks:"आपके फीडबैक के लिए धन्यवाद।",m_imgType:"केवल JPG, PNG और WebP फोटो की अनुमति है।",m_tooLarge:"फ़ाइल बहुत बड़ी है",m_ownFb:"आप केवल अपने खाते के लिए फीडबैक दे सकते हैं।"}
};
for(const l in X)Object.assign(T[l],X[l]);

/* ================= helpers ================= */
function $(id){return document.getElementById(id)}
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const escapeHTML=esc;
const t=k=>(T[currentLanguage]&&T[currentLanguage][k])||T.en[k]||k;          // UI text
const tv=v=>(T[currentLanguage]&&T[currentLanguage]["v:"+v])||v;            // status / priority / category / department values
const H=()=>({"x-session-token":currentUser?.sessionToken||""});
let currentPage="home", rv={}, reviewCache=new Map();

// known server messages -> translation keys
const SM={"Name, email and password are required.":"m_required","This email is reserved for the administrator login.":"tReserved","Email already registered.":"m_exists","Registration successful.":"m_regOk","Invalid administrator email or password.":"m_badAdmin","Invalid email or password.":"m_badLogin","Please login again to continue.":"m_relogin","Citizen account required.":"m_citizenReq","You can only access your own citizen records.":"m_ownRecords","Administrator login required.":"tAdminReq","Please login first.":"tLoginFirst","Complaint submitted successfully.":"m_submitted","Complaint not found.":"m_notFound","User not found.":"m_userNF","Notification not found.":"m_notifNF","You can only update your own notifications.":"m_ownNotif","Upload an after-repair photo before marking this complaint Resolved.":"tNeedPhoto","Complaint updated successfully.":"m_updated","Feedback is available after resolution.":"m_fbAfter","Feedback already submitted.":"m_fbDup","Thank you for your feedback.":"m_thanks","Only JPG, PNG and WebP images are allowed.":"m_imgType","File too large":"m_tooLarge","Please enter a valid email address.":"m_badEmail","Password must be at least 4 characters.":"m_shortPw","Write your complaint first.":"tWrite","You can only submit feedback for your own account.":"m_ownFb","Please select a rating between 1 and 5.":"tPickRating","Complaint Registered":"nt_reg","Complaint Updated":"nt_upd","Complaint Resolved":"nt_res","Complaint submitted by citizen.":"tl_submitted"};
// translate messages coming from the server (toasts, notifications, timeline)
function tm(s){
 s=String(s==null?"":s);if(currentLanguage==="en")return s;
 if(SM[s])return t(SM[s]);
 let m;
 if(m=s.match(/^Your complaint (\S+) has been registered\.$/))return t("n_reg").replace("{id}",m[1]);
 if(m=s.match(/^Your complaint (\S+) has been resolved\. Please rate the repair\.$/))return t("n_res").replace("{id}",m[1]);
 if(m=s.match(/^(SC-\S+) is now (.+?)\.(?: Admin: ([\s\S]*))?$/))return t("n_now").replace("{id}",m[1]).replace("{st}",tv(m[2]))+(m[3]?t("n_admin")+m[3]:"");
 if(m=s.match(/^Status changed to (.+)\.$/))return t("tl_changed").replace("{st}",tv(m[1]));
 return s.replace("Repair completed; after-repair photo uploaded.",t("tl_repair"));
}
function toast(msg){const x=$("toast");x.textContent=tm(msg);x.classList.add("toast-show");clearTimeout(toast.h);toast.h=setTimeout(()=>x.classList.remove("toast-show"),3500)}
const stars=n=>`<span class="star-line">${"★".repeat(n)}<span class="off">${"★".repeat(5-n)}</span></span>`;

/* ================= auth ================= */
function showLogin(){$("loginForm").classList.remove("hidden");$("signupForm").classList.add("hidden");$("loginTab").classList.add("active");$("signupTab").classList.remove("active")}
function showSignup(){$("loginForm").classList.add("hidden");$("signupForm").classList.remove("hidden");$("signupTab").classList.add("active");$("loginTab").classList.remove("active")}

async function signup(e){
 e.preventDefault();
 if($("signupEmail").value.trim().toLowerCase()==="pravallika@gmail.com") return toast(t("tReserved"));
 const r=await fetch("/api/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:$("signupName").value,email:$("signupEmail").value,phone:$("signupPhone").value,password:$("signupPassword").value})});
 const d=await r.json(); toast(d.message); if(r.ok){showLogin();$("loginEmail").value=$("signupEmail").value}
}

function enterApp(){
 $("authScreen").classList.add("hidden");$("app").classList.remove("hidden");
 $("adminNav").classList.toggle("hidden",currentUser.role!=="admin");
 $("feedbackNav").classList.toggle("hidden",currentUser.role!=="citizen");
}
async function login(e){
 e.preventDefault();
 const r=await fetch("/api/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:$("loginEmail").value,password:$("loginPassword").value})});
 const d=await r.json(); if(!r.ok)return toast(d.message);
 currentUser=d.user;localStorage.setItem("smartCityUser",JSON.stringify(currentUser));
 enterApp();
 showPage(currentUser.role==="admin"?"admin":"home");loadNotifications();applyLanguage();toast(t("tLoginOk"));
 promptReview();
}
function logout(){localStorage.removeItem("smartCityUser");location.reload()}

function showPage(page){
 if(page==="admin" && currentUser?.role!=="admin"){toast(t("tAdminReq"));return}
 currentPage=page;
 document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
 $(page+"Page").classList.remove("hidden");
 if(page==="tracking")loadTracking();
 if(page==="profile")loadProfile();
 if(page==="feedback")loadFeedbackPage();
 if(page==="admin")loadAdmin();
 document.querySelectorAll("nav button[data-page]").forEach(b=>b.classList.toggle("active-nav",b.dataset.page===page));
}

/* ================= language (whole website) ================= */
function applyLanguage(){
 const tt=T[currentLanguage];
 document.documentElement.lang=currentLanguage;
 $("languageSelect").value=currentLanguage;$("authLang").value=currentLanguage;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const v=tt[el.dataset.i18n]??T.en[el.dataset.i18n];if(v!==undefined)el.textContent=v});
 document.querySelectorAll("[data-i18n-ph]").forEach(el=>{const v=tt[el.dataset.i18nPh]??T.en[el.dataset.i18nPh];if(v!==undefined)el.placeholder=v});
 if(latitude===null)$("coordinates").textContent=t("gpsNone");
 renderAI();
 if(currentUser){refreshPage();if($("reviewModal")&&!$("reviewModal").classList.contains("hidden"))renderReview()}
}
function refreshPage(){
 loadNotifications();
 if(currentPage==="tracking")loadTracking();
 if(currentPage==="profile")loadProfile();
 if(currentPage==="feedback")loadFeedbackPage();
 if(currentPage==="admin")loadAdmin();
}
function changeLanguage(sel){
 currentLanguage=(sel&&sel.value)||$("languageSelect").value;localStorage.setItem("smartCityLanguage",currentLanguage);
 applyLanguage();
 const text=$("description").value.trim();
 if(text){translateComplaint(true)}
 toast(t("tLangChanged"));
}

async function translateComplaint(silent=false){
 const text=$("description").value.trim();if(!text)return;
 const lower=text.toLowerCase();
 const maps={
  te:[["pothole","రోడ్డుపై గుంత ఉంది"],["water","నీటి సరఫరాలో సమస్య ఉంది"],["garbage","చెత్త సేకరించడం లేదు"],["street light","వీధి దీపం పనిచేయడం లేదు"],["electricity","విద్యుత్ సరఫరాలో సమస్య ఉంది"],["drainage","కాలువ సమస్య ఉంది"]],
  hi:[["pothole","सड़क पर गड्ढा है"],["water","पानी की आपूर्ति में समस्या है"],["garbage","कचरा एकत्र नहीं किया जा रहा है"],["street light","स्ट्रीट लाइट काम नहीं कर रही है"],["electricity","बिजली की आपूर्ति में समस्या है"],["drainage","नाली की समस्या है"]]
 };
 if(currentLanguage!=="en"){const hit=maps[currentLanguage].find(x=>lower.includes(x[0]));if(hit)$("description").value=hit[1]}
 await classifyComplaint(silent);
}

/* ================= complaint form ================= */
async function classifyComplaint(silent=false){
 const text=$("description").value.trim();if(!text){if(!silent)toast(t("tWrite"));return}
 const r=await fetch("/api/classify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text})});
 aiResult=await r.json();
 renderAI();
 if(!silent)toast(t("tAiDone"));
}
function renderAI(){
 if(!aiResult)return;
 $("category").value=tv(aiResult.category);$("department").value=tv(aiResult.department);
 $("aiResult").classList.remove("hidden");
 $("aiResult").innerHTML=`<b>🤖 ${t("aiTitle")}</b><div class="two"><p><strong>${t("categoryLabel")}</strong><br>${esc(tv(aiResult.category))}</p><p><strong>${t("departmentLabel")}</strong><br>${esc(tv(aiResult.department))}</p></div><p>${t("confidence")}: <strong>${Math.round(aiResult.confidence*100)}%</strong></p>`;
}
function clearAIIfNeeded(){aiResult=null}

function getGPS(){
 if(!navigator.geolocation)return toast(t("tNoGps"));
 navigator.geolocation.getCurrentPosition(p=>{
  latitude=p.coords.latitude;longitude=p.coords.longitude;
  $("coordinates").textContent=`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
  toast(t("tGpsOk"));
 },()=>toast(t("tGpsDenied")));
}
function previewImage(e){
 const f=e.target.files[0];if(!f)return;
 $("imagePreview").src=URL.createObjectURL(f);$("imagePreview").classList.remove("hidden");
}

async function submitComplaint(e){
 if(e)e.preventDefault();
 if(!currentUser)return toast(t("tLoginFirst"));
 const text=$("description").value.trim();if(!text)return toast(t("tWrite"));
 if(!aiResult)await classifyComplaint(true);
 const fd=new FormData();
 fd.append("userId",currentUser.id);
 fd.append("description",text);
 fd.append("originalText",text);
 fd.append("language",currentLanguage);
 fd.append("category",aiResult.category);          // always the canonical English value
 fd.append("department",aiResult.department);
 fd.append("priority",$("priority").value);
 fd.append("locationText",$("locationText").value);
 fd.append("latitude",latitude||"");fd.append("longitude",longitude||"");
 if($("image").files[0])fd.append("image",$("image").files[0]);
 const r=await fetch("/api/complaints",{method:"POST",headers:H(),body:fd});const d=await r.json();
 if(!r.ok)return toast(d.message);
 toast(t("tRegistered").replace("{id}",d.complaint.id));
 $("description").value="";$("category").value="";$("department").value="";$("locationText").value="";
 $("image").value="";$("imagePreview").classList.add("hidden");$("aiResult").classList.add("hidden");aiResult=null;
 await loadNotifications();showPage("tracking");
}

/* ================= tracking ================= */
async function fetchMine(){
 const [cr,fr]=await Promise.all([fetch(`/api/complaints/${currentUser.id}`,{headers:H()}),fetch(`/api/feedback/${currentUser.id}`,{headers:H()})]);
 const cs=await cr.json(),fb=await fr.json();
 if(!cr.ok||!fr.ok)return null;
 cs.forEach(c=>reviewCache.set(c.id,c));
 return {cs,fb:new Map(fb.map(f=>[f.complaintId,f]))};
}
async function loadTracking(){
 const box=$("trackingList");
 const m=await fetchMine();
 if(!m){box.innerHTML=`<div class="card">${t("loginAgain")}</div>`;return}
 const cs=m.cs;
 if(!cs.length){box.innerHTML=`<div class="card"><h3>${t("noComplaints")}</h3><p class="muted">${t("noComplaintsSub")}</p></div>`;return}
 box.innerHTML=cs.map(c=>{
  const f=m.fb.get(c.id);
  return `
 <article class="card complaint-card">
  <div class="complaint-head"><div><div class="complaint-id">${esc(c.id)}</div><h2>${esc(tv(c.category))}</h2></div><span class="status">${esc(tv(c.status))}</span></div>
  <p>${esc(c.displayText||c.originalText)}</p>
  <div class="two"><p><strong>${t("departmentLabel")}</strong><br>${esc(tv(c.department))}</p><p><strong>${t("priorityLabel")}</strong><br>${esc(tv(c.priority))}</p></div>
  <p><strong>${t("locationWord")}:</strong> ${esc(c.locationText||t("noGps"))}</p>
  ${c.image?`<img class="image-preview" src="${esc(c.image)}" alt="">`:""}
  ${c.adminRemarks?`<div class="ai-panel"><strong>${t("latestRemark")}</strong><p>${esc(c.adminRemarks)}</p></div>`:""}
  <h3>${t("timelineTitle")}</h3>
  <div class="timeline">${c.timeline.map(x=>`<div class="timeline-item"><strong>${esc(tv(x.status))}</strong><div>${esc(tm(x.remark))}</div><small>${new Date(x.at).toLocaleString()}</small></div>`).join("")}</div>
  ${c.resolutionImage?`<div class="resolution-evidence"><strong>✅ ${t("afterPhoto")}</strong><img class="image-preview" src="${esc(c.resolutionImage)}" alt=""></div>`:""}
  ${c.status==="Resolved"?(f?reviewHTML(f):`<div class="rate-banner"><span>${t("resolvedBanner")}</span><button class="btn primary" onclick="openReview('${esc(c.id)}')">${t("rateBtn")}</button></div>`):""}
 </article>`}).join("");
}

/* ================= Meesho-style review ================= */
const TAGS_POS=["fixed","quick","quality","clean","polite"],TAGS_NEG=["slow","notfixed","poor","messy","noresp"];
function reviewHTML(f){
 const tags=(f.tags||[]).map(k=>`<span class="chip static">${esc(t("tag_"+k))}</span>`).join("");
 return `<div class="feedback-box review-done"><h3>${t("yourReview")}</h3>
  <div class="review-top rate-${f.rating}">${stars(f.rating)} <b>${t("r"+f.rating)}</b></div>
  ${f.fixed?`<p class="muted">${t("problemFixed")}: <b>${t("fx_"+f.fixed)}</b></p>`:""}
  ${tags?`<div class="chips">${tags}</div>`:""}
  <p>${esc(f.comment||t("noComment"))}</p>
  ${f.reviewImage?`<img class="rv-thumb" src="${esc(f.reviewImage)}" alt="">`:""}
  <small class="muted">${new Date(f.createdAt).toLocaleString()}</small></div>`;
}
function openReview(id){
 rv={id,rating:0,fixed:"",tags:[],comment:"",file:null,url:""};
 renderReview();$("reviewModal").classList.remove("hidden");
}
function closeReview(){$("reviewModal").classList.add("hidden")}
function setReviewRating(n){rv.rating=n;renderReview()}
function setFixed(k){rv.fixed=rv.fixed===k?"":k;renderReview()}
function toggleTag(k){rv.tags=rv.tags.includes(k)?rv.tags.filter(x=>x!==k):[...rv.tags,k];renderReview()}
function setReviewPhoto(e){
 const f=e.target.files[0];if(!f)return;
 if(f.size>5*1024*1024)return toast(t("tBigFile"));
 rv.file=f;rv.url=URL.createObjectURL(f);renderReview();
}
function removeReviewPhoto(){rv.file=null;rv.url="";renderReview()}
function renderReview(){
 if(!rv||!rv.id)return;
 const c=reviewCache.get(rv.id)||{},r=rv.rating;
 const set=r>=4?TAGS_POS:(r&&r<=2)?TAGS_NEG:r===3?["quick","quality","slow","notfixed"]:[];
 rv.tags=rv.tags.filter(x=>set.includes(x));
 const chip=(on,fn,label)=>`<button type="button" class="chip ${on?"on":""}" onclick="${fn}">${label}</button>`;
 $("reviewBody").innerHTML=`
  <h2>${t("rateTitle")}</h2><p class="muted">${t("rateSub")}</p>
  <div class="rv-complaint"><b>${esc(c.id||rv.id)}</b> • ${esc(tv(c.category||""))}</div>
  ${c.resolutionImage?`<img class="rv-thumb" src="${esc(c.resolutionImage)}" alt="">`:""}
  <div class="rstars rate-${r}">${[1,2,3,4,5].map(n=>`<button type="button" class="rstar ${n<=r?"on":""}" onclick="setReviewRating(${n})" aria-label="${n}">★</button>`).join("")}</div>
  <div class="rlabel rate-${r}">${r?t("r"+r):"&nbsp;"}</div>
  <h4>${t("fixedQ")}</h4>
  <div class="chips">${["yes","partial","no"].map(k=>chip(rv.fixed===k,`setFixed('${k}')`,t("fx_"+k))).join("")}</div>
  ${set.length?`<h4>${t(r>=4?"tagsPos":r<=2?"tagsNeg":"tagsMix")}</h4><div class="chips">${set.map(k=>chip(rv.tags.includes(k),`toggleTag('${k}')`,t("tag_"+k))).join("")}</div>`:""}
  <h4>${t("reviewLbl")}</h4>
  <textarea rows="3" maxlength="500" placeholder="${esc(t("reviewPh"))}" oninput="rv.comment=this.value">${esc(rv.comment||"")}</textarea>
  ${rv.file?`<div class="rv-photo"><img src="${rv.url}" alt=""><button type="button" onclick="removeReviewPhoto()" aria-label="Remove">✕</button></div>`
          :`<label class="photo-btn">${t("addPhoto")}<input type="file" accept="image/jpeg,image/png,image/webp" hidden onchange="setReviewPhoto(event)"></label>`}
  <div class="rv-actions"><button type="button" class="btn outline" onclick="closeReview()">${t("later")}</button><button type="button" class="btn primary" onclick="submitReview()">${t("submitReview")}</button></div>`;
}
async function submitReview(){
 if(!rv.rating)return toast(t("tPickRating"));
 const fd=new FormData();
 fd.append("userId",currentUser.id);fd.append("complaintId",rv.id);fd.append("rating",rv.rating);
 fd.append("comment",rv.comment||"");fd.append("fixed",rv.fixed);fd.append("tags",JSON.stringify(rv.tags));
 if(rv.file)fd.append("reviewPhoto",rv.file);
 const r=await fetch("/api/feedback",{method:"POST",headers:H(),body:fd});const d=await r.json();toast(d.message);
 if(r.ok){closeReview();refreshPage()}
}
async function promptReview(){
 if(!currentUser||currentUser.role!=="citizen")return;
 const m=await fetchMine();if(!m)return;
 let asked=[];try{asked=JSON.parse(sessionStorage.getItem("reviewAsked")||"[]")}catch(e){}
 const c=m.cs.find(x=>x.status==="Resolved"&&!m.fb.has(x.id)&&!asked.includes(x.id));
 if(c){asked.push(c.id);sessionStorage.setItem("reviewAsked",JSON.stringify(asked));openReview(c.id)}
}

async function loadFeedbackPage(){
 if(!currentUser || currentUser.role!=="citizen")return;
 const m=await fetchMine();
 if(!m){$("feedbackPageList").innerHTML=`<div class="card">${t("loginAgain")}</div>`;return}
 const resolved=m.cs.filter(c=>c.status==="Resolved");
 if(!resolved.length){$("feedbackPageList").innerHTML=`<div class="card"><h3>${t("noResolved")}</h3><p class="muted">${t("noResolvedSub")}</p><button class="btn secondary" onclick="showPage('tracking')">${t("viewTracking")}</button></div>`;return}
 $("feedbackPageList").innerHTML=resolved.map(c=>{
  const f=m.fb.get(c.id);
  return `<article class="card feedback-page-card"><div class="complaint-head"><div><div class="complaint-id">${esc(c.id)}</div><h2>${esc(tv(c.category))}</h2></div><span class="status">${esc(tv("Resolved"))}</span></div><p>${esc(c.displayText||c.originalText)}</p>${c.resolutionImage?`<div><strong>${t("afterEvidence")}</strong><img class="image-preview" src="${esc(c.resolutionImage)}" alt=""></div>`:""}${f?reviewHTML(f):`<div class="rate-banner"><span>${t("resolvedBanner")}</span><button class="btn primary" onclick="openReview('${esc(c.id)}')">${t("rateBtn")}</button></div>`}</article>`;
 }).join("");
}

/* ================= profile / notifications ================= */
async function loadProfile(){
 const r=await fetch(`/api/profile/${currentUser.id}`,{headers:H()});const d=await r.json();
 if(!r.ok){$("profileData").innerHTML=`<div class="card">${esc(tm(d.message))}</div>`;return}
 $("profileData").innerHTML=`
 <div class="profile-grid">
  <div class="card profile-card"><div class="avatar">👤</div><h2>${esc(d.user.name)}</h2><p>${esc(d.user.email)}</p><p>${esc(d.user.phone||t("phoneNone"))}</p><span class="status">${esc(tv(d.user.role))}</span></div>
  <div class="grid four">
   <div class="card stat-card"><span>📄</span><h2>${d.complaintCount}</h2><p>${t("totalComplaints")}</p></div>
   <div class="card stat-card"><span>✅</span><h2>${d.resolvedCount}</h2><p>${esc(tv("Resolved"))}</p></div>
  </div>
 </div>`;
}
async function loadNotifications(){
 if(!currentUser)return;
 const r=await fetch(`/api/notifications/${currentUser.id}`,{headers:H()});const ns=await r.json();
 if(!r.ok)return;
 const unread=ns.filter(n=>!n.read).length;$("notificationCount").textContent=unread?unread:"";
 $("notifications").innerHTML=ns.length?ns.map(n=>`<div class="notification ${n.read?"":"unread"}"><strong>${esc(tm(n.title))}</strong><p>${esc(tm(n.message))}</p><small>${new Date(n.createdAt).toLocaleString()}</small>${!n.read?`<button class="btn secondary" onclick="markNotification('${esc(n.id)}')">${t("markRead")}</button>`:""}</div>`).join(""):`<p class="muted">${t("noNotif")}</p>`;
}
async function markNotification(id){await fetch(`/api/notifications/${id}/read`,{method:"PATCH",headers:H()});loadNotifications()}
function openNotifications(){$("notificationPanel").classList.remove("hidden");loadNotifications()}
function closeNotifications(){$("notificationPanel").classList.add("hidden")}

/* ================= admin ================= */
function adminHeaders(extra={}){return {...extra,"x-admin-token":currentUser?.adminToken||""}}
async function loadAdmin(){
 if(currentUser?.role!=="admin"){toast(t("tAdminReq"));return}
 const r=await fetch("/api/admin/complaints",{headers:adminHeaders()});const cs=await r.json();
 if(!r.ok){toast(cs.message||t("tDenied"));return}
 const counts={total:cs.length,registered:cs.filter(c=>c.status==="Registered").length,progress:cs.filter(c=>["Assigned","Under Review","In Progress"].includes(c.status)).length,resolved:cs.filter(c=>c.status==="Resolved").length};
 $("adminStats").innerHTML=[["📄",t("statTotal"),counts.total],["🆕",tv("Registered"),counts.registered],["⚙️",tv("In Progress"),counts.progress],["✅",tv("Resolved"),counts.resolved]].map(x=>`<div class="card stat-card"><span>${x[0]}</span><h2>${x[2]}</h2><p>${esc(x[1])}</p></div>`).join("");
 $("adminComplaints").innerHTML=cs.length?cs.map(c=>`
 <div class="card admin-card" data-complaint-id="${esc(c.id)}">
  <div class="complaint-head"><div><div class="complaint-id">${esc(c.id)}</div><h3>${esc(tv(c.category))}</h3><p>${esc(c.originalText)}</p></div><span class="status">${esc(tv(c.status))}</span></div>
  <p><strong>${t("citizenLbl")}:</strong> ${esc(c.citizenName)} • ${esc(c.citizenEmail)}${c.citizenPhone?` • ${esc(c.citizenPhone)}`:""}</p>
  <div class="admin-detail-grid"><div><small>📍 ${t("locationWord")}</small><b>${esc(c.locationText||t("noGps"))}</b></div><div><small>⚡ ${t("priorityLabel")}</small><b>${esc(tv(c.priority))}</b></div><div><small>🤖 ${t("aiConf")}</small><b>${Math.round((Number(c.confidence)||0)*100)}%</b></div><div><small>🕒 ${t("submitted")}</small><b>${new Date(c.submittedAt).toLocaleString()}</b></div></div>
  ${c.image?`<a class="admin-image-link" href="${esc(c.image)}" target="_blank" rel="noopener">📷 ${t("viewCitizenPhoto")}</a>`:""}
  ${c.resolutionImage?`<a class="admin-image-link resolution-link" href="${esc(c.resolutionImage)}" target="_blank" rel="noopener">✅ ${t("viewAfterPhoto")}</a>`:""}
  <div class="admin-actions">
   <div><label>${t("statusLbl")}</label><select id="status-${esc(c.id)}">${["Registered","Assigned","Under Review","In Progress","Resolved"].map(s=>`<option value="${s}" ${s===c.status?"selected":""}>${esc(tv(s))}</option>`).join("")}</select></div>
   <div><label>${t("priorityLabel")}</label><select id="priority-${esc(c.id)}">${["Low","Medium","High","Emergency"].map(s=>`<option value="${s}" ${s===c.priority?"selected":""}>${esc(tv(s))}</option>`).join("")}</select></div>
  </div>
  <label>${t("departmentLabel")}</label><input id="dept-${esc(c.id)}" value="${esc(c.department)}">
  <label>${t("afterPhotoLbl")} <span class="required-note">${t("requiredNote")}</span></label><input id="resolutionPhoto-${esc(c.id)}" type="file" accept="image/jpeg,image/png,image/webp" onchange="previewResolutionPhoto(event,'${esc(c.id)}')"><img id="resolutionPreview-${esc(c.id)}" class="image-preview hidden" alt="">
  <label>${t("remarkLbl")}</label><textarea id="remarks-${esc(c.id)}" rows="3" placeholder="${esc(t("remarkPh"))}">${esc(c.adminRemarks||"")}</textarea>
  <button class="btn primary admin-update-btn" onclick="updateComplaint('${esc(c.id)}')">${t("saveUpdate")}</button>
 </div>`).join(""):`<div class="card"><p>${t("noQueue")}</p></div>`;
 loadAdminFeedback();
}
function previewResolutionPhoto(e,id){
 const file=e.target.files[0];if(!file)return;
 const img=$("resolutionPreview-"+id);img.src=URL.createObjectURL(file);img.classList.remove("hidden");
 $("status-"+id).value="Resolved";
 toast(t("tPhotoSel"));
}
async function updateComplaint(id){
 const status=$("status-"+id).value;
 const photo=$("resolutionPhoto-"+id).files[0];
 if(status==="Resolved" && !photo){
   const existingPhoto=document.querySelector(`#adminComplaints [data-complaint-id="${id}"] .resolution-link`);
   if(!existingPhoto)return toast(t("tNeedPhoto"));
 }
 const fd=new FormData();
 fd.append("status",status);fd.append("priority",$("priority-"+id).value);
 fd.append("department",$("dept-"+id).value);fd.append("adminRemarks",$("remarks-"+id).value);
 if(photo)fd.append("resolutionPhoto",photo);
 const r=await fetch(`/api/admin/complaints/${id}`,{method:"PATCH",headers:adminHeaders(),body:fd});
 const d=await r.json();toast(d.message);if(r.ok){loadAdmin();loadNotifications()}
}
async function loadAdminFeedback(){
 const r=await fetch("/api/admin/feedback",{headers:adminHeaders()});const list=await r.json();
 if(!r.ok){$("adminFeedback").innerHTML=`<p class="muted">${esc(tm(list.message)||t("tDenied"))}</p>`;return}
 if(!list.length){$("adminFeedback").innerHTML=`<p class="muted">${t("noFeedback")}</p>`;return}
 const avg=list.reduce((s,f)=>s+f.rating,0)/list.length;
 const bars=[5,4,3,2,1].map(n=>{const k=list.filter(f=>f.rating===n).length;return `<div class="bar-row"><span>${n}★</span><div class="bar"><i class="rate-${n}" style="width:${Math.round(k/list.length*100)}%"></i></div><span>${k}</span></div>`}).join("");
 $("adminFeedback").innerHTML=`<div class="avg-box"><div class="avg-num">${avg.toFixed(1)}<small>/5</small></div><div>${stars(Math.round(avg))}<div class="muted">${list.length} ${t("reviewsWord")}</div></div></div>${bars}`+
 list.map(f=>`<div class="feedback-admin"><b>${esc(f.complaintId)}</b>${f.citizenName?` • ${esc(f.citizenName)}`:""}
  <div class="review-top rate-${f.rating}">${stars(f.rating)} <b>${t("r"+f.rating)}</b></div>
  ${f.fixed?`<small class="muted">${t("problemFixed")}: ${t("fx_"+f.fixed)}</small>`:""}
  ${(f.tags||[]).length?`<div class="chips">${f.tags.map(k=>`<span class="chip static">${esc(t("tag_"+k))}</span>`).join("")}</div>`:""}
  <p>${esc(f.comment||t("noComment"))}</p>
  ${f.reviewImage?`<a href="${esc(f.reviewImage)}" target="_blank" rel="noopener"><img class="rv-thumb" src="${esc(f.reviewImage)}" alt=""></a>`:""}
  <small class="muted">${new Date(f.createdAt).toLocaleString()}</small></div>`).join("");
}

/* ================= chat assistant ================= */
async function sendChat(){
 const input=$("chatInput"),text=input.value.trim();if(!text)return;
 $("chatBox").innerHTML+=`<div class="user-bubble">${esc(text)}</div>`;input.value="";
 const r=await fetch("/api/classify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text})});const d=await r.json();
 $("chatBox").innerHTML+=`<div class="bot-bubble">🤖 <strong>${esc(tv(d.category))}</strong><br>${t("departmentLabel")}: ${esc(tv(d.department))}<br>${t("confidence")}: ${Math.round(d.confidence*100)}%</div>`;
 $("chatBox").scrollTop=$("chatBox").scrollHeight;
}

window.addEventListener("load",()=>{
 if(currentUser){
  // Admin tokens exist only for the current server session; sign in again after a server restart.
  if(!currentUser.sessionToken || (currentUser.role==="admin"&&!currentUser.adminToken)){localStorage.removeItem("smartCityUser");currentUser=null;}
 }
 if(currentUser){
  enterApp();
  showPage(currentUser.role==="admin"?"admin":"home");
 }
 applyLanguage();
 if(currentUser)promptReview();
});
