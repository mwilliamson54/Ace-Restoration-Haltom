(function () {
  'use strict';

  var mapEl = document.getElementById('service-area-map');
  if (!mapEl) return;

  var targetArea = mapEl.getAttribute('data-service-map') || 'all';

  // Approximate municipal/service-area boundaries (lat, lng) in Tarrant County / DFW, TX
  var AREAS = {
    'fort-worth': {
      name: 'Fort Worth, TX',
      center: [32.7555, -97.3308],
      poly: [
        [32.950, -97.430], [32.950, -97.260], [32.860, -97.220],
        [32.780, -97.190], [32.680, -97.220], [32.620, -97.310],
        [32.630, -97.460], [32.730, -97.510], [32.840, -97.480]
      ]
    },
    'haltom-city': {
      name: 'Haltom City, TX',
      center: [32.8100, -97.2690],
      poly: [
        [32.843, -97.292], [32.843, -97.243], [32.815, -97.235],
        [32.785, -97.245], [32.783, -97.288], [32.812, -97.295]
      ]
    },
    'bedford': {
      name: 'Bedford, TX',
      center: [32.8440, -97.1431],
      poly: [
        [32.868, -97.168], [32.868, -97.115], [32.830, -97.115],
        [32.825, -97.165]
      ]
    },
    'arlington': {
      name: 'Arlington, TX',
      center: [32.7357, -97.1081],
      poly: [
        [32.805, -97.185], [32.805, -97.040], [32.670, -97.045],
        [32.655, -97.180], [32.730, -97.195]
      ]
    },
    'benbrook': {
      name: 'Benbrook, TX',
      center: [32.6732, -97.4606],
      poly: [
        [32.710, -97.505], [32.710, -97.425], [32.640, -97.425],
        [32.635, -97.500]
      ]
    },
    'burleson': {
      name: 'Burleson, TX',
      center: [32.5421, -97.3208],
      poly: [
        [32.585, -97.370], [32.585, -97.265], [32.500, -97.265],
        [32.500, -97.365]
      ]
    },
    'colleyville': {
      name: 'Colleyville, TX',
      center: [32.8809, -97.1550],
      poly: [
        [32.912, -97.185], [32.912, -97.120], [32.868, -97.120],
        [32.868, -97.185]
      ]
    },
    'everman': {
      name: 'Everman, TX',
      center: [32.6285, -97.2856],
      poly: [
        [32.646, -97.305], [32.646, -97.265], [32.612, -97.265],
        [32.612, -97.305]
      ]
    },
    'forest-hill': {
      name: 'Forest Hill, TX',
      center: [32.6657, -97.2681],
      poly: [
        [32.688, -97.290], [32.688, -97.245], [32.648, -97.245],
        [32.648, -97.290]
      ]
    },
    'haslet': {
      name: 'Haslet, TX',
      center: [32.9746, -97.3478],
      poly: [
        [33.005, -97.385], [33.005, -97.310], [32.945, -97.310],
        [32.945, -97.385]
      ]
    },
    'hurst': {
      name: 'Hurst, TX',
      center: [32.8235, -97.1706],
      poly: [
        [32.858, -97.198], [32.858, -97.152], [32.805, -97.152],
        [32.805, -97.198]
      ]
    },
    'lake-worth': {
      name: 'Lake Worth, TX',
      center: [32.8049, -97.4414],
      poly: [
        [32.828, -97.468], [32.828, -97.415], [32.788, -97.415],
        [32.788, -97.468]
      ]
    },
    'naval-air-station-jrb': {
      name: 'Naval Air Station JRB, TX',
      center: [32.7693, -97.4414],
      poly: [
        [32.790, -97.465], [32.790, -97.418], [32.748, -97.418],
        [32.748, -97.465]
      ]
    },
    'north-richland-hills': {
      name: 'North Richland Hills, TX',
      center: [32.8343, -97.2289],
      poly: [
        [32.885, -97.255], [32.885, -97.185], [32.820, -97.185],
        [32.820, -97.255]
      ]
    },
    'richland-hills': {
      name: 'Richland Hills, TX',
      center: [32.8115, -97.2264],
      poly: [
        [32.826, -97.245], [32.826, -97.205], [32.798, -97.205],
        [32.798, -97.245]
      ]
    },
    'river-oaks': {
      name: 'River Oaks, TX',
      center: [32.7779, -97.3945],
      poly: [
        [32.794, -97.412], [32.794, -97.378], [32.764, -97.378],
        [32.764, -97.412]
      ]
    },
    'roanoke': {
      name: 'Roanoke, TX',
      center: [33.0040, -97.2258],
      poly: [
        [33.030, -97.260], [33.030, -97.195], [32.980, -97.195],
        [32.980, -97.260]
      ]
    },
    'sansom-park': {
      name: 'Sansom Park, TX',
      center: [32.7982, -97.4036],
      poly: [
        [32.814, -97.420], [32.814, -97.386], [32.785, -97.386],
        [32.785, -97.420]
      ]
    },
    'watauga': {
      name: 'Watauga, TX',
      center: [32.8579, -97.2547],
      poly: [
        [32.882, -97.278], [32.882, -97.232], [32.845, -97.232],
        [32.845, -97.278]
      ]
    },
    'white-settlement': {
      name: 'White Settlement, TX',
      center: [32.7590, -97.4520],
      poly: [
        [32.782, -97.485], [32.782, -97.425], [32.742, -97.425],
        [32.742, -97.485]
      ]
    }
  };

  var REGIONAL_BOUNDARY = [
    [33.035, -97.400],
    [33.035, -97.185],
    [32.920, -97.105],
    [32.810, -97.035],
    [32.660, -97.040],
    [32.495, -97.260],
    [32.495, -97.380],
    [32.630, -97.515],
    [32.830, -97.515],
    [32.960, -97.450]
  ];

  var HQ_COORDS = [32.8632, -97.3118]; // 3924 Sandshell Dr #5800, Fort Worth, TX 76137

  function initLeaflet() {
    if (!window.L) return;
    var L = window.L;
    var map = L.map(mapEl, { scrollWheelZoom: false });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    if (targetArea === 'all' || !AREAS[targetArea]) {
      // Regional dotted outer boundary
      var outer = L.polygon(REGIONAL_BOUNDARY, {
        color: '#1d4ed8',
        weight: 3,
        dashArray: '8, 8',
        fillColor: '#267ECE',
        fillOpacity: 0.08
      }).addTo(map);

      Object.keys(AREAS).forEach(function (slug) {
        var area = AREAS[slug];
        L.polygon(area.poly, {
          color: '#267ECE',
          weight: 2,
          dashArray: '5, 6',
          fillColor: '#267ECE',
          fillOpacity: 0.12
        }).addTo(map).bindPopup('<strong>' + area.name + '</strong><br><a href="/service-areas/' + slug + '/">View restoration services &rarr;</a>');
      });

      L.circleMarker(HQ_COORDS, {
        radius: 7,
        color: '#1a3a5c',
        weight: 2,
        fillColor: '#FFC527',
        fillOpacity: 1
      }).addTo(map).bindPopup('<strong>Home Mold Water Fire Damage</strong><br>3924 Sandshell Dr #5800, Fort Worth, TX 76137<br><a href="tel:+14695555555">(469) 555 - 5555</a>');

      map.fitBounds(outer.getBounds(), { padding: [24, 24] });
    } else {
      var city = AREAS[targetArea];
      var poly = L.polygon(city.poly, {
        color: '#1d4ed8',
        weight: 3.5,
        dashArray: '8, 8',
        fillColor: '#267ECE',
        fillOpacity: 0.16
      }).addTo(map);

      L.circleMarker(city.center, {
        radius: 7,
        color: '#1a3a5c',
        weight: 2,
        fillColor: '#FFC527',
        fillOpacity: 1
      }).addTo(map).bindPopup('<strong>' + city.name + ' Coverage</strong><br>24/7 Emergency Restoration<br><a href="tel:+14695555555">(469) 555 - 5555</a>').openPopup();

      map.fitBounds(poly.getBounds(), { padding: [36, 36] });
    }
  }

  function loadLeaflet() {
    if (window.L) {
      initLeaflet();
      return;
    }
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    css.crossOrigin = '';
    document.head.appendChild(css);

    var script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.crossOrigin = '';
    script.onload = initLeaflet;
    document.body.appendChild(script);
  }

  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        obs.disconnect();
        loadLeaflet();
      }
    }, { rootMargin: '250px' });
    obs.observe(mapEl);
  } else {
    loadLeaflet();
  }
})();
