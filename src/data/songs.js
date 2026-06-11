// Mock database of Tamil Christian songs.
//
// Each song:
//   id, title (Tamil), titleRoman, artist, category (see categories.js),
//   stanzas: [{ kind: 'pallavi' | 'saranam', lines: [Tamil...], roman: [romanized...] }]
//
// Stanzas double as slides in the slideshow / PPT export.
//
// NOTE: Lyrics are drawn from well-known Tamil Christian songs and the
// Convention / Paamalai collections. Some are representative arrangements —
// verify wording against an authoritative songbook before liturgical use.

import { PDF_SONGS } from './pdfSongs.js'

// Hand-curated songs (rich romanization). Convention/Paamalai are covered far
// more completely by PDF_SONGS, so we keep only the other categories here and
// let the PDF-extracted set provide convention/paamalai.
const CURATED = [
  // ─────────────────────────── Convention Geethangal ───────────────────────────
  {
    id: 'conv-sthothiram-paadiye',
    title: 'ஸ்தோத்திரம் பாடியே போற்றிடுவேன்',
    titleRoman: 'Sthothiram Paadiye Potriduven',
    artist: 'Convention Geethangal',
    category: 'convention',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'ஸ்தோத்திரம் பாடியே போற்றிடுவேன்',
          'தேவாதி தேவனை ராஜாதி ராஜனை',
          'வாழ்த்தி வணங்கிடுவேன்',
        ],
        roman: [
          'Sthothiram paadiye potriduven',
          'Thevaathi thevanai raajaathi raajanai',
          'Vaazhthi vanangiduven',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'அற்புதமான அன்பே - என்னில்',
          'பொற்பரன் பாராட்டும் தூய அன்பே',
          'என்றும் மாறா தேவ அன்பே',
          'என்னுள்ளம் தங்கும் அன்பே',
        ],
        roman: [
          'Arputhamaana anbe - ennil',
          'Potparan paaraattum thooya anbe',
          'Enrum maaraa theva anbe',
          'Ennullam thangum anbe',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'ஜோதியாய் வந்த அன்பே - பூவில்',
          'ஜீவன் தந்து என்னை மீட்ட அன்பே',
          'தியாகமாம் தேவ அன்பே',
          'திவ்விய மதுர அன்பே',
        ],
        roman: [
          'Jothiyaai vandha anbe - poovil',
          'Jeevan thandhu ennai meetta anbe',
          'Thiyaagamaam theva anbe',
          'Thivviya madhura anbe',
        ],
      },
    ],
  },
  {
    id: 'conv-yesuvukku-sthothiram',
    title: 'இயேசுவுக்கு ஸ்தோத்திரம்',
    titleRoman: 'Yesuvukku Sthothiram',
    artist: 'Convention Geethangal',
    category: 'convention',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'இயேசுவுக்கு ஸ்தோத்திரம் என் மீட்பராம்',
          'இயேசுவுக்கு ஸ்தோத்திரம் என் ராஜனாம்',
          'இயேசுவுக்கு ஸ்தோத்திரம் என் ஜீவனாம்',
          'இயேசுவுக்கு ஸ்தோத்திரம் என் தேவனாம்',
        ],
        roman: [
          'Yesuvukku sthothiram en meetparaam',
          'Yesuvukku sthothiram en raajanaam',
          'Yesuvukku sthothiram en jeevanaam',
          'Yesuvukku sthothiram en thevanaam',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'அல்லேலூயா ஓசன்னா அல்லேலூயா',
          'அல்லேலூயா ஓசன்னா அல்லேலூயா',
          'இயேசுவுக்கு ஸ்தோத்திரம் மாறிடா நேசர்',
          'இயேசுவுக்கு ஸ்தோத்திரம் கைவிடா நேசர்',
        ],
        roman: [
          'Alleluya osanna alleluya',
          'Alleluya osanna alleluya',
          'Yesuvukku sthothiram maaridaa nesar',
          'Yesuvukku sthothiram kaividaa nesar',
        ],
      },
    ],
  },
  {
    id: 'conv-paatham-potriye',
    title: 'பாதம் போற்றியே பணிந்திடுவேன்',
    titleRoman: 'Paatham Potriye Panindhiduven',
    artist: 'Convention Geethangal',
    category: 'convention',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'பாதம் போற்றியே பணிந்திடுவேன் - இயேசுவின்',
          'பாதம் போற்றியே பணிந்திடுவேன்',
        ],
        roman: [
          'Paatham potriye panindhiduven - Yesuvin',
          'Paatham potriye panindhiduven',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'நோய்களைத் தீர்த்திட விரைந்திட்ட பாதம்',
          'பேய்களைத் துரத்திட சென்றிட்ட பாதம்',
          'மாய்ந்திடும் பாவியை ஈட்டிடும் பாதம்',
          'தூய்மையின் ஊற்றாம் இயேசுவின் பாதம்',
        ],
        roman: [
          'Noigalai theerthida virainthitta paatham',
          'Peigalai thuraththida senrita paatham',
          'Maainthidum paaviyai eettidum paatham',
          'Thooymaiyin ootraam Yesuvin paatham',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'கொல்கொதா மலைமேல் நடந்திட்ட பாதம்',
          'நல்லவர் இயேசுவின் மென்மையாம் பாதம்',
          'வெள்ளமாய்க் குருதி ஓடிடும் வண்ணம்',
          'அமைந்திடத்தானே கொடுத்த நற்பாதம்',
        ],
        roman: [
          'Kolkotha malaimel nadanthitta paatham',
          'Nallavar Yesuvin menmaiyaam paatham',
          'Vellamaai kuruthi odidum vannam',
          'Amainthidaththaane koduththa narpaatham',
        ],
      },
    ],
  },
  {
    id: 'conv-alleluya-thuthi',
    title: 'அல்லேலூயா அல்லேலூயா துதி',
    titleRoman: 'Alleluya Alleluya Thuthi',
    artist: 'Convention Geethangal',
    category: 'convention',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'அல்லேலூயா அல்லேலூயா துதி',
          'ஆராதனை உமக்கே என் தேவா',
          'அல்லேலூயா அல்லேலூயா துதி',
          'ஆனந்த கீதம் பாடிடுவேன்',
        ],
        roman: [
          'Alleluya alleluya thuthi',
          'Aaraadhanai umakke en thevaa',
          'Alleluya alleluya thuthi',
          'Aanandha geetham paadiduven',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'வானமும் பூமியும் உம்மைப் போற்றும்',
          'வல்லமை மகிமை உமக்கே சொந்தம்',
          'ஞானமும் வல்லமையும் உமதே ஆண்டவரே',
          'நன்றியின் கீதம் உமக்கே பாடுவேன்',
        ],
        roman: [
          'Vaanamum boomiyum ummai potrum',
          'Vallamai magimai umakke sondham',
          'Gnaanamum vallamaiyum umadhe aandavare',
          'Nanriyin geetham umakke paaduven',
        ],
      },
    ],
  },

  // ─────────────────────────────── Keerthanaigal ───────────────────────────────
  {
    id: 'keer-en-yesu-raja',
    title: 'என் இயேசு ராஜா',
    titleRoman: 'En Yesu Raja',
    artist: 'John Jebaraj',
    category: 'keerthanai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'என் இயேசு ராஜா எனக்காக ஜெபிக்கிறார்',
          'எந்தன் தேவன் நல்லவர் என்றும் மாறாதவர்',
          'என் இயேசு ராஜா எனக்காய் போராடுகிறார்',
          'எந்தன் வாழ்வில் வெற்றி தந்தவர்',
        ],
        roman: [
          'En Yesu raja enakkaaga jebikkiraar',
          'Endhan thevan nallavar enrum maaraadhavar',
          'En Yesu raja enakkaai poraadugiraar',
          'Endhan vaazhvil vetri thandhavar',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'பகைவர் எத்தனை சூழ்ந்தாலும்',
          'பயமில்லை எனக்கு இல்லை',
          'என்னோடிருக்கும் இம்மானுவேல்',
          'எதையும் சந்திக்க பெலன் தருவார்',
        ],
        roman: [
          'Pagaivar eththanai soozhndhaalum',
          'Bayamillai enakku illai',
          'Ennodirukkum Immanuvel',
          'Edhaiyum sandhikka belan tharuvaar',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'கண்ணீரை துடைத்திடுவார்',
          'காயங்கள் ஆற்றிடுவார்',
          'நம்பினோர் வெட்கப்பட்டதில்லை',
          'நல்லவர் என்றும் மாறிடவில்லை',
        ],
        roman: [
          'Kanneerai thudaiththiduvaar',
          'Kaayangal aatriduvaar',
          'Nambinor vetkappattadhillai',
          'Nallavar enrum maaridavillai',
        ],
      },
    ],
  },
  {
    id: 'keer-undhan-thayavu',
    title: 'உந்தன் தயவு போதுமே',
    titleRoman: 'Undhan Thayavu Podhume',
    artist: 'Johnsam Joyson',
    category: 'keerthanai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'உந்தன் தயவு போதுமே ஆண்டவா',
          'உலகம் தந்திடா சமாதானம்',
          'உந்தன் சமுகம் போதுமே இயேசுவே',
          'உன்னைத் தவிர யாருமில்லை',
        ],
        roman: [
          'Undhan thayavu podhume aandavaa',
          'Ulagam thandhidaa samaadhaanam',
          'Undhan samugam podhume Yesuve',
          'Unnai thavira yaarumillai',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'வழியெல்லாம் அடைபட்ட நேரம்',
          'வாஞ்சையாய் என்னைத் தாங்கினீர்',
          'விழுந்திட்ட என்னை தூக்கிவிட்டீர்',
          'விடுதலை தந்தீர் என் தேவனே',
        ],
        roman: [
          'Vazhiyellaam adaipatta neram',
          'Vaanjaiyaai ennai thaanginir',
          'Vizhundhitta ennai thookkivittir',
          'Vidudhalai thandhir en thevane',
        ],
      },
    ],
  },
  {
    id: 'keer-neer-mattum-podhum',
    title: 'நீர் மட்டும் போதும்',
    titleRoman: 'Neer Mattum Podhum',
    artist: 'Benz Pastor',
    category: 'keerthanai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'நீர் மட்டும் போதும் எனக்கு இயேசுவே',
          'நிறைவான வாழ்வு நீர் தந்தீரே',
          'நீர் மட்டும் போதும் என் சொத்து நீரே',
          'நிலையான அன்பு நீர் ஒருவரே',
        ],
        roman: [
          'Neer mattum podhum enakku Yesuve',
          'Niraivaana vaazhvu neer thandhire',
          'Neer mattum podhum en sotthu neere',
          'Nilaiyaana anbu neer oruvare',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'செல்வங்கள் யாவும் மறைந்து போகும்',
          'சிநேகிதர் கூட விலகிப் போவார்',
          'உம்மை போல் என்னை நேசிப்பவர்',
          'உலகில் வேறு யாருமில்லை',
        ],
        roman: [
          'Selvangal yaavum maraindhu pogum',
          'Sineghidhar kooda vilagi povaar',
          'Ummai pol ennai nesippavar',
          'Ulagil veru yaarumillai',
        ],
      },
    ],
  },
  {
    id: 'keer-parisuthar',
    title: 'பரிசுத்தர் பரிசுத்தர்',
    titleRoman: 'Parisuthar Parisuthar',
    artist: 'Keerthanaigal',
    category: 'keerthanai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'பரிசுத்தர் பரிசுத்தர் சேனைகளின் கர்த்தர்',
          'பரலோகம் பூலோகம் உம் மகிமையால் நிறைந்தது',
          'பரிசுத்தர் பரிசுத்தர் என்றென்றும் வாழ்பவர்',
          'பாடிடுவோம் ஓசன்னா உன்னதத்தில் ஸ்தோத்திரம்',
        ],
        roman: [
          'Parisuthar parisuthar senaigalin karthar',
          'Paralogam boologam um magimaiyaal niraindhadhu',
          'Parisuthar parisuthar enrenrum vaazhbavar',
          'Paadiduvom osanna unnathaththil sthothiram',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'தூதர்கள் சூழ்ந்து பணிகிறார்கள்',
          'துதியின் கீதம் முழங்குதே',
          'மூப்பர்கள் இருபத்து நான்கு பேர்',
          'முடிகளை வைத்து பணிகிறார்',
        ],
        roman: [
          'Thoodhargal soozhndhu panigiraargal',
          'Thudhiyin geetham muzhanguthe',
          'Mooppargal irubaththu naangu per',
          'Mudigalai vaiththu panigiraar',
        ],
      },
    ],
  },
  {
    id: 'keer-yaare-umakku-nigar',
    title: 'யாரே உமக்கு நிகர்',
    titleRoman: 'Yaare Umakku Nigar',
    artist: 'Keerthanaigal',
    category: 'keerthanai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'யாரே உமக்கு நிகர் என் தேவனே',
          'யாவையும் படைத்த சர்வ வல்லவரே',
          'வானத்தின் சேனைகள் பணியும் தேவா',
          'வாழ்த்தி துதிப்போம் உம் நாமத்தை',
        ],
        roman: [
          'Yaare umakku nigar en thevane',
          'Yaavaiyum padaiththa sarva vallavare',
          'Vaanaththin senaigal paniyum thevaa',
          'Vaazhthi thudhippom um naamaththai',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'மலைகளை உருவாக்கினீர்',
          'கடல்களை எல்லைப்படுத்தினீர்',
          'வார்த்தையினால் அனைத்தும் ஆனது',
          'வல்லமை உமதே என்றென்றும்',
        ],
        roman: [
          'Malaigalai uruvaakkinir',
          'Kadalgalai ellaippaduththinir',
          'Vaarththaiyinaal anaiththum aanadhu',
          'Vallamai umadhe enrenrum',
        ],
      },
    ],
  },

  // ──────────────────────────────── Paamalaigal ────────────────────────────────
  {
    id: 'paam-theiva-sthuthi',
    title: 'தெய்வ ஸ்துதி',
    titleRoman: 'Theiva Sthuthi',
    artist: 'Paamalai',
    category: 'paamalai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'பொன்னகர் மன்னன் பூவில் வந்தாரே',
          'புல்லணை மீதிலே ஸ்தோத்திரம்',
          'பட்சமுற்று எந்தன் பாவம் தீர்த்த',
          'பெத்தலை வாசரே ஸ்தோத்திரம்',
        ],
        roman: [
          'Ponnagar mannan poovil vandhaare',
          'Pullanai meedhile sthothiram',
          'Patchamutru endhan paavam theerththa',
          'Beththalai vaasare sthothiram',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'மங்களமே சீயோன் மணாளா',
          'மாமாத பூரண சீராளா',
          'மங்கிடா நித்திய வாசமே',
          'மாசற்ற அன்புக்காய் ஸ்தோத்திரம்',
        ],
        roman: [
          'Mangalame Siyon manaalaa',
          'Maamaadha poorana seeraalaa',
          'Mangidaa niththiya vaasame',
          'Maasatra anbukkaai sthothiram',
        ],
      },
    ],
  },
  {
    id: 'paam-archanai',
    title: 'அர்ச்சனை செய்வோம்',
    titleRoman: 'Archanai Seivom',
    artist: 'Paamalai',
    category: 'paamalai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'அர்ச்சனை செய்வோம் ஆண்டவருக்கே',
          'அன்புடன் பணிவோம் அவர் பாதம்',
          'உள்ளம் உருகி உயர்த்திடுவோம்',
          'உன்னத தேவனை போற்றிடுவோம்',
        ],
        roman: [
          'Archanai seivom aandavarukke',
          'Anbudan panivom avar paatham',
          'Ullam urugi uyarththiduvom',
          'Unnatha thevanai potriduvom',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'விடியற்காலை விண்மீன்கள் பாட',
          'விண்ணவர் கூட்டம் துதி செய்ய',
          'மண்ணில் நாமும் இணைந்து பாட',
          'மகிமை உமக்கே என்றென்றும்',
        ],
        roman: [
          'Vidiyarkaalai vinmeengal paada',
          'Vinnavar koottam thudhi seyya',
          'Mannil naamum inaindhu paada',
          'Magimai umakke enrenrum',
        ],
      },
    ],
  },
  {
    id: 'paam-kaalai-thuthi',
    title: 'காலை வேளையில் துதி',
    titleRoman: 'Kaalai Velaiyil Thuthi',
    artist: 'Paamalai',
    category: 'paamalai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'காலை வேளையில் உம்மை நாடுவேன்',
          'கருணை தேவனே உம்மைப் பாடுவேன்',
          'புதிய இரக்கம் காலைதோறும்',
          'பெருகிடும் உந்தன் உண்மை மிகவே',
        ],
        roman: [
          'Kaalai velaiyil ummai naaduven',
          'Karunai thevane ummai paaduven',
          'Pudhiya irakkam kaalaithorum',
          'Perugidum undhan unmai migave',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'இரவின் இருளை விலக்கிவிட்டீர்',
          'இனிய விடியல் தந்தருளினீர்',
          'உயிரின் சுவாசம் உம் கொடையே',
          'உம்மை வாழ்த்தி வணங்குகிறேன்',
        ],
        roman: [
          'Iravin irulai vilakkivittir',
          'Iniya vidiyal thandharulinir',
          'Uyirin suvaasam um kodaiye',
          'Ummai vaazhthi vananguggiren',
        ],
      },
    ],
  },

  // ─────────────────────────── Jebathotta Jeyageethangal ───────────────────────
  {
    id: 'jeba-yesuvin-naamam',
    title: 'இயேசுவின் நாமம் இனிமை',
    titleRoman: 'Yesuvin Naamam Inimai',
    artist: 'Jebathotta Jeyageethangal',
    category: 'jebathotta',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'இயேசுவின் நாமம் மிக இனிமை',
          'இதயம் நிறைந்திடும் சந்தோஷமே',
          'இயேசுவின் நாமம் என் பெலனாம்',
          'எந்த நேரமும் துணை நிற்குமே',
        ],
        roman: [
          'Yesuvin naamam miga inimai',
          'Idhayam niraindhidum santhoshame',
          'Yesuvin naamam en belanaam',
          'Endha neramum thunai nirkume',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'துன்பம் வரும் வேளையிலே',
          'துணையாய் நிற்கும் அந்த நாமம்',
          'பயம் நீங்கிடும் அமைதி வரும்',
          'இயேசு என்றழைத்தால் போதுமே',
        ],
        roman: [
          'Thunbam varum velaiyile',
          'Thunaiyaai nirkum andha naamam',
          'Bayam neengidum amaidhi varum',
          'Yesu enrazhaiththaal podhume',
        ],
      },
    ],
  },
  {
    id: 'jeba-unnai-allaamal',
    title: 'உன்னை அல்லாமல் எனக்கு யாருமில்லை',
    titleRoman: 'Unnai Allaamal Enakku Yaarumillai',
    artist: 'Jebathotta Jeyageethangal',
    category: 'jebathotta',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'உன்னை அல்லாமல் எனக்கு யாருமில்லை',
          'உலகில் வேறு துணையுமில்லை',
          'உந்தன் கரம் என்னை தாங்குதையா',
          'உயிரின் உயிரே நீ தானையா',
        ],
        roman: [
          'Unnai allaamal enakku yaarumillai',
          'Ulagil veru thunaiyumillai',
          'Undhan karam ennai thaanguthaiyaa',
          'Uyirin uyire nee thaanaiyaa',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'தனிமையில் என்னை விட்டதில்லை',
          'தவறி விழ விடவில்லை',
          'தந்தையாய் என்னை நடத்துகிறீர்',
          'தாயாய் என்னைத் தாலாட்டுகிறீர்',
        ],
        roman: [
          'Thanimaiyil ennai vittadhillai',
          'Thavari vizha vidavillai',
          'Thandhaiyaai ennai nadaththugir',
          'Thaayaai ennai thaalaattugir',
        ],
      },
    ],
  },
  {
    id: 'jeba-kalvari-nesare',
    title: 'கல்வாரி நேசரே',
    titleRoman: 'Kalvari Nesare',
    artist: 'Jebathotta Jeyageethangal',
    category: 'jebathotta',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'கல்வாரி நேசரே உம்மை நினைக்கிறேன்',
          'காயங்கள் கண்டு கலங்குகிறேன்',
          'என் பாவம் சுமந்து சிலுவை ஏறினீர்',
          'எந்தன் கடனை நீர் தீர்த்தீரே',
        ],
        roman: [
          'Kalvari nesare ummai ninaikkiren',
          'Kaayangal kandu kalanguggiren',
          'En paavam sumandhu siluvai erinir',
          'Endhan kadanai neer theerththire',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'முள்முடி சூடி நின்றீரே',
          'முகத்தில் உமிழ்ந்த போதிலும்',
          'பகைவரை மன்னித்து ஜெபித்தீர்',
          'பரிவின் தேவனே ஸ்தோத்திரம்',
        ],
        roman: [
          'Mulmudi soodi ninrire',
          'Mugaththil umizhndha podhilum',
          'Pagaivarai manniththu jebiththir',
          'Parivin thevane sthothiram',
        ],
      },
    ],
  },
  {
    id: 'jeba-ennai-meettavare',
    title: 'என்னை மீட்டவரே',
    titleRoman: 'Ennai Meettavare',
    artist: 'Jebathotta Jeyageethangal',
    category: 'jebathotta',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'என்னை மீட்டவரே உமக்கு நன்றி',
          'எந்தன் வாழ்வில் ஒளி தந்தீரே',
          'இருளில் இருந்து விடுவித்தீர்',
          'இனிய வெளிச்சம் தந்தீரே',
        ],
        roman: [
          'Ennai meettavare umakku nanri',
          'Endhan vaazhvil oli thandhire',
          'Irulil irundhu viduviththir',
          'Iniya velichcham thandhire',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'பாவச் சேற்றில் கிடந்தேனை',
          'பரிவாய் தூக்கி எடுத்தீரே',
          'புதிய பாதை காட்டினீர்',
          'புதிய பாடல் தந்தீரே',
        ],
        roman: [
          'Paavach setril kidandhenai',
          'Parivaai thookki eduththire',
          'Pudhiya paadhai kaattinir',
          'Pudhiya paadal thandhire',
        ],
      },
    ],
  },

  // ─────────────────────────── Viduthalai Geethangal ───────────────────────────
  {
    id: 'vidu-vidudhalai',
    title: 'விடுதலை விடுதலை',
    titleRoman: 'Vidudhalai Vidudhalai',
    artist: 'Viduthalai Geethangal',
    category: 'viduthalai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'விடுதலை விடுதலை இயேசு தந்த விடுதலை',
          'விலங்குகள் உடைந்தது சிறை கதவு திறந்தது',
          'விடுதலை விடுதலை மீட்பர் தந்த விடுதலை',
          'வெற்றியின் கீதம் பாடிடுவோம்',
        ],
        roman: [
          'Vidudhalai vidudhalai Yesu thandha vidudhalai',
          'Vilangugal udaindhadhu sirai kadhavu thirandhadhu',
          'Vidudhalai vidudhalai meetpar thandha vidudhalai',
          'Vetriyin geetham paadiduvom',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'பாவத்தின் அடிமை நீங்கிற்று',
          'பயத்தின் இருள் விலகிற்று',
          'மரணத்தின் கூர்மை முறிந்தது',
          'மீட்பரின் இரத்தம் ஜெயித்தது',
        ],
        roman: [
          'Paavaththin adimai neengitru',
          'Bayaththin irul vilagitru',
          'Maranaththin koormai murindhadhu',
          'Meetparin iraththam jeyiththadhu',
        ],
      },
    ],
  },
  {
    id: 'vidu-sangili-arundhadhu',
    title: 'சங்கிலி அறுந்தது',
    titleRoman: 'Sangili Arundhadhu',
    artist: 'Viduthalai Geethangal',
    category: 'viduthalai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'சங்கிலி அறுந்தது இயேசுவின் நாமத்தில்',
          'சாத்தானின் கட்டுகள் தகர்ந்ததே',
          'சந்தோஷமாய் பாடுவேன் நன்றி சொல்லுவேன்',
          'சர்வ வல்லவர் என்னை மீட்டாரே',
        ],
        roman: [
          'Sangili arundhadhu Yesuvin naamaththil',
          'Saaththaanin kattugal thagarndhadhe',
          'Santhoshamaai paaduven nanri solluven',
          'Sarva vallavar ennai meettaare',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'நோய்களின் பிடியில் இருந்தேன்',
          'நம்பிக்கை இழந்து அழுதேன்',
          'இயேசுவின் நாமம் சொன்னவுடன்',
          'இருள் விலகி ஒளி வந்ததே',
        ],
        roman: [
          'Noigalin pidiyil irundhen',
          'Nambikkai izhandhu azhudhen',
          'Yesuvin naamam sonnavudan',
          'Irul vilagi oli vandhadhe',
        ],
      },
    ],
  },
  {
    id: 'vidu-jeyam-jeyam',
    title: 'ஜெயம் ஜெயம் இயேசுவுக்கே',
    titleRoman: 'Jeyam Jeyam Yesuvukke',
    artist: 'Viduthalai Geethangal',
    category: 'viduthalai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'ஜெயம் ஜெயம் இயேசுவுக்கே',
          'ஜீவனைத் தந்த மீட்பருக்கே',
          'ஜெயம் ஜெயம் என்றும் பாடுவோம்',
          'ஜெயவீரர் இயேசுவை போற்றிடுவோம்',
        ],
        roman: [
          'Jeyam jeyam Yesuvukke',
          'Jeevanai thandha meetparukke',
          'Jeyam jeyam enrum paaduvom',
          'Jeyaveerar Yesuvai potriduvom',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'மரணத்தை ஜெயித்து எழுந்தாரே',
          'மகிமையின் ராஜா உயிர்த்தாரே',
          'வெற்றியின் கொடியை ஏந்திடுவோம்',
          'விண்ணக ராஜனை வாழ்த்திடுவோம்',
        ],
        roman: [
          'Maranaththai jeyiththu ezhundhaare',
          'Magimaiyin raaja uyirththaare',
          'Vetriyin kodiyai endhiduvom',
          'Vinnaga raajanai vaazhthiduvom',
        ],
      },
    ],
  },
  {
    id: 'keer-nandri-solla',
    title: 'நன்றி சொல்லவே ஆயிரம் நாக்குகள்',
    titleRoman: 'Nanri Solla Aayiram Naakkugal',
    artist: 'Keerthanaigal',
    category: 'keerthanai',
    stanzas: [
      {
        kind: 'pallavi',
        lines: [
          'நன்றி சொல்லவே ஆயிரம் நாக்குகள்',
          'நானும் பெற்றிட ஆசையாய் இருக்கேன்',
          'எந்தன் தேவனின் நன்மைகள் எண்ணிட',
          'என்றும் முடியா மிகுந்த அன்பையா',
        ],
        roman: [
          'Nanri sollave aayiram naakkugal',
          'Naanum petrida aasaiyaai irukken',
          'Endhan thevanin nanmaigal ennida',
          'Enrum mudiyaa migundha anbaiyaa',
        ],
      },
      {
        kind: 'saranam',
        lines: [
          'காற்றும் மழையும் உம் கொடையே',
          'கதிரவன் நிலவும் உம் படைப்பே',
          'அன்றன்று தேவை சந்திக்கிறீர்',
          'அன்பின் தேவனே நன்றி ஐயா',
        ],
        roman: [
          'Kaatrum mazhaiyum um kodaiye',
          'Kadhiravan nilavum um padaippe',
          'Anranru thevai sandhikkir',
          'Anbin thevane nanri aiyaa',
        ],
      },
    ],
  },
]

// Final song database: curated non-PDF categories + everything decoded from the
// Paamalai & Convention PDFs. (Curated convention/paamalai samples are dropped
// to avoid duplicating the comprehensive PDF set.)
export const SONGS = [
  ...CURATED.filter(
    (s) => s.category !== 'convention' && s.category !== 'paamalai',
  ),
  ...PDF_SONGS,
]
