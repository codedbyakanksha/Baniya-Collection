/* ==========================================================================
   BANIYA COLLECTION — CENTRALIZED DEMO PRODUCT CATALOG
   Separate Men's (16) and Women's (8) Collections with Real Discount Data.
   Note: All products, prices (INR), and reviews are sample demo data.
   ========================================================================== */

(function (window) {
  'use strict';

  const FALLBACK_IMG = 'assets/images/products/os-drop-ecru.jpg';

  const PRODUCTS = [
    // ====================================================================
    // MEN'S COLLECTION (16 Products — Strictly Men's Fashion Photography)
    // ====================================================================
    {
      id: 'bc-os-01',
      gender: 'Men',
      name: 'Atelier Heavyweight Drop-Shoulder Tee',
      category: 'Oversized T-shirts',
      description: 'Cut in a relaxed architectural silhouette from 280 GSM combed cotton jersey. Features a thick ribbed collar and dropped shoulder seam for effortless drape.',
      fabric: '100% Combed Ring-Spun Cotton · 280 GSM Heavyweight Jersey',
      care: 'Machine wash cold inside out. Dry flat in shade. Do not tumble dry.',
      price: 2699,
      discountPrice: 2299,
      images: ['assets/images/products/os-drop-ecru.jpg'],
      colors: [
        { name: 'Warm Sand', hex: '#D8CBB8' },
        { name: 'Charcoal', hex: '#383735' },
        { name: 'Ivory', hex: '#F4F1EA' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'Bestseller',
      isBestseller: true,
      isNewArrival: false,
      reviews: [
        { author: 'Rohan K. (Demo)', rating: 5, text: 'The 280 GSM fabric holds its boxy shape all day without feeling stiff.' },
        { author: 'Vikram S. (Demo)', rating: 5, text: 'Warm Sand tone looks understated and clean.' }
      ]
    },
    {
      id: 'bc-os-02',
      gender: 'Men',
      name: 'Monolith Boxy Crewneck Tee',
      category: 'Oversized T-shirts',
      description: 'An elevated boxy tee engineered with enzyme-washed cotton for a lived-in matte finish and structured collar retention.',
      fabric: '100% Organic Cotton · 260 GSM Enzyme Washed',
      care: 'Gentle cold wash with similar colours. Steam or low iron.',
      price: 2499,
      discountPrice: null,
      images: ['assets/images/products/os-boxy-black.jpg'],
      colors: [
        { name: 'Charcoal', hex: '#383735' },
        { name: 'Warm Sand', hex: '#D8CBB8' },
        { name: 'Jet Black', hex: '#1F1E1C' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'New',
      isBestseller: true,
      isNewArrival: true,
      reviews: [{ author: 'Kabir M. (Demo)', rating: 5, text: 'Perfect sleeve length and clean neckline.' }]
    },
    {
      id: 'bc-os-03',
      gender: 'Men',
      name: 'Solstice Garment-Dyed Oversized Tee',
      category: 'Oversized T-shirts',
      description: 'Individually garment-dyed for subtle tonal depth and zero shrinkage. Designed with a slightly elongated hem and wide sleeve opening.',
      fabric: '100% Long-Staple Cotton · 270 GSM Garment-Dyed',
      care: 'Wash separately on first wash. Cold gentle cycle.',
      price: 2799,
      discountPrice: 2399,
      images: ['assets/images/products/os-garment-white.jpg'],
      colors: [
        { name: 'Ecru', hex: '#EAE3D5' },
        { name: 'Stone', hex: '#9E9A93' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'New',
      isBestseller: false,
      isNewArrival: true,
      reviews: [{ author: 'Arjun N. (Demo)', rating: 4, text: 'Great drape and rich ecru shade.' }]
    },
    {
      id: 'bc-os-04',
      gender: 'Men',
      name: 'Studio Relaxed Pocket Oversized Tee',
      category: 'Oversized T-shirts',
      description: 'Minimalist oversized silhouette accented with a tonal mitered chest pocket and reinforced twin-needle stitching.',
      fabric: '100% Combed Cotton · 265 GSM Interlock',
      care: 'Machine wash cold. Lay flat to dry.',
      price: 2599,
      discountPrice: null,
      images: ['assets/images/products/os-relaxed-ivory.jpg'],
      colors: [
        { name: 'Oatmeal', hex: '#D9D0C1' },
        { name: 'Espresso', hex: '#463930' }
      ],
      sizes: ['M', 'L', 'XL', 'XXL'],
      stockStatus: 'Low Stock (Sample)',
      badge: 'New',
      isBestseller: false,
      isNewArrival: true,
      reviews: []
    },
    {
      id: 'bc-rf-01',
      gender: 'Men',
      name: 'Savile Supima Tailored Crew Tee',
      category: 'Regular Fit T-shirts',
      description: 'Tailored to skim the shoulders and torso cleanly without clinging. Crafted from silky extra-long staple Supima cotton.',
      fabric: '100% Supima Cotton · 210 GSM Mercerized Jersey',
      care: 'Machine wash cold gentle cycle. Hang dry or low tumble.',
      price: 2199,
      discountPrice: 1899,
      images: ['assets/images/products/rf-supima-white.jpg'],
      colors: [
        { name: 'Ivory', hex: '#F4F1EA' },
        { name: 'Sage Olive', hex: '#6F735F' },
        { name: 'Espresso', hex: '#463930' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'Bestseller',
      isBestseller: true,
      isNewArrival: false,
      reviews: [{ author: 'Devansh P. (Demo)', rating: 5, text: 'Pairs effortlessly under a linen blazer or on its own.' }]
    },
    {
      id: 'bc-rf-02',
      gender: 'Men',
      name: 'Verona Mercerized Regular Tee',
      category: 'Regular Fit T-shirts',
      description: 'Double-mercerized for a subtle natural sheen and crisp handfeel. Designed for sharp everyday smart-casual dressing.',
      fabric: '100% Double-Mercerized Cotton · 200 GSM',
      care: 'Wash cold inside out. Warm iron on reverse.',
      price: 2299,
      discountPrice: null,
      images: ['assets/images/products/rf-mercerized-green.jpg'],
      colors: [
        { name: 'Forest Green', hex: '#253B35' },
        { name: 'Ivory', hex: '#F4F1EA' },
        { name: 'Midnight Navy', hex: '#232B38' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stockStatus: 'In Stock (Sample)',
      badge: null,
      isBestseller: true,
      isNewArrival: false,
      reviews: []
    },
    {
      id: 'bc-rf-03',
      gender: 'Men',
      name: 'Espresso Fine-Knit Crewneck',
      category: 'Regular Fit T-shirts',
      description: 'Rich espresso-dyed jersey with a clean bound collar and tailored sleeve taper for an uncluttered profile.',
      fabric: '100% Combed Cotton · 220 GSM Fine Knit',
      care: 'Machine wash cold. Dry flat.',
      price: 2399,
      discountPrice: 1999,
      images: ['assets/images/products/rf-espresso-layer.jpg'],
      colors: [
        { name: 'Espresso', hex: '#463930' },
        { name: 'Warm Sand', hex: '#D8CBB8' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'New',
      isBestseller: false,
      isNewArrival: true,
      reviews: [{ author: 'Siddharth R. (Demo)', rating: 5, text: 'The espresso colour is rich and versatile.' }]
    },
    {
      id: 'bc-rf-04',
      gender: 'Men',
      name: 'Heritage Pima Cotton Regular Tee',
      category: 'Regular Fit T-shirts',
      description: 'Breathable Peruvian Pima cotton knitted for year-round climates with superior softness and colourfastness.',
      fabric: '100% Pima Cotton · 195 GSM Single Jersey',
      care: 'Machine wash cold with mild detergent.',
      price: 2099,
      discountPrice: null,
      images: ['assets/images/products/rf-pima-angle.jpg'],
      colors: [
        { name: 'Ivory', hex: '#F4F1EA' },
        { name: 'Stone', hex: '#9E9A93' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stockStatus: 'In Stock (Sample)',
      badge: null,
      isBestseller: false,
      isNewArrival: false,
      reviews: []
    },
    {
      id: 'bc-gr-01',
      gender: 'Men',
      name: 'Architectural Line Study Graphic Tee',
      category: 'Graphic T-shirts',
      description: 'Subtle tonal architectural line-art screen-printed using water-based inks on our signature heavyweight black jersey.',
      fabric: '100% Combed Cotton · 260 GSM · Water-Based Print',
      care: 'Wash cold inside out. Do not iron directly on print.',
      price: 2699,
      discountPrice: 2299,
      images: ['assets/images/products/gr-line-study.jpg'],
      colors: [
        { name: 'Noir', hex: '#1F1E1C' },
        { name: 'Slate', hex: '#63666A' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'Bestseller',
      isBestseller: true,
      isNewArrival: true,
      reviews: [{ author: 'Nikhil V. (Demo)', rating: 5, text: 'Finally a graphic tee that feels mature and minimal.' }]
    },
    {
      id: 'bc-gr-02',
      gender: 'Men',
      name: 'Monochrome Atelier Emblem Tee',
      category: 'Graphic T-shirts',
      description: 'Refined botanical print on charcoal cotton. Designed for expressive visual interest.',
      fabric: '100% Organic Cotton · 250 GSM',
      care: 'Cold gentle wash inside out.',
      price: 2499,
      discountPrice: null,
      images: ['assets/images/products/gr-botanical-studio.jpg'],
      colors: [
        { name: 'Charcoal', hex: '#342D36' },
        { name: 'Ecru', hex: '#EAE3D5' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'New',
      isBestseller: true,
      isNewArrival: true,
      reviews: []
    },
    {
      id: 'bc-gr-03',
      gender: 'Men',
      name: 'Form & Shadow Tonal Chest-Print Tee',
      category: 'Graphic T-shirts',
      description: 'Black relaxed-fit tee featuring a minimal circular studio emblem across the chest.',
      fabric: '100% Combed Cotton · 260 GSM',
      care: 'Wash cold inside out. Dry flat.',
      price: 2599,
      discountPrice: 2199,
      images: ['assets/images/products/gr-705-hanger.jpg'],
      colors: [
        { name: 'Noir', hex: '#1F1E1C' },
        { name: 'Slate', hex: '#63666A' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stockStatus: 'In Stock (Sample)',
      badge: null,
      isBestseller: false,
      isNewArrival: true,
      reviews: []
    },
    {
      id: 'bc-gr-04',
      gender: 'Men',
      name: 'Gallery Minimalist Edition Tee',
      category: 'Graphic T-shirts',
      description: 'Limited-run editorial typography print rendered in soft matte pigment.',
      fabric: '100% Heavyweight Cotton · 270 GSM',
      care: 'Wash cold inside out. Do not bleach.',
      price: 2799,
      discountPrice: null,
      images: ['assets/images/products/gr-gallery-hanger.jpg'],
      colors: [
        { name: 'Charcoal', hex: '#2E2D2B' },
        { name: 'Ecru', hex: '#EAE3D5' }
      ],
      sizes: ['M', 'L', 'XL'],
      stockStatus: 'Low Stock (Sample)',
      badge: 'Limited',
      isBestseller: false,
      isNewArrival: false,
      reviews: []
    },
    {
      id: 'bc-es-01',
      gender: 'Men',
      name: 'Core Signature Crew Tee — Jet Black',
      category: 'Essential T-shirts',
      description: 'The foundation of a considered wardrobe. Clean neckline, balanced 220 GSM weight, and zero exterior branding.',
      fabric: '100% Combed Ring-Spun Cotton · 220 GSM',
      care: 'Machine wash cold. Tumble dry low or hang dry.',
      price: 1799,
      discountPrice: 1499,
      images: ['assets/images/products/es-core-black.jpg'],
      colors: [
        { name: 'Jet Black', hex: '#1F1E1C' },
        { name: 'Stone Grey', hex: '#9E9A93' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'Bestseller',
      isBestseller: true,
      isNewArrival: false,
      reviews: [{ author: 'Pranav G. (Demo)', rating: 5, text: 'Bought three colours. Neckline stays crisp after washes.' }]
    },
    {
      id: 'bc-es-02',
      gender: 'Men',
      name: 'Core Signature Crew Tee — Charcoal',
      category: 'Essential T-shirts',
      description: 'Soft matte charcoal essential tee engineered for daily layering or solo wear with tailored trousers.',
      fabric: '100% Combed Ring-Spun Cotton · 220 GSM',
      care: 'Machine wash cold with like colours.',
      price: 1799,
      discountPrice: null,
      images: ['assets/images/products/es-core-charcoal.jpg'],
      colors: [
        { name: 'Charcoal', hex: '#342D36' },
        { name: 'Ivory', hex: '#F4F1EA' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stockStatus: 'In Stock (Sample)',
      badge: null,
      isBestseller: true,
      isNewArrival: false,
      reviews: []
    },
    {
      id: 'bc-es-03',
      gender: 'Men',
      name: 'Core Signature Layered Casual Set',
      category: 'Essential T-shirts',
      description: 'Warm sand and ivory everyday casual layering staples with pre-shrunk finish.',
      fabric: '100% Combed Cotton · 220 GSM Peached Finish',
      care: 'Machine wash cold inside out.',
      price: 1899,
      discountPrice: 1599,
      images: ['assets/images/products/es-core-layered.jpg'],
      colors: [
        { name: 'Warm Sand', hex: '#D8CBB8' },
        { name: 'Forest Green', hex: '#253B35' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'New',
      isBestseller: false,
      isNewArrival: true,
      reviews: []
    },
    {
      id: 'bc-es-04',
      gender: 'Men',
      name: 'Essential Wardrobe Trio Pack (Demo)',
      category: 'Essential T-shirts',
      description: 'Curated multi-pack essential set in core tones. Ideal foundation for effortless daily dressing.',
      fabric: '100% Combed Cotton · 220 GSM',
      care: 'Machine wash cold.',
      price: 4999,
      discountPrice: 4299,
      images: ['assets/images/products/es-trio-pack.jpg'],
      colors: [
        { name: 'Classic Trio', hex: '#253B35' },
        { name: 'Monochrome Trio', hex: '#383735' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'Bestseller',
      isBestseller: false,
      isNewArrival: false,
      reviews: []
    },

    // ====================================================================
    // WOMEN'S COLLECTION (8 Products — Strictly Women's Fashion Photography)
    // ====================================================================
    {
      id: 'bc-w-01',
      gender: 'Women',
      name: 'Solstice Women\'s Oversized Coral Tee',
      category: 'Oversized T-shirts',
      description: 'Relaxed drop-shoulder women\'s silhouette in Dusty Coral with soft washed cotton drape and wide sleeves.',
      fabric: '100% Combed Cotton · 250 GSM Relaxed Jersey',
      care: 'Machine wash cold gentle cycle. Dry flat.',
      price: 2399,
      discountPrice: 1999,
      images: ['assets/images/women/w-9.jpg'],
      colors: [
        { name: 'Dusty Coral', hex: '#E7A18C' },
        { name: 'Warm Ivory', hex: '#F4EBDD' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'Bestseller',
      isBestseller: true,
      isNewArrival: true,
      reviews: [{ author: 'Ananya S. (Demo)', rating: 5, text: 'The Dusty Coral shade and oversized sleeve drape are effortless.' }]
    },
    {
      id: 'bc-w-02',
      gender: 'Women',
      name: 'Atelier Women\'s Boxy Black Tee',
      category: 'Oversized T-shirts',
      description: 'Architectural boxy cut in matte jet black with a clean high crew neckline and generous shoulder drop.',
      fabric: '100% Organic Cotton · 260 GSM',
      care: 'Wash cold inside out. Lay flat to dry.',
      price: 2299,
      discountPrice: null,
      images: ['assets/images/women/w-6.jpg'],
      colors: [
        { name: 'Jet Black', hex: '#292925' },
        { name: 'Soft Sage', hex: '#B9C5A4' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'New',
      isBestseller: true,
      isNewArrival: true,
      reviews: []
    },
    {
      id: 'bc-w-03',
      gender: 'Women',
      name: 'Atelier Women\'s Tailored Ivory Tee',
      category: 'Regular Fit T-shirts',
      description: 'Clean regular-fit crewneck tailored for effortless tucking into high-waisted denim or relaxed tailoring.',
      fabric: '100% Supima Cotton · 200 GSM',
      care: 'Machine wash cold gentle cycle.',
      price: 1999,
      discountPrice: 1699,
      images: ['assets/images/women/w-2.jpg'],
      colors: [
        { name: 'Warm Ivory', hex: '#F4EBDD' },
        { name: 'Soft Sage', hex: '#B9C5A4' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'Bestseller',
      isBestseller: true,
      isNewArrival: false,
      reviews: []
    },
    {
      id: 'bc-w-04',
      gender: 'Women',
      name: 'Urban Rooftop Casual White Tee',
      category: 'Regular Fit T-shirts',
      description: 'Breathable everyday regular-fit white tee designed for effortless city styling.',
      fabric: '100% Combed Cotton · 195 GSM',
      care: 'Machine wash cold.',
      price: 1899,
      discountPrice: null,
      images: ['assets/images/women/w-3.jpg'],
      colors: [
        { name: 'Pure White', hex: '#FFFFFF' },
        { name: 'Warm Ivory', hex: '#F4EBDD' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      stockStatus: 'In Stock (Sample)',
      badge: null,
      isBestseller: false,
      isNewArrival: true,
      reviews: []
    },
    {
      id: 'bc-w-05',
      gender: 'Women',
      name: 'Streetwear Women\'s Graphic Duo Tee',
      category: 'Graphic T-shirts',
      description: 'Expressive oversized graphic edition designed for bold contemporary streetwear layering.',
      fabric: '100% Heavyweight Cotton · 255 GSM',
      care: 'Wash cold inside out.',
      price: 2599,
      discountPrice: 2199,
      images: ['assets/images/women/w-4.jpg'],
      colors: [
        { name: 'Graphite', hex: '#342D36' },
        { name: 'Pure White', hex: '#FFFFFF' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'New',
      isBestseller: true,
      isNewArrival: true,
      reviews: []
    },
    {
      id: 'bc-w-06',
      gender: 'Women',
      name: 'Sunset Boulevard Graphic Tee',
      category: 'Graphic T-shirts',
      description: 'Vintage-washed graphic print tee in vibrant coral-crimson for relaxed weekend styling.',
      fabric: '100% Combed Cotton · 230 GSM',
      care: 'Wash cold inside out.',
      price: 2299,
      discountPrice: 1899,
      images: ['assets/images/women/w-8.jpg'],
      colors: [
        { name: 'Crimson Coral', hex: '#D94F5C' },
        { name: 'Jet Black', hex: '#292925' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      stockStatus: 'In Stock (Sample)',
      badge: null,
      isBestseller: false,
      isNewArrival: false,
      reviews: []
    },
    {
      id: 'bc-w-07',
      gender: 'Women',
      name: 'Women\'s Core Monochrome Duo Set',
      category: 'Essential T-shirts',
      description: 'Two foundational women\'s crewnecks in Crisp White and Jet Black for effortless daily outfits.',
      fabric: '100% Combed Cotton · 210 GSM',
      care: 'Machine wash cold.',
      price: 3499,
      discountPrice: 2999,
      images: ['assets/images/women/w-1.jpg'],
      colors: [
        { name: 'Black & White', hex: '#292925' },
        { name: 'Ivory & Sage', hex: '#B9C5A4' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      stockStatus: 'In Stock (Sample)',
      badge: 'Bestseller',
      isBestseller: false,
      isNewArrival: false,
      reviews: []
    },
    {
      id: 'bc-w-08',
      gender: 'Women',
      name: 'Women\'s Minimalist Studio Black Tee',
      category: 'Essential T-shirts',
      description: 'Clean unbranded essential crewneck in deep black with soft-touch finish.',
      fabric: '100% Combed Cotton · 215 GSM',
      care: 'Machine wash cold.',
      price: 1799,
      discountPrice: null,
      images: ['assets/images/women/w-5.jpg'],
      colors: [
        { name: 'Jet Black', hex: '#292925' },
        { name: 'Plum Charcoal', hex: '#342D36' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      stockStatus: 'In Stock (Sample)',
      badge: null,
      isBestseller: false,
      isNewArrival: true,
      reviews: []
    }
  ];

  window.BCData = {
    FALLBACK_IMG,
    PRODUCTS,
    formatINR(amount) {
      return '₹' + Number(amount).toLocaleString('en-IN');
    },
    getProductById(id) {
      return PRODUCTS.find((p) => p.id === id) || null;
    },
    getByGender(gender) {
      if (!gender || gender === 'All') return PRODUCTS;
      return PRODUCTS.filter((p) => p.gender === gender);
    },
    getByCategory(category, gender) {
      let list = this.getByGender(gender);
      if (!category || category === 'All') return list;
      return list.filter((p) => p.category === category);
    },
    getBestsellers(gender) {
      return this.getByGender(gender).filter((p) => p.isBestseller).slice(0, 8);
    },
    getNewArrivals(gender) {
      return this.getByGender(gender).filter((p) => p.isNewArrival);
    },
    getSaleProducts(gender) {
      return this.getByGender(gender).filter((p) => p.discountPrice && p.discountPrice < p.price);
    }
  };
})(window);
