document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Map Initialization (Leaflet) ---
  const map = L.map("map", {
    zoomControl: false, // Cleaner look
    attributionControl: false,
  }).setView([30.9, 75.85], 9); // Punjab coordinates

  // Light theme map tiles
  L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    {
      maxZoom: 19,
    },
  ).addTo(map);

  // Mock Truck Icon
  const truckIcon = L.divIcon({
    html: '<div style="background:#283e33; color:white; padding:5px; border-radius:50%; width:30px; height:30px; display:flex; justify-content:center; align-items:center;"><i class="fas fa-truck"></i></div>',
    className: "custom-div-icon",
    iconSize: [30, 30],
  });

  // Mock Cluster Circles
  L.circle([30.95, 75.8], {
    color: "#eab308",
    fillColor: "#eab308",
    fillOpacity: 0.2,
    radius: 5000,
  }).addTo(map);
  L.circle([30.85, 76.0], {
    color: "#10b981",
    fillColor: "#10b981",
    fillOpacity: 0.2,
    radius: 6000,
  }).addTo(map);

  // Add Trucks
  L.marker([30.92, 75.82], { icon: truckIcon }).addTo(map);
  L.marker([30.88, 75.95], { icon: truckIcon }).addTo(map);

  // Draw a mock route line
  const latlngs = [
    [30.92, 75.82],
    [30.9, 75.88],
    [30.88, 75.95],
  ];
  L.polyline(latlngs, {
    color: "#10b981",
    dashArray: "5, 10",
    weight: 3,
  }).addTo(map);

  // --- 2. Populate Recent Orders Table ---
  const ordersData = [
    {
      buyer: "ISG Biogas Plant",
      cluster: "Cluster 2",
      qty: "2,100 kg",
      status: "Processing",
    },
    {
      buyer: "Jay Packaging",
      cluster: "Cluster 1",
      qty: "1,250 kg",
      status: "Delivered",
    },
    {
      buyer: "Punjab Biomass",
      cluster: "Cluster 3",
      qty: "800 kg",
      status: "Pending",
    },
    {
      buyer: "Morewin Ltd",
      cluster: "Cluster 1",
      qty: "3,100 kg",
      status: "Delivered",
    },
    {
      buyer: "Armaf Paper Mills",
      cluster: "Cluster 2",
      qty: "1,700 kg",
      status: "Delivered",
    },
  ];

  const ordersBody = document.getElementById("orders-body");
  ordersData.forEach((order) => {
    const row = `
            <tr>
                <td>${order.buyer}</td>
                <td>${order.cluster}</td>
                <td>${order.qty}</td>
                <td><span class="status ${order.status.toLowerCase()}">${order.status}</span></td>
            </tr>
        `;
    ordersBody.innerHTML += row;
  });

  // --- 3. Populate Active Farmers Table ---
  const farmersData = [
    {
      name: "Arjun Singh",
      village: "Alewa",
      weight: "1,200 kg",
      quality: "Good",
      time: "3h ago",
    },
    {
      name: "Pavi Kumar",
      village: "Sakra",
      weight: "950 kg",
      quality: "Fair",
      time: "5h ago",
    },
    {
      name: "Kuldeep",
      village: "Mansa",
      weight: "1,450 kg",
      quality: "Good",
      time: "8h ago",
    },
    {
      name: "Premjeet Kaur",
      village: "Kalka",
      weight: "850 kg",
      quality: "Wet",
      time: "15h ago",
    },
    {
      name: "Devender Singh",
      village: "Nabha",
      weight: "1,400 kg",
      quality: "Fair",
      time: "Yesterday",
    },
  ];

  const farmersBody = document.getElementById("farmers-body");
  farmersData.forEach((farmer) => {
    const row = `
            <tr>
                <td>${farmer.name}</td>
                <td>${farmer.village}</td>
                <td>${farmer.weight}</td>
                <td><span class="quality ${farmer.quality.toLowerCase()}">${farmer.quality}</span></td>
                <td>${farmer.time}</td>
            </tr>
        `;
    farmersBody.innerHTML += row;
  });
});
