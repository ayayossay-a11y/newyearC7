// Gift data used by the New Year experience.

export interface GiftData {
  recipientName?: string;
  senderName?: string;
  envelopeImage: string;
  birthdayImage: string;
  message: string;
  musicUrl?: string;
  accentColor?: string;
}

const defaultGift: GiftData = {
  recipientName: "Yassen",
  senderName: "",
  envelopeImage: "/images/envelope-aya.png",
  birthdayImage: "/images/birthday-aya.png",
  accentColor: "#fbbf24",
  musicUrl: "",
  message: `happy 2nd new year y ahla w agmal dody fe rl aalam kolo mahma olt w mahma etkakemt omry ma haaraf awsefak aw awsef ana bahebak ad eh bgd y yassin ana fe3lan oomry ma haheb wala ahtam bhad keda ana fe3lan weselt maaak ll marahel ana oomry ma kont motkhayala eno awsalaha  aslan bgd shokran aala kol haga de aktar sana enta fe3lan estahrmalt mene keter aay feha fe3lan ya nedal estahmealt keter fe kol haga harafayn kol haga y yassin ayam sanawaya aama ayam ma kona sawa w bngahaz ll prom w lama aareft nategty bgd w el ayam rl saaaba rl ana aadrt beha enta kont maaya fr kol lahza harafayan oomrak ma sebtene wala estaghnet aany bethawel tebsetnr bethawel tekhalene as3ad wahda f el aalam kolo hata youm ma sebna baad maadash youm matkalemnash feh enta hatefdal my fav supporter ever bgd ana bahebak mn kol alby y yassin bahebak awy ya yassin fo2 ma tatakhayal bgd yarab 2027 teb’a ahla. w ahla aalena bgd manb3eddh aan baaad abdan feha bgd nefdal ganb baad toul hayatna walahy bahebak awy awy awy oksmballah yarab ashofak nageh w nageh w meha2a2 kol haga enta nefsak feha bgd ya aghla w agmal hedaya mn rabena`,
};

export { defaultGift };
export default defaultGift;
