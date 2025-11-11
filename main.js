// بيانات الكروت مع نص مخصص على الصورة الاحتياطية
const people = [
  { name: "Moustafa Al-Asaad", desc: "Web Developer & Humanitarian" },
  { name: "Sarah Ahmed", desc: "Creative Designer" },
  { name: "Omar Khaled", desc: "AI Engineer" },
];

// إنشاء رابط صورة نصية عبر placehold.co
function createPlaceholder(name) {
  const encoded = encodeURIComponent(name);
  return `https://placehold.co/200x150?text=${encoded}&font=roboto`;
}

const cardsDiv = document.getElementById("cards");

for (const person of people) {
  const card = document.createElement("div");
  card.setAttribute("class", "card");

  const h2 = document.createElement("h2");
  h2.appendChild(document.createTextNode(person.name));

  const p = document.createElement("p");
  p.appendChild(document.createTextNode(person.desc));

  const img = document.createElement("img");
  const imgURL = createPlaceholder(person.name);
  img.setAttribute("src", imgURL);
  img.setAttribute("alt", person.name);

  // احتياطي في حال فشل التحميل
  img.onerror = () => {
    img.setAttribute(
      "src",
      "https://placehold.co/200x150?text=Image+Not+Found&font=roboto"
    );
  };

  card.appendChild(img);
  card.appendChild(h2);
  card.appendChild(p);

  cardsDiv.appendChild(card);
}

// تغيير الخلفية لجميع الكروت
document.querySelectorAll(".card").forEach((c) => {
  c.style.backgroundColor = "#fdfdfd";
});
