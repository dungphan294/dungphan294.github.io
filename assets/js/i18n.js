'use strict';

/* Translations for the main page. The case study is English only. */

const translations = {
  en: {
    'a11y.skip': 'Skip to content',
    'header.role': 'Software engineer',
    'header.cv': 'CV',

    'nav.work': 'Work',
    'nav.experience': 'Experience',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',

    'nav.hobbies': 'Hobbies',
    'hobbies.statement': 'What I build when nobody is <span class="accent">paying</span> me.',
    'hobbies.aside-1': 'Music, and the machinery around it.',
    'hobbies.aside-2': 'Side projects where the only deadline is my own.',
    'hobbies.title': 'Making music',
    'hobbies.note': 'And automating the boring half',
    'hobbies.pipeline-dek': 'Releasing music means posting the same clip everywhere, every day, which is exactly the kind of chore that gets skipped. So I built the thing that does it. Drop a video and a caption into a folder and it goes out at the next free slot, through each platform\'s official API. Getting there meant six OAuth integrations, a patched session cookie, and an <strong>SSRF guard that blocked the service from reaching its own media</strong>.',

    'hero.statement': 'Systems that keep running when nobody is <span class="accent">watching</span>.',
    'hero.aside-1': 'Software engineer. Based in the Netherlands.',
    'hero.aside-2': 'Available for a graduation internship from February 2027.',
    'hero.cta-work': 'See the work',
    'hero.cta-contact': 'Get in touch',

    'work.title': 'Selected work',
    'work.note': 'Engineering projects',
    'work.flag-running': 'Running in production',

    'work.pipeline-meta': '<b>Self-hosted</b> — Five platforms, three posts a day, no manual steps.',
    'work.pipeline-dek': 'Drop a video and a caption into a folder and it goes out at the next free slot, through each platform\'s official API. Getting there meant six OAuth integrations, a patched session cookie, and an <strong>SSRF guard that blocked the service from reaching its own media</strong>.',
    'work.pipeline-caption': 'One video, from folder to five platforms, with no step performed by hand.',
    'work.read-case': 'Read the case study',

    'work.pomoblock-meta': '<b>Personal project</b> — Android and iOS shipped from one pipeline.',
    'work.pomoblock-dek': 'A focus app that became an exercise in shipping. One pipeline builds, signs and uploads both builds, and a small backend checks App Store Connect so an out-of-date iOS app can require an update before it opens.',

    'work.bom-meta': '<b>Side project</b> — Engineering paperwork read by a language model.',
    'work.bom-dek': 'A Python microservice that reads engineering paperwork and returns it as structured data, so the parts of the job that are really transcription stop being done by a person.',

    'work.drone-meta': '<b>Saxion, Smart Solutions</b> — Team project, autonomous drone.',
    'work.drone-dek': 'The Android app for a drone that lives in a weatherproof box, flies a route and returns to charge. Alongside it, a ROS 2 and Gazebo simulation that runs headless in Docker, so the flight software can be tested without a drone.',

    'work.view-repo': 'Repository',
    'work.view-app': 'App repository',
    'work.view-backend': 'Backend repository',
    'work.view-sim': 'Simulation repository',

        'experience.statement': 'Where I have <span class="accent">worked</span>, and what I can do.',
    'experience.aside-1': 'Mobile platform, release automation, backend services.',
    'experience.aside-2': 'Applied Computer Science at Saxion, graduating 2027.',
'experience.title': 'Experience',
    'exp.job1-period': 'Feb – Jun 2026',
    'exp.job1-title': 'Software engineer, intern',
    'exp.job1-org': 'Voortman Steel Machinery, Rijssen',
    'exp.job1-p1': 'Restructured the app around a modular C4 architecture, so native operating-system logic no longer sat inside the Angular and Ionic frontend.',
    'exp.job1-p2': 'Wrote Kotlin and Swift plugins to take over notification lifecycle handling on each platform.',
    'exp.job1-p3': 'Replaced a browser-redirect login with MSAL and biometric authentication, so signing in no longer left the app.',
    'exp.job1-p4': 'Built the release pipeline in GitHub Actions and Fastlane, from commit to Google Play internal testing and TestFlight.',
    'exp.job2-period': '2021 – 2022',
    'exp.job2-title': 'Data analyst and junior developer',
    'exp.job2-org': 'FTECH Co., Ltd, Hanoi',
    'exp.job2-p1': 'Built internal React dashboards on REST services so teams could read their own business data.',
    'exp.job2-p2': 'Automated the reporting pipelines that had been assembled by hand each week.',
    'exp.job2-p3': 'Tightened the deployment workflow for the company\'s web services.',

    'capabilities.title': 'Skills',
    'cap.languages': 'Languages',
    'cap.platform': 'Mobile and platform',
    'cap.platform-1': 'Native plugins',
    'cap.platform-2': 'Biometric auth',
    'cap.delivery': 'Delivery',
    'cap.services': 'Services and data',
    'cap.services-1': 'REST APIs',
    'cap.embedded': 'Embedded and systems',
    'cap.embedded-1': 'RTOS concepts',
    'cap.embedded-2': 'Sensor networks',
    'cap.practice': 'Practice',
    'cap.practice-1': 'Unit and integration testing',
    'cap.practice-2': 'Architecture documentation',
    'cap.practice-3': 'LLM integration',

    'background.title': 'Awards & education',
    'background.education': 'Education',
    'background.awards': 'Awards and certificates',
    'background.languages': 'Spoken languages',
    'edu1.title': 'B.Sc. Applied Computer Science',
    'edu1.sub': 'Saxion University of Applied Sciences, Enschede — 2023 to 2027',
    'edu1.note': 'Honours programme. Software engineering, operating systems, databases and cloud, data networks, embedded systems.',
    'edu2.title': 'Advanced Diploma in Software Engineering',
    'edu2.sub': 'APTECH, Hanoi — 2018 to 2021',
    'award1.title': 'Saxion Excellence Scholarship',
    'award1.sub': '2024 to 2026',
    'award2.title': 'Saxion Talent Scholarship',
    'award2.sub': '2023 to 2024',
    'cert1.sub': 'Coursera, 2020',
    'lang.vi': 'Vietnamese',
    'lang.en': 'English',
    'lang.nl': 'Dutch',
    'lang.native': 'Native',
    'lang.professional': 'Professional',
    'lang.learning': 'Conversational, improving',

    'repos.title': 'Everything else',
    'repos.note': 'Live from GitHub',
    'repos.all': 'All',
    'repos.web': 'Web',
    'repos.mobile': 'Mobile',
    'repos.systems': 'Systems',
    'repos.data': 'Data',
    'repos.loading': 'Loading repositories…',
    'repos.error': 'GitHub is not responding. The repositories are at github.com/dungphan294.',
    'repos.empty': 'Nothing here in that category.',

    'contact.title': 'Get in touch',
    'contact.pitch': 'I\'m looking for a graduation internship starting February 2027, in the Netherlands or elsewhere in the EU. If you have work that touches mobile platforms, release automation or backend services, I\'d like to hear about it.',
    'contact.email': 'Email',
    'contact.cv': 'CV',
    'contact.cv-link': 'Download as PDF',
    'contact.form-title': 'Send a message',
    'form.name': 'Your name',
    'form.email': 'Your email',
    'form.subject': 'Subject',
    'form.message': 'Message',
    'form.send': 'Send message',
    'form.sending': 'Sending…',
    'form.sent': 'Message sent. I will reply to the address you gave.',
    'form.failed': 'That did not send. Email dungpv.294@gmail.com directly and it will reach me.',
    'form.incomplete': 'Fill in every field before sending.',
    'form.blank': '',

    'footer.main': 'Main',
    'footer.contact': 'Contact',
    'footer.colophon': 'Colophon',
    'footer.source': 'Source ↗',
    'footer.built': 'Built by hand, no framework. Inter Tight and Gloock.',
  },

  nl: {
    'a11y.skip': 'Ga naar inhoud',
    'header.role': 'Software engineer',
    'header.cv': 'CV',

    'nav.work': 'Werk',
    'nav.experience': 'Ervaring',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',

    'nav.hobbies': 'Hobby\'s',
    'hobbies.statement': 'Wat ik bouw als niemand me ervoor <span class="accent">betaalt</span>.',
    'hobbies.aside-1': 'Muziek, en de machinerie eromheen.',
    'hobbies.aside-2': 'Zijprojecten waarbij de enige deadline van mijzelf is.',
    'hobbies.title': 'Muziek maken',
    'hobbies.note': 'En de saaie helft automatiseren',
    'hobbies.pipeline-dek': 'Muziek uitbrengen betekent dezelfde clip overal posten, elke dag — precies het soort klus dat wordt overgeslagen. Dus bouwde ik het ding dat het doet. Zet een video met een bijschrift in een map en hij gaat op het eerstvolgende vrije moment de deur uit, via de officiële API van elk platform. Daarvoor waren zes OAuth-koppelingen nodig, een gepatchte sessiecookie en een <strong>SSRF-beveiliging die de dienst zijn eigen media niet liet ophalen</strong>.',

    'hero.statement': 'Systemen die blijven draaien als niemand <span class="accent">kijkt</span>.',
    'hero.aside-1': 'Software engineer. Woonachtig in Nederland.',
    'hero.aside-2': 'Beschikbaar voor een afstudeerstage vanaf februari 2027.',
    'hero.cta-work': 'Bekijk het werk',
    'hero.cta-contact': 'Neem contact op',

    'work.title': 'Geselecteerd werk',
    'work.note': 'Technische projecten',
    'work.flag-running': 'Draait in productie',

    'work.pipeline-meta': '<b>Zelfgehost</b> — Vijf platforms, drie posts per dag, geen handmatige stappen.',
    'work.pipeline-dek': 'Zet een video met een bijschrift in een map en hij gaat op het eerstvolgende vrije moment de deur uit, via de officiële API van elk platform. Daarvoor waren zes OAuth-koppelingen nodig, een gepatchte sessiecookie en een <strong>SSRF-beveiliging die de dienst zijn eigen media niet liet ophalen</strong>.',
    'work.pipeline-caption': 'Eén video, van map naar vijf platforms, zonder een enkele handmatige stap.',
    'work.read-case': 'Lees de casestudy',

    'work.pomoblock-meta': '<b>Persoonlijk project</b> — Android en iOS uitgeleverd vanuit één pipeline.',
    'work.pomoblock-dek': 'Een focus-app die een oefening in uitleveren werd. Eén pipeline bouwt, ondertekent en uploadt beide builds, en een kleine backend controleert App Store Connect zodat een verouderde iOS-app een update kan eisen voordat hij opent.',

    'work.bom-meta': '<b>Zijproject</b> — Technische documenten gelezen door een taalmodel.',
    'work.bom-dek': 'Een Python-microservice die technische documenten leest en als gestructureerde data teruggeeft, zodat het deel van het werk dat eigenlijk overtypen is niet meer door een mens wordt gedaan.',

    'work.drone-meta': '<b>Saxion, Smart Solutions</b> — Teamproject, autonome drone.',
    'work.drone-dek': 'De Android-app voor een drone die in een weerbestendige box woont, een route vliegt en terugkeert om te laden. Daarnaast een ROS 2- en Gazebo-simulatie die headless in Docker draait, zodat de vluchtsoftware zonder drone getest kan worden.',

    'work.view-repo': 'Repository',
    'work.view-app': 'App-repository',
    'work.view-backend': 'Backend-repository',
    'work.view-sim': 'Simulatie-repository',

        'experience.statement': 'Waar ik heb <span class="accent">gewerkt</span>, en wat ik kan.',
    'experience.aside-1': 'Mobiel platform, release-automatisering, backend-services.',
    'experience.aside-2': 'Toegepaste Informatica aan Saxion, afstuderen in 2027.',
'experience.title': 'Ervaring',
    'exp.job1-period': 'feb – jun 2026',
    'exp.job1-title': 'Software engineer, stagiair',
    'exp.job1-org': 'Voortman Steel Machinery, Rijssen',
    'exp.job1-p1': 'De app herstructureerd rond een modulaire C4-architectuur, zodat native besturingssysteemlogica niet langer in de Angular- en Ionic-frontend zat.',
    'exp.job1-p2': 'Kotlin- en Swift-plugins geschreven die het notificatiebeheer op elk platform overnemen.',
    'exp.job1-p3': 'Een browser-redirect-login vervangen door MSAL en biometrische authenticatie, zodat inloggen de app niet meer verlaat.',
    'exp.job1-p4': 'De release-pipeline gebouwd in GitHub Actions en Fastlane, van commit tot Google Play internal testing en TestFlight.',
    'exp.job2-period': '2021 – 2022',
    'exp.job2-title': 'Data-analist en junior developer',
    'exp.job2-org': 'FTECH Co., Ltd, Hanoi',
    'exp.job2-p1': 'Interne React-dashboards gebouwd op REST-services, zodat teams hun eigen bedrijfsdata konden lezen.',
    'exp.job2-p2': 'De rapportagepipelines geautomatiseerd die elke week met de hand werden samengesteld.',
    'exp.job2-p3': 'De deployment-workflow voor de webservices van het bedrijf strakker gemaakt.',

    'capabilities.title': 'Skills',
    'cap.languages': 'Talen',
    'cap.platform': 'Mobiel en platform',
    'cap.platform-1': 'Native plugins',
    'cap.platform-2': 'Biometrische authenticatie',
    'cap.delivery': 'Uitlevering',
    'cap.services': 'Services en data',
    'cap.services-1': 'REST API\'s',
    'cap.embedded': 'Embedded en systemen',
    'cap.embedded-1': 'RTOS-concepten',
    'cap.embedded-2': 'Sensornetwerken',
    'cap.practice': 'Werkwijze',
    'cap.practice-1': 'Unit- en integratietesten',
    'cap.practice-2': 'Architectuurdocumentatie',
    'cap.practice-3': 'LLM-integratie',

    'background.title': 'Onderscheidingen & opleiding',
    'background.education': 'Opleiding',
    'background.awards': 'Onderscheidingen en certificaten',
    'background.languages': 'Gesproken talen',
    'edu1.title': 'B.Sc. Toegepaste Informatica',
    'edu1.sub': 'Saxion Hogeschool, Enschede — 2023 tot 2027',
    'edu1.note': 'Excellentieprogramma. Software engineering, besturingssystemen, databases en cloud, datanetwerken, embedded systemen.',
    'edu2.title': 'Advanced Diploma in Software Engineering',
    'edu2.sub': 'APTECH, Hanoi — 2018 tot 2021',
    'award1.title': 'Saxion Excellence Scholarship',
    'award1.sub': '2024 tot 2026',
    'award2.title': 'Saxion Talent Scholarship',
    'award2.sub': '2023 tot 2024',
    'cert1.sub': 'Coursera, 2020',
    'lang.vi': 'Vietnamees',
    'lang.en': 'Engels',
    'lang.nl': 'Nederlands',
    'lang.native': 'Moedertaal',
    'lang.professional': 'Professioneel',
    'lang.learning': 'Conversatieniveau, in ontwikkeling',

    'repos.title': 'Al het andere',
    'repos.note': 'Live van GitHub',
    'repos.all': 'Alles',
    'repos.web': 'Web',
    'repos.mobile': 'Mobiel',
    'repos.systems': 'Systemen',
    'repos.data': 'Data',
    'repos.loading': 'Repositories laden…',
    'repos.error': 'GitHub reageert niet. De repositories staan op github.com/dungphan294.',
    'repos.empty': 'Niets in deze categorie.',

    'contact.title': 'Neem contact op',
    'contact.pitch': 'Ik zoek een afstudeerstage vanaf februari 2027, in Nederland of elders in de EU. Heb je werk dat raakt aan mobiele platforms, release-automatisering of backend-services, dan hoor ik het graag.',
    'contact.email': 'E-mail',
    'contact.cv': 'CV',
    'contact.cv-link': 'Downloaden als PDF',
    'contact.form-title': 'Stuur een bericht',
    'form.name': 'Je naam',
    'form.email': 'Je e-mailadres',
    'form.subject': 'Onderwerp',
    'form.message': 'Bericht',
    'form.send': 'Bericht versturen',
    'form.sending': 'Versturen…',
    'form.sent': 'Bericht verstuurd. Ik antwoord op het opgegeven adres.',
    'form.failed': 'Versturen is niet gelukt. Mail dungpv.294@gmail.com direct, dan komt het aan.',
    'form.incomplete': 'Vul alle velden in voordat je verstuurt.',
    'form.blank': '',

    'footer.main': 'Hoofdmenu',
    'footer.contact': 'Contact',
    'footer.colophon': 'Colofon',
    'footer.source': 'Broncode ↗',
    'footer.built': 'Met de hand gebouwd, zonder framework. Inter Tight en Gloock.',
  },

  vi: {
    'a11y.skip': 'Chuyển tới nội dung',
    'header.role': 'Kỹ sư phần mềm',
    'header.cv': 'CV',

    'nav.work': 'Dự án',
    'nav.experience': 'Kinh nghiệm',
    'nav.skills': 'Kỹ năng',
    'nav.contact': 'Liên hệ',

    'nav.hobbies': 'Sở thích',
    'hobbies.statement': 'Những thứ tôi làm khi không ai <span class="accent">trả tiền</span>.',
    'hobbies.aside-1': 'Âm nhạc, và bộ máy quanh nó.',
    'hobbies.aside-2': 'Dự án phụ, hạn chót do chính tôi đặt ra.',
    'hobbies.title': 'Làm nhạc',
    'hobbies.note': 'Và tự động hóa nửa nhàm chán',
    'hobbies.pipeline-dek': 'Ra nhạc nghĩa là đăng cùng một clip ở khắp nơi, mỗi ngày — đúng kiểu việc vặt dễ bị bỏ qua. Nên tôi làm ra thứ tự lo việc đó. Đặt video kèm chú thích vào một thư mục, nó sẽ được đăng vào khung giờ trống gần nhất qua API chính thức của từng nền tảng. Để làm được, tôi phải tích hợp sáu luồng OAuth, vá lại cookie phiên, và xử lý <strong>bộ chặn SSRF khiến dịch vụ không lấy được media của chính nó</strong>.',

    'hero.statement': 'Hệ thống vẫn chạy khi không ai <span class="accent">trông coi</span>.',
    'hero.aside-1': 'Kỹ sư phần mềm. Đang sống tại Hà Lan.',
    'hero.aside-2': 'Sẵn sàng cho kỳ thực tập tốt nghiệp từ tháng 2/2027.',
    'hero.cta-work': 'Xem dự án',
    'hero.cta-contact': 'Liên hệ',

    'work.title': 'Dự án tiêu biểu',
    'work.note': 'Dự án kỹ thuật',
    'work.flag-running': 'Đang chạy thực tế',

    'work.pipeline-meta': '<b>Tự vận hành</b> — Năm nền tảng, ba bài mỗi ngày, không thao tác tay.',
    'work.pipeline-dek': 'Đặt video kèm chú thích vào một thư mục, nó sẽ được đăng vào khung giờ trống gần nhất qua API chính thức của từng nền tảng. Để làm được, tôi phải tích hợp sáu luồng OAuth, vá lại cookie phiên, và xử lý <strong>bộ chặn SSRF khiến dịch vụ không lấy được media của chính nó</strong>.',
    'work.pipeline-caption': 'Một video, từ thư mục đến năm nền tảng, không bước nào làm bằng tay.',
    'work.read-case': 'Đọc bài phân tích',

    'work.pomoblock-meta': '<b>Dự án cá nhân</b> — Android và iOS phát hành từ một pipeline.',
    'work.pomoblock-dek': 'Một ứng dụng tập trung đã trở thành bài tập về phát hành. Một pipeline lo việc build, ký và tải lên cả hai bản, còn một backend nhỏ kiểm tra App Store Connect để bản iOS quá cũ buộc phải cập nhật trước khi mở.',

    'work.bom-meta': '<b>Dự án phụ</b> — Hồ sơ kỹ thuật được mô hình ngôn ngữ đọc.',
    'work.bom-dek': 'Một microservice Python đọc hồ sơ kỹ thuật và trả về dữ liệu có cấu trúc, để phần công việc vốn chỉ là chép tay không còn do con người làm.',

    'work.drone-meta': '<b>Saxion, Smart Solutions</b> — Dự án nhóm, drone tự hành.',
    'work.drone-dek': 'Ứng dụng Android cho một drone đặt trong hộp chống chịu thời tiết, bay theo lộ trình rồi trở về sạc. Kèm theo đó là mô phỏng ROS 2 và Gazebo chạy headless trong Docker để kiểm thử phần mềm bay mà không cần drone thật.',

    'work.view-repo': 'Repository',
    'work.view-app': 'Repository ứng dụng',
    'work.view-backend': 'Repository backend',
    'work.view-sim': 'Repository mô phỏng',

        'experience.statement': 'Nơi tôi đã <span class="accent">làm việc</span>, và những gì tôi làm được.',
    'experience.aside-1': 'Nền tảng di động, tự động hóa phát hành, dịch vụ backend.',
    'experience.aside-2': 'Khoa học Máy tính Ứng dụng tại Saxion, tốt nghiệp 2027.',
'experience.title': 'Kinh nghiệm',
    'exp.job1-period': 'Th2 – Th6 2026',
    'exp.job1-title': 'Thực tập sinh kỹ sư phần mềm',
    'exp.job1-org': 'Voortman Steel Machinery, Rijssen',
    'exp.job1-p1': 'Tái cấu trúc ứng dụng theo kiến trúc C4 dạng module, để logic hệ điều hành native không còn nằm trong frontend Angular và Ionic.',
    'exp.job1-p2': 'Viết plugin Kotlin và Swift để đảm nhận việc quản lý vòng đời thông báo trên từng nền tảng.',
    'exp.job1-p3': 'Thay luồng đăng nhập chuyển hướng qua trình duyệt bằng MSAL và xác thực sinh trắc học, nhờ đó việc đăng nhập không còn rời khỏi ứng dụng.',
    'exp.job1-p4': 'Xây dựng pipeline phát hành bằng GitHub Actions và Fastlane, từ commit đến Google Play internal testing và TestFlight.',
    'exp.job2-period': '2021 – 2022',
    'exp.job2-title': 'Phân tích dữ liệu và lập trình viên junior',
    'exp.job2-org': 'FTECH Co., Ltd, Hà Nội',
    'exp.job2-p1': 'Xây dashboard React nội bộ trên các dịch vụ REST để các nhóm tự đọc được dữ liệu kinh doanh của mình.',
    'exp.job2-p2': 'Tự động hóa các pipeline báo cáo vốn phải ghép tay mỗi tuần.',
    'exp.job2-p3': 'Thắt chặt quy trình triển khai cho các dịch vụ web của công ty.',

    'capabilities.title': 'Kỹ năng',
    'cap.languages': 'Ngôn ngữ',
    'cap.platform': 'Di động và nền tảng',
    'cap.platform-1': 'Plugin native',
    'cap.platform-2': 'Xác thực sinh trắc học',
    'cap.delivery': 'Phát hành',
    'cap.services': 'Dịch vụ và dữ liệu',
    'cap.services-1': 'REST API',
    'cap.embedded': 'Nhúng và hệ thống',
    'cap.embedded-1': 'Khái niệm RTOS',
    'cap.embedded-2': 'Mạng cảm biến',
    'cap.practice': 'Cách làm việc',
    'cap.practice-1': 'Kiểm thử unit và tích hợp',
    'cap.practice-2': 'Tài liệu kiến trúc',
    'cap.practice-3': 'Tích hợp LLM',

    'background.title': 'Giải thưởng & học vấn',
    'background.education': 'Đào tạo',
    'background.awards': 'Giải thưởng và chứng chỉ',
    'background.languages': 'Ngôn ngữ sử dụng',
    'edu1.title': 'Cử nhân Khoa học Máy tính Ứng dụng',
    'edu1.sub': 'Đại học Saxion, Enschede — 2023 đến 2027',
    'edu1.note': 'Chương trình Xuất sắc. Kỹ thuật phần mềm, hệ điều hành, cơ sở dữ liệu và cloud, mạng dữ liệu, hệ thống nhúng.',
    'edu2.title': 'Bằng Nâng cao Kỹ thuật Phần mềm',
    'edu2.sub': 'APTECH, Hà Nội — 2018 đến 2021',
    'award1.title': 'Học bổng Xuất sắc Saxion',
    'award1.sub': '2024 đến 2026',
    'award2.title': 'Học bổng Tài năng Saxion',
    'award2.sub': '2023 đến 2024',
    'cert1.sub': 'Coursera, 2020',
    'lang.vi': 'Tiếng Việt',
    'lang.en': 'Tiếng Anh',
    'lang.nl': 'Tiếng Hà Lan',
    'lang.native': 'Bản ngữ',
    'lang.professional': 'Thành thạo',
    'lang.learning': 'Giao tiếp, đang cải thiện',

    'repos.title': 'Những thứ còn lại',
    'repos.note': 'Trực tiếp từ GitHub',
    'repos.all': 'Tất cả',
    'repos.web': 'Web',
    'repos.mobile': 'Di động',
    'repos.systems': 'Hệ thống',
    'repos.data': 'Dữ liệu',
    'repos.loading': 'Đang tải repository…',
    'repos.error': 'GitHub không phản hồi. Các repository ở github.com/dungphan294.',
    'repos.empty': 'Không có gì trong nhóm này.',

    'contact.title': 'Liên hệ',
    'contact.pitch': 'Tôi đang tìm kỳ thực tập tốt nghiệp bắt đầu từ tháng 2/2027, tại Hà Lan hoặc nơi khác trong EU. Nếu bạn có công việc liên quan đến nền tảng di động, tự động hóa phát hành hay dịch vụ backend, tôi rất muốn nghe.',
    'contact.email': 'Email',
    'contact.cv': 'CV',
    'contact.cv-link': 'Tải bản PDF',
    'contact.form-title': 'Gửi tin nhắn',
    'form.name': 'Tên của bạn',
    'form.email': 'Email của bạn',
    'form.subject': 'Tiêu đề',
    'form.message': 'Nội dung',
    'form.send': 'Gửi tin nhắn',
    'form.sending': 'Đang gửi…',
    'form.sent': 'Đã gửi. Tôi sẽ trả lời vào địa chỉ bạn cung cấp.',
    'form.failed': 'Chưa gửi được. Hãy email trực tiếp tới dungpv.294@gmail.com.',
    'form.incomplete': 'Điền đủ các trường trước khi gửi.',
    'form.blank': '',

    'footer.main': 'Chính',
    'footer.contact': 'Liên hệ',
    'footer.colophon': 'Ghi chú',
    'footer.source': 'Mã nguồn ↗',
    'footer.built': 'Viết tay, không dùng framework. Inter Tight và Gloock.',
  },
};

let currentLang = 'en';
try {
  currentLang = localStorage.getItem('lang') || 'en';
} catch (err) {
  // Storage unavailable — stay on English for this page view.
}

function getTranslation(key) {
  const table = translations[currentLang] || translations.en;
  return table[key] !== undefined ? table[key] : key;
}

function applyCurrentLanguage() {
  const t = translations[currentLang] || translations.en;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = t[el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const value = t[el.dataset.i18nHtml];
    if (value !== undefined) el.innerHTML = value;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const value = t[el.dataset.i18nPlaceholder];
    if (value !== undefined) el.placeholder = value;
  });
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  try {
    localStorage.setItem('lang', lang);
  } catch (err) {
    // Choice applies to this page view only.
  }
  document.documentElement.lang = lang;

  applyCurrentLanguage();

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.langBtn === lang);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.langBtn));
  });
  setLanguage(currentLang);
});

globalThis.getTranslation = getTranslation;
globalThis.reapplyCurrentLang = applyCurrentLanguage;
