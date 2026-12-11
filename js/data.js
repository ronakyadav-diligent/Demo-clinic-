/*
 * Clinic content for every specialty.
 *
 * To add a new specialty, copy one of the objects below, give it a unique key
 * (used in the URL as ?specialty=<key>) and edit the content. Nothing else in
 * the codebase needs to change; the dropdown, theme and all pages pick it up.
 *
 * Icons: use any name defined in ICONS in js/app.js.
 * whatsappMessage: pre-filled text for the floating WhatsApp button.
 */
window.CLINIC_DATA = {
  dermatology: {
    label: "Dermatology",
    whatsappMessage: "Hi, I want to book a Dermatology appointment.",
    name: "Skin & Hair Clinic",
    logoIcon: "droplet",
    tagline: "Clinical dermatology, done right.",
    theme: {
      primary: "#0d9488",
      primaryDark: "#115e59",
      accent: "#f59e0b",
      soft: "#ecfdf8",
      gradient: "linear-gradient(135deg, #0d9488 0%, #14b8a6 45%, #5eead4 100%)"
    },
    hero: {
      eyebrow: "Skin · Hair · Nails",
      headline: "Healthy, confident skin starts with the right diagnosis.",
      subheadline:
        "Board-certified dermatologists treating acne, pigmentation, hair loss and chronic skin conditions with evidence-based care tailored to Indian skin.",
      stats: [
        { value: "18+", label: "Years of practice" },
        { value: "40,000+", label: "Patients treated" },
        { value: "4.9★", label: "Google rating" }
      ]
    },
    services: [
      { icon: "droplet", name: "Acne & Acne Scar Treatment", desc: "Medical management of active acne plus chemical peels, microneedling and fractional laser for scars.", duration: "30–45 min", price: "₹1,200" },
      { icon: "sun", name: "Pigmentation & Melasma", desc: "Customised plans for melasma, tanning and dark spots using peels, Q-switched laser and topical therapy.", duration: "30 min", price: "₹1,500" },
      { icon: "feather", name: "Hair Loss & PRP Therapy", desc: "Trichoscopy-based diagnosis, PRP and GFC therapy, and medical treatment for hair fall and alopecia.", duration: "45 min", price: "₹4,500" },
      { icon: "shield", name: "Eczema & Psoriasis Care", desc: "Long-term management of chronic inflammatory skin conditions including phototherapy and biologics.", duration: "30 min", price: "₹900" },
      { icon: "zap", name: "Laser Hair Reduction", desc: "US-FDA approved diode laser, safe for Indian skin types, for face and body hair reduction.", duration: "20–60 min", price: "₹2,500" },
      { icon: "search", name: "Mole & Skin Tag Removal", desc: "Quick, minimally invasive radiofrequency removal of moles, warts and skin tags with minimal scarring.", duration: "20 min", price: "₹2,000" },
      { icon: "activity", name: "Fungal & Skin Infections", desc: "Accurate diagnosis and treatment of ringworm, scabies and recurring fungal infections.", duration: "20 min", price: "₹800" },
      { icon: "users", name: "Paediatric Dermatology", desc: "Gentle care for birthmarks, eczema, rashes and skin allergies in infants and children.", duration: "30 min", price: "₹900" }
    ],
    why: [
      { icon: "award", title: "MD Dermatologists only", desc: "Every consultation and procedure is handled by a qualified dermatologist, never a technician." },
      { icon: "layers", title: "Indian-skin expertise", desc: "Protocols and laser settings calibrated for Fitzpatrick skin types III–VI." },
      { icon: "shield", title: "US-FDA approved devices", desc: "Clinically proven lasers and equipment with strict sterilisation standards." },
      { icon: "clock", title: "On-time appointments", desc: "Average waiting time under 15 minutes with SMS and WhatsApp reminders." }
    ],
    doctors: [
      { name: "Dr. Ananya Mehta", qualification: "MBBS, MD (Dermatology, Venereology & Leprosy)", role: "Founder & Senior Consultant Dermatologist", experience: "18 years", languages: "English, Hindi, Marathi", bio: "Specialises in pigmentation disorders and acne scar revision. Former consultant at KEM Hospital, Mumbai." },
      { name: "Dr. Rohan Kulkarni", qualification: "MBBS, DNB (Dermatology), Fellowship in Trichology", role: "Consultant Dermatologist & Trichologist", experience: "11 years", languages: "English, Hindi, Marathi", bio: "Leads the hair restoration programme with a focus on PRP, GFC and medical management of alopecia." },
      { name: "Dr. Sana Qureshi", qualification: "MBBS, MD (Dermatology)", role: "Consultant Dermatologist", experience: "8 years", languages: "English, Hindi, Urdu", bio: "Special interest in psoriasis, eczema and paediatric dermatology. Trained at AIIMS, New Delhi." },
      { name: "Dr. Vikram Iyer", qualification: "MBBS, MD (Dermatology), Fellowship in Lasers", role: "Laser & Dermatosurgery Specialist", experience: "10 years", languages: "English, Hindi, Tamil", bio: "Performs laser hair reduction, mole removal and scar revision with an emphasis on safety for darker skin." }
    ],
    testimonials: [
      { name: "Priya Sharma", location: "Andheri, Mumbai", treatment: "Acne scar treatment", rating: 5, text: "After years of trying home remedies, Dr. Mehta explained exactly what was causing my acne. Six months in, my skin is clearer than it has been since college." },
      { name: "Aditya Rao", location: "Powai, Mumbai", treatment: "Hair loss & PRP", rating: 5, text: "The trichoscopy report made everything easy to understand. No hard selling, just a clear plan. My hair fall has reduced noticeably." },
      { name: "Meera Nair", location: "Bandra, Mumbai", treatment: "Melasma care", rating: 5, text: "The staff is warm, the clinic is spotless and they actually remember you. My melasma is finally under control." }
    ],
    faqs: [
      { q: "Do I need a referral to book a consultation?", a: "No referral is needed. You can book directly online, over the phone or on WhatsApp. Please bring any previous prescriptions or reports." },
      { q: "Is laser hair reduction safe for Indian skin?", a: "Yes. We use a US-FDA approved diode laser designed for darker skin types. A patch test is done before your first session." },
      { q: "How many sessions will I need for acne scars?", a: "Most patients need 4–6 sessions spaced 4 weeks apart. Your dermatologist will give you a personalised estimate after examining your skin." },
      { q: "What is the consultation fee?", a: "A consultation with a dermatologist is ₹800. Follow-up visits within 10 days are complimentary." },
      { q: "Do you offer EMI options for treatment packages?", a: "Yes, no-cost EMI is available on packages above ₹10,000 through major credit cards and Bajaj Finserv." }
    ],
    contact: {
      address: ["2nd Floor, Sea Breeze Arcade", "Hill Road, Bandra West", "Mumbai, Maharashtra 400050"],
      landmark: "Opposite Mehboob Studio",
      phone: "+91 98200 41234",
      whatsapp: "+91 98200 41234",
      email: "care@yourclinic.in",
      timings: [
        { days: "Monday – Saturday", hours: "10:00 AM – 8:00 PM" },
        { days: "Sunday", hours: "10:00 AM – 1:00 PM" }
      ]
    }
  },

  aesthetics: {
    label: "Aesthetics",
    whatsappMessage: "Hi, I want to book an Aesthetics appointment.",
    name: "Aesthetic Clinic",
    logoIcon: "sparkle",
    tagline: "Natural results. Expert hands.",
    theme: {
      primary: "#b4536a",
      primaryDark: "#7f2f44",
      accent: "#c9a227",
      soft: "#fdf2f4",
      gradient: "linear-gradient(135deg, #9f3a55 0%, #d0708a 50%, #f3c5a8 100%)"
    },
    hero: {
      eyebrow: "Botox · Fillers · Skin Rejuvenation",
      headline: "Look refreshed, never overdone.",
      subheadline:
        "Doctor-led aesthetic treatments designed to enhance your natural features, from anti-wrinkle injections and dermal fillers to medical facials.",
      stats: [
        { value: "12+", label: "Years in aesthetics" },
        { value: "15,000+", label: "Treatments performed" },
        { value: "100%", label: "Genuine, sealed products" }
      ]
    },
    services: [
      { icon: "sparkle", name: "Botox / Anti-wrinkle Injections", desc: "Soften forehead lines, frown lines and crow's feet with precise, natural-looking results.", duration: "20–30 min", price: "₹9,000" },
      { icon: "droplet", name: "Dermal Fillers", desc: "Hyaluronic acid fillers for cheeks, lips, under-eyes and jawline contouring.", duration: "30–45 min", price: "₹18,000" },
      { icon: "sun", name: "HydraFacial MD", desc: "Deep cleansing, exfoliation and hydration in one session for instantly glowing skin.", duration: "45 min", price: "₹6,500" },
      { icon: "layers", name: "Chemical Peels", desc: "Medical-grade glycolic, salicylic and TCA peels for dullness, tanning and fine texture.", duration: "30 min", price: "₹3,500" },
      { icon: "zap", name: "Skin Boosters & Profhilo", desc: "Injectable hydration that improves skin quality, elasticity and radiance from within.", duration: "30 min", price: "₹22,000" },
      { icon: "target", name: "Thread Lift", desc: "Non-surgical lifting of sagging cheeks and jowls using dissolvable PDO threads.", duration: "60 min", price: "₹35,000" },
      { icon: "feather", name: "Microneedling with PRP", desc: "Collagen induction for open pores, fine lines and uneven texture with minimal downtime.", duration: "60 min", price: "₹7,500" },
      { icon: "heart", name: "Bridal Glow Packages", desc: "A planned 3–6 month programme of facials, peels and boosters timed for your big day.", duration: "Multi-session", price: "₹45,000" }
    ],
    why: [
      { icon: "award", title: "Injectors are doctors", desc: "All injectables are administered by MD dermatologists with advanced aesthetic training." },
      { icon: "shield", title: "Authentic products", desc: "US-FDA and CE approved brands, opened in front of you with batch details recorded." },
      { icon: "heart", title: "Natural-first philosophy", desc: "We will tell you when you don't need a treatment. Subtle, balanced results only." },
      { icon: "lock", title: "Private & discreet", desc: "Private treatment suites and confidential records for every client." }
    ],
    doctors: [
      { name: "Dr. Kavya Reddy", qualification: "MBBS, MD (Dermatology), Fellowship in Aesthetic Medicine (London)", role: "Medical Director & Lead Injector", experience: "12 years", languages: "English, Hindi, Telugu", bio: "Known for subtle facial balancing with fillers and Botox. Regular faculty at national aesthetic conferences." },
      { name: "Dr. Arjun Malhotra", qualification: "MBBS, MS, MCh (Plastic Surgery)", role: "Consultant Plastic & Aesthetic Surgeon", experience: "14 years", languages: "English, Hindi, Punjabi", bio: "Specialises in thread lifts, non-surgical facial contouring and minor aesthetic procedures." },
      { name: "Dr. Nisha Agarwal", qualification: "MBBS, DDVL, Diploma in Cosmetology", role: "Consultant Cosmetic Dermatologist", experience: "9 years", languages: "English, Hindi", bio: "Leads the medical facials, peels and bridal skin programmes with a focus on skin health." },
      { name: "Ms. Tanya D'Souza", qualification: "B.Sc, Advanced Diploma in Medical Aesthetics", role: "Senior Skin Therapist", experience: "7 years", languages: "English, Hindi, Konkani", bio: "Performs HydraFacials and skin maintenance treatments under dermatologist supervision." }
    ],
    testimonials: [
      { name: "Ritika Kapoor", location: "Jubilee Hills, Hyderabad", treatment: "Botox", rating: 5, text: "I was nervous about looking frozen, but Dr. Reddy was so careful. Friends just say I look well rested. Exactly what I wanted." },
      { name: "Sneha Varma", location: "Gachibowli, Hyderabad", treatment: "Bridal glow package", rating: 5, text: "Started four months before my wedding. My skin looked incredible in every photo and I didn't need heavy makeup." },
      { name: "Karan Bhatia", location: "Banjara Hills, Hyderabad", treatment: "Under-eye fillers", rating: 5, text: "Very professional and honest. They talked me out of an extra treatment I didn't need. Results look completely natural." }
    ],
    faqs: [
      { q: "Will Botox make me look frozen?", a: "Not when it is dosed correctly. Our doctors use conservative amounts to soften lines while preserving natural expression." },
      { q: "How long do fillers last?", a: "Depending on the area and product, hyaluronic acid fillers typically last 9 to 18 months." },
      { q: "Is there any downtime after treatments?", a: "Most injectables have little to no downtime. You may see mild redness or swelling for 24–48 hours. Peels may cause light flaking for a few days." },
      { q: "How do I know the products are genuine?", a: "Every syringe and vial is opened in front of you. We share the brand, batch number and expiry for your records." },
      { q: "Is a consultation required before treatment?", a: "Yes. A ₹1,000 consultation is required for all new clients and is adjusted against your first treatment." }
    ],
    contact: {
      address: ["Plot 42, Road No. 12", "Banjara Hills", "Hyderabad, Telangana 500034"],
      landmark: "Near KBR Park Gate 3",
      phone: "+91 90000 56789",
      whatsapp: "+91 90000 56789",
      email: "hello@yourclinic.in",
      timings: [
        { days: "Tuesday – Sunday", hours: "11:00 AM – 8:00 PM" },
        { days: "Monday", hours: "Closed" }
      ]
    }
  },

  dental: {
    label: "Dental",
    whatsappMessage: "Hi, I want to book a Dental appointment.",
    name: "Dental Care",
    logoIcon: "tooth",
    tagline: "Gentle dentistry for the whole family.",
    theme: {
      primary: "#0284c7",
      primaryDark: "#075985",
      accent: "#10b981",
      soft: "#eff8ff",
      gradient: "linear-gradient(135deg, #0369a1 0%, #0ea5e9 50%, #7dd3fc 100%)"
    },
    hero: {
      eyebrow: "Family · Cosmetic · Implant Dentistry",
      headline: "Pain-free dental care that makes you want to smile.",
      subheadline:
        "From routine check-ups to implants and invisible aligners, our specialists use digital dentistry for faster, more comfortable treatment.",
      stats: [
        { value: "15+", label: "Years of care" },
        { value: "30,000+", label: "Happy smiles" },
        { value: "4.9★", label: "Google rating" }
      ]
    },
    services: [
      { icon: "smile", name: "Check-up & Cleaning", desc: "Comprehensive oral examination, digital X-ray and ultrasonic scaling and polishing.", duration: "45 min", price: "₹1,200" },
      { icon: "activity", name: "Root Canal Treatment", desc: "Single-sitting rotary RCT under local anaesthesia, with a focus on comfort.", duration: "60–90 min", price: "₹5,500" },
      { icon: "tooth", name: "Dental Implants", desc: "Permanent, natural-looking tooth replacement using Swiss and Korean implant systems.", duration: "2–3 visits", price: "₹28,000" },
      { icon: "layers", name: "Invisible Aligners", desc: "Clear, removable aligners to straighten teeth discreetly, with 3D smile preview.", duration: "6–18 months", price: "₹65,000" },
      { icon: "sparkle", name: "Teeth Whitening", desc: "In-clinic laser whitening for a brighter smile, several shades lighter in one visit.", duration: "60 min", price: "₹8,000" },
      { icon: "award", name: "Crowns & Veneers", desc: "Zirconia crowns and porcelain veneers designed digitally for a perfect fit and shade.", duration: "2 visits", price: "₹9,000" },
      { icon: "users", name: "Kids' Dentistry", desc: "Friendly paediatric care, fluoride treatment and sealants to protect growing teeth.", duration: "30 min", price: "₹800" },
      { icon: "plus-circle", name: "Wisdom Tooth Removal", desc: "Surgical extraction of impacted wisdom teeth with minimal discomfort and quick healing.", duration: "45–60 min", price: "₹4,500" }
    ],
    why: [
      { icon: "monitor", title: "Digital dentistry", desc: "Intraoral scanners, digital X-rays and 3D smile design for precise treatment." },
      { icon: "shield", title: "Hospital-grade sterilisation", desc: "Class B autoclaves and single-use kits for every patient, every time." },
      { icon: "heart", title: "Pain-free approach", desc: "Computer-controlled anaesthesia and a calm environment for anxious patients." },
      { icon: "credit-card", title: "Transparent pricing", desc: "Written treatment estimates up front and 0% EMI on major treatments." }
    ],
    doctors: [
      { name: "Dr. Siddharth Menon", qualification: "BDS, MDS (Prosthodontics & Implantology)", role: "Founder & Implantologist", experience: "15 years", languages: "English, Hindi, Malayalam, Kannada", bio: "Has placed over 3,000 implants. Fellow of the International Congress of Oral Implantologists." },
      { name: "Dr. Pooja Hegde", qualification: "BDS, MDS (Orthodontics)", role: "Consultant Orthodontist", experience: "10 years", languages: "English, Hindi, Kannada", bio: "Certified invisible aligner provider. Treats complex bite issues in teens and adults." },
      { name: "Dr. Farhan Ali", qualification: "BDS, MDS (Conservative Dentistry & Endodontics)", role: "Consultant Endodontist", experience: "9 years", languages: "English, Hindi, Urdu", bio: "Specialises in single-sitting and microscopic root canal treatment and smile restorations." },
      { name: "Dr. Shruti Bhat", qualification: "BDS, MDS (Paediatric Dentistry)", role: "Paediatric Dentist", experience: "7 years", languages: "English, Hindi, Kannada, Tulu", bio: "Makes dental visits fun for children, with a special interest in preventive care." }
    ],
    testimonials: [
      { name: "Rahul Krishnan", location: "Koramangala, Bengaluru", treatment: "Root canal treatment", rating: 5, text: "I had been avoiding my RCT for months. Dr. Ali finished it in one sitting and I honestly felt nothing. Wish I had come sooner." },
      { name: "Divya Prakash", location: "HSR Layout, Bengaluru", treatment: "Invisible aligners", rating: 5, text: "Dr. Hegde showed me a 3D preview of my smile before starting. Ten months later it looks exactly like that preview." },
      { name: "Lakshmi Iyengar", location: "Indiranagar, Bengaluru", treatment: "Kids' dentistry", rating: 5, text: "My six-year-old actually looks forward to dental visits now. The team is so patient with children." }
    ],
    faqs: [
      { q: "Is root canal treatment painful?", a: "With modern anaesthesia and rotary instruments, RCT is usually no more uncomfortable than a filling. Most patients return to work the same day." },
      { q: "How long do dental implants last?", a: "With good oral hygiene and regular check-ups, implants can last 20 years or more, often a lifetime." },
      { q: "How often should I get my teeth cleaned?", a: "We recommend a check-up and professional cleaning every 6 months to prevent cavities and gum disease." },
      { q: "Do you accept dental insurance?", a: "We provide detailed invoices for reimbursement and are empanelled with select corporate insurance partners. Please call us to confirm." },
      { q: "Do you handle dental emergencies?", a: "Yes. Call or WhatsApp us for same-day emergency appointments for pain, swelling or broken teeth." }
    ],
    contact: {
      address: ["No. 118, 80 Feet Road", "6th Block, Koramangala", "Bengaluru, Karnataka 560095"],
      landmark: "Above Third Wave Coffee",
      phone: "+91 80500 23456",
      whatsapp: "+91 80500 23456",
      email: "smile@yourclinic.in",
      timings: [
        { days: "Monday – Saturday", hours: "9:30 AM – 8:30 PM" },
        { days: "Sunday", hours: "10:00 AM – 2:00 PM (emergencies)" }
      ]
    }
  },

  ivf: {
    label: "IVF",
    whatsappMessage: "Hi, I want to book an IVF consultation.",
    name: "Fertility & IVF Centre",
    logoIcon: "heart",
    tagline: "Every journey to parenthood deserves hope.",
    theme: {
      primary: "#7e22ce",
      primaryDark: "#581c87",
      accent: "#f97316",
      soft: "#faf5ff",
      gradient: "linear-gradient(135deg, #6b21a8 0%, #a855f7 50%, #f9a8d4 100%)"
    },
    hero: {
      eyebrow: "IVF · IUI · Fertility Preservation",
      headline: "Compassionate fertility care, guided by science.",
      subheadline:
        "Personalised treatment plans, an advanced embryology lab and a dedicated counsellor by your side at every step of your journey to parenthood.",
      stats: [
        { value: "20+", label: "Years in reproductive medicine" },
        { value: "8,000+", label: "Families supported" },
        { value: "1:1", label: "Dedicated fertility counsellor" }
      ]
    },
    services: [
      { icon: "flask", name: "In Vitro Fertilisation (IVF)", desc: "Complete IVF cycles with individualised stimulation protocols and close monitoring.", duration: "4–6 weeks", price: "₹1,40,000" },
      { icon: "target", name: "ICSI", desc: "Intracytoplasmic sperm injection for male-factor infertility and previous fertilisation failure.", duration: "Per cycle", price: "₹1,60,000" },
      { icon: "heart", name: "IUI (Intrauterine Insemination)", desc: "A simpler, less invasive first-line fertility treatment with ovulation tracking.", duration: "Per cycle", price: "₹12,000" },
      { icon: "search", name: "Fertility Assessment", desc: "AMH, ultrasound, semen analysis and hormone profiling to understand the root cause.", duration: "1–2 visits", price: "₹4,500" },
      { icon: "layers", name: "Egg & Embryo Freezing", desc: "Vitrification to preserve fertility for medical or personal reasons, with secure storage.", duration: "2–3 weeks", price: "₹85,000" },
      { icon: "user", name: "Male Infertility Clinic", desc: "Andrology consultation, advanced semen tests and surgical sperm retrieval (PESA/TESA).", duration: "45 min", price: "₹1,500" },
      { icon: "activity", name: "Hysteroscopy & Laparoscopy", desc: "Minimally invasive diagnosis and correction of uterine and tubal factors.", duration: "Day care", price: "₹35,000" },
      { icon: "message-circle", name: "Fertility Counselling", desc: "Emotional support, nutrition guidance and clear explanations throughout treatment.", duration: "45 min", price: "Complimentary" }
    ],
    why: [
      { icon: "flask", title: "Advanced embryology lab", desc: "ISO-class clean room, time-lapse embryo monitoring and laser-assisted hatching." },
      { icon: "users", title: "Personalised protocols", desc: "No one-size-fits-all. Each plan is built around your reports and history." },
      { icon: "credit-card", title: "Transparent packages", desc: "All-inclusive cycle pricing with no hidden costs, plus EMI and insurance support." },
      { icon: "message-circle", title: "Emotional support", desc: "A dedicated counsellor and coordinator who stay with you from first visit to pregnancy." }
    ],
    doctors: [
      { name: "Dr. Shalini Deshpande", qualification: "MBBS, MS (Obstetrics & Gynaecology), Fellowship in Reproductive Medicine", role: "Medical Director & IVF Specialist", experience: "20 years", languages: "English, Hindi, Marathi", bio: "Has guided thousands of couples through fertility treatment. Special interest in recurrent IVF failure and PCOS." },
      { name: "Dr. Neha Joshi", qualification: "MBBS, DNB (OBG), FRM", role: "Consultant Fertility Specialist", experience: "11 years", languages: "English, Hindi, Gujarati", bio: "Focuses on fertility preservation, egg freezing and minimally invasive gynaecological surgery." },
      { name: "Dr. Amit Saxena", qualification: "MBBS, MS, MCh (Urology), Fellowship in Andrology", role: "Consultant Andrologist", experience: "13 years", languages: "English, Hindi", bio: "Leads the male infertility clinic, including surgical sperm retrieval and microsurgical procedures." },
      { name: "Dr. Revathi Subramanian", qualification: "M.Sc, PhD (Clinical Embryology)", role: "Chief Embryologist", experience: "15 years", languages: "English, Tamil, Hindi", bio: "Oversees the embryology lab, ICSI, vitrification and time-lapse embryo culture." }
    ],
    testimonials: [
      { name: "Anjali & Manish", location: "Baner, Pune", treatment: "IVF", rating: 5, text: "After two failed cycles elsewhere we had almost lost hope. Dr. Deshpande reviewed everything from scratch. Our daughter is now 8 months old." },
      { name: "Swati Patil", location: "Kothrud, Pune", treatment: "IUI", rating: 5, text: "They suggested trying IUI before jumping to IVF. The honesty and the counselling sessions made this stressful time so much easier." },
      { name: "Rakesh & Pallavi", location: "Hinjewadi, Pune", treatment: "ICSI", rating: 5, text: "The coordinator answered every WhatsApp message, even late at night. We always knew what was happening and why." }
    ],
    faqs: [
      { q: "When should we consider seeing a fertility specialist?", a: "If you are under 35 and have been trying for 12 months, or over 35 and trying for 6 months, it is a good time to get evaluated. Earlier if there are known issues such as PCOS or irregular cycles." },
      { q: "What are your IVF success rates?", a: "Success depends on age, egg reserve and other factors. During your consultation we share realistic, age-specific expectations based on your reports rather than a single headline number." },
      { q: "How much does an IVF cycle cost?", a: "Our all-inclusive IVF package starts at ₹1,40,000, covering consultations, monitoring, egg retrieval, lab work and embryo transfer. Medicines vary by protocol." },
      { q: "Is IVF treatment painful?", a: "Most steps involve only mild discomfort. Egg retrieval is done under short anaesthesia and patients usually go home within a few hours." },
      { q: "Do you offer EMI or financing?", a: "Yes. We partner with leading healthcare finance providers for no-cost EMI options and assist with insurance documentation where applicable." }
    ],
    contact: {
      address: ["Sai Krupa House, Survey No. 27", "Baner–Pashan Link Road, Baner", "Pune, Maharashtra 411045"],
      landmark: "Next to Balewadi High Street",
      phone: "+91 77700 34567",
      whatsapp: "+91 77700 34567",
      email: "care@yourclinic.in",
      timings: [
        { days: "Monday – Saturday", hours: "9:00 AM – 7:00 PM" },
        { days: "Sunday", hours: "By appointment only" }
      ]
    }
  },

  eye: {
    label: "Eye Clinic",
    whatsappMessage: "Hi, I want to book an Eye Clinic appointment.",
    name: "Eye Hospital",
    logoIcon: "eye",
    tagline: "Clear vision for every stage of life.",
    theme: {
      primary: "#3730a3",
      primaryDark: "#1e1b4b",
      accent: "#f59e0b",
      soft: "#eef2ff",
      gradient: "linear-gradient(135deg, #312e81 0%, #4f46e5 50%, #67e8f9 100%)"
    },
    hero: {
      eyebrow: "Cataract · LASIK · Retina · Glaucoma",
      headline: "See the world clearly again.",
      subheadline:
        "Comprehensive eye care from experienced ophthalmologists, with bladeless cataract surgery, advanced LASIK and specialist retina and glaucoma clinics under one roof.",
      stats: [
        { value: "25+", label: "Years of eye care" },
        { value: "60,000+", label: "Surgeries performed" },
        { value: "5", label: "Super-speciality clinics" }
      ]
    },
    services: [
      { icon: "eye", name: "Comprehensive Eye Check-up", desc: "Vision test, eye pressure, retina screening and spectacle prescription in one visit.", duration: "45–60 min", price: "₹700" },
      { icon: "sun", name: "Cataract Surgery", desc: "Bladeless, stitchless phaco surgery with premium monofocal, toric and multifocal lenses.", duration: "Day care", price: "₹25,000" },
      { icon: "zap", name: "LASIK & SMILE", desc: "Freedom from glasses with Contoura LASIK, SMILE and ICL after detailed suitability testing.", duration: "Day care", price: "₹45,000" },
      { icon: "crosshair", name: "Retina Clinic", desc: "Diabetic retinopathy screening, OCT, retinal lasers and intravitreal injections.", duration: "60 min", price: "₹1,200" },
      { icon: "activity", name: "Glaucoma Care", desc: "Early detection with visual fields and OCT, plus medical, laser and surgical management.", duration: "45 min", price: "₹1,000" },
      { icon: "users", name: "Paediatric Eye Care & Squint", desc: "Vision screening, myopia control, lazy eye and squint correction for children.", duration: "45 min", price: "₹900" },
      { icon: "layers", name: "Cornea & Dry Eye Clinic", desc: "Treatment for keratoconus, corneal infections and chronic dry eye, including C3R.", duration: "45 min", price: "₹1,000" },
      { icon: "glasses", name: "Optical & Contact Lenses", desc: "In-house optical store with branded frames, progressive lenses and contact lens fitting.", duration: "30 min", price: "₹1,500" }
    ],
    why: [
      { icon: "award", title: "Fellowship-trained surgeons", desc: "Specialists trained at Sankara Nethralaya, L V Prasad and Aravind Eye Hospitals." },
      { icon: "monitor", title: "Advanced diagnostics", desc: "OCT, topography, biometry and visual field analysers for accurate decisions." },
      { icon: "shield", title: "Cashless insurance", desc: "Empanelled with leading insurers and TPAs, including CGHS and ECHS." },
      { icon: "clock", title: "Same-day surgery", desc: "Most cataract and LASIK patients go home within a few hours of their procedure." }
    ],
    doctors: [
      { name: "Dr. Ramesh Venkataraman", qualification: "MBBS, MS (Ophthalmology), FRCS (Glasgow)", role: "Chairman & Senior Cataract Surgeon", experience: "25 years", languages: "English, Tamil, Hindi", bio: "Has performed over 40,000 cataract surgeries. Pioneer of micro-incision phaco in South India." },
      { name: "Dr. Deepa Krishnamurthy", qualification: "MBBS, MS (Ophthalmology), Fellowship in Cornea & Refractive Surgery", role: "Consultant LASIK & Cornea Surgeon", experience: "14 years", languages: "English, Tamil, Kannada", bio: "Specialises in Contoura LASIK, SMILE, ICL and keratoconus management." },
      { name: "Dr. Harish Chandran", qualification: "MBBS, DNB (Ophthalmology), FICO, Fellowship in Vitreo-Retina", role: "Consultant Retina Specialist", experience: "12 years", languages: "English, Tamil, Malayalam", bio: "Treats diabetic retinopathy, macular degeneration and retinal detachment." },
      { name: "Dr. Kavitha Rajan", qualification: "MBBS, MS (Ophthalmology), Fellowship in Paediatric Ophthalmology", role: "Paediatric & Squint Specialist", experience: "10 years", languages: "English, Tamil, Telugu", bio: "Leads the myopia control programme and paediatric squint surgery service." }
    ],
    testimonials: [
      { name: "S. Balasubramanian", location: "Anna Nagar, Chennai", treatment: "Cataract surgery", rating: 5, text: "My father had surgery on both eyes. The process was smooth, the staff explained everything in Tamil and his vision is excellent now." },
      { name: "Nikhil Raghavan", location: "Velachery, Chennai", treatment: "LASIK", rating: 5, text: "Wore glasses for 15 years. The pre-LASIK tests were very thorough. Back to work in two days with 6/6 vision." },
      { name: "Fathima Begum", location: "T. Nagar, Chennai", treatment: "Retina care", rating: 5, text: "Dr. Chandran caught my diabetic retinopathy early. I'm grateful for the regular follow-ups and clear guidance." }
    ],
    faqs: [
      { q: "Am I suitable for LASIK?", a: "Generally, adults over 18 with a stable prescription for at least a year and healthy corneas are suitable. A detailed pre-LASIK evaluation confirms the best option for you." },
      { q: "How long does cataract surgery take?", a: "The procedure itself takes about 15–20 minutes per eye. You will be at the hospital for 3–4 hours in total and can go home the same day." },
      { q: "Is cataract surgery covered by insurance?", a: "Yes, most health insurance policies cover cataract surgery. We offer cashless treatment with major insurers and TPAs." },
      { q: "How often should I get my eyes checked?", a: "Adults should have a comprehensive eye exam every 1–2 years. People with diabetes or over 40 should be checked annually." },
      { q: "Do you treat eye emergencies?", a: "Yes. Our emergency desk handles injuries, sudden vision loss and severe eye pain. Please call us directly for urgent cases." }
    ],
    contact: {
      address: ["AB-24, 2nd Avenue", "Anna Nagar", "Chennai, Tamil Nadu 600040"],
      landmark: "Near Anna Nagar Tower Park",
      phone: "+91 94440 45678",
      whatsapp: "+91 94440 45678",
      email: "appointments@yourclinic.in",
      timings: [
        { days: "Monday – Saturday", hours: "8:30 AM – 8:00 PM" },
        { days: "Sunday", hours: "9:00 AM – 1:00 PM" },
        { days: "Emergency", hours: "24 × 7" }
      ]
    }
  }
};

window.DEFAULT_SPECIALTY = "dermatology";
