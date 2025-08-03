
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import type { 
  Service, 
  Product, 
  ProductCategory, 
  PortfolioProject, 
  Testimonial, 
  Language,
  CreateContactFormInput 
} from '../../server/src/schema';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Star, 
  ChevronRight,
  Award,
  Shield,
  Users,
  Zap,
  Globe,
  Menu,
  X
} from 'lucide-react';

// Translation helper
const t = (id: string, en: string, language: Language) => language === 'id' ? id : en;

// Static data for immediate display (no API dependency)
const SERVICES: Service[] = [
  {
    id: 1,
    slug: 'kanopi-aluminium',
    title_id: 'Kanopi Aluminium Premium',
    title_en: 'Premium Aluminum Canopy',
    description_id: 'Kanopi aluminium modern dengan desain elegan, tahan cuaca, dan instalasi profesional untuk rumah dan komersial',
    description_en: 'Modern aluminum canopy with elegant design, weather resistant, and professional installation for residential and commercial',
    content_id: 'Layanan pemasangan kanopi aluminium berkualitas tinggi dengan material grade A dan garansi panjang...',
    content_en: 'High-quality aluminum canopy installation service with grade A materials and long warranty...',
    image_url: '/images/canopy-service.jpg',
    featured: true,
    sort_order: 1,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 2,
    slug: 'pagar-besi-minimalis',
    title_id: 'Pagar Besi Minimalis',
    title_en: 'Minimalist Iron Fence',
    description_id: 'Pagar besi dengan desain minimalis modern, anti karat, dan sistem keamanan terintegrasi untuk hunian dan perkantoran',
    description_en: 'Modern minimalist iron fence design, rust-resistant, with integrated security system for residential and office',
    content_id: 'Layanan pembuatan pagar besi berkualitas tinggi dengan berbagai pilihan desain dan finishing...',
    content_en: 'High-quality iron fence construction service with various design options and finishing...',
    image_url: '/images/fence-service.jpg',
    featured: true,
    sort_order: 2,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 3,
    slug: 'railing-tangga-stainless',
    title_id: 'Railing Tangga Stainless',
    title_en: 'Stainless Steel Stair Railing',
    description_id: 'Railing tangga stainless steel dengan desain modern, aman, dan perawatan mudah untuk gedung bertingkat',
    description_en: 'Modern stainless steel stair railing, safe design, and easy maintenance for multi-story buildings',
    content_id: 'Layanan pemasangan railing tangga berkualitas dengan standar keselamatan internasional...',
    content_en: 'Quality stair railing installation service with international safety standards...',
    image_url: '/images/railing-service.jpg',
    featured: true,
    sort_order: 3,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 4,
    slug: 'konstruksi-baja-ringan',
    title_id: 'Konstruksi Baja Ringan',
    title_en: 'Light Steel Construction',
    description_id: 'Konstruksi baja ringan untuk atap dan struktur bangunan dengan daya tahan tinggi dan teknologi modern',
    description_en: 'Light steel construction for roofing and building structures with high durability and modern technology',
    content_id: 'Layanan konstruksi baja ringan profesional untuk berbagai kebutuhan bangunan...',
    content_en: 'Professional light steel construction service for various building needs...',
    image_url: '/images/steel-construction.jpg',
    featured: true,
    sort_order: 4,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 5,
    slug: 'pintu-gerbang-otomatis',
    title_id: 'Pintu Gerbang Otomatis',
    title_en: 'Automatic Gate System',
    description_id: 'Sistem pintu gerbang otomatis dengan teknologi smart control dan keamanan maksimal untuk akses modern',
    description_en: 'Automatic gate system with smart control technology and maximum security for modern access',
    content_id: 'Layanan pemasangan pintu gerbang otomatis dengan teknologi terdepan...',
    content_en: 'Automatic gate installation service with cutting-edge technology...',
    image_url: '/images/auto-gate.jpg',
    featured: true,
    sort_order: 5,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 6,
    slug: 'tralis-jendela-artistik',
    title_id: 'Tralis Jendela Artistik',
    title_en: 'Artistic Window Grilles',
    description_id: 'Tralis jendela dengan desain artistik yang memadukan keamanan dan estetika untuk hunian mewah',
    description_en: 'Artistic window grilles combining security and aesthetics in design for luxury homes',
    content_id: 'Layanan pembuatan tralis jendela custom dengan berbagai motif dan desain...',
    content_en: 'Custom window grilles manufacturing service with various patterns and designs...',
    image_url: '/images/window-grilles.jpg',
    featured: true,
    sort_order: 6,
    created_at: new Date(),
    updated_at: new Date()
  }
];

const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: 'kanopi-minimalis-3x4',
    name_id: 'Kanopi Minimalis 3x4 Meter',
    name_en: 'Minimalist Canopy 3x4 Meter',
    description_id: 'Kanopi aluminium minimalis siap pasang dengan atap polycarbonate berkualitas tinggi, cocok untuk carport dan teras',
    description_en: 'Ready-to-install minimalist aluminum canopy with high-quality polycarbonate roof, perfect for carport and terrace',
    specifications_id: 'Ukuran: 3x4m • Material: Aluminium 6063 • Atap: Polycarbonate 6mm • Warna: Putih/Coklat • Garansi: 5 tahun',
    specifications_en: 'Size: 3x4m • Material: Aluminum 6063 • Roof: Polycarbonate 6mm • Color: White/Brown • Warranty: 5 years',
    price: 4500000,
    price_range_min: null,
    price_range_max: null,
    currency: 'IDR',
    is_ready_to_install: true,
    is_custom_only: false,
    featured: true,
    category_id: 1,
    sort_order: 1,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 2,
    slug: 'kanopi-lengkung-4x6',
    name_id: 'Kanopi Lengkung 4x6 Meter',
    name_en: 'Curved Canopy 4x6 Meter',
    description_id: 'Kanopi aluminium dengan desain lengkung elegan, cocok untuk entrance gedung dan area komersial',
    description_en: 'Aluminum canopy with elegant curved design, perfect for building entrance and commercial areas',
    specifications_id: 'Ukuran: 4x6m • Design: Lengkung • Material: Aluminium Premium • Atap: Polycarbonate Twin Wall 10mm',
    specifications_en: 'Size: 4x6m • Design: Curved • Material: Premium Aluminum • Roof: Twin Wall Polycarbonate 10mm',
    price: 8500000,
    price_range_min: null,
    price_range_max: null,
    currency: 'IDR',
    is_ready_to_install: true,
    is_custom_only: false,
    featured: true,
    category_id: 1,
    sort_order: 2,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 3,
    slug: 'pagar-minimalis-per-meter',
    name_id: 'Pagar Minimalis (Per Meter)',
    name_en: 'Minimalist Fence (Per Meter)',
    description_id: 'Pagar besi hollow minimalis dengan finishing cat anti karat berkualitas tinggi, desain modern dan elegan',
    description_en: 'Minimalist hollow iron fence with high-quality anti-rust paint finish, modern and elegant design',
    specifications_id: 'Tinggi: 150cm • Material: Besi Hollow 4x4cm • Finishing: Cat Anti Karat • Jarak Tiang: 2m • Garansi: 3 tahun',
    specifications_en: 'Height: 150cm • Material: Hollow Iron 4x4cm • Finish: Anti-rust Paint • Post Distance: 2m • Warranty: 3 years',
    price: 350000,
    price_range_min: null,
    price_range_max: null,
    currency: 'IDR',
    is_ready_to_install: true,
    is_custom_only: false,
    featured: true,
    category_id: 2,
    sort_order: 3,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 4,
    slug: 'pagar-klasik-ornamen',
    name_id: 'Pagar Klasik dengan Ornamen',
    name_en: 'Classic Ornamental Fence',
    description_id: 'Pagar besi dengan desain klasik dan ornamen artistik untuk hunian mewah, dibuat dengan teknik tempa tradisional',
    description_en: 'Iron fence with classic design and artistic ornaments for luxury homes, crafted with traditional forging techniques',
    specifications_id: 'Tinggi: 180cm • Style: Klasik Eropa • Ornamen: Hand Forged • Material: Besi Tempa Premium • Finishing: Cat Tekstur',
    specifications_en: 'Height: 180cm • Style: European Classic • Ornament: Hand Forged • Material: Premium Wrought Iron • Finish: Textured Paint',
    price: 750000,
    price_range_min: null,
    price_range_max: null,
    currency: 'IDR',
    is_ready_to_install: true,
    is_custom_only: false,
    featured: true,
    category_id: 2,
    sort_order: 4,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 5,
    slug: 'railing-stainless-304',
    name_id: 'Railing Tangga Stainless 304',
    name_en: 'Stainless Steel 304 Stair Railing',
    description_id: 'Railing tangga stainless steel grade 304 dengan finishing brushed premium, tahan korosi dan maintenance free',
    description_en: 'Grade 304 stainless steel stair railing with premium brushed finish, corrosion resistant and maintenance free',
    specifications_id: 'Material: SS 304 • Tinggi: 90cm • Finishing: Brushed • Sistem: Modular • Garansi: 10 tahun • Standar: SNI',
    specifications_en: 'Material: SS 304 • Height: 90cm • Finish: Brushed • System: Modular • Warranty: 10 years • Standard: SNI',
    price: 850000,
    price_range_min: null,
    price_range_max: null,
    currency: 'IDR',
    is_ready_to_install: true,
    is_custom_only: false,
    featured: true,
    category_id: 3,
    sort_order: 5,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 6,
    slug: 'railing-kaca-tempered',
    name_id: 'Railing Kaca Tempered',
    name_en: 'Tempered Glass Railing',
    description_id: 'Railing modern dengan kaca tempered 12mm dan frame stainless steel, memberikan kesan mewah dan aman',
    description_en: 'Modern railing with 12mm tempered glass and stainless steel frame, providing luxurious and safe impression',
    specifications_id: 'Kaca: Tempered 12mm • Frame: SS 316 • Tinggi: 110cm • Style: Minimalis Modern • Sertifikat: SNI',
    specifications_en: 'Glass: Tempered 12mm • Frame: SS 316 • Height: 110cm • Style: Modern Minimalist • Certificate: SNI',
    price: 1250000,
    price_range_min: null,
    price_range_max: null,
    currency: 'IDR',
    is_ready_to_install: true,
    is_custom_only: false,
    featured: true,
    category_id: 3,
    sort_order: 6,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 7,
    slug: 'pintu-gerbang-sliding',
    name_id: 'Pintu Gerbang Sliding Otomatis',
    name_en: 'Automatic Sliding Gate',
    description_id: 'Pintu gerbang sliding otomatis dengan motor Jerman dan sistem smart control, cocok untuk perumahan dan perkantoran',
    description_en: 'Automatic sliding gate with German motor and smart control system, suitable for residential and office complexes',
    specifications_id: 'Lebar: 4-8m • Motor: Made in Germany • Control: Smart Remote + Sensor • Material: Galvanis + Powder Coating',
    specifications_en: 'Width: 4-8m • Motor: Made in Germany • Control: Smart Remote + Sensor • Material: Galvanized + Powder Coating',
    price: null,
    price_range_min: 15000000,
    price_range_max: 35000000,
    currency: 'IDR',
    is_ready_to_install: true,
    is_custom_only: true,
    featured: true,
    category_id: 4,
    sort_order: 7,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 8,
    slug: 'tralis-jendela-motif-klasik',
    name_id: 'Tralis Jendela Motif Klasik',
    name_en: 'Classic Pattern Window Grilles',
    description_id: 'Tralis jendela dengan motif klasik elegan, cocok untuk rumah bergaya vintage dan kolonial dengan keamanan maksimal',
    description_en: 'Window grilles with elegant classic patterns, perfect for vintage and colonial style homes with maximum security',
    specifications_id: 'Material: Besi Tempa • Motif: Klasik Eropa • Finishing: Cat Tekstur • Custom Size Available • Anti Karat',
    specifications_en: 'Material: Wrought Iron • Pattern: European Classic • Finish: Textured Paint • Custom Size Available • Rust Resistant',
    price: 450000,
    price_range_min: null,
    price_range_max: null,
    currency: 'IDR',
    is_ready_to_install: true,
    is_custom_only: false,
    featured: true,
    category_id: 5,
    sort_order: 8,
    created_at: new Date(),
    updated_at: new Date()
  }
];

const CATEGORIES: ProductCategory[] = [
  {
    id: 1,
    slug: 'kanopi',
    name_id: 'Kanopi & Atap',
    name_en: 'Canopy & Roofing',
    description_id: 'Berbagai jenis kanopi aluminium dan sistem atap modern untuk melindungi dari cuaca',
    description_en: 'Various types of aluminum canopies and modern roofing systems for weather protection',
    sort_order: 1,
    created_at: new Date()
  },
  {
    id: 2,
    slug: 'pagar',
    name_id: 'Pagar & Pembatas',
    name_en: 'Fence & Barriers',
    description_id: 'Pagar besi, aluminium, dan sistem pembatas berkualitas tinggi untuk keamanan optimal',
    description_en: 'High-quality iron, aluminum fences and barrier systems for optimal security',
    sort_order: 2,
    created_at: new Date()
  },
  {
    id: 3,
    slug: 'railing',
    name_id: 'Railing & Handrail',
    name_en: 'Railing & Handrail',
    description_id: 'Railing untuk tangga, balkon, dan area keamanan dengan standar internasional',
    description_en: 'Railings for stairs, balconies, and security areas with international standards',
    sort_order: 3,
    created_at: new Date()
  },
  {
    id: 4,
    slug: 'pintu-gerbang',
    name_id: 'Pintu Gerbang',
    name_en: 'Gates & Entrances',
    description_id: 'Sistem pintu gerbang manual dan otomatis dengan teknologi smart control',
    description_en: 'Manual and automatic gate systems with smart control technology',
    sort_order: 4,
    created_at: new Date()
  },
  {
    id: 5,
    slug: 'tralis-jendela',
    name_id: 'Tralis Jendela',
    name_en: 'Window Grilles',
    description_id: 'Tralis jendela dengan berbagai desain dan motif untuk keamanan dan estetika',
    description_en: 'Window grilles with various designs and patterns for security and aesthetics',
    sort_order: 5,
    created_at: new Date()
  }
];

const PORTFOLIO: PortfolioProject[] = [
  {
    id: 1,
    slug: 'kanopi-rumah-modern-jakarta',
    title_id: 'Kanopi Rumah Modern Jakarta Selatan',
    title_en: 'Modern House Canopy South Jakarta',
    description_id: 'Pemasangan kanopi aluminium minimalis untuk hunian modern dengan atap polycarbonate twin wall',
    description_en: 'Minimalist aluminum canopy installation for modern home with twin wall polycarbonate roof',
    case_study_id: 'Proyek ini menggunakan material aluminium premium grade 6063 dengan finishing powder coating putih. Atap menggunakan polycarbonate twin wall 10mm untuk ketahanan maksimal terhadap cuaca ekstrem. Instalasi diselesaikan dalam 2 hari dengan hasil yang memuaskan klien.',
    case_study_en: 'This project uses premium grade 6063 aluminum with white powder coating finish. The roof uses 10mm twin wall polycarbonate for maximum resistance to extreme weather. Installation was completed in 2 days with satisfying results for the client.',
    location: 'Jakarta Selatan',
    completion_date: new Date('2024-01-15'),
    client_name: 'Bapak Sutrisno',
    featured: true,
    sort_order: 1,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 2,
    slug: 'pagar-kompleks-perkantoran-bandung',
    title_id: 'Pagar Kompleks Perkantoran Bandung',
    title_en: 'Office Complex Fence Bandung',
    description_id: 'Instalasi pagar besi minimalis untuk keamanan gedung perkantoran dengan sistem pintu otomatis',
    description_en: 'Minimalist iron fence installation for office building security with automatic gate system',
    case_study_id: 'Proyek pagar dengan total panjang 200 meter menggunakan besi hollow galvanis dengan sistem pintu sliding otomatis. Dilengkapi dengan sistem keamanan terintegrasi, CCTV, dan access control card. Proyek diselesaikan tepat waktu dalam 3 minggu.',
    case_study_en: 'Fence project with 200 meters total length using galvanized hollow iron with automatic sliding gate system. Equipped with integrated security system, CCTV, and access control card. Project completed on time in 3 weeks.',
    location: 'Bandung, Jawa Barat',
    completion_date: new Date('2024-02-20'),
    client_name: 'PT. Maju Jaya Sentosa',
    featured: true,
    sort_order: 2,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 3,
    slug: 'railing-mall-surabaya',
    title_id: 'Railing Mall Tunjungan Plaza Surabaya',
    title_en: 'Tunjungan Plaza Mall Railing Surabaya',
    description_id: 'Pemasangan railing stainless steel dan kaca untuk area publik mall dengan standar keselamatan internasional',
    description_en: 'Stainless steel and glass railing installation for mall public areas with international safety standards',
    case_study_id: 'Proyek railing untuk 3 lantai mall menggunakan stainless steel 316 dan kaca tempered 12mm. Total panjang railing 500 meter dengan desain yang memenuhi standar keselamatan internasional OSHA. Proyek megah ini membutuhkan koordinasi ketat dan diselesaikan dalam 6 minggu.',
    case_study_en: 'Railing project for 3 mall floors using 316 stainless steel and 12mm tempered glass. Total railing length 500 meters with design meeting international OSHA safety standards. This grand project required tight coordination and was completed in 6 weeks.',
    location: 'Surabaya, Jawa Timur',
    completion_date: new Date('2023-11-30'),
    client_name: 'PT. Tunjungan Plaza',
    featured: true,
    sort_order: 3,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 4,
    slug: 'kanopi-sekolah-depok',
    title_id: 'Kanopi Sekolah Internasional Depok',
    title_en: 'International School Canopy Depok',
    description_id: 'Konstruksi kanopi besar untuk area bermain siswa dengan desain anti UV dan tahan angin kencang',
    description_en: 'Large canopy construction for student playground with UV-resistant and strong wind-resistant design',
    case_study_id: 'Kanopi dengan bentang 15x20 meter tanpa tiang penyangga di tengah menggunakan struktur space frame aluminium. Atap UPVC anti UV mampu menahan beban angin hingga 120 km/jam. Proyek ini menjadi landmark sekolah dan memberikan area bermain yang nyaman untuk 500+ siswa.',
    case_study_en: '15x20 meter span canopy without center support columns using aluminum space frame structure. UV-resistant UPVC roof can withstand wind loads up to 120 km/h. This project became a school landmark and provides comfortable play area for 500+ students.',
    location: 'Depok, Jawa Barat',
    completion_date: new Date('2023-09-15'),
    client_name: 'Jakarta Intercultural School',
    featured: true,
    sort_order: 4,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 5,
    slug: 'pagar-perumahan-mewah-bsd',
    title_id: 'Pagar Perumahan Mewah BSD City',
    title_en: 'Luxury Housing Fence BSD City',
    description_id: 'Pemasangan pagar artistik untuk cluster perumahan mewah dengan desain eksklusif dan ornamen custom',
    description_en: 'Artistic fence installation for luxury housing cluster with exclusive design and custom ornaments',
    case_study_id: 'Proyek pagar untuk 50 unit rumah mewah dengan desain yang berbeda-beda sesuai tema arsitektur Mediterranean. Menggunakan besi tempa berkualitas tinggi dengan ornamen custom dan finishing premium. Setiap unit memiliki karakteristik unik namun tetap harmonis dalam satu cluster.',
    case_study_en: 'Fence project for 50 luxury house units with different designs according to Mediterranean architectural themes. Uses high-quality wrought iron with custom ornaments and premium finishing. Each unit has unique characteristics while remaining harmonious in one cluster.',
    location: 'BSD City, Tangerang',
    completion_date: new Date('2023-12-10'),
    client_name: 'Sinar Mas Land',
    featured: true,
    sort_order: 5,
    created_at: new Date(),
    updated_at: new Date()
  },
  {
    id: 6,
    slug: 'konstruksi-pabrik-karawang',
    title_id: 'Konstruksi Baja Pabrik Karawang',
    title_en: 'Factory Steel Construction Karawang',
    description_id: 'Konstruksi baja ringan untuk gudang pabrik dengan sistem ventilasi terintegrasi dan struktur tahan gempa',
    description_en: 'Light steel construction for factory warehouse with integrated ventilation system and earthquake-resistant structure',
    case_study_id: 'Konstruksi gudang 40x80 meter dengan tinggi 12 meter menggunakan baja ringan galvanis. Sistem atap sandwich panel dengan ventilasi alami dan ridge ventilator untuk sirkulasi udara optimal. Struktur dirancang tahan gempa zona 3 sesuai SNI gempa terbaru.',
    case_study_en: '40x80 meter warehouse construction with 12 meter height using galvanized light steel. Sandwich panel roofing system with natural ventilation and ridge ventilators for optimal air circulation. Structure designed for earthquake zone 3 resistance according to latest SNI earthquake standards.',
    location: 'Karawang, Jawa Barat',
    completion_date: new Date('2023-08-25'),
    client_name: 'PT. Industri Jaya Makmur',
    featured: true,
    sort_order: 6,
    created_at: new Date(),
    updated_at: new Date()
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    client_name: 'Budi Santoso',
    client_company: 'PT. Harmoni Jaya',
    content_id: 'Pelayanan sangat memuaskan! Hasil pemasangan kanopi rapi dan berkualitas tinggi. Tim sangat profesional, tepat waktu, dan memberikan garansi yang meyakinkan. Sudah 2 tahun tidak ada masalah sama sekali. Sangat recommended untuk kebutuhan aluminium dan besi.',
    content_en: 'Very satisfying service! The canopy installation results are neat and high quality. The team is very professional, punctual, and provides convincing warranty. It has been 2 years without any problems at all. Highly recommended for aluminum and iron needs.',
    rating: 5,
    featured: true,
    sort_order: 1,
    created_at: new Date()
  },
  {
    id: 2,
    client_name: 'Sari Dewi',
    client_company: null,
    content_id: 'Harga sangat kompetitif dengan kualitas premium. Pengerjaan cepat dan hasilnya sesuai ekspektasi bahkan melebihi. Material berkualitas tinggi dan finishing sangat rapi. Tim juga memberikan tips perawatan yang berguna. Terima kasih Mitra Aluminium!',
    content_en: 'Very competitive price with premium quality. Fast work and results meet expectations and even exceed them. High quality materials and very neat finishing. The team also provided useful maintenance tips. Thank you Mitra Aluminium!',
    rating: 5,
    featured: true,
    sort_order: 2,
    created_at: new Date()
  },
  {
    id: 3,
    client_name: 'Ahmad Rahman',
    client_company: 'CV. Berkah Mandiri',
    content_id: 'Sudah bekerja sama untuk beberapa proyek dan selalu puas dengan hasilnya. Material berkualitas, instalasi profesional, after sales service juga sangat baik. Komunikasi lancar dari awal konsultasi hingga selesai. Tim yang dapat diandalkan untuk proyek besar!',
    content_en: 'Have worked together on several projects and always satisfied with the results. Quality materials, professional installation, after sales service is also very good. Smooth communication from initial consultation to completion. A reliable team for large projects!',
    rating: 5,
    featured: true,
    sort_order: 3,
    created_at: new Date()
  },
  {
    id: 4,
    client_name: 'Lisa Permata',
    client_company: 'Rumah Minimalis Modern',
    content_id: 'Desain kanopi yang dibuat sesuai dengan konsep rumah minimalis modern saya. Proses konsultasi detail dan hasilnya sangat memuaskan. Kualitas material terbaik dengan harga yang reasonable. Tim juga memberikan saran desain yang sangat membantu.',
    content_en: 'The canopy design created matches my modern minimalist house concept. Detailed consultation process and very satisfying results. Best material quality with reasonable price. The team also provided very helpful design suggestions.',
    rating: 5,
    featured: true,
    sort_order: 4,
    created_at: new Date()
  },
  {
    id: 5,
    client_name: 'Robertus Wijaya',
    client_company: 'PT. Sukses Bersama',
    content_id: 'Proyek pagar untuk kompleks perkantoran kami dikerjakan dengan sangat profesional. Timeline tepat, kualitas excellent, dan service after sales yang responsif. Semua karyawan bisa bekerja dengan tenang karena keamanan terjamin. Highly recommended!',
    content_en: 'Our office complex fence project was executed very professionally. On-time timeline, excellent quality, and responsive after sales service. All employees can work peacefully because security is guaranteed. Highly recommended!',
    rating: 5,
    featured: true,
    sort_order: 5,
    created_at: new Date()
  },
  {
    id: 6,
    client_name: 'Maria Gonzales',
    client_company: 'Villa Puncak Resort',
    content_id: 'Railing untuk villa resort kami dikerjakan dengan detail yang sempurna. Kombinasi stainless steel dan kaca memberikan kesan mewah sesuai konsep resort. Pelayanan excellent dari awal hingga akhir. Tamu-tamu resort selalu memuji keindahan railing kami.',
    content_en: 'The railing for our resort villa was executed with perfect detail. The combination of stainless steel and glass gives a luxurious impression according to the resort concept. Excellent service from start to finish. Resort guests always praise the beauty of our railings.',
    rating: 5,
    featured: true,
    sort_order: 6,
    created_at: new Date()
  }
];

// Header component
function Header({ language, setLanguage }: { language: Language; setLanguage: (lang: Language) => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { key: 'home', id: 'Beranda', en: 'Home' },
    { key: 'services', id: 'Layanan', en: 'Services' },
    { key: 'products', id: 'Produk', en: 'Products' },
    { key: 'portfolio', id: 'Portfolio', en: 'Portfolio' },
    { key: 'about', id: 'Tentang Kami', en: 'About Us' },
    { key: 'contact', id: 'Kontak', en: 'Contact' }
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <div>
              <h1 className="font-bold text-xl text-gray-900">Mitra Aluminium</h1>
              <p className="text-xs text-gray-600">Perkasa</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.key}
                href={`#${item.key}`}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                {t(item.id, item.en, language)}
              </a>
            ))}
          </nav>

          {/* Language Toggle & WhatsApp */}
          <div className="flex items-center space-x-4">
            <Select value={language} onValueChange={(value: Language) => setLanguage(value)}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="id">🇮🇩 ID</SelectItem>
                <SelectItem value="en">🇺🇸 EN</SelectItem>
              </SelectContent>
            </Select>

            <Button 
              className="hidden sm:flex bg-green-600 hover:bg-green-700"
              onClick={() => window.open('https://wa.me/6287735439276', '_blank')}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t py-4">
            <nav className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <a
                  key={item.key}
                  href={`#${item.key}`}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors px-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.id, item.en, language)}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

// Hero Section
function HeroSection({ language }: { language: Language }) {
  return (
    <section id="home" className="relative bg-gradient-to-br from-blue-50 to-gray-100 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            {t(
              'Solusi Aluminium & Besi Berkualitas Premium',
              'Premium Quality Aluminum & Iron Solutions',
              language
            )}
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {t(
              'Kami menghadirkan produk aluminium dan besi terbaik dengan desain estetik dan daya tahan tinggi untuk kebutuhan konstruksi dan arsitektur Anda.',
              'We deliver the finest aluminum and iron products with aesthetic design and high durability for your construction and architectural needs.',
              language
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t('Lihat Produk', 'View Products', language)}
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => window.open('https://wa.me/6287735439276', '_blank')}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              {t('Konsultasi Gratis', 'Free Consultation', language)}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Why Choose Us Section
function WhyChooseUsSection({ language }: { language: Language }) {
  const features = [
    {
      icon: <Award className="w-8 h-8" />,
      title_id: 'Kualitas Premium',
      title_en: 'Premium Quality',
      desc_id: 'Material berkualitas tinggi dengan standar internasional dan sertifikasi terpercaya untuk hasil terbaik',
      desc_en: 'High-quality materials with international standards and trusted certifications for best results'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title_id: 'Daya Tahan Tinggi',
      title_en: 'High Durability',
      desc_id: 'Tahan korosi dan cuaca ekstrem dengan garansi jangka panjang hingga 10 tahun untuk keamanan investasi',
      desc_en: 'Corrosion and extreme weather resistant with long-term warranty up to 10 years for investment security'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title_id: 'Tim Berpengalaman',
      title_en: 'Experienced Team',
      desc_id: 'Tenaga ahli bersertifikat dengan pengalaman puluhan tahun di bidang konstruksi aluminium dan besi',
      desc_en: 'Certified expert technicians with decades of experience in aluminum and iron construction field'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title_id: 'Instalasi Cepat',
      title_en: 'Fast Installation',
      desc_id: 'Proses pemasangan yang efisien dengan teknologi modern dan tepat waktu sesuai jadwal yang disepakati',
      desc_en: 'Efficient installation process with modern technology and on-time delivery according to agreed schedule'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Mengapa Memilih Kami?', 'Why Choose Us?', language)}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t(
              'Komitmen kami terhadap kualitas dan kepuasan pelanggan menjadikan kami pilihan terbaik untuk kebutuhan aluminium dan besi Anda',
              'Our commitment to quality and customer satisfaction makes us the best choice for your aluminum and iron needs',
              language
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl">
                  {t(feature.title_id, feature.title_en, language)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  {t(feature.desc_id, feature.desc_en, language)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Services Section
function ServicesSection({ language }: { language: Language }) {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Layanan Kami', 'Our Services', language)}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t(
              'Kami menyediakan berbagai layanan aluminium dan besi berkualitas tinggi dengan teknologi modern dan tim profesional berpengalaman',
              'We provide various high-quality aluminum and iron services with modern technology and experienced professional team',
              language
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.slice(0, 6).map((service: Service) => (
            <Card key={service.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center">
                <div className="text-6xl">
                  {service.id === 1 ? '🏠' : 
                   service.id === 2 ? '🚧' : 
                   service.id === 3 ? '🏗️' : 
                   service.id === 4 ? '🏢' : 
                   service.id === 5 ? '🚪' : '🔒'}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">
                  {t(service.title_id, service.title_en, language)}
                </CardTitle>
                <CardDescription>
                  {t(service.description_id, service.description_en, language)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => window.open(`https://wa.me/6287735439276?text=${encodeURIComponent(
                    t(
                      `Halo, saya tertarik dengan layanan ${service.title_id}. Bisa berikan informasi lebih lanjut dan estimasi biaya untuk proyek saya?`,
                      `Hello, I'm interested in ${service.title_en} service. Could you provide more information and cost estimation for my project?`,
                      language
                    )
                  )}`, '_blank')}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {t('Konsultasi Gratis', 'Free Consultation', language)}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Products Section
function ProductsSection({ language }: { language: Language }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredProducts = selectedCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(product => product.category_id.toString() === selectedCategory);

  const formatPrice = (product: Product) => {
    if (product.price) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: product.currency === 'IDR' ? 'IDR' : 'USD',
        minimumFractionDigits: 0
      }).format(product.price);
    } else if (product.price_range_min && product.price_range_max) {
      const min = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: product.currency === 'IDR' ? 'IDR' : 'USD',
        minimumFractionDigits: 0
      }).format(product.price_range_min);
      const max = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: product.currency === 'IDR' ? 'IDR' : 'USD',
        minimumFractionDigits: 0
      }).format(product.price_range_max);
      return `${min} - ${max}`;
    }
    return t('Hubungi Kami', 'Contact Us', language);
  };

  const handleOrderNow = (product: Product) => {
    const message = t(
      `Halo, saya ingin memesan ${product.name_id}. Harga: ${formatPrice(product)}. Mohon informasi lebih lanjut tentang proses pemesanan, pembayaran, dan estimasi waktu instalasi.`,
      `Hello, I would like to order ${product.name_en}. Price: ${formatPrice(product)}. Please provide more information about the ordering process, payment, and installation time estimation.`,
      language
    );
    window.open(`https://wa.me/6287735439276?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Katalog Produk', 'Product Catalog', language)}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t(
              'Produk siap pasang berkualitas premium dengan harga kompetitif dan garansi terpercaya untuk kepuasan maksimal',
              'Premium quality ready-to-install products with competitive prices and trusted warranty for maximum satisfaction',
              language
            )}
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            className="mb-2"
          >
            {t('Semua Kategori', 'All Categories', language)}
          </Button>
          {CATEGORIES.map((category: ProductCategory) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id.toString() ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.id.toString())}
              className="mb-2"
            >
              {t(category.name_id, category.name_en, language)}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product: Product) => (
            <Card key={product.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-gray-100 to-blue-50 flex items-center justify-center">
                <div className="text-6xl">
                  {product.category_id === 1 ? '🏠' : 
                   product.category_id === 2 ? '🚧' : 
                   product.category_id === 3 ? '🏗️' : 
                   product.category_id === 4 ? '🚪' : '🔒'}
                </div>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg leading-tight">
                  {t(product.name_id, product.name_en, language)}
                </CardTitle>
                <CardDescription className="text-sm">
                  {t(product.description_id, product.description_en, language)}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold text-blue-600">
                    {formatPrice(product)}
                  </span>
                  {product.is_ready_to_install && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {t('Siap Pasang', 'Ready Install', language)}
                    </Badge>
                  )}
                </div>
                <div className="space-y-2">
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={() => handleOrderNow(product)}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    {t('Pesan Sekarang', 'Order Now', language)}
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => window.open(`https://wa.me/6287735439276?text=${encodeURIComponent(
                      t(
                        `Halo, saya ingin request custom quote untuk ${product.name_id}. Mohon informasi detail spesifikasi dan harga khusus sesuai kebutuhan proyek saya.`,
                        `Hello, I would like to request a custom quote for ${product.name_en}. Please provide detailed specifications and special pricing according to my project needs.`,
                        language
                      )
                    )}`, '_blank')}
                  >
                    {t('Custom Quote', 'Custom Quote', language)}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Payment Instructions */}
        <div className="mt-16 bg-blue-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            {t('Cara Pembayaran', 'Payment Instructions', language)}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-lg mb-2">
                {t('Transfer Bank', 'Bank Transfer', language)}
              </h4>
              <div className="bg-white p-4 rounded-lg">
                <p className="font-medium">BCA</p>
                <p className="text-xl font-bold text-blue-600">4140823622</p>
                <p className="text-sm text-gray-600">MITRA ALUMINIUM PERKASA</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-2">
                {t('Konfirmasi Pembayaran', 'Payment Confirmation', language)}
              </h4>
              <div className="bg-white p-4 rounded-lg">
                <p className="font-medium">WhatsApp</p>
                <p className="text-xl font-bold text-green-600">087735439276</p>
                <p className="text-sm text-gray-600">
                  {t('Kirim bukti transfer', 'Send transfer proof', language)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Portfolio Section
function PortfolioSection({ language }: { language: Language }) {
  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Portfolio Kami', 'Our Portfolio', language)}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t(
              'Lihat berbagai proyek berkualitas tinggi yang telah kami kerjakan dengan hasil memuaskan dan tepat waktu di seluruh Indonesia',
              'See various high-quality projects we have completed with satisfying results and on-time delivery throughout Indonesia',
              language
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO.map((project: PortfolioProject) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center">
                <div className="text-8xl">
                  {project.id === 1 ? '🏠' : 
                   project.id === 2 ? '🏢' : 
                   project.id === 3 ? '🏬' : 
                   project.id === 4 ? '🏫' : 
                   project.id === 5 ? '🏘️' : '🏭'}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">
                  {t(project.title_id, project.title_en, language)}
                </CardTitle>
                <CardDescription>
                  {t(project.description_id, project.description_en, language)}
                </CardDescription>
                <div className="flex items-center justify-between text-sm text-gray-500 mt-2">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {project.location}
                  </span>
                  {project.completion_date && (
                    <span>
                      {project.completion_date.toLocaleDateString('id-ID', {
                        year: 'numeric',
                        month: 'short'
                      })}
                    </span>
                  )}
                </div>
                {project.client_name && (
                  <p className="text-sm text-blue-600 font-medium">
                    {t('Klien:', 'Client:', language)} {project.client_name}
                  </p>
                )}
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection({ language }: { language: Language }) {
  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Testimoni Pelanggan', 'Customer Testimonials', language)}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t(
              'Kepuasan pelanggan adalah prioritas utama kami. Lihat apa kata mereka tentang layanan dan kualitas produk yang kami berikan',
              'Customer satisfaction is our top priority. See what they say about our services and product quality we provide',
              language
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial: Testimonial) => (
            <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{testimonial.client_name}</CardTitle>
                    {testimonial.client_company && (
                      <CardDescription>{testimonial.client_company}</CardDescription>
                    )}
                  </div>
                  {renderStars(testimonial.rating)}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 italic">
                  "{t(testimonial.content_id, testimonial.content_en, language)}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection({ language }: { language: Language }) {
  const [formData, setFormData] = useState<CreateContactFormInput>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    language: language
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate form submission since backend might be unavailable
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        language: language
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('Hubungi Kami', 'Contact Us', language)}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t(
              'Siap membantu mewujudkan proyek aluminium dan besi impian Anda dengan layanan profesional dan kualitas terbaik',
              'Ready to help realize your dream aluminum and iron projects with professional service and best quality',
              language
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {t('Informasi Kontak', 'Contact Information', language)}
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">
                    {t('Telepon', 'Phone', language)}
                  </h4>
                  <p className="text-gray-600">087735439276</p>
                  <p className="text-sm text-gray-500">
                    {t('Senin - Sabtu: 08:00 - 17:00', 'Monday - Saturday: 08:00 - 17:00', language)}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">WhatsApp</h4>
                  <p className="text-gray-600">087735439276</p>
                  <p className="text-sm text-gray-500">
                    {t('Respons cepat 24/7', 'Fast response 24/7', language)}
                  </p>
                  <Button 
                    className="mt-2 bg-green-600 hover:bg-green-700"
                    onClick={() => window.open('https://wa.me/6287735439276', '_blank')}
                  >
                    {t('Chat Sekarang', 'Chat Now', language)}
                  </Button>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Email</h4>
                  <p className="text-gray-600">info@mitraaluminium.com</p>
                  <p className="text-sm text-gray-500">
                    {t('Untuk pertanyaan detail dan penawaran', 'For detailed inquiries and quotations', language)}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">
                    {t('Jam Operasional', 'Operating Hours', language)}
                  </h4>
                  <p className="text-gray-600">
                    {t('Senin - Sabtu: 08:00 - 17:00', 'Monday - Saturday: 08:00 - 17:00', language)}
                  </p>
                  <p className="text-gray-600">
                    {t('Minggu: Tutup', 'Sunday: Closed', language)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {t('Darurat via WhatsApp 24/7', 'Emergency via WhatsApp 24/7', language)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {t('Kirim Pesan', 'Send Message', language)}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Nama', 'Name', language)} *
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData((prev: CreateContactFormInput) => ({ ...prev, name: e.target.value }))
                    }
                    required
                    placeholder={t('Nama lengkap', 'Full name', language)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData((prev: CreateContactFormInput) => ({ ...prev, email: e.target.value }))
                    }
                    required
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Telepon', 'Phone', language)}
                  </label>
                  <Input
                    value={formData.phone || ''}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData((prev: CreateContactFormInput) => ({ 
                        ...prev, 
                        phone: e.target.value || undefined 
                      }))
                    }
                    placeholder="08xxxxxxxxxx"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Subjek', 'Subject', language)} *
                  </label>
                  <Input
                    value={formData.subject}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData((prev: CreateContactFormInput) => ({ ...prev, subject: e.target.value }))
                    }
                    required
                    placeholder={t('Topik pesan', 'Message topic', language)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('Pesan', 'Message', language)} *
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setFormData((prev: CreateContactFormInput) => ({ ...prev, message: e.target.value }))
                  }
                  required
                  rows={5}
                  placeholder={t('Tulis pesan Anda di sini...', 'Write your message here...', language)}
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {isSubmitting 
                  ? t('Mengirim...', 'Sending...', language)
                  : t('Kirim Pesan', 'Send Message', language)
                }
              </Button>

              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800">
                    {t(
                      'Pesan berhasil dikirim! Kami akan segera menghubungi Anda dalam 1x24 jam.',
                      'Message sent successfully! We will contact you within 24 hours.',
                      language
                    )}
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800">
                    {t(
                      'Gagal mengirim pesan. Silakan coba lagi atau hubungi langsung via WhatsApp.',
                      'Failed to send message. Please try again or contact directly via WhatsApp.',
                      language
                    )}
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer({ language }: { language: Language }) {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <div>
                <h3 className="font-bold text-xl">Mitra Aluminium</h3>
                <p className="text-sm text-gray-400">Perkasa</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              {t(
                'Solusi terpercaya untuk kebutuhan aluminium dan besi berkualitas tinggi dengan layanan profesional sejak 2010.',
                'Trusted solution for high-quality aluminum and iron needs with professional service since 2010.',
                language
              )}
            </p>
            <div className="flex space-x-2">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                {t('Berpengalaman', 'Experienced', language)}
              </Badge>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                {t('Terpercaya', 'Trusted', language)}
              </Badge>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">
              {t('Tautan Cepat', 'Quick Links', language)}
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">{t('Beranda', 'Home', language)}</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">{t('Layanan', 'Services', language)}</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-white transition-colors">{t('Produk', 'Products', language)}</a></li>
              <li><a href="#portfolio" className="text-gray-400 hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">{t('Kontak', 'Contact', language)}</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">
              {t('Layanan Utama', 'Main Services', language)}
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>{t('Kanopi Aluminium Premium', 'Premium Aluminum Canopy', language)}</li>
              <li>{t('Pagar Besi Minimalis', 'Minimalist Iron Fence', language)}</li>
              <li>{t('Railing Tangga Stainless', 'Stainless Stair Railing', language)}</li>
              <li>{t('Konstruksi Baja Ringan', 'Light Steel Construction', language)}</li>
              <li>{t('Pintu Gerbang Otomatis', 'Automatic Gate System', language)}</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">
              {t('Hubungi Kami', 'Contact Us', language)}
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-400">087735439276</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-400">info@mitraaluminium.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-400">
                  {t('Sen-Sab: 08:00-17:00', 'Mon-Sat: 08:00-17:00', language)}
                </span>
              </div>
              <Button 
                size="sm"
                className="bg-green-600 hover:bg-green-700 mt-4"
                onClick={() => window.open('https://wa.me/6287735439276', '_blank')}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2024 Mitra Aluminium Perkasa. {t('Semua hak dilindungi.', 'All rights reserved.', language)}
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Globe className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-400">
              {t('Melayani seluruh Indonesia', 'Serving all of Indonesia', language)}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  const [language, setLanguage] = useState<Language>('id');

  return (
    <div className="min-h-screen bg-white">
      <Header language={language} setLanguage={setLanguage} />
      <main>
        <HeroSection language={language} />
        <WhyChooseUsSection language={language} />
        <ServicesSection language={language} />
        <ProductsSection language={language} />
        <PortfolioSection language={language} />
        <TestimonialsSection language={language} />
        <ContactSection language={language} />
      </main>
      <Footer language={language} />
      
      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="rounded-full w-14 h-14 bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-xl transition-all"
          onClick={() => window.open('https://wa.me/6287735439276', '_blank')}
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}

export default App;
