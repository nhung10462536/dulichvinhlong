// DATA
const places = [
    {
        id:"anbinh",
        name:"Cù lao An Bình",
        location:[10.258,105.957],
        image:"https://vinhlong.gov.vn/portal/ImageHandler.ashx?id=25419",
        desc:"Khu du lịch sinh thái miệt vườn nổi tiếng."
    },
    {
        id:"chuaong",
        name:"Chùa Ông",
        location:[10.2522,105.9751],
        image:"https://vinhlongtourist.vn/images/articles/2021/01/chua-ong.jpg",
        desc:"Ngôi chùa mang đậm kiến trúc Hoa - Việt."
    }
];

// MAP
const map = L.map('map').setView([10.1,106.1], 9);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution:'© OpenStreetMap'
}).addTo(map);

// MARKER
places.forEach(place => {
    const marker = L.marker(place.location).addTo(map);

    marker.on('click', () => {
        // đổi URL (giống chuyển trang)
        window.history.pushState({}, "", `?id=${place.id}`);
        showInfo(place.id);
    });
});

// HIỂN THỊ INFO
function showInfo(id){
    const place = places.find(p => p.id === id);
    if(!place) return;

    document.getElementById("map").style.display = "none";
    document.getElementById("infoPage").style.display = "block";

    document.getElementById("name").innerText = place.name;
    document.getElementById("image").src = place.image;
    document.getElementById("desc").innerText = place.desc;

    document.getElementById("title").innerText = place.name;
}

// QUAY LẠI
function goBack(){
    window.history.pushState({}, "", "index.html");

    document.getElementById("map").style.display = "block";
    document.getElementById("infoPage").style.display = "none";

    document.getElementById("title").innerText = "Du lịch Vĩnh Long";
}

// LOAD THEO URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if(id){
    showInfo(id);
}