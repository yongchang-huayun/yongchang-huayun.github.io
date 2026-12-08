'use client'

import { useEffect, useState } from 'react'

type Lang = 'zh' | 'en'

const content: Record<Lang, Record<string, any>> = {
  zh: {
    nav: ['關於我們', '非遺使命', '演出經歷', '媒體與榮譽', '支持文化傳承', '聯絡我們'],
    heroKicker: '川劇變臉 · 非物質文化遺產傳播',
    heroTitle: '少年志在國粹不死，永續國藝華韻流芳',
    heroBody:
      '以舞臺演出、校園教育、社區活動與國際交流，讓更多海外觀眾近距離感受中華傳統藝術的魅力。',
    heroCta: '認識永昌華韻',
    heroAlt: '川劇變臉演員在舞臺上表演',
    aboutEyebrow: '傳播中華優秀傳統文化',
    aboutTitle: '連接中國傳統文化與世界',
    aboutBody:
      '永昌華韻非遺文化館致力於傳播中華優秀傳統文化，積極推動中國非物質文化遺產在國際社會的傳承與交流。文化館以川劇變臉、長嘴壺茶藝等傳統藝術為特色，透過舞臺演出、校園教育、社區活動、文化體驗和國際交流，讓更多人瞭解中華文化的魅力。我們希望搭建一座連接中國傳統文化與世界的橋樑，為不同年齡、不同文化背景的人們提供瞭解、體驗和欣賞中國非遺藝術的機會，促進跨文化理解與友誼。',
    aboutNote: '演出 · 教育 · 體驗 · 國際交流',
    missionTitle: '讓非遺走進更多人的生活',
    missionBody:
      '希望以川劇變臉為文化橋樑，將中國非物質文化遺產帶入更多美國社區、學校、藝術節及國際文化活動，讓不同文化背景的觀眾都能近距離感受中國傳統藝術的魅力，並推動傳統文化在海外的傳承、交流與創新。',
    missionItems: [
      ['走進社區', '以公益演出與文化活動服務不同背景的社區觀眾。'],
      ['走進校園', '讓青少年在現場互動中認識川劇與中華非遺藝術。'],
      ['走向世界', '以國際文化交流促進理解、尊重與友誼。'],
    ],
    performanceIntro:
      '長期致力於中華傳統文化及非物質文化遺產的推廣與傳播，主要表演項目包括川劇變臉、長嘴壺茶藝等傳統藝術。透過舞臺演出、文化交流、社區活動及公益演出，將中國傳統藝術帶給不同文化背景的觀眾。',
    performanceLabel: '代表性演出與交流活動',
    experiences: [
      [
        '成都旅遊文化舊金山專場推介活動',
        '參與成都旅遊文化在舊金山舉辦的專場推介及文化交流活動，透過川劇變臉等傳統藝術形式，向當地觀眾展示四川文化及中華非物質文化遺產的獨特魅力。',
      ],
      [
        '五糧液世界盃美國現場文化活動',
        '參與世界盃期間五糧液美國現場相關文化活動，以中國傳統藝術表演參與國際文化展示，與來自不同國家和文化背景的觀眾進行現場互動與交流。',
      ],
      [
        '舊金山茅臺日文化活動',
        '參與舊金山茅臺日相關文化慶典及交流活動，透過傳統藝術表演展現中華文化特色，為當地文化交流活動增添鮮明的中國傳統文化元素。',
      ],
      [
        '芝加哥世界科幻大會文化演出',
        '參與芝加哥世界科幻大會相關文化活動，將中國傳統表演藝術帶入國際性文化交流平臺，讓來自世界各地的觀眾近距離感受中華傳統藝術的魅力。',
      ],
      [
        '加州大學校園晚會演出',
        '參與加州大學相關校園文化晚會，透過川劇變臉等傳統藝術表演，與高校師生進行文化交流，促進青年群體對中華傳統文化及非物質文化遺產的瞭解。',
      ],
      [
        '聖地亞哥女童子軍文化演出交流',
        '參與聖地亞哥女童子軍組織的文化交流活動，透過川劇變臉等傳統藝術，為青少年及社區家庭介紹中國非物質文化遺產，讓年輕觀眾在互動中感受中華傳統文化的魅力。',
      ],
      [
        '加州警察部門社區文化活動公益演出',
        '參與加州警察部門及相關社區組織舉辦的文化與公益活動，透過傳統藝術演出服務社區，促進不同文化背景居民之間的交流與理解。',
      ],
      [
        '社區小學文化公益演出',
        '多次參與社區小學及青少年文化教育活動，透過現場表演向學生介紹中國傳統藝術，讓兒童和家庭在生動的舞臺體驗中認識中華文化。',
      ],
      [
        '華人同鄉會及社區公益演出',
        '積極參與華人同鄉會、社區組織及各類公益文化活動，透過傳統藝術表演服務社區，並以文化為紐帶促進社區凝聚力及跨文化交流。',
      ],
      [
        'Seen Health 中秋慶典呈獻川劇變臉',
        '張永昌（Chase Zhang）受邀擔任 Seen Health 中秋慶典特邀表演嘉賓，為老人照顧中心的長者呈獻中國傳統川劇變臉藝術，與長者、照護人員、社區夥伴及來賓共慶中秋，為長者帶來歡樂、溫暖與難忘的節日回憶。\n\n本次活動以關懷長者、文化傳承與服務社區為核心，透過精彩的傳統表演豐富老人照顧中心的文化生活，促進長者之間以及長者與社區的交流互動。川劇變臉不僅為長者送上節日祝福，也讓不同背景的社區居民認識中華傳統藝術，感受文化的魅力與多元社區的凝聚力。\n\n張永昌希望透過此次公益演出，為老人照顧中心及社區作出實際貢獻，傳遞尊老、敬老與關懷社區的精神，並讓中華非物質文化遺產走進長者照護與社區服務的場域，延續文化記憶，增進社區和諧與人文關懷。',
      ],
      [
        '受邀參與 EdUCate! 社區公益募款活動，以川劇變臉支持公共教育',
        '張永昌（Chase Zhang）受邀參與 EdUCate! 舉辦的第十六屆 Oktoberfest 社區公益募款活動，為當地家庭、學生及社區居民呈獻中國傳統川劇變臉表演，以藝術行動支持公共教育與兒童成長。\n\n本次活動匯聚社區居民、商家與志願者，透過表演、市集及親子活動，為 University City 地區的公立學校募集資源。張永昌以富有特色的川劇變臉藝術參與其中，讓孩子與家長近距離感受中華傳統文化，也為社區公益活動增添多元文化色彩。\n\n透過此次公益演出，張永昌將非遺文化傳播與社區服務相結合，支持在地教育，促進跨文化交流，讓傳統藝術成為連結家庭、學校與社區的橋樑。',
      ],
      [
        '聖地牙哥州立大學中華文化中心文化活動',
        '受邀參與聖地牙哥州立大學中華文化中心舉辦的文化交流活動，透過川劇變臉等傳統藝術表演，向大學師生與社區觀眾展示中華非物質文化遺產的獨特魅力，促進校園內的多元文化交流與相互理解。',
      ],
    ],
    performanceClosing:
      '在持續的舞臺實踐與國際文化交流中，始終希望以傳統藝術為橋樑，將川劇藝術及中華非物質文化遺產介紹給更多海外觀眾，並透過演出、教育與公益文化活動，促進不同文化之間的理解、尊重與友誼。',
    mediaBody:
      '作為川劇變臉及中華傳統文化藝術的傳承與推廣者，多年來積極參與美國及中美文化交流、社區公益與大型文化活動，致力於讓更多海外觀眾認識川劇變臉及中國非物質文化遺產的藝術魅力。',
    honorsLabel: '主要榮譽',
    honors: [
      [
        '加州活體文化傳承者',
        '獲加州相關文化藝術項目認可，作為傳統文化藝術的實踐者與傳承者，持續在美國推廣川劇變臉及中華傳統表演藝術，促進非物質文化遺產的活態傳承與跨文化交流。',
      ],
      [
        '加州議員表彰',
        '因長期致力於中華傳統文化藝術推廣、社區文化交流及公益演出，獲加州議員表彰與肯定，以嘉許在文化傳承及社區服務方面所作出的積極貢獻。',
      ],
    ],
    reportsLabel: '媒體報導與關注',
    reportsBody:
      '多年來的藝術演出及文化交流活動曾受到中國及美國多家媒體關注與報導，相關內容涵蓋川劇變臉、中華傳統文化海外傳播、中美文化交流及社區文化活動。',
    mediaNames: ['新華社', '中國青年報', '南方都市報', '中國僑網'],
    mediaLabels: ['媒體報導', '演出邀請函', '出版物收錄', '加州議員表彰'],
    supportIntro:
      '每一次演出、每一場文化交流、每一次向孩子和社區介紹傳統藝術，都是文化傳承的一部分。',
    supportPoints: [
      '您的支持將幫助我們持續推動傳統文化演出、非物質文化遺產推廣、青少年文化教育、社區公益活動及跨文化交流。',
      '您可以通過捐贈、活動贊助、場地支持、資源合作或志願服務等不同方式支持我們。',
      '無論支持的形式或大小，每一份力量都能幫助傳統文化被更多人看見，並讓珍貴的文化記憶繼續傳承。',
    ],
    supportThanks: '感謝您與我們一起支持文化、藝術與社區。',
    supportImageAlt: '文化支持證書',
    contactTitle: '讓傳統藝術與新的觀眾相遇',
    contactBody:
      '歡迎學校、社區、文化機構與活動主辦方聯絡演出、文化交流及非遺體驗合作。',
    emailLabel: '電郵',
    phoneLabel: '電話',
    footer: '永昌華韻非遺文化館',
    lightboxClose: '關閉大圖',
  },
  en: {
    nav: ['About', 'Mission', 'Experience', 'Media & Honors', 'Support', 'Contact'],
    heroKicker: 'Sichuan Opera Face-Changing · Intangible Cultural Heritage',
    heroTitle: 'Young Hearts Keep the National Essence Alive; Timeless Art Carries Huayun Forward',
    heroBody:
      'Through stage performance, school programs, community events and international exchange, we bring the beauty of Chinese traditional arts closer to audiences overseas.',
    heroCta: 'Discover Our Story',
    heroAlt: 'A Sichuan Opera face-changing artist performing on stage',
    aboutEyebrow: 'Sharing the finest traditions of Chinese culture',
    aboutTitle: 'Connecting Chinese tradition with the world',
    aboutBody:
      'Yongchang Huayun ICH Center is dedicated to sharing outstanding Chinese traditional culture and advancing the international transmission and exchange of Chinese intangible cultural heritage. Specializing in Sichuan Opera face-changing, long-spout teapot artistry and other traditional forms, the Center creates opportunities for audiences of all ages and cultural backgrounds to discover, experience and appreciate Chinese heritage through stage performances, school programs, community events, cultural experiences and international exchange.',
    aboutNote: 'Performance · Education · Experience · Exchange',
    missionTitle: 'Bringing living heritage into everyday life',
    missionBody:
      'We use Sichuan Opera face-changing as a cultural bridge, bringing Chinese intangible cultural heritage into more American communities, schools, arts festivals and international cultural events. Our mission is to let audiences from every background experience traditional Chinese art up close while supporting its continued transmission, exchange and innovation overseas.',
    missionItems: [
      [
        'In Communities',
        'Serving audiences of many backgrounds through public programs and cultural events.',
      ],
      [
        'In Schools',
        'Helping young people discover Sichuan Opera and Chinese heritage through live interaction.',
      ],
      [
        'Across Borders',
        'Building understanding, respect and friendship through international cultural exchange.',
      ],
    ],
    performanceIntro:
      'Our long-term work promotes Chinese traditional culture and intangible cultural heritage through Sichuan Opera face-changing, long-spout teapot artistry and other traditional forms. Stage productions, cultural exchanges, community programs and public-benefit performances bring these arts to audiences from many cultural backgrounds.',
    performanceLabel: 'Selected Performances & Cultural Exchanges',
    experiences: [
      [
        'Chengdu Culture and Tourism Promotion in San Francisco',
        'We joined a special Chengdu tourism and cultural exchange program in San Francisco, presenting Sichuan culture and the distinctive appeal of Chinese intangible cultural heritage through face-changing and other traditional arts.',
      ],
      [
        'Wuliangye World Cup Cultural Event in the United States',
        'During the World Cup, we took part in a Wuliangye cultural event in the United States, using traditional Chinese performance to engage and exchange with audiences from many countries and backgrounds.',
      ],
      [
        'San Francisco Moutai Day Cultural Celebration',
        'We participated in San Francisco Moutai Day celebrations and exchange programs, adding a vivid expression of Chinese traditional culture through live performance.',
      ],
      [
        'Chicago World Science Fiction Convention Cultural Performance',
        'At a cultural program connected with the Chicago World Science Fiction Convention, we introduced traditional Chinese performing arts to an international audience.',
      ],
      [
        'University of California Campus Gala',
        'Through Sichuan Opera face-changing and other traditional performance, we exchanged with university students and faculty and encouraged greater understanding of Chinese intangible cultural heritage.',
      ],
      [
        'Girl Scouts Cultural Exchange in San Diego',
        'We introduced Chinese intangible cultural heritage to young people and community families through face-changing, live interaction and cultural exchange.',
      ],
      [
        'California Police Department Community Benefit Performance',
        'We served the community through traditional arts at cultural and public-benefit events organized by California police departments and partner organizations.',
      ],
      [
        'Community Elementary School Cultural Program',
        'Through repeated school and youth programs, we introduced students and families to Chinese traditional arts in an engaging live setting.',
      ],
      [
        'Chinese Associations and Community Benefit Performances',
        'We regularly support Chinese associations, community organizations and public cultural programs, using art to strengthen community ties and cross-cultural exchange.',
      ],
      [
        'Seen Health Mid-Autumn Festival Face-Changing Performance',
        'Chase Zhang was invited as a special guest performer for the Seen Health Mid-Autumn Festival celebration, presenting traditional Sichuan Opera face-changing for seniors at the care center. Together with elders, caregivers, community partners and guests, he shared the joy, warmth and memorable spirit of the holiday.\n\nCentered on caring for seniors, cultural transmission and community service, the program enriched the cultural life of the senior care center and encouraged interaction among seniors and with the wider community. Face-changing not only delivered festive blessings but also introduced Chinese traditional arts to residents of many backgrounds.\n\nThrough this public-benefit performance, Chase Zhang hopes to make a real contribution to the care center and the community, honoring the spirit of respecting and caring for elders, and bringing Chinese intangible cultural heritage into the world of senior care and community service.',
      ],
      [
        'EdUCate! Community Fundraiser in Support of Public Education',
        'Chase Zhang was invited to perform at the 16th EdUCate! Oktoberfest community fundraiser, presenting traditional Sichuan Opera face-changing for local families, students and residents, using art to support public education and children\u2019s development.\n\nBringing together residents, businesses and volunteers, the event raised resources for public schools in the University City area through performances, a market and family activities. Chase Zhang\u2019s face-changing artistry gave children and parents a close-up experience of Chinese traditional culture and added multicultural color to the fundraiser.\n\nThrough this public-benefit performance, Chase Zhang combined heritage promotion with community service, supporting local education and cross-cultural exchange, making traditional art a bridge connecting families, schools and community.',
      ],
      [
        'San Diego State University Chinese Culture Center Program',
        'Invited to a cultural exchange program hosted by the Chinese Culture Center at San Diego State University, presenting traditional Sichuan Opera face-changing for university students, faculty and community audiences, sharing the distinctive charm of Chinese intangible cultural heritage and fostering multicultural exchange and understanding on campus.',
      ],
    ],
    performanceClosing:
      'Across ongoing stage practice and international exchange, traditional art remains our bridge to overseas audiences. Performance, education and community programs can foster greater understanding, respect and friendship between cultures.',
    mediaBody:
      'As practitioners and advocates of Sichuan Opera face-changing and Chinese traditional arts, we have contributed to cultural exchange, community service and major events in the United States for many years, helping overseas audiences discover the vitality of Chinese intangible cultural heritage.',
    honorsLabel: 'Principal Honors',
    honors: [
      [
        'California Living Cultural Heritage',
        'Recognized through a California cultural arts program as a practitioner and bearer of living tradition, continuing to advance Sichuan Opera face-changing, traditional Chinese performing arts and cross-cultural exchange in the United States.',
      ],
      [
        'California Legislative Recognition',
        'Recognized by a California legislator for sustained contributions to traditional Chinese arts, community cultural exchange, public performance and cultural heritage.',
      ],
    ],
    reportsLabel: 'Media Coverage',
    reportsBody:
      'Performances and exchange programs have received attention from media in China and the United States, with coverage spanning Sichuan Opera face-changing, international cultural exchange and community programs.',
    mediaNames: [
      'Xinhua News Agency',
      'China Youth Daily',
      'Southern Metropolis Daily',
      'China Qiaowang',
    ],
    mediaLabels: [
      'Media Coverage',
      'Performance Invitation',
      'Publication Feature',
      'California Legislator Recognition',
    ],
    supportIntro:
      'Every performance, every cultural exchange, and every introduction of traditional arts to children and communities is part of living heritage.',
    supportPoints: [
      'Your support helps us continue traditional art performances, intangible cultural heritage promotion, youth cultural education, community programs and cross-cultural exchange.',
      'You can support us through donations, event sponsorship, venue support, resource partnerships or volunteering.',
      'However you choose to support us, every contribution helps traditional culture reach more people and keeps precious cultural memory alive.',
    ],
    supportThanks: 'Thank you for joining us in supporting culture, art and community.',
    supportImageAlt: 'Cultural support certificate',
    contactTitle: 'Bring traditional art to new audiences',
    contactBody:
      'Schools, communities, cultural institutions and event organizers are welcome to contact us about performances, cultural exchange and heritage programs.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    footer: 'Yongchang Huayun ICH Center',
    lightboxClose: 'Close image',
  },
}

// 演出經歷配圖（依 final 圖片整理清單）
const experienceImages: string[][] = (() => {
  const build = (dir: string, name: string, count: number) =>
    Array.from(
      { length: count },
      (_, i) =>
        `/images/final/03-演出經歷/${dir}/${name}-${String(i + 1).padStart(2, '0')}.jpg`
    )
  return [
    build('01-成都旅遊文化舊金山專場推介活動', '成都旅遊文化舊金山專場推介活動', 4),
    build('02-五糧液世界盃美國現場文化活動', '五糧液世界盃美國現場文化活動', 2),
    build('03-舊金山茅臺日文化活動', '舊金山茅臺日文化活動', 2),
    build('04-芝加哥世界科幻大會文化演出', '芝加哥世界科幻大會文化演出', 1),
    build('05-加州大學校園晚會演出', '加州大學校園晚會演出', 2),
    build('06-聖地亞哥女童子軍文化演出交流', '聖地亞哥女童子軍文化演出交流', 2),
    build('07-加州警察部門社區文化活動公益演出', '加州警察部門社區文化活動公益演出', 2),
    build('08-社區小學文化公益演出', '社區小學文化公益演出', 2),
    build('09-華人同鄉會及社區公益演出', '華人同鄉會及社區公益演出', 4),
    build('10-Seen-Health-中秋慶典', 'seen-health-mid-autumn', 3),
    build('11-EdUCate-社區公益募款活動', 'educate-community-fundraiser', 4),
    build('12-聖地牙哥州立大學中華文化中心活動', '聖地牙哥州立大學中華文化中心活動', 6),
  ]
})()

// 媒體與榮譽配圖（依 final 圖片整理清單）
const mediaImages = [
  '/images/final/04-媒體與榮譽/媒體報導-01.jpg',
  '/images/final/04-媒體與榮譽/演出邀請函-02.jpg',
  '/images/final/04-媒體與榮譽/出版物收錄-03.jpg',
  '/images/final/04-媒體與榮譽/加州議員表彰-04.jpg',
]

function SectionTitle({ cn, en, light = false }: { cn: string; en: string; light?: boolean }) {
  return (
    <div className={`section-title ${light ? 'light' : ''}`}>
      <span>{cn}</span>
      <small>{en}</small>
    </div>
  )
}

export default function Home() {
  const [lang, setLang] = useState<Lang>('zh')
  const [lightbox, setLightbox] = useState<string | null>(null)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en'
  }, [lang])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const anchors = ['#about', '#mission', '#performances', '#recognition', '#support', '#contact']
  const open = (src: string) => setLightbox(src)

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="永昌華韻非遺文化館首頁">
          <img src="/images/brand/yongchang-logo-01.png" alt="" />
          <span>
            <strong>永昌華韻</strong>
            <small>YONGCHANG HUAYUN ICH CENTER</small>
          </span>
        </a>
        <nav aria-label={lang === 'zh' ? '主選單' : 'Main navigation'}>
          {t.nav.map((item: string, i: number) => (
            <a key={item} href={anchors[i]}>
              {item}
            </a>
          ))}
        </nav>
        <div className="language-switch" aria-label="Language">
          <button
            className={lang === 'zh' ? 'active' : ''}
            onClick={() => setLang('zh')}
            aria-pressed={lang === 'zh'}
          >
            中文
          </button>
          <span aria-hidden="true">|</span>
          <button
            className={lang === 'en' ? 'active' : ''}
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
          >
            EN
          </button>
        </div>
      </header>

      <section id="top" className="hero">
        <img
          className="hero-image"
          src="/images/hero/hero-opera-costume-closeup-02.jpg"
          alt={t.heroAlt}
        />
        <div className="hero-shade" />
        <div className="hero-content shell">
          <p className="eyebrow">{t.heroKicker}</p>
          <h1>永昌華韻非遺文化館</h1>
          <p className="hero-name-en">YONGCHANG HUAYUN ICH CENTER</p>
          <div className="hero-rule" />
          <h2>{t.heroTitle}</h2>
          <p className="hero-body">{t.heroBody}</p>
          <a className="primary-link" href="#about">
            {t.heroCta}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
        <p className="hero-side" aria-hidden="true">
          川 · 劇 · 變 · 臉
        </p>
      </section>

      <section id="about" className="about section-pad">
        <div className="shell about-grid">
          <div className="section-copy">
            <SectionTitle cn="關於我們" en="ABOUT US" />
            <p className="eyebrow red">{t.aboutEyebrow}</p>
            <h2>{t.aboutTitle}</h2>
            <p className="body-copy">{t.aboutBody}</p>
            <p className="stamp-line">{t.aboutNote}</p>
          </div>
          <button
            className="portrait-image image-button"
            onClick={() => open('/images/final/01-關於我們/關於我們-01.jpg')}
            aria-label={t.heroAlt}
          >
            <img src="/images/final/01-關於我們/關於我們-01.jpg" alt={t.heroAlt} />
            <span className="image-index">壹</span>
          </button>
        </div>
      </section>

      <section id="mission" className="mission section-pad dark-section">
        <div className="shell">
          <div className="split-heading">
            <SectionTitle cn="非遺使命" en="OUR MISSION" light />
            <p>{t.missionBody}</p>
          </div>
          <div className="mission-grid">
            <button
              className="mission-photo image-button"
              onClick={() => open('/images/final/02-非遺使命/非遺使命-01.jpg')}
              aria-label={t.missionTitle}
            >
              <img
                src="/images/final/02-非遺使命/非遺使命-01.jpg"
                alt={t.missionTitle}
                loading="lazy"
              />
              <span aria-hidden="true">傳</span>
            </button>
            <div className="mission-content">
              <h2>{t.missionTitle}</h2>
              <div className="mission-list">
                {t.missionItems.map(([title, body]: [string, string], i: number) => (
                  <article key={title}>
                    <span>{`0${i + 1}`}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="performances" className="performances section-pad">
        <div className="shell">
          <div className="split-heading dark-text performance-heading">
            <SectionTitle cn="演出經歷" en="PERFORMANCE EXPERIENCE" />
            <p>{t.performanceIntro}</p>
          </div>
          <p className="experience-kicker">{t.performanceLabel}</p>
          <div className="experience-list">
            {t.experiences.map(([title, body]: [string, string], i: number) => {
              const photos = experienceImages[i]
              return (
                <article key={title} className="experience-item">
                  <div className={`experience-images count-${photos.length}`}>
                    {photos.map((src: string, j: number) => (
                      <button
                        key={src}
                        className="image-button"
                        onClick={() => open(src)}
                        aria-label={j === 0 ? title : `${title} ${j + 1}`}
                      >
                        <img src={src} alt={j === 0 ? title : ''} loading="lazy" />
                      </button>
                    ))}
                  </div>
                  <div className="experience-copy">
                    <span className="experience-number">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </article>
              )
            })}
          </div>
          <p className="performance-closing">{t.performanceClosing}</p>
        </div>
      </section>

      <section id="recognition" className="recognition section-pad paper-section">
        <div className="shell">
          <div className="split-heading dark-text">
            <SectionTitle cn="媒體與榮譽" en="MEDIA & HONORS" />
            <p>{t.mediaBody}</p>
          </div>
          <p className="recognition-label">{t.honorsLabel}</p>
          <div className="honors-grid">
            {t.honors.map(([title, body]: [string, string], i: number) => (
              <article key={title} className="honor-item">
                <span>{`0${i + 1}`}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <div className="reports-heading">
            <div>
              <p className="recognition-label">{t.reportsLabel}</p>
              <h2>{t.reportsBody}</h2>
            </div>
            <ul>
              {t.mediaNames.map((name: string) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <div className="media-grid">
            {mediaImages.map((src: string, i: number) => (
              <button
                key={src}
                className="media-item image-button"
                onClick={() => open(src)}
                aria-label={t.mediaLabels[i]}
              >
                <span className="media-number">{`0${i + 1}`}</span>
                <img src={src} alt={t.mediaLabels[i]} loading="lazy" />
                <strong>{t.mediaLabels[i]}</strong>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="support" className="support section-pad">
        <div className="shell">
          <div className="split-heading dark-text">
            <SectionTitle cn="支持文化傳承" en="SUPPORT OUR HERITAGE" />
            <p>{t.supportIntro}</p>
          </div>
          <div className="support-grid">
            <div className="support-copy">
              <ul>
                {t.supportPoints.map((point: string) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="support-thanks">{t.supportThanks}</p>
            </div>
            <button
              className="support-image image-button"
              onClick={() => open('/images/final/05-支持文化傳承/文化支持證書-01.jpg')}
              aria-label={t.supportImageAlt}
            >
              <img
                src="/images/final/05-支持文化傳承/文化支持證書-01.jpg"
                alt={t.supportImageAlt}
                loading="lazy"
              />
            </button>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-photo">
          <img
            src="/images/portraits/portrait-founder-event-01.jpg"
            alt={lang === 'zh' ? '永昌華韻文化活動' : 'Yongchang Huayun cultural event'}
            loading="lazy"
          />
        </div>
        <div className="contact-content">
          <SectionTitle cn="聯絡我們" en="CONTACT US" light />
          <h2>{t.contactTitle}</h2>
          <p>{t.contactBody}</p>
          <div className="contact-links">
            <a href="mailto:chasezhang68@gmail.com">
              <span>{t.emailLabel}</span>
              <strong>chasezhang68@gmail.com</strong>
            </a>
            <a href="tel:+19295277934">
              <span>{t.phoneLabel}</span>
              <strong>+1 929 527 7934</strong>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="shell footer-inner">
          <div>
            <strong>{t.footer}</strong>
            <span>YONGCHANG HUAYUN ICH CENTER</span>
          </div>
          <p>川劇變臉 · Sichuan Opera Face-Changing</p>
          <a href="#top" aria-label={lang === 'zh' ? '返回頂部' : 'Back to top'}>
            ↑
          </a>
        </div>
      </footer>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'zh' ? '圖片預覽' : 'Image preview'}
          onClick={() => setLightbox(null)}
        >
          <button onClick={() => setLightbox(null)} aria-label={t.lightboxClose}>
            ×
          </button>
          <img src={lightbox} alt="" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </main>
  )
}
