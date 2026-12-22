/* content.js — محتوى القالب. «Sofia Rose» شخصية خيالية، وكل المشاريع والأرقام والآراء هنا أمثلة.
   لما يتعمل لحد حقيقي: امسح sample من أي حاجة حقيقية، وامسح أي حاجة مش حقيقية، وحط demo: false.
   images: مسارات الصور (work/1.jpg) أو لينكات https؛ أول صورة هي الغلاف. resume: مسار ملف PDF علشان زرار السيرة يظهر. */
window.SITE = {
  name: 'Sofia Rose', metaDark: '#1b2420', demo: true, resume: '',
  sampleLabel: 'Sample', quoteLabel: 'Sample quote', sampleNote: 'Sample project. The client, story and figures are fictional.',
  testimonials: [
  {
    "text": "Sofia's design work transformed our brand completely. Her ability to understand our feminine vision and translate it into compelling visuals exceeded all expectations. The attention to detail and elegant approach is unmatched.",
    "name": "Sarah Johnson",
    "role": "Founder, Bloom Beauty",
    "sample": true
  },
  {
    "text": "Working with Sofia was an absolute pleasure. She brought fresh, feminine energy to our brand refresh and delivered designs that truly captured our company's essence. Professional, creative, and incredibly intuitive.",
    "name": "Emma Rodriguez",
    "role": "Creative Director, Rose Garden Cafe",
    "sample": true
  },
  {
    "text": "The UI/UX design for our wellness app was exceptional. Sofia's user-centered approach resulted in a 40% increase in user engagement. Her design process is thorough and the results speak for themselves.",
    "name": "Luna Chen",
    "role": "Product Manager, Mindful Wellness",
    "sample": true
  }
],
  projects: [
  {
    "id": "bloom",
    "cat": "branding",
    "title": "Bloom Beauty",
    "type": "Brand Identity",
    "summary": "Elegant brand identity for organic skincare",
    "description": "Complete brand identity for an organic skincare company focused on natural beauty and self-care. The design celebrates femininity through soft curves, botanical elements, and a sophisticated color palette.",
    "process": "Started with extensive research into the clean beauty market and target audience of conscious women aged 25-45. Developed mood boards exploring themes of growth, nature, and feminine empowerment. The logo combines a stylized bloom with elegant typography.",
    "results": "The rebrand led to a 85% increase in social media engagement, 60% boost in online sales, and successful launch into Sephora stores nationwide.",
    "images": [
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    "sample": true,
    "tags": [
      "Branding",
      "Packaging"
    ]
  },
  {
    "id": "wellness",
    "cat": "ui-ux",
    "title": "Mindful Wellness",
    "type": "UI/UX Design",
    "summary": "Meditation and wellness mobile app",
    "description": "A meditation and wellness app designed specifically for busy women, featuring calming interfaces, personalized content, and gentle reminder systems.",
    "process": "Conducted user interviews with 75 working women to understand their wellness challenges. Created user personas, journey maps, and wireframes focusing on ease of use and emotional comfort. Designed with soft gradients and intuitive navigation.",
    "results": "4.9/5 App Store rating, 200K+ downloads in first 6 months, and featured as \"App of the Day\" by Apple.",
    "images": [
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    "sample": true,
    "tags": [
      "Mobile",
      "UX Research"
    ]
  },
  {
    "id": "botanical",
    "cat": "illustration",
    "title": "Botanical Series",
    "type": "Illustration",
    "summary": "Hand-drawn digital botanical illustrations",
    "description": "Hand-drawn digital botanical illustrations celebrating the beauty of nature and feminine energy through delicate florals and organic forms.",
    "process": "Studied real botanical specimens and historical botanical art. Created detailed sketches before moving to digital illustration, focusing on capturing both scientific accuracy and artistic beauty.",
    "results": "Series featured in three design magazines, commissioned for luxury hotel chain, and prints sold in boutique galleries.",
    "images": [
      "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    "sample": true,
    "tags": [
      "Illustration",
      "Nature"
    ]
  },
  {
    "id": "conference",
    "cat": "poster",
    "title": "Women's Leadership",
    "type": "Event Design",
    "summary": "Conference poster celebrating female leaders",
    "description": "Comprehensive visual identity for a women's leadership conference, including posters, digital assets, and environmental graphics celebrating female empowerment.",
    "process": "Collaborated with conference organizers to understand the event's mission of empowering women in leadership. Created a visual language that was both professional and inspiring, using bold typography and empowering imagery.",
    "results": "Conference sold out with 2,000+ attendees, design assets shared 15K+ times on social media, and visual identity adopted for annual event series.",
    "images": [
      "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    "sample": true,
    "tags": [
      "Event",
      "Empowerment"
    ]
  },
  {
    "id": "feminine",
    "cat": "digital",
    "title": "Feminine Energy",
    "type": "Digital Art",
    "summary": "Abstract art celebrating feminine power",
    "description": "Abstract digital art series exploring themes of feminine power, intuition, and creativity through flowing forms and vibrant colors.",
    "process": "This personal project explored the visual representation of feminine energy through abstract forms. Used flowing lines, organic shapes, and a palette inspired by sunsets and florals.",
    "results": "Series exhibited in two contemporary art galleries, featured in feminist art blog, and commissioned for women's wellness center.",
    "images": [
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    "sample": true,
    "tags": [
      "Abstract",
      "Empowerment"
    ]
  },
  {
    "id": "cafe",
    "cat": "branding",
    "title": "Rose Garden Cafe",
    "type": "Hospitality Branding",
    "summary": "Charming identity for artisan coffee shop",
    "description": "Charming brand identity for an artisan coffee shop and bakery, emphasizing warmth, community, and handcrafted quality.",
    "process": "Spent time understanding the cafe's atmosphere and values. Created a brand that felt like a warm hug - inviting, comfortable, and authentically feminine without being overly sweet.",
    "results": "50% increase in foot traffic, successful expansion to second location, and brand featured in local lifestyle magazines.",
    "images": [
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    "sample": true,
    "tags": [
      "Hospitality",
      "Lifestyle"
    ]
  },
  {
    "id": "fashion",
    "cat": "ui-ux",
    "title": "Ethereal Fashion",
    "type": "E-commerce Design",
    "summary": "Luxury fashion e-commerce platform",
    "description": "Luxury fashion e-commerce platform designed for the modern woman, featuring elegant layouts and intuitive shopping experiences.",
    "process": "Researched luxury fashion websites and conducted user testing with target demographic. Focused on creating an experience that felt both aspirational and accessible.",
    "results": "45% increase in conversion rate, 60% reduction in cart abandonment, and 90% positive user feedback on design aesthetics.",
    "images": [
      "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    "sample": true,
    "tags": [
      "E-commerce",
      "Fashion"
    ]
  },
  {
    "id": "portraits",
    "cat": "illustration",
    "title": "Strong Women",
    "type": "Illustration",
    "summary": "Portrait series celebrating female entrepreneurs",
    "description": "Portrait illustration series celebrating female entrepreneurs and leaders, combining realistic portraiture with inspirational design elements.",
    "process": "Interviewed each subject to understand their story and achievements. Created portraits that captured both their professional success and personal strength, using a consistent style that celebrated diversity.",
    "results": "Series featured in entrepreneurship magazine, commissioned for women's co-working space, and individual portraits purchased by subjects for personal branding.",
    "images": [
      "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    "sample": true,
    "tags": [
      "Portrait",
      "Inspiration"
    ]
  }
]
};
/* وردة مضغوطة مرسومة، شكلها بيختلف مع كل مشروع: بتظهر لحد ما الصورة تحمّل أو لو ماحمّلتش */
window.SITE.plate = function (p, i) {
  var n = 7, s = p.id + 'x' + i, k; for (k = 0; k < s.length; k++) n = (n * 31 + s.charCodeAt(k)) % 99991;
  var r = function () { n = (n * 7919 + 13) % 99991; return n / 99991; }, o = '', lean = (r() - .5) * 60, x = 200 + lean, y = 130 + r() * 30, m = 5 + Math.floor(r() * 5), L = 62 + r() * 28, w = 20 + r() * 16, tone = ['var(--rose)', 'var(--wine)', 'var(--clay)', 'var(--sky)'][Math.floor(r() * 4)];
  o += '<path d="M200 480C' + (200 - lean) + ' 380 ' + (200 + lean * 1.3) + ' 280 ' + x + ' ' + y + '" fill="none" stroke="var(--leaf)" stroke-width="5" stroke-linecap="round"/>';
  for (k = 0; k < 5; k++) { var d = k % 2 ? 1 : -1, ly = 425 - k * 42, z = 58 + r() * 34; o += '<path d="M' + (200 + lean * (k / 9)) + ' ' + ly + 'q' + d * z * .3 + ' ' + -z * .62 + ' ' + d * z + ' ' + -z * .5 + 'q' + -d * z * .3 + ' ' + z * .62 + ' ' + -d * z + ' ' + z * .5 + 'Z" fill="var(--leaf)" opacity="' + (.65 + r() * .3).toFixed(2) + '"/>'; }
  for (var ring = 0; ring < 2; ring++) for (k = 0; k < m; k++) { var a = (360 / m) * k + ring * 180 / m + r() * 10, l = L * (ring ? .68 : 1), g = w * (ring ? .8 : 1); o += '<path transform="translate(' + x + ' ' + y + ') rotate(' + a.toFixed(1) + ')" d="M0 0C' + -g * 1.5 + ' ' + -l * .45 + ' ' + -g + ' ' + -l + ' 0 ' + -l + 'C' + g + ' ' + -l + ' ' + g * 1.5 + ' ' + -l * .45 + ' 0 0Z" fill="' + tone + '" opacity="' + (ring ? .85 : .55) + '"/>'; }
  o += '<circle cx="' + x + '" cy="' + y + '" r="12" fill="var(--pollen)"/>';
  return '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Pressed flower drawing"><rect width="400" height="500" fill="var(--mount)"/>' + o + '<path d="M176 372l52 -9v15l-52 9Z" fill="var(--tape)"/></svg>';
};
(function () {
  var h = document.getElementById('heroPlate'); if (h) h.innerHTML = window.SITE.plate({ id: 'sofia-rose' }, 0);
  document.getElementById('demoNote').hidden = !window.SITE.demo;
  var r = document.getElementById('resume'); if (window.SITE.resume) { r.href = window.SITE.resume; r.hidden = false; }
})();
