const COVER_IMAGE = "anhbia.jpg";

const DRINKS = [
  {
    id: "ca-phe-kem-trung",
    name: "Cà phê kem trứng",
    image: "1.jpg?v=red2",
    priceM: 35000,
    priceL: 45000,
    tag: "Đặc trưng",
    desc: "Cà phê đá phủ lớp kem trứng béo mịn, vị ngọt dịu và thơm.",
  },
  {
    id: "ca-phe-dua",
    name: "Cà phê dừa",
    image: "2.jpg?v=red2",
    priceM: 40000,
    priceL: 50000,
    tag: "Mát lạnh",
    desc: "Cà phê kết hợp cốt dừa, phủ dừa sợi, béo thơm và dễ uống.",
  },
  {
    id: "ca-phe-den-da",
    name: "Cà phê đen đá",
    image: "3.jpg?v=red2",
    priceM: 25000,
    priceL: 35000,
    tag: "Best seller",
    desc: "Cà phê đen pha phin, đá lạnh, vị đậm và tỉnh táo.",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    image: "4.jpg?v=red2",
    priceM: 40000,
    priceL: 50000,
    tag: "Nóng / Đá",
    desc: "Espresso, sữa và lớp bọt mịn, rắc bột cacao phía trên.",
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    image: "5.jpg?v=red2",
    priceM: 35000,
    priceL: 45000,
    tag: "Ủ lạnh",
    desc: "Cà phê ủ lạnh nhiều giờ, vị thanh, ít đắng gắt, thêm lát cam.",
  },
  {
    id: "bac-xiu",
    name: "Bạc xỉu",
    image: "6.jpg?v=red2",
    priceM: 30000,
    priceL: 40000,
    tag: "Best seller",
    desc: "Nhiều sữa hơn cà phê, vị ngọt béo, phù hợp uống mỗi ngày.",
  },
  {
    id: "ca-phe-nau-da",
    name: "Cà phê nâu đá",
    image: "7.jpg?v=red2",
    priceM: 25000,
    priceL: 35000,
    tag: "Truyền thống",
    desc: "Cà phê sữa đá kiểu Việt, vị nâu béo và mát lạnh.",
  },
  {
    id: "ca-phe-kem-trung-do",
    name: "Cà phê kem trứng",
    image: "8.jpg",
    priceM: 35000,
    priceL: 45000,
    tag: "Mẫu mới",
    desc: "Cà phê đá phủ lớp kem trứng béo mịn, vị ngọt dịu và thơm.",
  },
];

function formatPrice(value) {
  return value.toLocaleString("vi-VN") + "đ";
}

function getDrink(id) {
  return DRINKS.find((drink) => drink.id === id) || null;
}
