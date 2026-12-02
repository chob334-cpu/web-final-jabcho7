

const map = L.map("map").setView([37.5665, 126.978], 11); //초기좌표 서울시청근처
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors"
}).addTo(map);
const markers = L.layerGroup().addTo(map);


async function findNearby(lat, lon) {
  const result = document.getElementById("result");
  const key = getKey("GEOAPIFY_KEY");
  if (key === "") {
    setState(result, "ERROR", "GEOAPIFY_KEY 없음");
    return;
  }
  setState(result, "loading", "근처 영화관 검색중...");
  try {

    const url = "https://api.geoapify.com/v2/places?categories=entertainment.cinema" +
      "&filter=circle:" + lon + "," + lat + ",3000" +
      "&bias=proximity:" + lon + "," + lat +
      "&limit=10&lang=ko&apiKey=" + key;

    const data = await fetchJSON(url);
    markers.clearLayers();
    map.setView([lat, lon], 13);
    L.circleMarker([lat, lon]).addTo(markers);

    if (data.features.length === 0) {
      result.innerHTML = "";
      window.scrollBy(0, 150);
      result.scrollIntoView({ behavior: "smooth", block: "nearest" });
      setState(result, "empty", "근처에 영화관이 없습니다.");
      return;
    }

    setState(result, "done", "");
    let html = "<ul>";
    for (const f of data.features) {
      const p = f.properties;
      const name = p.name || "이름 없음";
      const address = p.address_line2 || p.formatted || "";
      let distance = "";
      if (p.distance !== undefined) {
        distance = " (" + Math.round(p.distance) + "m)";
      }
      const point = f.geometry.coordinates;
      L.marker([point[1], point[0]]).addTo(markers).bindPopup(escapeHTML(name));
      html += "<li><b>" + escapeHTML(name) + "</b>" + distance + "<br>" + escapeHTML(address) + "</li>";
    }
    html += "</ul>";
    result.innerHTML = html;
  } catch (err) {
    result.innerHTML = "";
    setState(result, "error", "불러오지 못했습니다(" + err.message + ")");
  }
}

async function searchPlace(text) {
  const result = document.getElementById("result");
  const key = getKey("GEOAPIFY_KEY");
  if (key === "") {
    setState(result, "error", "이 폴더의 keys.js에 GEOAPIFY_KEY가 없습니다");
    return;
  }
  if (text === "") {
    result.innerHTML = "";
    setState(result, "error", "지역 이름을 입력해 주세요.");
    return;
  }
  setState(result, "loading", "지역을 찾는 중입니다.");
  try {
    const url = "https://api.geoapify.com/v1/geocode/search?text=" + encodeURIComponent(text) +
      "&limit=1&lang=ko&apiKey=" + key;
    const data = await fetchJSON(url);
    if (data.features.length === 0) {
      result.innerHTML = "";
      setState(result, "empty", "지역을 찾지 못했습니다.");
      return;
    }
    const point = data.features[0].geometry.coordinates;
    findNearby(point[1], point[0]);
  } catch (err) {
    result.innerHTML = "";
    setState(result, "error", "불러오지 못했습니다(" + err.message + ")");
  }
}

document.getElementById("locBtn").addEventListener("click", () => {
  const result = document.getElementById("result");
  setState(result, "loading", "내 위치 확인 중...");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      findNearby(pos.coords.latitude, pos.coords.longitude);
    },
    (err) => {
      setState(result, "error", "내 위치를 확인할 수 없습니다(" + err.message + ")");
    }
  );
});

document.getElementById("searchBtn").addEventListener("click", () => {
  searchPlace(document.getElementById("place").value.trim());
});

document.getElementById("place").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  searchPlace(e.target.value.trim());
});

setState(document.getElementById("result"), "empty", "'내 위치로 찾기'를 누르거나 지역을 검색해 보세요.");
