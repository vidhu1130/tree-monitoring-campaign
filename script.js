const treeData = [];
const userScores = {};

document.getElementById('treeForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const tree = {
    user: formData.get('user'),
    nickname: formData.get('nickname'),
    species: formData.get('species'),
    date: formData.get('date'),
    location: formData.get('location'),
    photo: formData.get('photo') ? formData.get('photo').name : 'No photo'
  };

  treeData.push(tree);
  userScores[tree.user] = (userScores[tree.user] || 0) + 1;

  addTreeToList(tree);
  addTreeToMap(tree);
  updateLeaderboard();
  checkBadges(tree.user);
  e.target.reset();
});

function addTreeToList(tree) {
  const treeList = document.getElementById('treeList');
  const div = document.createElement('div');
  div.className = 'tree-card';
  div.innerHTML = `
    <h3>${tree.nickname}</h3>
    <p><strong>Planted by:</strong> ${tree.user}</p>
    <p><strong>Species:</strong> ${tree.species}</p>
    <p><strong>Date:</strong> ${tree.date}</p>
    <p><strong>Location:</strong> ${tree.location}</p>
    <p><strong>Photo:</strong> ${tree.photo}</p>
  `;
  treeList.appendChild(div);
}

const map = L.map('map').setView([12.9352, 80.2296], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

function addTreeToMap(tree) {
  const lat = 12.9352 + Math.random() * 0.01;
  const lng = 80.2296 + Math.random() * 0.01;

  L.marker([lat, lng])
    .addTo(map)
    .bindPopup(`<b>${tree.nickname}</b><br>${tree.species}<br>${tree.location}<br>Planted by ${tree.user}`);
}

const badges = [
  { name: "🌱 First Tree", key: "firstTree", earned: false },
  { name: "💧 Water Warrior", key: "waterWarrior", earned: false },
  { name: "🌳 Grove Guardian", key: "groveGuardian", earned: false }
];

function checkBadges(user) {
  // First Tree Badge
  if (userScores[user] >= 1) {
    badges.find(b => b.key === "firstTree").earned = true;
  }

  // Grove Guardian Badge
  if (userScores[user] >= 5) {
    badges.find(b => b.key === "groveGuardian").earned = true;
  }

  // Water Warrior Badge (simulated care actions)
  if (userScores[user] >= 3) {
    badges.find(b => b.key === "waterWarrior").earned = true;
  }

  displayBadges();
}


function displayBadges() {
  const badgeList = document.getElementById('badgeList');
  badgeList.innerHTML = ''; // Clear previous badges
  badges.forEach(badge => {
    const div = document.createElement('div');
    div.className = 'badge';
    div.innerHTML = `<strong>${badge.name}</strong><br>${badge.earned ? "✅ Earned" : "🔒 Locked"}`;
    badgeList.appendChild(div);
  });
}


function updateLeaderboard() {
  const leaderboardList = document.getElementById('leaderboardList');
  leaderboardList.innerHTML = '';

  const sortedUsers = Object.entries(userScores)
    .sort((a, b) => b[1] - a[1]);

  sortedUsers.forEach(([user, score], index) => {
    const div = document.createElement('div');
    div.className = 'leaderboard-entry';
    div.innerHTML = `<strong>#${index + 1} ${user}</strong> – ${score} trees`;
    leaderboardList.appendChild(div);
  });
}

displayBadges();
