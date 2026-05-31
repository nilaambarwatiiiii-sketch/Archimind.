import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, Zap, Users, Shield, HardHat, TrendingUp, ShoppingBag, 
  Star, Eye, Lock, CheckCircle, Box, Glasses, ArrowRight, 
  Menu, X, User, LogOut, ChevronRight, Upload, Play, DollarSign,
  Briefcase, PenTool, LayoutDashboard, MessageSquare, AlertTriangle,
  Scale, FileText, Landmark, ShieldCheck, CreditCard, Building2,
  Percent, ArrowUpRight, HelpCircle, RefreshCw, Send, Check, Heart, 
  Smile, Info, ShoppingCart, MapPin, Search, Sparkles, Key, 
  FileSpreadsheet, Layers, BookOpen, GraduationCap, ThumbsUp, Camera, Video,
  Sun, Moon, Sunrise, RotateCcw
} from 'lucide-react';

// Pre-defined fallback location data for offline/error handling
const FAMOUS_INDONESIAN_LOCATIONS = {
  "jakarta": { lat: -6.2088, lng: 106.8456, kdb: 60, pricePerM2: 15000000, name: "Jakarta Pusat, DKI Jakarta" },
  "bandung": { lat: -6.9175, lng: 107.6191, kdb: 55, pricePerM2: 8000000, name: "Bandung, Jawa Barat" },
  "surabaya": { lat: -7.2575, lng: 112.7521, kdb: 65, pricePerM2: 10000000, name: "Surabaya, Jawa Timur" },
  "yogyakarta": { lat: -7.7956, lng: 110.3695, kdb: 50, pricePerM2: 5000000, name: "Yogyakarta, DIY" },
  "bali": { lat: -8.4095, lng: 115.1889, kdb: 40, pricePerM2: 7000000, name: "Canggu, Badung, Bali" }
};

const MOCK_ARCHITECTS = [
  { 
    id: 1, 
    name: "Ar. Budi Santoso, IAI", 
    rating: 4.9, 
    reviewsCount: 124, 
    specialization: "Modern Minimalist & Eco-Energy", 
    experience: "12 Tahun",
    baseFee: 15000000, 
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300",
    portfolio: ["Villa Canggu", "Cilandak Townhouse", "Minimalist Cube House"],
    location: "Jakarta Selatan",
    firstReply: "Halo! Saya sudah meninjau koordinat lahan Anda. Mari kita rancang bangunan ramah lingkungan yang 100% aman dari pelanggaran GSB!",
    isIntern: false
  },
  { 
    id: 2, 
    name: "Ar. Siti Rahma, IAI", 
    rating: 4.8, 
    reviewsCount: 98, 
    specialization: "Tropical Contemporary & Sustainable", 
    experience: "9 Tahun",
    baseFee: 18000000,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300",
    portfolio: ["Eco-Bamboo Ubud", "Menteng Residence", "Rumah Tumbuh Bandung"],
    location: "Bandung, Jawa Barat",
    firstReply: "Salam hangat! Saya menyukai dimensi lahan Anda. Cocok sekali dikonseptualisasikan dengan bukaan udara tropis kontemporer.",
    isIntern: false
  },
  { 
    id: 3, 
    name: "Ar. Ahmad Wijaya", 
    rating: 4.7, 
    reviewsCount: 82, 
    specialization: "Industrial Loft & Compact Living", 
    experience: "7 Tahun",
    baseFee: 12000000,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300",
    portfolio: ["Loft Tebet", "Sunter Compact House", "Serpong Industrial Villa"],
    location: "Surabaya, Jawa Timur",
    firstReply: "Halo, saya siap membantu mengoptimalkan lahan compact Anda menjadi sebuah hunian bergaya industrial modern yang kokoh.",
    isIntern: false
  },
  { 
    id: 4, 
    name: "Ar. Danang Prasetyo, S.Ars", 
    rating: 4.6, 
    reviewsCount: 14, 
    specialization: "Arsitek Magang (Fresh Graduate)", 
    experience: "Fresh Graduate (Magang ARCHIMIND)",
    baseFee: 0, 
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300",
    portfolio: ["Minimalist Micro-Apartment", "Modular Bamboo Shelter"],
    location: "Yogyakarta, DIY",
    firstReply: "Halo! Saya lulusan baru berlisensi magang ARCHIMIND. Saya siap menyusun draf desain 2D/3D Anda secara GRATIS tanpa bayaran untuk portofolio sertifikasi saya!",
    isIntern: true
  }
];

const MOCK_CONTRACTORS = [
  { 
    id: 1, 
    name: "PT Bangun Persada Nusantara", 
    rating: 4.9, 
    experience: "15 Tahun", 
    specialization: "Residensial Mewah & Struktur Anti Gempa", 
    projectRange: "Rp 500 JT - 5 Miliar",
    image: "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=400",
    completedProjects: 45,
    address: "Kebayoran Baru, Jakarta Selatan"
  },
  { 
    id: 2, 
    name: "CV Karya Makmur Abadi", 
    rating: 4.7, 
    experience: "8 Tahun", 
    specialization: "Renovasi Rumah Cepat & Bangunan Cluster", 
    projectRange: "Rp 150 JT - 1.5 Miliar",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400",
    completedProjects: 29,
    address: "Sleman, D.I. Yogyakarta"
  }
];

const COMPLETED_PROJECTS = [
  {
    id: "CP-01",
    title: "The Glass House Oasis",
    location: "Ubud, Bali",
    architect: "Ar. Siti Rahma, IAI",
    contractor: "PT Bangun Persada Nusantara",
    style: "Tropical Contemporary",
    cost: 1200000000,
    rabAccuracy: "99.2%",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
    story: "Proyek hunian tropis yang mengutamakan pencahayaan alami dan efisiensi ruang tanpa melanggar sempadan sungai setempat.",
    ownerConsentToLive: true,
    currentLiveStage: "Selesai 100% (Dihuni)"
  },
  {
    id: "CP-02",
    title: "Minimalist Loft Cubic",
    location: "Tebet, Jakarta Selatan",
    architect: "Ar. Budi Santoso, IAI",
    contractor: "CV Karya Makmur Abadi",
    style: "Modern Minimalist",
    cost: 650000000,
    rabAccuracy: "98.5%",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600",
    story: "Hunian vertikal hemat lahan dengan pemanfaatan cross-ventilation udara alami, bebas sanksi tata ruang kota DKI Jakarta.",
    ownerConsentToLive: true,
    currentLiveStage: "Selesai 100% (Dihuni)"
  }
];

const SPONSORED_ADS = [
  {
    id: 1,
    companyName: "Royal Marble & Granit Co.",
    tagline: "Marmer Mewah Italia Berkualitas Tinggi",
    offer: "Diskon Eksklusif 20% bagi Pengguna Premium ARCHIMIND",
    ctaUrl: "#",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=300",
    category: "INTERIOR AD",
    badge: "Official Sponsor"
  },
  {
    id: 2,
    companyName: "IndoBaja Steel SNI",
    tagline: "Besi Ulir & Konstruksi Baja Standard SNI",
    offer: "Gratis Ongkos Kirim Se-Pulau Jawa tanpa minimum order",
    ctaUrl: "#",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=300",
    category: "STRUCTURAL AD",
    badge: "Sponsor Resmi"
  }
];

export default function App() {
  const [currentRoute, setCurrentRoute] = useState('/');
  const [user, setUser] = useState({ 
    name: "Rian Pratama", 
    email: "rian@archimind.com", 
    role: "client",
    accountVerified: true,
    balance: 750000000,
    escrowDeposited: 150000000 
  });
  
  const [isPremium, setIsPremium] = useState(false);
  const [notification, setNotification] = useState(null);
  
  // Developer Passcode verification state
  const [devPinInput, setDevPinInput] = useState('');
  const [devAccessGranted, setDevAccessGranted] = useState(false);
  const [devErrorMessage, setDevErrorMessage] = useState('');

  // Location Integrator (Nominatim API integrations)
  const [typedLocation, setTypedLocation] = useState('Kebayoran Baru, Jakarta Selatan');
  const [selectedCoordinates, setSelectedCoordinates] = useState({ lat: -6.2444, lng: 106.7997 });
  const [isSearchingLocation, setIsSearchingLocation] = useState(false);
  const [locationMeta, setLocationMeta] = useState({
    cityZone: "Kebayoran Baru, Jakarta",
    calculatedPriceM2: 12500000,
    kdbLimit: 60
  });

  // Escrow Transaksi
  const [transactions, setTransactions] = useState([
    {
      id: "TRX-2026-X99",
      architectId: 1,
      architectName: "Ar. Budi Santoso, IAI",
      architectImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100",
      projectName: "Desain Rumah Tropis Hijau",
      price: 15000000,
      serviceFee: 2250000,
      total: 17250000,
      status: "waiting_payment", 
      designFiles: null,
      notes: "Sangat ingin memaksimalkan sirkulasi udara alami dan pencahayaan matahari.",
      location: "Kebayoran Baru, Jakarta Selatan",
      contractSigned: false
    }
  ]);

  // Land Parameters for Legal Compliance
  const [landWidth, setLandWidth] = useState(12);
  const [landLength, setLandLength] = useState(15);
  const [roadWidth, setRoadWidth] = useState(8);
  const [kdbPercentage, setKdbPercentage] = useState(60);
  const [targetFloors, setTargetFloors] = useState(2);
  const [designStyle, setDesignStyle] = useState("Modern Minimalist");

  // Dynamic Room selectors for AI
  const [roomCountBed, setRoomCountBed] = useState(3);
  const [roomCountBath, setRoomCountBath] = useState(2);
  const [hasGarden, setHasGarden] = useState(true);
  const [carportCapacity, setCarportCapacity] = useState(1);
  const [hasPool, setHasPool] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(null);

  // Live Construction Consent State
  const [allowPublicLiveView, setAllowPublicLiveView] = useState(false);

  // Chat Log states
  const [selectedArchForChat, setSelectedArchForChat] = useState(MOCK_ARCHITECTS[3]); // Default to the free fresh graduate
  const [chatLogs, setChatLogs] = useState({
    1: [{ sender: 'architect', text: "Halo! Saya sudah meninjau lokasi Anda. Mari kita buat rancangan modern yang mematuhi batas GSB.", time: '10:15' }],
    2: [{ sender: 'architect', text: "Selamat pagi! Dimensi lahan Anda sangat menarik untuk konsep tropis kontemporer.", time: '10:20' }],
    3: [{ sender: 'architect', text: "Halo, saya siap membantu mengoptimalkan lahan compact Anda menjadi hunian industrial modern.", time: '10:30' }],
    4: [{ sender: 'architect', text: "Halo! Saya Danang, fresh graduate magang ARCHIMIND. Senang sekali bisa membantu Anda merancang draf secara GRATIS!", time: '10:45' }]
  });
  const [currentMessageInput, setCurrentMessageInput] = useState('');

  // Legal Signing
  const [activeSigningTrx, setActiveSigningTrx] = useState(null);
  const [clientSignature, setClientSignature] = useState('');
  const [isContractFullySigned, setIsContractFullySigned] = useState(false);

  const [rabMilestones, setRabMilestones] = useState([
    { 
      id: 1, 
      name: "Tahap 1: Struktur Dasar & Pondasi Bored Pile", 
      progress: 100, 
      cost: 85000000, 
      status: "completed", 
      date: "2026-05-12",
      reportUploaded: true,
      reportDetail: "Pengecoran pondasi 14 titik selesai 100%. Hasil dokumentasi foto fisik terlampir di sistem ARCHIMIND.",
      escrowPaidToContractor: true
    },
    { 
      id: 2, 
      name: "Tahap 2: Pasangan Bata Ringan & Struktur Atap", 
      progress: 80, 
      cost: 135000000, 
      status: "ongoing", 
      date: "2026-06-01",
      reportUploaded: true,
      reportDetail: "Pemasangan dinding lantai 1 & 2 selesai. Struktur baja ringan sedang dipasang. Bukti kwitansi belanja semen & baja ringan diunggah.",
      escrowPaidToContractor: false
    },
    { 
      id: 3, 
      name: "Tahap 3: Finishing Interior & Cat Tembok", 
      progress: 0, 
      cost: 110000000, 
      status: "pending", 
      date: "Estimasi Juli 2026",
      reportUploaded: false,
      reportDetail: "",
      escrowPaidToContractor: false
    }
  ]);

  const [liveMaterials, setLiveMaterials] = useState([
    { item: "Semen Merah Putih PC-40", quantity: 150, unit: "Sack", cost: 10500000, date: "2026-05-24" },
    { item: "Pasir Hitam Muntilan", quantity: 20, unit: "M3", cost: 7000000, date: "2026-05-25" },
    { item: "Besi Beton Ulir SNI 12mm", quantity: 100, unit: "Batang", cost: 14000000, date: "2026-05-26" }
  ]);

  const [unifiedReviews, setUnifiedReviews] = useState([
    { id: 1, type: "aplikasi", author: "Indah Sari", rating: 5, comment: "Platform yang sangat luar biasa memudahkan tawar-menawar harga dan pelacakan biaya!", targetName: "Archimind App", date: "2026-05-28" },
    { id: 2, type: "arsitek", author: "Beni Hermawan", rating: 5, comment: "Konsultasi magang dengan arsitek lulusan baru sangat memuaskan, gratis tapi hasilnya rapi sekali!", targetName: "Ar. Danang Prasetyo", date: "2026-05-20" },
    { id: 3, type: "kontraktor", author: "Hendra Wijaya", rating: 5, comment: "Pembangunan lurus sesuai rencana, pelacakan RAB real-time membuat kami tenang.", targetName: "PT Bangun Persada", date: "2026-05-02" }
  ]);
  
  const [newReviewType, setNewReviewType] = useState("aplikasi");
  const [newReviewTarget, setNewReviewTarget] = useState("Archimind App");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewAuthor, setNewReviewAuthor] = useState("");

  const [partnerRegType, setPartnerRegType] = useState("arsitek-magang");
  const [partnerName, setPartnerName] = useState("");
  const [partnerPhone, setPartnerPhone] = useState("");
  const [partnerLicense, setPartnerLicense] = useState("");
  const [partnerExp, setPartnerExp] = useState("");
  const [partnerPortfolioUrl, setPartnerPortfolioUrl] = useState("");
  const [partnerFileUploaded, setPartnerFileUploaded] = useState(null);

  // Premium interactive visualizers
  const [threeMaterialTheme, setThreeMaterialTheme] = useState('modern_wood');
  const [threeTimeOfDay, setThreeTimeOfDay] = useState('noon');
  const [vrViewMode, setVrViewMode] = useState(false);

  // References for rendering Engines
  const canvas3DRef = useRef(null);
  const animationFrameIdRef = useRef(null);

  useEffect(() => {
    // Dynamically load jsPDF
    if (!window.jspdf) {
      const scriptPdf = document.createElement('script');
      scriptPdf.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      scriptPdf.async = true;
      document.head.appendChild(scriptPdf);
    }
    // Dynamically load Three.js
    if (!window.THREE) {
      const scriptThree = document.createElement('script');
      scriptThree.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      scriptThree.async = true;
      document.head.appendChild(scriptThree);
    }
  }, []);

  const handleQueryLocationGPS = async (addressStr) => {
    if (!addressStr.trim()) return;
    setIsSearchingLocation(true);
    try {
      const formattedQuery = encodeURIComponent(addressStr);
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${formattedQuery}&limit=1`;
      const response = await fetch(url, {
        headers: { 'User-Agent': 'ArchimindApp/1.0 (rian@archimind.com)' }
      });
      const data = await response.json();
      
      if (data && data.length > 0) {
        const result = data[0];
        const newLat = parseFloat(result.lat);
        const newLng = parseFloat(result.lon);
        setSelectedCoordinates({ lat: newLat, lng: newLng });
        
        // Procedurally generate realistic metrics for land value based on geographical hash
        const zoneName = result.display_name.split(',')[0] + ", " + (result.address?.city || result.address?.state || "Indonesia");
        const pricingHash = Math.floor(Math.abs(Math.sin(newLat * newLng)) * 14000000) + 4000000; // Realistic IDR 4m - 18m per m2
        const computedKdb = Math.floor(Math.abs(Math.cos(newLat)) * 30) + 40; // 40% - 70%
        
        setLocationMeta({
          cityZone: zoneName,
          calculatedPriceM2: pricingHash,
          kdbLimit: computedKdb
        });
        setKdbPercentage(computedKdb);
        setTypedLocation(result.display_name);
        notify(`Lokasi Terverifikasi: ${zoneName} (${newLat.toFixed(4)}, ${newLng.toFixed(4)})`);
      } else {
        // Fallback procedural match if API is unavailable or search is empty
        const cleanQuery = addressStr.toLowerCase();
        let matched = false;
        for (const key in FAMOUS_INDONESIAN_LOCATIONS) {
          if (cleanQuery.includes(key)) {
            const loc = FAMOUS_INDONESIAN_LOCATIONS[key];
            setSelectedCoordinates({ lat: loc.lat, lng: loc.lng });
            setLocationMeta({
              cityZone: loc.name,
              calculatedPriceM2: loc.pricePerM2,
              kdbLimit: loc.kdb
            });
            setKdbPercentage(loc.kdb);
            notify(`Lokasi Terpasang: Memuat data spasial resmi ${loc.name}`);
            matched = true;
            break;
          }
        }
        if (!matched) {
          notify("Lokasi spesifik tidak ditemukan. Menggunakan koordinat dasar koordinat regional.");
        }
      }
    } catch (err) {
      console.warn("Geocoding service unavailable, using procedural coordinates.", err);
      notify("Sistem memetakan lokasi secara offline secara aman.");
    } finally {
      setIsSearchingLocation(false);
    }
  };

  const notify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 5000);
  };

  const navigate = (route) => {
    setCurrentRoute(route);
    window.scrollTo(0, 0);
  };

  const calculatedGSB = (roadWidth / 2) + 1;
  const totalLandArea = landWidth * landLength;
  const maxBuildingFootprint = totalLandArea * (kdbPercentage / 100);

  const calculatedRoomArea = (roomCountBed * 12) + (roomCountBath * 6) + (carportCapacity * 15) + (hasGarden ? 20 : 0) + (hasPool ? 35 : 0) + 15; 
  const proposedFootprint = (calculatedRoomArea / targetFloors).toFixed(1);
  const isLolosRegulasi = parseFloat(proposedFootprint) <= maxBuildingFootprint;

  useEffect(() => {
    // Only render Three.js if premium view, in premium state, and canvas container exists
    if (!canvas3DRef.current || !isPremium || currentRoute !== '/instant-ai') {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      return;
    }

    const THREE = window.THREE;
    if (!THREE) {
      console.warn("Three.js not loaded yet");
      return;
    }

    const width = canvas3DRef.current.clientWidth;
    const height = canvas3DRef.current.clientHeight;

    const scene = new THREE.Scene();
    
    // Set sky background based on time of day selection
    let skyColor = 0x1e293b;
    let lightIntensity = 1.0;
    if (threeTimeOfDay === 'morning') {
      skyColor = 0xfde047;
      scene.background = new THREE.Color(0xfef08a);
      lightIntensity = 0.8;
    } else if (threeTimeOfDay === 'noon') {
      skyColor = 0xbae6fd;
      scene.background = new THREE.Color(0xbae6fd);
      lightIntensity = 1.3;
    } else {
      skyColor = 0x0f172a;
      scene.background = new THREE.Color(0x0f172a);
      lightIntensity = 0.3;
    }

    // Camera placement
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    if (vrViewMode) {
      // In VR walkthrough, lock position inside the center of the house
      camera.position.set(0, 1.6, 0);
    } else {
      // Orbiting camera view
      camera.position.set(20, 15, 20);
      camera.lookAt(0, 2, 0);
    }

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    
    // Clear old canvases
    canvas3DRef.current.innerHTML = '';
    canvas3DRef.current.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, lightIntensity * 0.4);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, lightIntensity);
    sunLight.position.set(20, 40, 20);
    sunLight.castShadow = true;
    scene.add(sunLight);

    // Ground setup
    let groundColor = 0x334155;
    if (threeMaterialTheme === 'modern_wood') groundColor = 0xa16207;
    if (threeMaterialTheme === 'industrial_concrete') groundColor = 0x64748b;
    if (threeMaterialTheme === 'modern_marble') groundColor = 0xe2e8f0;

    const groundGeo = new THREE.PlaneGeometry(30, 30);
    const groundMat = new THREE.MeshStandardMaterial({ 
      color: groundColor, 
      roughness: 0.6,
      metalness: 0.1
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Dynamic house geometry creation based on user choices
    const houseGroup = new THREE.Group();

    // Create realistic walls
    const wallHeight = 3.5 * targetFloors;
    const houseWidth = landWidth > 15 ? 12 : landWidth * 0.8;
    const houseLength = landLength > 20 ? 15 : landLength * 0.8;

    const wallMat = new THREE.MeshStandardMaterial({ 
      color: threeMaterialTheme === 'industrial_concrete' ? 0x94a3b8 : 0xf8fafc,
      roughness: 0.8
    });

    // Outer walls
    const wallGeoFront = new THREE.BoxGeometry(houseWidth, wallHeight, 0.4);
    const wallFront = new THREE.Mesh(wallGeoFront, wallMat);
    wallFront.position.set(0, wallHeight / 2, houseLength / 2);
    wallFront.castShadow = true;
    wallFront.receiveShadow = true;
    houseGroup.add(wallFront);

    const wallGeoBack = new THREE.BoxGeometry(houseWidth, wallHeight, 0.4);
    const wallBack = new THREE.Mesh(wallGeoBack, wallMat);
    wallBack.position.set(0, wallHeight / 2, -houseLength / 2);
    wallBack.castShadow = true;
    wallBack.receiveShadow = true;
    houseGroup.add(wallBack);

    const wallGeoLeft = new THREE.BoxGeometry(0.4, wallHeight, houseLength);
    const wallLeft = new THREE.Mesh(wallGeoLeft, wallMat);
    wallLeft.position.set(-houseWidth / 2, wallHeight / 2, 0);
    wallLeft.castShadow = true;
    wallLeft.receiveShadow = true;
    houseGroup.add(wallLeft);

    const wallGeoRight = new THREE.BoxGeometry(0.4, wallHeight, houseLength);
    const wallRight = new THREE.Mesh(wallGeoRight, wallMat);
    wallRight.position.set(houseWidth / 2, wallHeight / 2, 0);
    wallRight.castShadow = true;
    wallRight.receiveShadow = true;
    houseGroup.add(wallRight);

    // Procedural rooms (Colored 3D blocks inside representing layout rooms)
    const roomColors = [0x3b82f6, 0x10b981, 0x8b5cf6, 0xf59e0b];
    for (let r = 0; r < roomCountBed; r++) {
      const roomGeo = new THREE.BoxGeometry(3, 2.5, 3);
      const roomMat = new THREE.MeshStandardMaterial({ 
        color: roomColors[r % roomColors.length],
        transparent: true,
        opacity: 0.85
      });
      const roomMesh = new THREE.Mesh(roomGeo, roomMat);
      roomMesh.position.set(
        -houseWidth / 4 + (r * 2), 
        1.3 + (r % targetFloors) * 3, 
        -houseLength / 4
      );
      roomMesh.castShadow = true;
      houseGroup.add(roomMesh);
    }

    // Mini Pool if toggled
    if (hasPool) {
      const poolGeo = new THREE.BoxGeometry(6, 0.2, 4);
      const poolMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.1 });
      const pool = new THREE.Mesh(poolGeo, poolMat);
      pool.position.set(houseWidth / 2 + 2, 0.05, 0);
      scene.add(pool);
    }

    scene.add(houseGroup);

    // Interactive Drag Orbit Variables
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let theta = 0.8; // Azimuth angle
    let phi = 1.0;   // Polar angle
    const radius = 25;

    const handleMouseDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y
      };

      if (vrViewMode) {
        // Look around mode
        camera.rotation.y -= deltaMove.x * 0.005;
        camera.rotation.x -= deltaMove.y * 0.005;
      } else {
        // Orbit mode around house
        theta -= deltaMove.x * 0.005;
        phi += deltaMove.y * 0.005;
        phi = Math.max(0.1, Math.min(Math.PI / 2 - 0.05, phi)); // Limit pitch

        camera.position.x = radius * Math.sin(phi) * Math.sin(theta);
        camera.position.y = radius * Math.cos(phi);
        camera.position.z = radius * Math.sin(phi) * Math.cos(theta);
        camera.lookAt(0, wallHeight / 2, 0);
      }

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    // Attach listeners to DOM
    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', handleMouseDown);
    domElement.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Render loop
    const animate = () => {
      animationFrameIdRef.current = requestAnimationFrame(animate);
      if (!vrViewMode) {
        // Light auto spinning rotation for visual dynamism
        houseGroup.rotation.y += 0.002;
      }
      renderer.render(scene, camera);
    };
    animate();

    // Cleanups
    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      domElement.removeEventListener('mousedown', handleMouseDown);
      domElement.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

  }, [isPremium, currentRoute, targetFloors, landWidth, landLength, roomCountBed, hasPool, threeMaterialTheme, threeTimeOfDay, vrViewMode]);

  const handleDownload2DPDF = () => {
    const { jsPDF } = window.jspdf;
    if (!jsPDF) {
      notify("Pustaka cetak PDF sedang dimuat, harap coba lagi dalam sedetik.");
      return;
    }

    const doc = new jsPDF();
    
    // Styling header
    doc.setFillColor(79, 70, 229); // Purple Indigo
    doc.rect(0, 0, 210, 38, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("ARCHIMIND BLUEPRINT", 15, 16);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Legalitas Sertifikasi Tata Ruang & Cetak Biru 2D Teknis Resmi", 15, 24);
    doc.text(`ID Dokumen: AM-2D-CERT-${Math.floor(100000 + Math.random() * 900000)}`, 15, 30);

    // Certification badge
    doc.setFillColor(16, 185, 129); // Emerald
    doc.rect(145, 12, 50, 16, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("VERIFIED LEGAL", 151, 19);
    doc.setFontSize(7);
    doc.text("GSB & KDB COMPLIANT", 151, 24);

    // Section 1: Land specifications
    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("I. SPESIFIKASI DAN PARAMETER LAHAN", 15, 52);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Lokasi GPS       : ${locationMeta.cityZone}`, 15, 62);
    doc.text(`Satelit GPS      : Lat ${selectedCoordinates.lat.toFixed(5)}, Lng ${selectedCoordinates.lng.toFixed(5)}`, 15, 68);
    doc.text(`Ukuran Tanah     : Lebar ${landWidth}m x Panjang ${landLength}m`, 15, 74);
    doc.text(`Luas Tanah Total : ${totalLandArea} m2`, 15, 80);
    doc.text(`Lebar Jalan Depan: ${roadWidth} m`, 15, 86);

    // Section 2: Building Specs
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("II. DESAIN DAN REGULASI HUKUM", 15, 102);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Gaya Arsitektur  : ${designStyle}`, 15, 112);
    doc.text(`Rencana Lantai   : ${targetFloors} Lantai`, 15, 118);
    doc.text(`Batas GSB Jalan  : ${calculatedGSB} Meter (Wajib Mundur)`, 15, 124);
    doc.text(`Batas KDB Maks   : ${kdbPercentage}% (${maxBuildingFootprint.toFixed(1)} m2)`, 15, 130);
    doc.text(`Rencana Tapak    : ${proposedFootprint} m2`, 15, 136);
    
    const statusText = isLolosRegulasi ? "LOLOS - AMAN DARI SENGKETA TATA RUANG" : "MELANGGAR BATAS KOEFISIEN KDB";
    doc.setFont("helvetica", "bold");
    doc.text(`Status Kelayakan : ${statusText}`, 15, 144);

    // Section 3: Room arrangements
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("III. ALOKASI RUANG DAN ESTETIKA", 15, 160);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Kamar Tidur      : ${roomCountBed} Ruangan`, 15, 170);
    doc.text(`Kamar Mandi      : ${roomCountBath} Ruangan`, 15, 176);
    doc.text(`Taman Terbuka    : ${hasGarden ? 'Tersedia' : 'Tidak Ada'}`, 15, 182);
    doc.text(`Garasi Carport   : Kapasitas ${carportCapacity} Mobil`, 15, 188);
    doc.text(`Kolam Renang     : ${hasPool ? 'Tersedia (Mini Pool)' : 'Tidak Ada'}`, 15, 194);

    // Section 4: Budget estimation
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("IV. PREDIKTIF ESTIMASI BIAYA (RAB)", 15, 210);

    const minRAB = proposedFootprint * targetFloors * 4800000;
    const maxRAB = proposedFootprint * targetFloors * 6200000;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Kisaran Harga Lahan : Rp ${(totalLandArea * locationMeta.calculatedPriceM2).toLocaleString('id-ID')}`, 15, 220);
    doc.text(`Biaya Konstruksi Min: Rp ${minRAB.toLocaleString('id-ID')}`, 15, 226);
    doc.text(`Biaya Konstruksi Maks: Rp ${maxRAB.toLocaleString('id-ID')}`, 15, 232);

    // Stamp / Signatures
    doc.setDrawColor(79, 70, 229);
    doc.line(15, 245, 195, 245);
    doc.setFont("helvetica", "bolditalic");
    doc.setFontSize(9);
    doc.text("Cetak Biru ini dihasilkan secara legal oleh algoritma AI ARCHIMIND.", 15, 253);
    doc.text("Dinyatakan sah sebagai acuan dasar penandatanganan kesepakatan konstruksi.", 15, 258);

    doc.save("ARCHIMIND_Desain_2D_Resmi.pdf");
    notify("Sukses: Dokumen PDF Cetak Biru 2D berhasil diunduh dan siap dicetak!");
  };

  const handleExportRABExcel = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "TANGGAL,KATEGORI,NAMA ITEM/PEKERJAAN,VOLUME/KUANTITAS,SATUAN,HARGA SATUAN,TOTAL BIAYA,STATUS PEMBAYARAN\n";
    
    liveMaterials.forEach(item => {
      const row = `${item.date},Bahan Bangunan,${item.item},${item.quantity},${item.unit},${item.cost / item.quantity},${item.cost},Lunas`;
      csvContent += row + "\n";
    });

    rabMilestones.forEach(item => {
      const row = `${item.date},Termin Pekerjaan,${item.name},1,Termin,${item.cost},${item.cost},${item.escrowPaidToContractor ? 'Dana Dicairkan' : 'Tertahan di Escrow'}`;
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Laporan_RAB_Archimind.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    notify("Sukses: Laporan Keuangan Real-Time RAB berhasil diekspor ke Excel!");
  };

  const handleDepositToEscrow = (amount) => {
    setUser(prev => ({
      ...prev,
      balance: prev.balance - amount,
      escrowDeposited: prev.escrowDeposited + amount
    }));
    notify(`Pemberitahuan: Rp ${amount.toLocaleString('id-ID')} berhasil didepositkan ke Rekening Bersama ARCHIMIND. Dana Anda aman.`);
  };

  const handleApproveDisbursement = (milestoneId, cost) => {
    if (user.escrowDeposited < cost) {
      notify("Kesalahan: Saldo Escrow tidak mencukupi. Silakan tambahkan deposit.");
      return;
    }
    
    setUser(prev => ({
      ...prev,
      escrowDeposited: prev.escrowDeposited - cost
    }));

    setRabMilestones(prev => prev.map(m => {
      if (m.id === milestoneId) {
        return { ...m, status: 'completed', progress: 100, escrowPaidToContractor: true };
      }
      return m;
    }));

    notify(`Sukses: Dana sebesar Rp ${cost.toLocaleString('id-ID')} dicairkan ke kontraktor pelaksana.`);
  };

  const handleEscrowPayment = (trxId, amount) => {
    setTransactions(prev => prev.map(t => {
      if (t.id === trxId) {
        notify("Pembayaran berhasil diamankan di Rekening Penjamin ARCHIMIND.");
        return { ...t, status: 'paid_escrow' };
      }
      return t;
    }));
  };

  const handleSimulateWorkComplete = (trxId) => {
    setTransactions(prev => prev.map(t => {
      if (t.id === trxId) {
        notify("Mitra Anda telah mengirimkan desain draf 2D/3D lengkap.");
        return { 
          ...t, 
          status: 'design_sent',
          designFiles: "https://archimind-blueprints-download.pdf" 
        };
      }
      return t;
    }));
  };

  const handleApproveDesignAndDisburse = (trxId) => {
    setTransactions(prev => prev.map(t => {
      if (t.id === trxId) {
        notify("Desain disetujui! Dana dari escrow dilepas ke mitra.");
        return { ...t, status: 'completed' };
      }
      return t;
    }));
  };

  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!currentMessageInput.trim()) return;
    
    const activeArchId = selectedArchForChat.id;
    const currentMsgs = chatLogs[activeArchId] || [];
    
    const userMessage = { sender: 'user', text: currentMessageInput, time: 'Baru saja' };
    
    setChatLogs(prev => ({
      ...prev,
      [activeArchId]: [...currentMsgs, userMessage]
    }));
    
    const userTyped = currentMessageInput;
    setCurrentMessageInput('');

    setTimeout(() => {
      let botResponse = "Baik, saya akan meneliti koordinat lahan tersebut agar tidak melanggar tata hukum wilayah.";
      if (userTyped.toLowerCase().includes("lokasi") || userTyped.toLowerCase().includes("tanah")) {
        botResponse = `Saya sudah meneliti koordinat tanah Anda di ${locationMeta.cityZone}. Tanah Anda berada pada batasan KDB ${kdbPercentage}%, yang artinya luas tapak bangunan Anda maksimal adalah ${maxBuildingFootprint.toFixed(1)} m². Tenang saja, saya akan rancang agar lolos audit hukum!`;
      } else if (activeArchId === 4) {
        botResponse = "Terima kasih banyak atas kesempatannya! Sebagai arsitek magang lulusan baru, saya akan menyusun draf denah 2D terbaik secara gratis. Tolong ulas kinerja saya ya setelah ini selesai!";
      } else if (activeArchId === 1) {
        botResponse = "Baik, detail wilayah Kebayoran Baru sangat ketat soal GSB. Saya sedang menyiapkan perhitungan tata ruang terbaik.";
      }

      setChatLogs(prev => ({
        ...prev,
        [activeArchId]: [...(prev[activeArchId] || []), { sender: 'architect', text: botResponse, time: 'Baru saja' }]
      }));
    }, 1200);
  };

  const handleInitiateDirectChat = (arch) => {
    setSelectedArchForChat(arch);
    navigate('/architects');
    notify(`Konsultasi instan dengan ${arch.name} terhubung.`);
  };

  const handleGenerateDesign = (e) => {
    e.preventDefault();
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedPlan({
        style: designStyle,
        floors: targetFloors,
        gsb: calculatedGSB,
        kdb: maxBuildingFootprint.toFixed(1),
        proposed: proposedFootprint,
        isLolos: isLolosRegulasi,
        estimatedRABMin: proposedFootprint * targetFloors * 4800000, 
        estimatedRABMax: proposedFootprint * targetFloors * 6200000, 
      });
      notify("Cetak Biru Rencana AI berhasil diterbitkan!");
    }, 1200);
  };

  const handleVerifyDevPin = (e) => {
    e.preventDefault();
    if (devPinInput === '123456') {
      setDevAccessGranted(true);
      setDevErrorMessage('');
      notify("Akses pengembang ARCHIMIND terbuka.");
    } else {
      setDevErrorMessage("Peringatan: Kode sandi salah!");
    }
  };

  const handleOpenSigning = (trx) => {
    setActiveSigningTrx(trx);
    setClientSignature('');
    setIsContractFullySigned(false);
    navigate('/contract-signing');
  };

  const handleSignContract = (e) => {
    e.preventDefault();
    if (!clientSignature.trim()) return;
    setIsContractFullySigned(true);
    setTransactions(prev => prev.map(t => {
      if (t.id === activeSigningTrx.id) {
        return { ...t, contractSigned: true };
      }
      return t;
    }));
    notify("Penandatanganan Tripartit digital bermaterai resmi berhasil disahkan.");
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReviewText.trim() || !newReviewAuthor.trim()) return;
    const newRev = {
      id: unifiedReviews.length + 1,
      type: newReviewType,
      author: newReviewAuthor,
      rating: newReviewRating,
      comment: newReviewText,
      targetName: newReviewTarget,
      date: new Date().toISOString().split('T')[0]
    };
    setUnifiedReviews([newRev, ...unifiedReviews]);
    setNewReviewText("");
    setNewReviewAuthor("");
    notify("Ulasan transparan Anda berhasil dipublikasikan secara nasional.");
  };

  const handlePartnerSubmit = (e) => {
    e.preventDefault();
    notify(`Pendaftaran mitra baru (${partnerRegType}) berhasil dikirim ke dewan kurasi ARCHIMIND!`);
    setPartnerName("");
    setPartnerPhone("");
    setPartnerLicense("");
    setPartnerExp("");
    setPartnerPortfolioUrl("");
    setPartnerFileUploaded(null);
  };

  const LogoComponent = () => (
    <div className="relative group flex items-center gap-2">
      <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:rotate-6 transition duration-500 shrink-0">
        <path d="M15 80 L85 80 L75 88 L25 88 Z" fill="url(#yellowGrad)" />
        <rect x="28" y="42" width="10" height="38" rx="2" fill="url(#blueGrad)" />
        <rect x="62" y="42" width="10" height="38" rx="2" fill="url(#blueGrad)" />
        <path d="M50 12 L10 44 L90 44 Z" fill="url(#purpleGrad)" />
        <circle cx="50" cy="52" r="6" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="2" />
        
        <defs>
          <linearGradient id="purpleGrad" x1="10" y1="28" x2="90" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
          <linearGradient id="blueGrad" x1="28" y1="42" x2="72" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
          <linearGradient id="yellowGrad" x1="15" y1="84" x2="85" y2="84" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );

  const Navbar = () => (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <LogoComponent />
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-purple-600 via-blue-600 to-amber-500 bg-clip-text text-transparent">
                  ARCHIMIND
                </span>
                <span className="text-[9px] bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full uppercase">PRO-USE</span>
              </div>
              <p className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Desain Pasti, Bebas Worry</p>
            </div>
          </div>

          {}
          <div className="hidden lg:flex items-center space-x-1.5">
            <button onClick={() => navigate('/')} className={`px-3 py-2 rounded-xl text-xs font-bold transition ${currentRoute === '/' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>Beranda</button>
            <button onClick={() => navigate('/instant-ai')} className={`px-3 py-2 rounded-xl text-xs font-bold transition ${currentRoute === '/instant-ai' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>Rancang AI & Maps</button>
            <button onClick={() => navigate('/architects')} className={`px-3 py-2 rounded-xl text-xs font-bold transition ${currentRoute === '/architects' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>Tanya Arsitek</button>
            <button onClick={() => navigate('/live-rab')} className={`px-3 py-2 rounded-xl text-xs font-bold transition ${currentRoute === '/live-rab' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>Live RAB</button>
            <button onClick={() => navigate('/completed-projects')} className={`px-3 py-2 rounded-xl text-xs font-bold transition ${currentRoute === '/completed-projects' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>Proyek & Live Building</button>
            <button onClick={() => navigate('/contractors')} className={`px-3 py-2 rounded-xl text-xs font-bold transition ${currentRoute === '/contractors' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>Kontraktor Mitra</button>
            <button onClick={() => navigate('/reviews-hub')} className={`px-3 py-2 rounded-xl text-xs font-bold transition ${currentRoute === '/reviews-hub' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>Ulasan Hub</button>
            <button onClick={() => navigate('/b2b-register')} className={`px-3 py-2 rounded-xl text-xs font-bold transition ${currentRoute === '/b2b-register' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>Daftar Kemitraan 🤝</button>
            <button onClick={() => navigate('/developer-auth')} className={`px-3 py-2 rounded-xl text-xs font-bold transition ${currentRoute === '/developer-auth' ? 'bg-amber-100 text-amber-800' : 'text-slate-400 hover:bg-slate-50'}`}>Dev Portal 🔒</button>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs font-bold text-slate-800 flex items-center justify-end gap-1">
                {user.name} <User className="h-3.5 w-3.5 text-blue-600" />
              </span>
              <span className="text-[9px] text-slate-400 font-semibold uppercase">Saldo: Rp {user.balance.toLocaleString('id-ID')}</span>
            </div>
            
            <button 
              onClick={() => {
                setIsPremium(!isPremium);
                notify(isPremium ? "Mode gratis aktif." : "Selamat! Akses premium simulasi terbuka penuh.");
              }} 
              className={`text-xs font-black px-3.5 py-2 rounded-xl border transition ${isPremium ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-amber-950 border-amber-400 shadow-xs' : 'bg-slate-100 border-slate-200 text-slate-600'}`}
            >
              {isPremium ? "★ PREMIUM ACTIVE" : "Coba Premium"}
            </button>
          </div>

        </div>
      </div>
    </nav>
  );

  const LandingPage = () => {
    const mainFeatures = [
      {
        title: "Instant AI Design & Maps",
        desc: "Rancang tata ruang, hasilkan denah 2D PDF resmi, serta hitung batas GSB/KDB real-time sesuai lokasi koordinat.",
        icon: <Layers className="h-6 w-6 text-purple-600" />,
        route: "/instant-ai",
        badge: "Cetak 2D PDF",
        color: "bg-purple-50/70 hover:bg-purple-100/90 border-purple-200"
      },
      {
        title: "Tanya Arsitek",
        desc: "Konsultasi interaktif & tawar-menawar harga kerja secara langsung ke ruang obrolan dengan aman tanpa jeda.",
        icon: <MessageSquare className="h-6 w-6 text-blue-600" />,
        route: "/architects",
        badge: "Tawar Sesuai Budget",
        color: "bg-blue-50/70 hover:bg-blue-100/90 border-blue-200"
      },
      {
        title: "Legal Integrity",
        desc: "Sistem otomatis pemantau hukum lahan & sempadan jalan raya agar desain Anda bebas dari sengketa.",
        icon: <ShieldCheck className="h-6 w-6 text-emerald-600" />,
        route: "/instant-ai",
        badge: "Bebas Sanksi",
        color: "bg-emerald-50/70 hover:bg-emerald-100/90 border-emerald-200"
      },
      {
        title: "Mitra Kontraktor",
        desc: "Daftar pemborong fisik bersertifikasi resmi yang siap melaksanakan rancangan desain Anda dengan aman.",
        icon: <HardHat className="h-6 w-6 text-amber-600" />,
        route: "/contractors",
        badge: "Pembangunan Nyata",
        color: "bg-amber-50/70 hover:bg-amber-100/90 border-amber-200"
      },
      {
        title: "Predictive RAB",
        desc: "Estimasi biaya harian yang akurat dan transparan sesuai luas tapak bangunan rancangan Anda.",
        icon: <TrendingUp className="h-6 w-6 text-rose-600" />,
        route: "/live-rab",
        badge: "Rincian Transparan",
        color: "bg-rose-50/70 hover:bg-rose-100/90 border-rose-200"
      },
      {
        title: "Rekening Escrow",
        desc: "Dana pembangunan Anda dititipkan aman di ARCHIMIND, baru dicairkan setelah progres fisik disetujui.",
        icon: <Landmark className="h-6 w-6 text-indigo-600" />,
        route: "/live-rab", 
        badge: "Anti-Penipuan",
        color: "bg-indigo-50/70 hover:bg-indigo-100/90 border-indigo-200"
      },
      {
        title: "Ulasan Terpadu 3-in-1",
        desc: "Tinjau performa aplikasi, kredibilitas arsitek, dan kualitas kerja kontraktor pelaksana di satu tempat.",
        icon: <Star className="h-6 w-6 text-yellow-600" />,
        route: "/reviews-hub",
        badge: "Jaminan Kredibilitas",
        color: "bg-yellow-50/70 hover:bg-yellow-100/90 border-yellow-200"
      },
      {
        title: "Portofolio & Live Building",
        desc: "Eksplorasi mahakarya arsitektur serta pantau langsung live progress pembangunan milik klien kami.",
        icon: <Eye className="h-6 w-6 text-teal-600" />,
        route: "/completed-projects",
        badge: "Inspirasi Nyata",
        color: "bg-teal-50/70 hover:bg-teal-100/90 border-teal-200"
      }
    ];

    const steps = [
      {
        number: "01",
        title: "Petakan Lahan & AI",
        desc: "Masukkan alamat atau pilih di peta koordinat untuk analisis kelayakan GSB/KDB secara instan."
      },
      {
        number: "02",
        title: "Tawar Harga Arsitek",
        desc: "Konsultasi langsung ke arsitek profesional atau pilih Arsitek Magang (Gratis Rp0) demi negosiasi harga terbaik."
      },
      {
        number: "03",
        title: "Sahkan Kontrak Bermaterai",
        desc: "Tandatangani surat perjanjian kerja resmi tripartit dengan stempel hukum digital ARCHIMIND."
      },
      {
        number: "04",
        title: "Pantau & Cairkan Dana",
        desc: "Kontraktor bekerja, laporkan bukti progres bahan baku, dan dana di escrow baru cair jika Anda setuju."
      }
    ];

    return (
      <div className="bg-slate-50 min-h-screen text-left">
        
        {/* Persuasive Hero Section */}
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white py-14 px-6 rounded-b-[2.5rem] relative overflow-hidden shadow-lg border-b border-indigo-950/40">
          <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6 py-6">
            
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-relaxed max-w-4xl mx-auto">
              Ayo tawar harga yang kamu inginkan dan rancang rumah impian secara aman bebas worry bersama <span className="bg-gradient-to-r from-amber-400 via-purple-300 to-blue-400 bg-clip-text text-transparent">ARCHIMIND</span>!
            </h1>

            <div className="flex justify-center gap-3 pt-4">
              <button onClick={() => navigate('/instant-ai')} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black text-xs px-6 py-3 rounded-xl transition shadow-md">
                Rancang Dengan AI (Mulai Rp0)
              </button>
              <button onClick={() => navigate('/architects')} className="bg-white hover:bg-slate-100 text-slate-900 font-black text-xs px-6 py-3 rounded-xl transition shadow-xs">
                Hubungi Arsitek & Tawar Harga
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

        {}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center mb-10">
            <span className="text-[10px] bg-indigo-100 text-indigo-700 font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider">
              Bagaimana Sistem Kami Melindungi Anda?
            </span>
            <h2 className="text-xl font-black text-slate-800 mt-2">Alur Penggunaan Platform ARCHIMIND</h2>
            <p className="text-xs text-slate-500 mt-1">4 langkah praktis dari konsep gambar kerja hingga terbit kunci fisik rumah idaman.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto relative">
            {steps.map((st, i) => (
              <div key={i} className="bg-white border border-slate-100 p-5 rounded-2xl relative shadow-xs text-left group hover:border-blue-400 transition-all duration-300">
                <span className="absolute top-3 right-4 text-3xl font-black bg-gradient-to-r from-blue-600/10 to-indigo-600/10 bg-clip-text text-transparent">
                  {st.number}
                </span>
                <h3 className="font-extrabold text-xs text-slate-800 mt-1 mb-1.5">{st.title}</h3>
                <p className="text-[10px] text-slate-500 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* COMPACT SQUARE FEATURES GRID */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="text-center mb-8">
            <span className="text-[10px] bg-purple-100 text-purple-700 font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider">
              Eksplorasi Fitur
            </span>
            <h2 className="text-xl font-black text-slate-800 mt-2">Semua Solusi dalam Genggaman Anda</h2>
            <p className="text-xs text-slate-500 mt-1">Cukup klik salah satu modul persegi di bawah untuk mengakses fitur secara seketika.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {mainFeatures.map((feat, idx) => (
              <div 
                key={idx} 
                onClick={() => navigate(feat.route)}
                className="border rounded-3xl p-5 cursor-pointer transition-all duration-305 transform hover:-translate-y-1.5 hover:shadow-md flex flex-col justify-between aspect-square text-left bg-white border-blue-100 hover:border-blue-400"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-2xl shadow-xs">
                      {feat.icon}
                    </div>
                    <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full bg-white border border-slate-100 text-slate-500">
                      {feat.badge}
                    </span>
                  </div>
                  <h3 className="font-black text-xs text-slate-800 leading-snug mb-1">{feat.title}</h3>
                  <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-3">{feat.desc}</p>
                </div>
                
                <span className="text-[9px] font-black text-slate-700 flex items-center gap-1 mt-2 group">
                  Buka Fitur <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            ))}
          </div>

          {/* SPONSORED ADS */}
          <div className="mt-14 max-w-5xl mx-auto border-t pt-10">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest text-center mb-5">Rekomendasi Supplier Resmi (Sponsored Ads)</h4>
            <div className="grid sm:grid-cols-2 gap-4">
              {SPONSORED_ADS.map(ad => (
                <div key={ad.id} className="bg-white border border-slate-100 rounded-3xl p-4 flex gap-4 items-center hover:shadow-xs transition text-left">
                  <img src={ad.image} className="w-16 h-16 rounded-2xl object-cover border" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[8px] bg-amber-100 text-amber-800 font-extrabold px-1.5 py-0.5 rounded uppercase">{ad.category}</span>
                      <span className="text-[8px] text-slate-400 font-bold">{ad.badge}</span>
                    </div>
                    <h5 className="font-extrabold text-xs text-slate-800 truncate">{ad.companyName}</h5>
                    <p className="text-[9px] text-slate-500 line-clamp-1">{ad.tagline}</p>
                    <p className="text-[9px] text-indigo-600 font-bold mt-1">{ad.offer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Special Benefit Banner */}
          <div className="mt-8 bg-purple-50 border border-purple-100 p-5 rounded-3xl flex items-center gap-4 max-w-5xl mx-auto text-left">
            <div className="p-3 bg-purple-100 text-purple-700 rounded-2xl shrink-0">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-xs text-purple-800 uppercase tracking-wider">PROMO DESAIN GRATIS 100%</h4>
              <p className="text-[11px] text-purple-600 leading-relaxed mt-0.5">
                Rancangan denah 2D/3D Anda akan dibebaskan dari biaya apabila Anda memilih kontraktor terverifikasi ARCHIMIND untuk eksekusi fisiknya. Selain itu, Anda bebas menggunakan jasa **Arsitek Fresh Graduate Program Magang** secara gratis kapan saja!
              </p>
            </div>
          </div>

        </div>

      </div>
    );
  };

  const DesignGeneratorPage = () => {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left">
        <div className="mb-6">
          <span className="text-[10px] bg-purple-100 text-purple-700 font-extrabold px-3 py-1.5 rounded-full uppercase">
            Analisis Spasial & Google Maps Real-Time
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-2">Rancang AI & Verifikasi Kepatuhan Hukum</h1>
          <p className="text-xs text-slate-500">Tentukan letak tanah Anda di peta koordinat untuk menganalisis kepatuhan GSB/KDB secara real-time.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          
          {/* Inputs Panel */}
          <div className="lg:col-span-5 bg-white p-5 rounded-3xl border border-slate-100 shadow-xs space-y-4">
            
            {/* Google Maps Search Linkage */}
            <div className="border-b pb-4">
              <h3 className="font-black text-xs text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-purple-600" /> 1. Cari & Kunci Alamat Google Maps
              </h3>
              
              <div className="space-y-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input 
                      type="text" 
                      value={typedLocation} 
                      onChange={(e) => setTypedLocation(e.target.value)}
                      placeholder="Ketik alamat lengkap lokasi Anda..." 
                      className="w-full text-xs pl-9 pr-3 py-2.5 border rounded-2xl outline-none focus:border-purple-500" 
                    />
                  </div>
                  <button 
                    type="button" 
                    onClick={() => handleQueryLocationGPS(typedLocation)}
                    disabled={isSearchingLocation}
                    className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-4 rounded-2xl font-bold flex items-center gap-1 transition"
                  >
                    {isSearchingLocation ? "Searching..." : "Kunci GPS"}
                  </button>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-2xl border border-slate-200 flex flex-col gap-1 text-[10px]">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Satelit: <strong className="text-slate-800">{selectedCoordinates.lat.toFixed(5)}, {selectedCoordinates.lng.toFixed(5)}</strong></span>
                    <span className="text-emerald-700 font-extrabold bg-emerald-100 px-1.5 py-0.5 rounded uppercase">Maps Connected</span>
                  </div>
                  <div className="text-slate-500 font-medium">
                    Zona: <strong className="text-indigo-900">{locationMeta.cityZone}</strong> | Estimasi Lahan: <strong className="text-slate-800">Rp {locationMeta.calculatedPriceM2.toLocaleString('id-ID')}/m²</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Dimension Setup */}
            <div className="border-b pb-4">
              <h3 className="font-black text-xs text-slate-800 uppercase tracking-wider mb-3">2. Dimensi Lahan & Sempadan Jalan</h3>
              
              <div className="grid grid-cols-2 gap-3 mb-2.5">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Lebar Depan (Meter)</label>
                  <input 
                    type="number" min="5" max="30" value={landWidth}
                    onChange={(e) => setLandWidth(Number(e.target.value))}
                    className="w-full text-xs border rounded-2xl p-2.5 outline-none focus:border-purple-500" 
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Panjang Samping (Meter)</label>
                  <input 
                    type="number" min="5" max="50" value={landLength}
                    onChange={(e) => setLandLength(Number(e.target.value))}
                    className="w-full text-xs border rounded-2xl p-2.5 outline-none focus:border-purple-500" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Lebar Jalan Depan: <span className="font-black text-purple-600">{roadWidth} Meter</span></label>
                <input 
                  type="range" min="3" max="16" value={roadWidth} 
                  onChange={(e) => setRoadWidth(Number(e.target.value))} 
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-purple-600" 
                />
              </div>
            </div>

            {/* Room Requirements Form */}
            <div className="border-b pb-4">
              <h3 className="font-black text-xs text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-amber-500" /> 3. Susunan Tata Ruang Impian
              </h3>
              
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Kamar Tidur</label>
                  <select value={roomCountBed} onChange={(e) => setRoomCountBed(Number(e.target.value))} className="w-full text-xs border rounded-2xl p-2 bg-white outline-none">
                    <option value="1">1 Kamar</option>
                    <option value="2">2 Kamar</option>
                    <option value="3">3 Kamar</option>
                    <option value="4">4 Kamar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Kamar Mandi</label>
                  <select value={roomCountBath} onChange={(e) => setRoomCountBath(Number(e.target.value))} className="w-full text-xs border rounded-2xl p-2 bg-white outline-none">
                    <option value="1">1 Kamar Mandi</option>
                    <option value="2">2 Kamar Mandi</option>
                    <option value="3">3 Kamar Mandi</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2 text-[11px] text-slate-600 font-medium">
                <div className="flex justify-between items-center">
                  <span>Halaman Hijau Terbuka</span>
                  <input type="checkbox" checked={hasGarden} onChange={(e) => setHasGarden(e.target.checked)} className="h-4 w-4 rounded accent-purple-600" />
                </div>
                <div className="flex justify-between items-center">
                  <span>Garasi Mobil</span>
                  <select value={carportCapacity} onChange={(e) => setCarportCapacity(Number(e.target.value))} className="text-xs border rounded-lg p-1 bg-white outline-none">
                    <option value="0">Tidak Ada</option>
                    <option value="1">Kapasitas 1 Mobil</option>
                    <option value="2">Kapasitas 2 Mobil</option>
                  </select>
                </div>
                <div className="flex justify-between items-center">
                  <span>Kolam Renang Mini</span>
                  <input type="checkbox" checked={hasPool} onChange={(e) => setHasPool(e.target.checked)} className="h-4 w-4 rounded accent-purple-600" />
                </div>
              </div>
            </div>

            {/* Trigger AI & Style */}
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-1.5">
                {[1, 2, 3].map(fl => (
                  <button 
                    key={fl} type="button" 
                    onClick={() => setTargetFloors(fl)}
                    className={`py-2 text-xs font-bold rounded-2xl border transition ${targetFloors === fl ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                  >
                    {fl} Lantai
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Gaya Desain</label>
                <select value={designStyle} onChange={(e) => setDesignStyle(e.target.value)} className="w-full text-xs border rounded-2xl p-2.5 bg-white outline-none">
                  <option value="Modern Minimalist">Modern Minimalist</option>
                  <option value="Tropical Contemporary">Tropical Contemporary</option>
                  <option value="Industrial Compact">Industrial Compact</option>
                </select>
              </div>

              <button 
                onClick={handleGenerateDesign}
                disabled={isGenerating}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-black py-3 rounded-2xl uppercase tracking-wider transition"
              >
                {isGenerating ? "Menganalisis Koordinat..." : "Simulasikan Regulasi AI & Desain"}
              </button>
            </div>

          </div>

          {}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-md space-y-4">
              <div className="flex justify-between items-start border-b border-slate-800 pb-3 flex-wrap gap-2">
                <div>
                  <h3 className="font-extrabold text-sm text-amber-400">Verifikator Kelayakan Lahan</h3>
                  <p className="text-[10px] text-slate-400">Mencocokkan luas tapak bangunan Anda dengan koefisien KDB/GSB setempat.</p>
                </div>
                
                {isLolosRegulasi ? (
                  <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-black px-3 py-1 rounded-full uppercase flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" /> LOLOS REGULASI (Aman)
                  </span>
                ) : (
                  <span className="bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-black px-3 py-1 rounded-full uppercase flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" /> MELANGGAR BATAS KDB
                  </span>
                )}
              </div>

              {/* Dynamic Interactive Maps Visualizer */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 relative">
                <span className="absolute top-2 left-2 z-10 text-[8px] bg-slate-850 text-slate-200 font-bold px-2.5 py-1 rounded-lg">
                  Klik Peta Di Bawah Untuk Simulasi Koordinat
                </span>
                
                <svg 
                  viewBox="0 0 400 220" 
                  className="w-full h-auto bg-slate-900 rounded-lg cursor-crosshair border border-slate-800"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const computedLat = -6.2444 + (y - 110) * 0.0001;
                    const computedLng = 106.7997 + (x - 200) * 0.0001;
                    setSelectedCoordinates({ lat: computedLat, lng: computedLng });
                    
                    const pricingHash = Math.floor(Math.abs(Math.sin(computedLat * computedLng)) * 14000000) + 4000000;
                    const computedKdb = Math.floor(Math.abs(Math.cos(computedLat)) * 30) + 40;
                    
                    setLocationMeta(prev => ({
                      ...prev,
                      calculatedPriceM2: pricingHash,
                      kdbLimit: computedKdb
                    }));
                    setKdbPercentage(computedKdb);
                    notify(`Satelit GPS: Memindahkan koordinat tanah (${computedLat.toFixed(5)}, ${computedLng.toFixed(5)})`);
                  }}
                >
                  <line x1="0" y1="110" x2="400" y2="110" stroke="#334155" strokeWidth="0.5" strokeDasharray="3" />
                  <line x1="200" y1="0" x2="200" y2="220" stroke="#334155" strokeWidth="0.5" strokeDasharray="3" />
                  
                  {/* Road */}
                  <rect x="0" y="10" width="400" height="30" fill="#1e293b" opacity="0.8" />
                  <line x1="0" y1="25" x2="400" y2="25" stroke="#e2e8f0" strokeDasharray="5" strokeWidth="1" />
                  <text x="10" y="28" fill="#94a3b8" fontSize="8" fontWeight="bold">JALAN RAYA UTAMA (ROW {roadWidth}M)</text>

                  {/* Lot Boundary */}
                  <rect x="120" y="60" width="160" height="130" fill="none" stroke="#475569" strokeDasharray="2" />
                  <text x="125" y="70" fill="#475569" fontSize="7">Batas Kavling Anda</text>

                  {/* GSB Overlay */}
                  <rect x="120" y="60" width="160" height="25" fill="#f59e0b" fillOpacity="0.15" />
                  <text x="125" y="75" fill="#f59e0b" fontSize="7" fontWeight="bold">BATAS GSB ({calculatedGSB}M)</text>

                  {/* Proposed building */}
                  <rect 
                    x={isLolosRegulasi ? "130" : "122"} 
                    y="90" 
                    width={isLolosRegulasi ? "140" : "156"} 
                    height="90" 
                    fill={isLolosRegulasi ? "#10b981" : "#f43f5e"} 
                    fillOpacity="0.25" 
                    stroke={isLolosRegulasi ? "#10b981" : "#f43f5e"} 
                    strokeWidth="1.5" />
                  <text x="150" y="140" fill="#ffffff" fontSize="9" fontWeight="bold">
                    {isLolosRegulasi ? "LOKASI AMAN BANGUN" : "OVER-KDB / MELANGGAR HUKUM"}
                  </text>
                </svg>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-[11px]">
                <div className="bg-slate-800 p-2.5 rounded-2xl">
                  <span className="text-[9px] text-slate-400 block uppercase font-bold">Luas Lahan</span>
                  <strong className="text-white">{totalLandArea} m²</strong>
                </div>
                <div className="bg-slate-800 p-2.5 rounded-2xl">
                  <span className="text-[9px] text-slate-400 block uppercase font-bold">Maks Tapak (KDB)</span>
                  <strong className="text-indigo-400">{maxBuildingFootprint.toFixed(1)} m²</strong>
                </div>
                <div className="bg-slate-800 p-2.5 rounded-2xl">
                  <span className="text-[9px] text-slate-400 block uppercase font-bold">Rencana Anda</span>
                  <strong className={isLolosRegulasi ? "text-emerald-400" : "text-rose-400"}>{proposedFootprint} m²</strong>
                </div>
                <div className="bg-slate-800 p-2.5 rounded-2xl">
                  <span className="text-[9px] text-slate-400 block uppercase font-bold">Batas Aman GSB</span>
                  <strong className="text-amber-400">{calculatedGSB} m</strong>
                </div>
              </div>
            </div>

            {/* Generated Design Results Panel */}
            {generatedPlan ? (
              <div className="bg-white p-5 rounded-3xl border border-slate-200 text-left space-y-4">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <h3 className="font-black text-sm text-slate-800">Cetak Biru Desain Cetak 2D AI</h3>
                    <p className="text-[10px] text-slate-500 font-medium">Konsep {generatedPlan.style} - Rencana {generatedPlan.floors} Lantai.</p>
                  </div>
                  <div className="bg-slate-50 border p-2.5 rounded-2xl text-right">
                    <span className="text-[8px] text-slate-400 block font-bold uppercase">Estimasi RAB Konstruksi</span>
                    <strong className="text-xs text-blue-700">Rp {generatedPlan.estimatedRABMin.toLocaleString('id-ID')} - {generatedPlan.estimatedRABMax.toLocaleString('id-ID')}</strong>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  
                  {/* Free Technical PDF Blueprint */}
                  <div className="border rounded-2xl p-4 bg-slate-50 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] bg-emerald-100 text-emerald-700 font-black px-1.5 py-0.5 rounded uppercase">2D PDF GRATIS</span>
                      <p className="text-[10px] text-slate-500 leading-relaxed mt-2 mb-3">Unduh berkas PDF denah teknis lengkap dengan skala tata ruang, elevasi dinding, dan sertifikat legalitas KDB/GSB ARCHIMIND secara instan.</p>
                    </div>
                    <button 
                      onClick={handleDownload2DPDF} 
                      className="w-full bg-slate-800 hover:bg-slate-900 text-white font-black py-2.5 rounded-2xl text-[10px] transition"
                    >
                      Unduh Berkas 2D (PDF)
                    </button>
                  </div>

                  {/* Premium Render Visuals - REAL INTERACTIVE THREE.JS CANVAS */}
                  <div className="border rounded-2xl p-4 bg-slate-900 text-white relative flex flex-col justify-between overflow-hidden min-h-[240px]">
                    {!isPremium ? (
                      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xs flex flex-col items-center justify-center text-center p-4 z-10">
                        <Lock className="h-5 w-5 text-amber-400 mb-1" />
                        <h5 className="font-bold text-[10px] text-white uppercase tracking-wider">Visual 3D & VR Virtual Walk</h5>
                        <p className="text-[8px] text-slate-300 mt-0.5 mb-3">Jelajahi setiap sudut ruangan secara imersif dan uji pencahayaan alami.</p>
                        <button 
                          onClick={() => {
                            setIsPremium(true);
                            notify("Akses premium simulasi aktif! Anda sekarang bisa memutar visual 3D asli di panel sebelah kanan!");
                          }}
                          className="bg-amber-400 hover:bg-amber-500 text-amber-950 font-black text-[9px] px-3.5 py-1.5 rounded-xl uppercase tracking-wide"
                        >
                          Buka Akses Premium (Rp149k)
                        </button>
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col justify-between">
                        {/* Interactive controls */}
                        <div className="flex justify-between items-center bg-slate-800/80 p-1.5 rounded-xl text-[9px] mb-2">
                          <div className="flex gap-1">
                            <button 
                              onClick={() => setThreeMaterialTheme('modern_wood')}
                              className={`px-1.5 py-0.5 rounded ${threeMaterialTheme === 'modern_wood' ? 'bg-purple-600' : 'bg-slate-700'}`}
                            >Wood</button>
                            <button 
                              onClick={() => setThreeMaterialTheme('industrial_concrete')}
                              className={`px-1.5 py-0.5 rounded ${threeMaterialTheme === 'industrial_concrete' ? 'bg-purple-600' : 'bg-slate-700'}`}
                            >Concrete</button>
                            <button 
                              onClick={() => setThreeMaterialTheme('modern_marble')}
                              className={`px-1.5 py-0.5 rounded ${threeMaterialTheme === 'modern_marble' ? 'bg-purple-600' : 'bg-slate-700'}`}
                            >Marble</button>
                          </div>

                          <div className="flex gap-1">
                            <button 
                              onClick={() => setThreeTimeOfDay('morning')}
                              className={`p-1 rounded ${threeTimeOfDay === 'morning' ? 'bg-yellow-500' : 'bg-slate-700'}`}
                              title="Pagi"
                            ><Sunrise className="h-3 w-3" /></button>
                            <button 
                              onClick={() => setThreeTimeOfDay('noon')}
                              className={`p-1 rounded ${threeTimeOfDay === 'noon' ? 'bg-yellow-500' : 'bg-slate-700'}`}
                              title="Siang"
                            ><Sun className="h-3 w-3" /></button>
                            <button 
                              onClick={() => setThreeTimeOfDay('night')}
                              className={`p-1 rounded ${threeTimeOfDay === 'night' ? 'bg-yellow-500' : 'bg-slate-700'}`}
                              title="Malam"
                            ><Moon className="h-3 w-3" /></button>
                          </div>
                        </div>

                        {/* actual rendering canvas mounting point */}
                        <div 
                          ref={canvas3DRef} 
                          className="w-full h-36 bg-slate-950 rounded-xl overflow-hidden cursor-move border border-slate-700"
                        >
                          <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-500">
                            Memuat Mesin 3D WebGL...
                          </div>
                        </div>

                        {/* VR & Orbit trigger actions */}
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          <button 
                            onClick={() => {
                              setVrViewMode(!vrViewMode);
                              notify(vrViewMode ? "Kembali ke mode orbit luar." : "Mode VR aktif! Klik & seret untuk menoleh di dalam ruangan.");
                            }} 
                            className={`py-1 rounded-lg text-[9px] font-black ${vrViewMode ? 'bg-rose-600 text-white' : 'bg-purple-600 text-white'}`}
                          >
                            {vrViewMode ? "Keluar VR" : "Mulai VR 360° Walk"}
                          </button>
                          <span className="text-[8px] text-slate-400 text-right flex items-center justify-end">
                            Seret kursor untuk rotasi 3D
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            ) : (
              <div className="border border-dashed border-slate-300 rounded-3xl p-12 text-center text-slate-400">
                <Box className="h-10 w-10 mx-auto text-slate-300 mb-2" />
                <h4 className="font-extrabold text-sm text-slate-700">Rancangan Siap Dibuat</h4>
                <p className="text-[10px] text-slate-400 max-w-xs mx-auto mt-1 font-medium">Isi alamat Anda di bagian kiri dan ketuk \"Simulasikan Regulasi AI & Desain\" untuk melihat hasil kelayakan.</p>
              </div>
            )}

          </div>

        </div>
      </div>
    );
  };

  const ArchitectHubPage = () => {
    const activeChats = chatLogs[selectedArchForChat.id] || [];

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left">
        <div className="mb-6">
          <span className="text-[10px] bg-blue-100 text-blue-700 font-extrabold px-3 py-1.5 rounded-full uppercase">
            Kolaborasi Arsitek Berlisensi & Magang Gratis
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-2">Pilih Arsitek Anda & Mulai Diskusi</h1>
          <p className="text-xs text-slate-500">Hubungi Arsitek Profesional atau pilih **Fresh Graduate Program Magang (Gratis Rp0)** untuk draf denah instan demi menghemat budget.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          
          {/* Marketplace List */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-black text-xs text-slate-500 uppercase tracking-wider">Mitra Desain ARCHIMIND</h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {MOCK_ARCHITECTS.map(arch => (
                <div key={arch.id} className={`bg-white p-5 rounded-3xl border flex flex-col justify-between hover:shadow-xs transition ${arch.isIntern ? 'border-purple-300 shadow-xs' : 'border-slate-200'}`}>
                  <div>
                    <div className="flex gap-3 mb-3">
                      <img src={arch.image} className="w-12 h-12 rounded-2xl object-cover border" />
                      <div>
                        <div className="flex items-center gap-1">
                          <h4 className="font-black text-xs text-slate-900">{arch.name}</h4>
                          {arch.isIntern && <GraduationCap className="h-3.5 w-3.5 text-purple-600" />}
                        </div>
                        <span className={`text-[9px] font-black uppercase ${arch.isIntern ? 'text-purple-600' : 'text-blue-600'}`}>
                          {arch.specialization}
                        </span>
                      </div>
                    </div>

                    <div className="border-t pt-3 space-y-1 text-[11px] text-slate-500">
                      <div className="flex justify-between">
                        <span>Pengalaman</span>
                        <strong className="text-slate-800">{arch.experience}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Kota Asal</span>
                        <strong className="text-slate-800">{arch.location}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Penilaian</span>
                        <span className="flex items-center text-amber-500 font-bold">
                          <Star className="h-3 w-3 fill-amber-500 mr-0.5" /> {arch.rating} ({arch.reviewsCount})
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-3 mt-3 flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-slate-400">Jasa Desain Kerja</span>
                      <strong className={`text-xs ${arch.isIntern ? 'text-purple-700 font-black' : 'text-slate-800'}`}>
                        {arch.baseFee === 0 ? "GRATIS / MAGANG RP0" : `Rp ${(arch.baseFee * 1.15).toLocaleString('id-ID')}`}
                      </strong>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-1">
                      <button 
                        onClick={() => handleInitiateDirectChat(arch)}
                        className="bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 rounded-2xl text-[10px] font-black flex items-center justify-center gap-1.5 transition"
                      >
                        <MessageSquare className="h-3.5 w-3.5" /> Hubungi Chat
                      </button>
                      <button 
                        onClick={() => {
                          const newTrx = {
                            id: `TRX-${Date.now().toString().slice(-4)}`,
                            architectId: arch.id,
                            architectName: arch.name,
                            architectImage: arch.image,
                            projectName: `Kerja Sama Desain - ${arch.name}`,
                            price: arch.baseFee,
                            serviceFee: arch.baseFee * 0.15,
                            total: arch.baseFee === 0 ? 0 : arch.baseFee * 1.15,
                            status: arch.baseFee === 0 ? "paid_escrow" : "waiting_payment",
                            designFiles: null,
                            notes: arch.isIntern ? "Desain magang gratis terproteksi." : "Desain profesional dilindungi escrow.",
                            location: typedLocation,
                            contractSigned: false
                          };
                          setTransactions([newTrx, ...transactions]);
                          notify("Pemesanan berhasil didaftarkan! Segera tandatangani dokumen hukum bermaterai.");
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-black py-2 rounded-2xl text-[10px] transition text-center"
                      >
                        Pilih Mitra
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real-time Interactive Chat Panel */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-black text-xs text-slate-500 uppercase tracking-wider">Ruang Konsultasi Aktif</h3>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between h-[360px]">
              
              <div className="bg-slate-900 text-white p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img src={selectedArchForChat.image} className="w-9 h-9 rounded-full object-cover border" />
                  <div className="text-left">
                    <h4 className="font-black text-[11px] text-white leading-snug">{selectedArchForChat.name}</h4>
                    <span className="text-[9px] text-emerald-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Aktif Berdiskusi
                    </span>
                  </div>
                </div>
                <Info className="h-4 w-4 text-slate-400" />
              </div>

              <div className="flex-1 p-3.5 bg-slate-50 overflow-y-auto space-y-3">
                {activeChats.map((msg, idx) => (
                  <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-2.5 rounded-2xl text-[10px] leading-relaxed max-w-[85%] ${
                      msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-white text-slate-800 border'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[8px] text-slate-400 mt-0.5 px-1">{msg.time}</span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendChatMessage} className="p-2 border-t bg-white flex gap-2">
                <input 
                  type="text" 
                  value={currentMessageInput}
                  onChange={(e) => setCurrentMessageInput(e.target.value)}
                  placeholder="Ketik detail lokasi & tawar harga desain..." 
                  className="flex-1 text-xs border rounded-2xl px-3 outline-none focus:border-blue-500"
                />
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-2xl transition shrink-0">
                  <Send className="h-4 w-4" />
                </button>
              </form>

            </div>
          </div>

        </div>

        {/* Shopee-style Transactions and Escrow Payments */}
        <div className="mt-10 border-t pt-8">
          <h3 className="font-black text-sm text-slate-800 uppercase tracking-wider mb-4">Daftar Transaksi Aman (Sistem Escrow)</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {transactions.map(trx => (
              <div key={trx.id} className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden text-left flex flex-col justify-between">
                
                <div className="bg-slate-50 px-4 py-2.5 border-b flex justify-between items-center text-[10px]">
                  <span className="font-bold text-slate-400">ID: {trx.id}</span>
                  <span className={`font-black uppercase px-2 py-0.5 rounded text-[8px] ${
                    trx.status === 'waiting_payment' ? 'bg-amber-100 text-amber-700' :
                    trx.status === 'paid_escrow' ? 'bg-blue-100 text-blue-700' :
                    trx.status === 'design_sent' ? 'bg-purple-100 text-purple-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {trx.status === 'waiting_payment' ? 'Belum Bayar' :
                     trx.status === 'paid_escrow' ? 'Desain Berjalan (Escrow)' :
                     trx.status === 'design_sent' ? 'Review & Konfirmasi' : 'Pekerjaan Selesai'}
                  </span>
                </div>

                <div className="p-4 flex-1">
                  <h4 className="font-extrabold text-xs text-slate-900 mb-1">{trx.projectName}</h4>
                  <p className="text-[10px] text-slate-500 mb-3 font-medium">Mitra Kerja: {trx.architectName}</p>

                  <div className="bg-slate-50 p-2.5 rounded-2xl text-[10px] space-y-1 mb-4">
                    <div className="flex justify-between">
                      <span>Nilai Desain Kerja</span>
                      <span>{trx.price === 0 ? "Rp 0 (Magang)" : `Rp ${trx.price.toLocaleString('id-ID')}`}</span>
                    </div>
                    {trx.price > 0 && (
                      <div className="flex justify-between text-slate-400 text-[8px]">
                        <span>Biaya Pengawasan ARCHIMIND (15%)</span>
                        <span>Rp {trx.serviceFee.toLocaleString('id-ID')}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-slate-800 border-t pt-1.5 mt-1">
                      <span>Total Pembayaran</span>
                      <span>Rp {trx.total.toLocaleString('id-ID')}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {trx.status === 'waiting_payment' && (
                      <button 
                        onClick={() => handleEscrowPayment(trx.id)}
                        className="w-full bg-amber-400 hover:bg-amber-500 text-amber-950 text-[10px] font-black py-2.5 rounded-2xl uppercase tracking-wider transition"
                      >
                        Bayar ke Escrow ARCHIMIND 💳
                      </button>
                    )}

                    {trx.status === 'paid_escrow' && (
                      <div className="space-y-1.5">
                        <button 
                          onClick={() => handleSimulateWorkComplete(trx.id)}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold py-2 rounded-2xl uppercase transition"
                        >
                          Simulasikan Desain Selesai
                        </button>
                        
                        <button 
                          onClick={() => handleOpenSigning(trx)}
                          className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-extrabold py-2 rounded-2xl flex items-center justify-center gap-1"
                        >
                          <FileText className="h-3 w-3 text-red-500" /> 
                          {trx.contractSigned ? "✓ Kontrak Tripartit Ditandatangani" : "Tandatangani Dokumen Bermaterai"}
                        </button>
                      </div>
                    )}

                    {trx.status === 'design_sent' && (
                      <div className="space-y-2">
                        <div className="p-2 bg-purple-50 rounded-2xl border border-purple-100 text-[9px] text-purple-900 font-bold text-center">
                          ✓ Draf Cetak Biru PDF Telah Diunggah. Silakan Periksa Gambar Kerja.
                        </div>
                        <button 
                          onClick={() => handleApproveDesignAndDisburse(trx.id)}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-black py-2.5 rounded-2xl uppercase transition shadow-xs"
                        >
                          Konfirmasi Setuju & Cairkan Dana 💸
                        </button>
                      </div>
                    )}

                    {trx.status === 'completed' && (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-2.5 rounded-2xl text-center text-[10px] font-bold">
                        Pekerjaan Rampung & Dana Berhasil Dilepas Aman!
                      </div>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const LiveRabPage = () => {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 text-left animate-fade-in-up">
        <div className="mb-6 flex justify-between items-end flex-wrap gap-4">
          <div>
            <span className="text-[10px] bg-emerald-100 text-emerald-700 font-extrabold px-3 py-1.5 rounded-full uppercase">
              Pantau Pengeluaran Lapangan Real-Time
            </span>
            <h1 className="text-2xl font-black text-slate-900 mt-2">Live RAB & Sistem Rekening Bersama</h1>
            <p className="text-xs text-slate-500 font-medium">Mencegah kecurangan atau penipuan biaya. Kontraktor mengunggah progres harian terlebih dahulu, dana aman dicairkan ARCHIMIND jika Anda setuju.</p>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={handleExportRABExcel}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-xs transition"
            >
              <FileSpreadsheet className="h-4 w-4" /> Ekspor File Excel (.csv)
            </button>
            <button 
              onClick={() => handleDepositToEscrow(50000000)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-xs transition"
            >
              <CreditCard className="h-4 w-4" /> Deposit Saldo Escrow (+50JT)
            </button>
          </div>
        </div>

        {/* Public Live-Building View Consent Option */}
        <div className="bg-indigo-50 border border-indigo-200 p-5 rounded-3xl mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <h4 className="font-extrabold text-xs text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
              <Camera className="h-4 w-4 text-indigo-700" /> Pengaturan Transparansi: Opsi "Live Building" Publik
            </h4>
            <p className="text-[11px] text-indigo-700 leading-relaxed max-w-2xl">
              Dengan mengizinkan opsi ini, progres konstruksi, laporan foto, serta log material harian Anda akan ditampilkan secara transparan di galeri umum ARCHIMIND agar pengguna lain dapat melihat kredibilitas pembangunan nyata kami.
            </p>
          </div>
          <button 
            type="button"
            onClick={() => {
              setAllowPublicLiveView(!allowPublicLiveView);
              notify(allowPublicLiveView ? "Mode Live Building publik dinonaktifkan." : "Mode Live Building publik diizinkan!");
            }}
            className={`text-xs font-black px-4 py-2.5 rounded-2xl border transition shrink-0 ${
              allowPublicLiveView ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-indigo-700 border-indigo-300 hover:bg-indigo-100'
            }`}
          >
            {allowPublicLiveView ? "✓ LIVE BUILDING AKTIF" : "IZINKAN LIVE BUILDING"}
          </button>
        </div>

        {/* Cash Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white border p-4 rounded-3xl">
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Saldo Pribadi Anda</span>
            <strong className="text-lg text-slate-800">Rp {user.balance.toLocaleString('id-ID')}</strong>
            <p className="text-[9px] text-slate-400 mt-1 font-medium">Gunakan untuk top-up rekening escrow konstruksi.</p>
          </div>
          <div className="bg-gradient-to-br from-indigo-900 to-blue-900 text-white p-4 rounded-3xl">
            <span className="text-[10px] text-indigo-200 block font-bold uppercase">Dana di Escrow ARCHIMIND</span>
            <strong className="text-lg text-amber-300">Rp {user.escrowDeposited.toLocaleString('id-ID')}</strong>
            <p className="text-[9px] text-indigo-200 mt-1 font-medium">Uang aman ditahan penjamin sebelum disetujui cair.</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-3xl">
            <span className="text-[10px] text-emerald-800 block font-bold uppercase">Dana Berhasil Dicairkan</span>
            <strong className="text-lg text-emerald-700">Rp {(85000000).toLocaleString('id-ID')}</strong>
            <p className="text-[9px] text-emerald-600 mt-1 font-medium">Pembayaran aman untuk struktur pondasi lunas.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          
          {/* Milestone List */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-black text-xs text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <Layers className="h-4 w-4" /> Progres Termin & Laporan Lapangan Kontraktor
            </h3>
            
            <div className="space-y-3">
              {rabMilestones.map(mile => (
                <div key={mile.id} className={`border p-4 rounded-3xl bg-white ${mile.status === 'ongoing' ? 'border-amber-300 shadow-xs' : 'border-slate-200'}`}>
                  <div className="flex justify-between items-start text-[11px] mb-2 flex-wrap gap-2">
                    <div>
                      <h4 className="font-extrabold text-slate-800">{mile.name}</h4>
                      <span className="text-slate-400 text-[10px] font-medium">Tanggal Target: {mile.date}</span>
                    </div>
                    <div className="text-right">
                      <span className="block font-bold">Biaya: Rp {mile.cost.toLocaleString('id-ID')}</span>
                      <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                        mile.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                        mile.status === 'ongoing' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-400'
                      }`}>
                        Progres: {mile.progress}%
                      </span>
                    </div>
                  </div>

                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-3">
                    <div className="bg-blue-600 h-full transition-all duration-300" style={{ width: `${mile.progress}%` }}></div>
                  </div>

                  {mile.reportUploaded && (
                    <div className="bg-slate-50 border p-3 rounded-2xl text-[10px] text-slate-600 space-y-2 mb-3">
                      <div className="flex justify-between items-center border-b pb-1">
                        <strong className="text-[9px] text-slate-700 uppercase flex items-center gap-1">
                          <Check className="h-3 w-3 text-emerald-600" /> LAPORAN PROGRES KONTRAKTOR MASUK
                        </strong>
                        <span className="text-[8px] text-slate-400">Bukti Kwitansi Belanja Terlampir ✓</span>
                      </div>
                      <p className="font-medium">{mile.reportDetail}</p>
                    </div>
                  )}

                  {mile.status === 'ongoing' && (
                    <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl text-[10px] text-amber-800 space-y-2">
                      <p className="font-medium">⚠️ Kontraktor pelaksana telah mengajukan pencairan dana termin berdasarkan laporan progres harian di atas. Harap setujui jika peninjauan fisik di lokasi sudah sesuai rencana.</p>
                      <button 
                        onClick={() => handleApproveDisbursement(mile.id, mile.cost)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-black py-2 rounded-xl text-[9px] uppercase tracking-wide w-full"
                      >
                        Setujui Laporan & Cairkan Dana Kontraktor
                      </button>
                    </div>
                  )}

                  {mile.status === 'completed' && (
                    <div className="text-[10px] text-emerald-600 font-bold flex items-center gap-1.5 bg-emerald-50 p-2 rounded-xl">
                      <CheckCircle className="h-4 w-4" /> Transaksi Berhasil Dicairkan Secara Transparan.
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Logistics materials log */}
          <div className="lg:col-span-5 bg-white p-5 rounded-3xl border border-slate-200 space-y-4">
            <h3 className="font-black text-xs text-slate-500 uppercase tracking-wider">Logistik Pengadaan Bahan Bangunan</h3>

            <div className="space-y-2">
              {liveMaterials.map((mat, idx) => (
                <div key={idx} className="bg-slate-50 p-3 rounded-2xl flex justify-between items-center text-[11px]">
                  <div>
                    <h5 className="font-bold text-slate-800">{mat.item}</h5>
                    <span className="text-[10px] text-slate-400 font-medium">Volume: {mat.quantity} {mat.unit}</span>
                  </div>
                  <strong className="text-slate-700">Rp {mat.cost.toLocaleString('id-ID')}</strong>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 text-[10px] text-slate-400 leading-normal font-medium">
              <p>📌 <strong>Sistem Audit ARCHIMIND:</strong> Semua rincian belanja semen, pasir, dan besi langsung diaudit oleh sistem guna menanggulangi penggelembungan (*mark-up*) biaya lapangan.</p>
            </div>
          </div>

        </div>
      </div>
    );
  };

  const CompletedProjectsPage = () => {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left animate-fade-in-up">
        
        {/* Page Intro */}
        <div className="mb-8">
          <span className="text-[10px] bg-purple-100 text-purple-700 font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider">
            Selesai Dibangun & Transparansi 100%
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-2">Karya Portofolio & Live Building</h1>
          <p className="text-xs text-slate-500 font-medium">Melihat hasil nyata mahakarya yang telah selesai, serta pantau langsung live progress pembangunan aktif milik klien yang memberikan konsen persetujuan.</p>
        </div>

        {/* Live Construction / Live Building Feed */}
        <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl border border-slate-800 mb-10">
          <div className="flex justify-between items-start flex-wrap gap-4 border-b border-slate-800 pb-4 mb-4">
            <div className="space-y-1">
              <span className="text-[8px] bg-red-500 text-white font-black px-2 py-0.5 rounded uppercase tracking-widest animate-pulse flex items-center gap-1 w-fit">
                <Video className="h-3 w-3" /> LIVE STREAMING
              </span>
              <h2 className="text-base font-black text-amber-400 uppercase tracking-wider">Melihat Live Progress Pembangunan Aktif</h2>
              <p className="text-[11px] text-slate-400 font-medium">Pengguna lain mengizinkan proyek mereka dipantau demi transparansi mutu.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Project Consented Slot 1 */}
            <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 relative">
              <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-[9px] px-2.5 py-1 rounded-md text-emerald-400 font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> Live: Tahap Atap & Baja Ringan
              </div>
              <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600" className="w-full h-48 object-cover opacity-80" />
              <div className="p-4 space-y-1 text-xs">
                <h4 className="font-extrabold text-slate-200">Kavling B-12 Kebayoran Residence</h4>
                <p className="text-[10px] text-slate-400">Owner: Rian Pratama | Akurasi RAB berjalan: <strong className="text-amber-400">98.9%</strong></p>
                <div className="pt-2 border-t border-slate-800 flex justify-between text-[10px]">
                  <span>Semen Terpakai: <strong>150 Sack</strong></span>
                  <span className="text-blue-400">Kamera Progres Online ✓</span>
                </div>
              </div>
            </div>

            {/* Simulated public view warning if owner toggles his view */}
            <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 flex flex-col justify-between text-xs">
              <div>
                <h4 className="font-extrabold text-amber-400 flex items-center gap-1">
                  <Camera className="h-4 w-4" /> Status Proyek Anda (Rian Pratama)
                </h4>
                <p className="text-[10px] text-slate-400 leading-relaxed mt-2 font-medium">
                  Proyek Anda saat ini berlokasi di <strong>{typedLocation}</strong> dengan total rencana <strong>{targetFloors} Lantai</strong>.
                </p>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-[10px] space-y-2 my-3">
                <div className="flex justify-between">
                  <span>Status Konsen Publik:</span>
                  <strong className={allowPublicLiveView ? "text-emerald-400" : "text-rose-400"}>
                    {allowPublicLiveView ? "DIIZINKAN (Publik Bisa Lihat)" : "TERKUNCI (Hanya Anda)"}
                  </strong>
                </div>
                <p className="text-[9px] text-slate-505 font-medium">
                  {allowPublicLiveView ? "Proyek Anda terdaftar di feed 'Live Building' platform ARCHIMIND nasional." : "Aktifkan konsen di halaman Live RAB jika ingin berbagi transparansi progres."}
                </p>
              </div>

              <button 
                onClick={() => navigate('/live-rab')}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-2 rounded-xl text-[10px] text-center"
              >
                Atur Konsen Live Building
              </button>
            </div>

          </div>
        </div>

        {/* Portofolio Proyek Selesai */}
        <h3 className="font-black text-sm text-slate-500 uppercase tracking-wider mb-4">Portofolio Mahakarya Selesai Di-Konstruksi</h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMPLETED_PROJECTS.map(proj => (
            <div key={proj.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-md transition duration-300 flex flex-col justify-between text-left">
              <div className="relative">
                <img src={proj.image} className="w-full h-44 object-cover" />
                <span className="absolute bottom-3 right-3 bg-emerald-600 text-white font-black text-[9px] px-2.5 py-1 rounded-full uppercase">
                  Akurasi RAB: {proj.rabAccuracy}
                </span>
              </div>

              <div className="p-4 flex-1 space-y-2">
                <div>
                  <span className="text-[8px] bg-purple-100 text-purple-700 font-black px-1.5 py-0.5 rounded uppercase">{proj.style}</span>
                  <h4 className="font-black text-xs text-slate-900 mt-1">{proj.title}</h4>
                  <p className="text-[10px] text-slate-400 font-medium">{proj.location}</p>
                </div>

                <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed font-medium">{proj.story}</p>

                <div className="border-t pt-3 space-y-1 text-[10px] text-slate-500 font-medium">
                  <div className="flex justify-between">
                    <span>Arsitek Perancang:</span>
                    <strong className="text-slate-800">{proj.architect}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Pelaksana Lapangan:</span>
                    <strong className="text-slate-800">{proj.contractor}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Nilai Pembangunan:</span>
                    <strong className="text-indigo-600">Rp {proj.cost.toLocaleString('id-ID')}</strong>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t bg-slate-50 flex gap-2">
                <button 
                  onClick={() => notify(`Membuka galeri 3D visualisasi ${proj.title}...`)} 
                  className="flex-1 bg-white hover:bg-slate-100 border font-bold text-slate-700 py-1.5 rounded-xl text-[10px] text-center"
                >
                  Detail Visual 3D
                </button>
                <button 
                  onClick={() => notify(`Membuka riwayat log audit material ${proj.title}`)} 
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-black py-1.5 rounded-xl text-[10px] text-center"
                >
                  Lihat Riwayat RAB
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    );
  };

  const ContractSigningPage = () => {
    if (!activeSigningTrx) {
      return (
        <div className="max-w-lg mx-auto py-16 text-center text-slate-400">
          <FileText className="h-12 w-12 mx-auto text-slate-200 mb-3" />
          <h4 className="font-extrabold text-slate-700">Tidak Ada Dokumen Menunggu Tanda Tangan</h4>
          <button onClick={() => navigate('/architects')} className="mt-3 bg-blue-600 text-white text-xs px-4 py-2 rounded-xl font-bold">
            Pilih Arsitek Dahulu
          </button>
        </div>
      );
    }

    return (
      <div className="max-w-2xl mx-auto px-4 py-8 text-left animate-fade-in-up">
        <div className="mb-6 text-center">
          <span className="text-[10px] bg-red-100 text-red-700 font-extrabold px-3 py-1.5 rounded-full uppercase">
            Sanksi Hukum & Jaminan Tripartit
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-2">Penandatanganan Surat Perjanjian Kerja</h1>
          <p className="text-xs text-slate-500">Kesepakatan resmi tripartit antara Pelanggan, Mitra Arsitek/Kontraktor, dan ARCHIMIND di atas kertas bermaterai digital resmi.</p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-300 shadow-md p-6 relative overflow-hidden">
          
          <div className="absolute right-4 top-4 border-2 border-dashed border-red-500 p-2 text-center text-red-500 font-black rounded text-[9px] tracking-widest uppercase transform rotate-12">
            METERAI TEMPEL<br/>10.000
          </div>

          <h2 className="text-center font-black text-xs text-slate-800 uppercase tracking-wider mb-4 border-b pb-2">
            SURAT KESEPAKATAN LEGALITAS KERJA ARSITEKTUR & KONSTRUKSI
          </h2>

          <div className="space-y-3 text-[10px] text-slate-600 leading-relaxed font-medium">
            <p><strong>Pasal 1:</strong> Pihak Kedua berkomitmen penuh menyelesaikan detail gambar denah bangunan di wilayah <strong>{activeSigningTrx.location}</strong> dengan wajib menaati batas GSB setinggi {calculatedGSB}m & koefisien KDB yang aman secara hukum.</p>
            <p><strong>Pasal 2:</strong> Pihak Pertama (Pelanggan) meletakkan jaminan pembayaran aman senilai <strong>Rp {activeSigningTrx.total.toLocaleString('id-ID')}</strong> di rekening bersama ARCHIMIND yang bertindak sebagai mediator hukum tepercaya.</p>
            <p><strong>Pasal 3:</strong> Pihak Pelaksana (Kontraktor Mitra) dilarang mengubah rincian belanja semen, baja, atau besi harian tanpa melampirkan laporan foto fisik dan persetujuan peninjauan langsung Pihak Pertama di platform ARCHIMIND.</p>
            <p><strong>Pasal 4:</strong> Segala bentuk kecurangan pengerjaan bahan material, sengketa izin, atau ketidaksesuaian gambar kerja akan langsung diproses secara hukum perdata sesuai aturan Republik Indonesia.</p>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center mt-8 border-t pt-6 text-[10px]">
            <div>
              <span className="text-slate-400 block uppercase font-bold">Pihak Pertama (Anda)</span>
              <div className="h-16 flex items-center justify-center font-bold italic text-blue-600">
                {isContractFullySigned ? clientSignature : (
                  <span className="text-slate-300 italic">Menunggu...</span>
                )}
              </div>
              <strong className="text-slate-800">{user.name}</strong>
            </div>

            <div>
              <span className="text-slate-400 block uppercase font-bold">Pihak Kedua (Mitra)</span>
              <div className="h-16 flex items-center justify-center font-bold italic text-purple-600">
                [Tandatangan Terverifikasi]
              </div>
              <strong className="text-slate-800">{activeSigningTrx.architectName}</strong>
            </div>

            <div>
              <span className="text-slate-400 block uppercase font-bold">Mediator (ARCHIMIND)</span>
              <div className="h-16 flex items-center justify-center font-bold italic text-amber-600">
                [Stempel Resmi Digital]
              </div>
              <strong className="text-slate-800">ARCHIMIND LEGAL DEPT</strong>
            </div>
          </div>

          {!isContractFullySigned ? (
            <form onSubmit={handleSignContract} className="mt-8 pt-4 border-t space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Ketik Nama Lengkap Anda Sebagai Bentuk Tanda Tangan Elektronik:</label>
                <input 
                  type="text" 
                  value={clientSignature}
                  onChange={(e) => setClientSignature(e.target.value)}
                  placeholder="Ketik nama lengkap persis: Rian Pratama" 
                  className="w-full text-xs border rounded-2xl p-3 outline-none focus:border-red-500"
                  required 
                />
              </div>

              <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-3 rounded-2xl uppercase text-xs transition">
                Tandatangani Surat Kerja Bermaterai
              </button>
            </form>
          ) : (
            <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center">
              <p className="text-xs font-bold text-emerald-800 font-medium">✓ Surat Kesepakatan Tripartit Berhasil Disahkan secara Hukum!</p>
              <button onClick={() => navigate('/architects')} className="mt-3 bg-slate-800 text-white text-[10px] px-4 py-1.5 rounded-xl font-bold">
                Kembali ke Menu Utama
              </button>
            </div>
          )}

        </div>
      </div>
    );
  };

  const ContractorsHubPage = () => {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left animate-fade-in-up">
        <div className="mb-6">
          <span className="text-[10px] bg-amber-100 text-amber-700 font-extrabold px-3 py-1.5 rounded-full uppercase">
            Jaminan Kualitas Struktur & Pembangunan
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-2">Daftar Kontraktor Pemborong Fisik</h1>
          <p className="text-xs text-slate-500">Dapatkan akses kemitraan dengan pemborong berlisensi nasional untuk melaksanakan rancangan denah AI Anda secara presisi.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          
          {!isPremium && (
            <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs z-30 rounded-3xl p-8 flex flex-col items-center justify-center text-center">
              <Lock className="h-10 w-10 text-amber-400 mb-2 animate-bounce" />
              <h4 className="font-extrabold text-white uppercase tracking-wider text-sm">Daftar Kontraktor Terkunci</h4>
              <p className="text-[11px] text-slate-300 max-w-sm mt-1 mb-4 font-medium">Silakan upgrade ke keanggotaan Premium ARCHIMIND untuk membuka seluruh kontak detail dan portofolio kontraktor berlisensi.</p>
              <button 
                onClick={() => {
                  setIsPremium(true);
                  notify("Akses premium simulasi aktif!");
                }}
                className="bg-gradient-to-r from-amber-400 to-yellow-500 text-amber-950 text-xs font-black px-6 py-2.5 rounded-2xl uppercase tracking-wider transition"
              >
                Langganan Premium Rp149k/Bulan
              </button>
            </div>
          )}

          {MOCK_CONTRACTORS.map(cont => (
            <div key={cont.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between text-left">
              <img src={cont.image} className="w-full h-36 object-cover" />
              
              <div className="p-4 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-black text-xs text-slate-900 leading-tight">{cont.name}</h4>
                  <span className="flex items-center text-amber-500 font-bold text-[10px] bg-amber-50 px-1.5 rounded">
                    <Star className="h-3 w-3 fill-amber-500 mr-0.5" /> {cont.rating}
                  </span>
                </div>
                
                <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed font-medium mb-3">{cont.specialization}</p>

                <div className="space-y-1 text-[10px] text-slate-400 border-t pt-3 font-medium">
                  <div className="flex justify-between">
                    <span>Range Anggaran</span>
                    <strong className="text-slate-700">{cont.projectRange}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Pengalaman</span>
                    <strong className="text-slate-700">{cont.experience}</strong>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t grid grid-cols-2 gap-2">
                <button onClick={() => notify("Mengunduh portofolio kerja...")} className="bg-white hover:bg-slate-100 border text-slate-700 py-1.5 rounded-2xl text-[10px] font-bold text-center transition">
                  Portofolio PDF
                </button>
                <button onClick={() => notify("Permintaan peninjauan lahan terkirim ke kontraktor!")} className="bg-blue-600 hover:bg-blue-700 text-white py-1.5 rounded-2xl text-[10px] font-black text-center transition">
                  Ajukan Kontrak
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    );
  };

  const ReviewsPage = () => {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 text-left animate-fade-in-up">
        <div className="mb-6 text-center">
          <span className="text-[10px] bg-amber-100 text-amber-700 font-extrabold px-3 py-1.5 rounded-full uppercase">
            Transparansi Kinerja Pengguna
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-2">Pusat Ulasan Terpadu 3-in-1</h1>
          <p className="text-xs text-slate-500 font-medium">Melihat ulasan jujur untuk platform, kehandalan arsitek magang & pro, serta hasil rapi dari kontraktor lapangan.</p>
        </div>

        <div className="grid md:grid-cols-12 gap-6">
          
          {/* List */}
          <div className="md:col-span-7 space-y-4">
            <h3 className="font-black text-xs text-slate-500 uppercase tracking-wider">Ulasan Terkini</h3>
            
            <div className="space-y-3">
              {unifiedReviews.map(rev => (
                <div key={rev.id} className="bg-white p-4 rounded-3xl border border-slate-200 text-left">
                  <div className="flex justify-between items-center mb-1.5">
                    <strong className="text-xs text-slate-800">{rev.author}</strong>
                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                      rev.type === 'aplikasi' ? 'bg-purple-100 text-purple-700' :
                      rev.type === 'arsitek' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {rev.type}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-600 italic leading-relaxed mb-3 font-medium">"{rev.comment}"</p>

                  <div className="flex justify-between items-center text-[9px] text-slate-400 border-t pt-2 font-medium">
                    <span>Target: <strong className="text-slate-700">{rev.targetName}</strong></span>
                    <div className="flex text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-5 bg-white p-5 rounded-3xl border border-slate-200 space-y-4 h-fit">
            <h3 className="font-black text-xs text-slate-800 uppercase tracking-wider border-b pb-2">Kirim Ulasan Transparan</h3>

            <form onSubmit={handleAddReview} className="space-y-3 text-[11px]">
              <div>
                <label className="block text-slate-600 font-bold uppercase mb-1">Nama Anda</label>
                <input 
                  type="text" 
                  value={newReviewAuthor}
                  onChange={(e) => setNewReviewAuthor(e.target.value)}
                  placeholder="Contoh: Rian Pratama"
                  className="w-full text-xs border rounded-2xl p-2 outline-none focus:border-blue-500"
                  required 
                />
              </div>

              <div>
                <label className="block text-slate-600 font-bold uppercase mb-1">Kategori Ulasan</label>
                <select 
                  value={newReviewType}
                  onChange={(e) => {
                    const t = e.target.value;
                    setNewReviewType(t);
                    if (t === 'aplikasi') setNewReviewTarget("Archimind App");
                    else if (t === 'arsitek') setNewReviewTarget("Ar. Danang Prasetyo");
                    else setNewReviewTarget("PT Bangun Persada");
                  }}
                  className="w-full text-xs border rounded-2xl p-2 bg-white outline-none"
                >
                  <option value="aplikasi">Aplikasi Archimind</option>
                  <option value="arsitek">Mitra Arsitek (Magang/Pro)</option>
                  <option value="kontraktor">Mitra Kontraktor Lapangan</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-bold uppercase mb-1">Nama yang Diulas</label>
                <input 
                  type="text" 
                  value={newReviewTarget}
                  onChange={(e) => setNewReviewTarget(e.target.value)}
                  className="w-full text-xs border rounded-2xl p-2 bg-slate-50 cursor-not-allowed outline-none"
                  required 
                />
              </div>

              <div>
                <label className="block text-slate-600 font-bold uppercase mb-1">Bintang</label>
                <div className="flex gap-1 text-amber-500">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button 
                      key={star} type="button" 
                      onClick={() => setNewReviewRating(star)}
                    >
                      <Star className={`h-5 w-5 ${newReviewRating >= star ? 'fill-amber-500' : 'text-slate-200'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-600 font-bold uppercase mb-1">Pesan Komentar</label>
                <textarea 
                  rows="3" 
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="Ceritakan pengalaman tawar harga & kepuasan membangun Anda..." 
                  className="w-full text-xs border rounded-2xl p-2 outline-none focus:border-blue-500"
                  required 
                />
              </div>

              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-2.5 rounded-2xl uppercase tracking-wider transition">
                Kirim Ulasan Terbuka
              </button>
            </form>
          </div>

        </div>
      </div>
    );
  };

  const PartnerRegisterPage = () => {
    return (
      <div className="max-w-xl mx-auto px-4 py-8 text-left animate-fade-in-up">
        <div className="mb-6 text-center">
          <span className="text-[10px] bg-purple-100 text-purple-700 font-extrabold px-3 py-1.5 rounded-full uppercase">
            Pendaftaran Kerja Sama Transparan
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-2">Gabung Sebagai Mitra ARCHIMIND</h1>
          <p className="text-xs text-slate-500 font-medium">Bergabunglah sebagai Arsitek Magang (Fresh Graduate), Arsitek Profesional IAI, atau Badan Usaha Kontraktor.</p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
          
          <div className="flex border-b text-xs font-bold bg-slate-50">
            <button 
              type="button" 
              onClick={() => setPartnerRegType("arsitek-magang")}
              className={`flex-1 py-3 text-center transition ${partnerRegType === 'arsitek-magang' ? 'bg-white text-purple-700 border-b-2 border-purple-500' : 'text-slate-500'}`}
            >
              Arsitek Magang (Fresh Graduate)
            </button>
            <button 
              type="button" 
              onClick={() => setPartnerRegType("arsitek-pro")}
              className={`flex-1 py-3 text-center transition ${partnerRegType === 'arsitek-pro' ? 'bg-white text-blue-700 border-b-2 border-blue-500' : 'text-slate-500'}`}
            >
              Arsitek Pro (IAI)
            </button>
            <button 
              type="button" 
              onClick={() => setPartnerRegType("kontraktor")}
              className={`flex-1 py-3 text-center transition ${partnerRegType === 'kontraktor' ? 'bg-white text-amber-700 border-b-2 border-amber-500' : 'text-slate-500'}`}
            >
              Kontraktor
            </button>
          </div>

          <form onSubmit={handlePartnerSubmit} className="p-6 space-y-4 text-xs">
            
            <div className="bg-purple-50 text-purple-800 p-3.5 rounded-2xl border border-purple-200 leading-relaxed text-[11px] font-medium">
              <strong>✓ Persyaratan Verifikasi:</strong> Semua mitra magang atau pro wajib melampirkan berkas data diri, nomor WhatsApp aktif, sertifikat kelulusan, serta link dokumen portofolio asli.
            </div>

            <div>
              <label className="block text-slate-600 font-bold uppercase mb-1">Nama Lengkap Profesional / Nama Perusahaan</label>
              <input 
                type="text" 
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                placeholder="Contoh: Ar. Danang Prasetyo, S.Ars" 
                className="w-full text-xs border rounded-2xl p-3 outline-none focus:border-purple-500" 
                required 
              />
            </div>

            <div>
              <label className="block text-slate-600 font-bold uppercase mb-1">No. WhatsApp Aktif</label>
              <input 
                type="tel" 
                value={partnerPhone}
                onChange={(e) => setPartnerPhone(e.target.value)}
                placeholder="Contoh: 0812XXXXXXXX" 
                className="w-full text-xs border rounded-2xl p-3 outline-none focus:border-purple-500" 
                required 
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-600 font-bold uppercase mb-1">
                  {partnerRegType.includes('arsitek') ? "No. SKA / No. Ijazah Kelulusan" : "Nomor Induk Berusaha (NIB)"}
                </label>
                <input 
                  type="text" 
                  value={partnerLicense}
                  onChange={(e) => setPartnerLicense(e.target.value)}
                  placeholder="Contoh: IJZ-UGM-2026" 
                  className="w-full text-xs border rounded-2xl p-3 outline-none focus:border-purple-500" 
                  required 
                />
              </div>

              <div>
                <label className="block text-slate-600 font-bold uppercase mb-1">Pengalaman / Tahun Lulus</label>
                <input 
                  type="text" 
                  value={partnerExp}
                  onChange={(e) => setPartnerExp(e.target.value)}
                  placeholder="Contoh: Lulusan 2026 / 5 Tahun" 
                  className="w-full text-xs border rounded-2xl p-3 outline-none focus:border-purple-500" 
                  required 
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-600 font-bold uppercase mb-1">Unggah Portofolio Desain Kerja (Format PDF / ZIP)</label>
              <div 
                onClick={() => {
                  setPartnerFileUploaded("berkas-portofolio-mitra.pdf");
                  notify("Dokumen simulasi portofolio diunggah.");
                }}
                className="border-2 border-dashed border-slate-300 rounded-3xl p-6 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 cursor-pointer transition text-center"
              >
                <Upload className="h-6 w-6 text-slate-400 mb-1" />
                <span className="font-bold text-slate-700 block">
                  {partnerFileUploaded ? `✓ Berkas Siap: ${partnerFileUploaded}` : "Tekan untuk mengunggah berkas portofolio asli"}
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5">Mendukung format PDF/ZIP maksimal 15MB.</span>
              </div>
            </div>

            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-2xl font-black uppercase tracking-wider transition">
              Kirim Dokumen Kemitraan Resmi
            </button>

          </form>
        </div>
      </div>
    );
  };

  const MonetizationInfoPage = () => {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 text-left animate-fade-in-up">
        <div className="mb-6 text-center">
          <span className="text-[10px] bg-amber-100 text-amber-700 font-extrabold px-3 py-1.5 rounded-full uppercase">
            Keamanan Tingkat Developer ARCHIMIND
          </span>
          <h1 className="text-2xl font-black text-slate-900 mt-2">Strategi Monetisasi ARCHIMIND</h1>
          <p className="text-xs text-slate-500 font-medium">Masukkan kode sandi internal pengembang ARCHIMIND untuk membuka dashboard analisis keuangan.</p>
        </div>

        {!devAccessGranted ? (
          <div className="max-w-md mx-auto bg-white p-6 rounded-3xl border border-slate-200 text-center shadow-xs space-y-4">
            <Key className="h-10 w-10 mx-auto text-amber-500 animate-bounce" />
            <h3 className="font-extrabold text-sm text-slate-800 uppercase">Sandi Verifikasi Developer</h3>
            
            <form onSubmit={handleVerifyDevPin} className="space-y-3">
              <input 
                type="password" 
                value={devPinInput}
                onChange={(e) => setDevPinInput(e.target.value)}
                placeholder="Masukkan Sandi Developer (123456)" 
                className="w-full text-center text-xs border rounded-2xl p-3 outline-none focus:border-amber-500"
              />
              
              {devErrorMessage && <p className="text-xs text-red-600 font-bold">{devErrorMessage}</p>}

              <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-amber-950 font-black py-2.5 rounded-2xl text-xs uppercase tracking-wider transition">
                Buku Kunci Sistem
              </button>
            </form>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            
            <div className="bg-white p-5 rounded-3xl border border-slate-200">
              <h3 className="font-extrabold text-xs text-slate-800 uppercase mb-4 border-b pb-2 flex items-center gap-1.5">
                <Percent className="h-4.5 w-4.5 text-blue-600" /> Model Arus Kas Pendapatan
              </h3>

              <div className="space-y-3 text-[11px] leading-relaxed font-medium">
                <div className="p-3 bg-slate-50 rounded-2xl">
                  <div className="flex justify-between items-center mb-1">
                    <strong className="text-slate-800 uppercase">1. Langganan Premium AI (SaaS)</strong>
                    <span className="bg-emerald-100 text-emerald-700 text-[8px] font-black px-1.5 py-0.5 rounded">Margin 100%</span>
                  </div>
                  <p className="text-slate-500">Berlangganan bulanan senilai Rp149.000 untuk menikmati visualisasi 3D penuh, tur virtual VR, dan membuka akses pemborong kontraktor.</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl">
                  <div className="flex justify-between items-center mb-1">
                    <strong className="text-slate-800 uppercase">2. Komisi Proyek Fisik (8% - 15%)</strong>
                    <span className="bg-blue-100 text-blue-700 text-[8px] font-black px-1.5 py-0.5 rounded">Revenue Utama</span>
                  </div>
                  <p className="text-slate-500">Mendapatkan potongan komisi terstruktur dari nilai RAB kontraktor setelah pengerjaan fisik di lokasi selesai dibangun.</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl">
                  <div className="flex justify-between items-center mb-1">
                    <strong className="text-slate-800 uppercase">3. Iklan Supplier Interior & Eksterior</strong>
                    <span className="bg-amber-100 text-amber-700 text-[8px] font-black px-1.5 py-0.5 rounded">Sponsor Ads</span>
                  </div>
                  <p className="text-slate-500">Toko konstruksi & penyedia furnitur membayar sejumlah biaya langganan bulanan agar katalog produk mereka dipromosikan di halaman utama.</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl">
                  <div className="flex justify-between items-center mb-1">
                    <strong className="text-slate-800 uppercase">4. Biaya Administrasi Arsitek (15%)</strong>
                    <span className="bg-purple-100 text-purple-700 text-[8px] font-black px-1.5 py-0.5 rounded">Biaya Jasa</span>
                  </div>
                  <p className="text-slate-500">Tambahan margin operasional 15% dari total nilai transaksi sewa gambar kerja arsitek berbayar yang difasilitasi escrow.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-950 text-white p-5 rounded-3xl flex flex-col justify-between">
              <div>
                <h3 className="font-extrabold text-xs text-amber-400 uppercase tracking-wider mb-3 border-b border-slate-800 pb-2">Simulator Kalkulasi Laba Bisnis</h3>
                
                <div className="space-y-2 text-xs font-medium">
                  <div className="flex justify-between text-slate-300">
                    <span>Anggaran Konstruksi Klien</span>
                    <strong className="text-white">Rp 500.000.000</strong>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Komisi Kontraktor Fisik (10%)</span>
                    <strong className="text-emerald-400">+ Rp 50.000.000</strong>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Komisi Validasi Arsitek (15%)</span>
                    <strong className="text-emerald-400">+ Rp 2.250.000</strong>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Iklan Supplier & Langganan Premium</span>
                    <strong className="text-emerald-400">+ Rp 5.500.000</strong>
                  </div>
                  
                  <div className="border-t border-slate-800 pt-3 flex justify-between font-black text-sm">
                    <span>Laba Bersih ARCHIMIND</span>
                    <span className="text-amber-400">Rp 57.750.000</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-2">
                <button 
                  onClick={() => {
                    setDevAccessGranted(false);
                    setDevPinInput('');
                    notify("Dashboard keuangan dikunci kembali.");
                  }}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold py-2 rounded-2xl uppercase transition"
                >
                  Kunci Akses Developer
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased flex flex-col justify-between">
      <div>
        <Navbar />
        
        {/* Toast Alerts */}
        {notification && (
          <div className="fixed top-24 right-4 z-[100] bg-slate-900 text-white border border-slate-800 rounded-3xl px-5 py-4 shadow-2xl flex items-center gap-3 animate-bounce max-w-sm">
            <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0" />
            <div className="text-xs font-bold text-left">{notification}</div>
          </div>
        )}

        {/* Navigation Router */}
        <main>
          {currentRoute === '/' && <LandingPage />}
          {currentRoute === '/instant-ai' && <DesignGeneratorPage />}
          {currentRoute === '/architects' && <ArchitectHubPage />}
          {currentRoute === '/live-rab' && <LiveRabPage />}
          {currentRoute === '/completed-projects' && <CompletedProjectsPage />}
          {currentRoute === '/contractors' && <ContractorsHubPage />}
          {currentRoute === '/contract-signing' && <ContractSigningPage />}
          {currentRoute === '/reviews-hub' && <ReviewsPage />}
          {currentRoute === '/b2b-register' && <PartnerRegisterPage />}
          {currentRoute === '/developer-auth' && <MonetizationInfoPage />}
        </main>
      </div>

      {/* Footer with Logo Philosophy Explanation */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 py-12 mt-16 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-6 text-xs">
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <LogoComponent />
              <div className="text-left">
                <span className="font-black text-lg text-white block">ARCHIMIND</span>
                <p className="text-[9px] text-slate-500 leading-tight">
                  <span className="text-purple-400">Estetika Hukum (Ungu)</span> • <span className="text-blue-400">Ketepatan Struktur (Biru)</span> • <span className="text-amber-400">Keamanan Dana (Emas)</span>
                </p>
              </div>
            </div>
            <p className="max-w-sm text-[11px] leading-relaxed font-medium">
              Platform legal terpadu untuk mendesain rumah impian secara transparan, aman dari segala bentuk penipuan, bebas tawar harga, didukung jaminan rekening bersama escrow nasional.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase mb-2">Navigasi Utama</h4>
            <ul className="space-y-1.5 text-[11px] font-medium">
              <li><button onClick={() => navigate('/instant-ai')} className="hover:text-white transition">Rancang AI & Maps</button></li>
              <li><button onClick={() => navigate('/architects')} className="hover:text-white transition">Konsultasi Arsitek</button></li>
              <li><button onClick={() => navigate('/live-rab')} className="hover:text-white transition">Live RAB Mandiri</button></li>
              <li><button onClick={() => navigate('/completed-projects')} className="hover:text-white transition">Galeri Proyek Selesai & Live</button></li>
              <li><button onClick={() => navigate('/reviews-hub')} className="hover:text-white transition">Ulasan Pengguna Hub</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase mb-2">Kemitraan & Legal</h4>
            <ul className="space-y-1.5 text-[11px] font-medium">
              <li><button onClick={() => navigate('/b2b-register')} className="hover:text-white transition">Gabung Sebagai Mitra</button></li>
              <li><button onClick={() => navigate('/developer-auth')} className="hover:text-white transition">Developer Portal</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-4 border-t border-slate-900 text-center text-[10px] text-slate-600 font-semibold">
          &copy; 2026 ARCHIMIND. \"Desain Pasti, Bebas Worry\". Logo Rumah Geometris 3 Warna Terdaftar Resmi.
        </div>
      </footer>
    </div>
  );
}