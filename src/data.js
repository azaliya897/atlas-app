export const COUNTRIES = [
  { code: "ru", name: "Россия", flag: "https://flagcdn.com/w80/ru.png" },
  { code: "tr", name: "Турция", flag: "https://flagcdn.com/w80/tr.png" },
  { code: "ae", name: "ОАЭ", flag: "https://flagcdn.com/w80/ae.png" },
  { code: "th", name: "Таиланд", flag: "https://flagcdn.com/w80/th.png" },
  { code: "it", name: "Италия", flag: "https://flagcdn.com/w80/it.png" },
  { code: "fr", name: "Франция", flag: "https://flagcdn.com/w80/fr.png" },
  { code: "de", name: "Германия", flag: "https://flagcdn.com/w80/de.png" },
  { code: "es", name: "Испания", flag: "https://flagcdn.com/w80/es.png" },
  { code: "gr", name: "Греция", flag: "https://flagcdn.com/w80/gr.png" },
  { code: "jp", name: "Япония", flag: "https://flagcdn.com/w80/jp.png" },
  { code: "us", name: "США", flag: "https://flagcdn.com/w80/us.png" },
  { code: "eg", name: "Египет", flag: "https://flagcdn.com/w80/eg.png" },
  { code: "au", name: "Австралия", flag: "https://flagcdn.com/w80/au.png" },
  { code: "kz", name: "Казахстан", flag: "https://flagcdn.com/w80/kz.png" },
  { code: "kg", name: "Кыргызстан", flag: "https://flagcdn.com/w80/kg.png" },
  { code: "ge", name: "Грузия", flag: "https://flagcdn.com/w80/ge.png" },
  { code: "pt", name: "Португалия", flag: "https://flagcdn.com/w80/pt.png" },
  { code: "cn", name: "Китай", flag: "https://flagcdn.com/w80/cn.png" },
  { code: "in", name: "Индия", flag: "https://flagcdn.com/w80/in.png" },
  { code: "br", name: "Бразилия", flag: "https://flagcdn.com/w80/br.png" },
];

export const INITIAL_VISITS = [
  { id: 1, countryCode: "tr", year: 2022, rating: 5, note: "Невероятный Стамбул и вкуснейшая еда!" },
  { id: 2, countryCode: "ae", year: 2023, rating: 4, note: "Дубай поразил небоскрёбами" },
  { id: 3, countryCode: "ge", year: 2023, rating: 5, note: "Горы, вино и хинкали — рай!" },
];

export const EMPTY_FORM = {
  countryCode: "",
  year: new Date().getFullYear(),
  rating: 5,
  note: "",
};