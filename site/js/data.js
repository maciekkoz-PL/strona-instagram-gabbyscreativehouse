/* Products and occasions. PRICES ARE EXAMPLES (in pence) until Gabby sets them. [English, Polish] */
const KINDS = {
  cookie: ['Cookies', 'Ciasteczka'], cupcake: ['Cupcakes', 'Babeczki'], pop: ['On a stick', 'Na patyku'],
  gift: ['Gift boxes', 'Na prezent'], paint: ['Paint your own', 'Do malowania']
};
const OCCASIONS = [
  { id: 'birthday', n: ['Birthdays', 'Urodziny'], img: 'space', t: ['Rockets, dinosaurs, diggers. The name and the age go right in the middle.', 'Rakiety, dinozaury, koparki. Imię i wiek na samym środku.'] },
  { id: 'christmas', n: ['Christmas', 'Boże Narodzenie'], img: 'xmas', t: ['Gingerbread families, snowmen in woolly hats and a whole tree of cupcakes.', 'Piernikowe rodziny, bałwanki w czapkach i cała choinka z babeczek.'] },
  { id: 'school', n: ['Thank you, teacher', 'Dla nauczycieli'], img: 'teacher', t: ['A small thank-you with crayons on it, for the people who helped them grow.', 'Małe „dziękuję” z kredkami dla tych, którzy pomagali rosnąć.'] },
  { id: 'baby', n: ['New baby', 'Narodziny dziecka'], img: 'baby', t: ['A sleeping baby shaped by hand, on a cookie in the colour you choose.', 'Śpiący maluszek ulepiony ręcznie, na ciasteczku w wybranym kolorze.'] },
  { id: 'easter', n: ['Easter', 'Wielkanoc'], img: 'bunny', t: ['Bunnies with bouquets, chicks, lambs and eggs tied with a bow.', 'Zajączki z bukietami, kurczaki, baranki i jajka z kokardą.'] },
  { id: 'wedding', n: ['Weddings', 'Śluby'], img: 'wedding', t: ['Names and the date on every favour, each one wrapped and tied with ribbon.', 'Imiona i data na każdym upominku, osobno pakowanym i wiązanym wstążką.'] },
  { id: 'communion', n: ['First Communion', 'Pierwsza Komunia'], img: 'communion', t: ['In English or in Polish, with flowers and gold lettering.', 'Po polsku albo po angielsku, z kwiatami i złotym napisem.'] },
  { id: 'valentine', n: ['Valentine’s', 'Walentynki'], img: 'valentine', t: ['A bouquet you can eat, petal by petal.', 'Bukiet, który można zjeść płatek po płatku.'] },
  { id: 'mum', n: ['For Mum', 'Dla Mamy'], img: 'mumbox', t: ['A ribboned box, or one big cookie flower in brown paper.', 'Pudełko z kokardą albo jeden duży ciastkowy kwiat w papierze.'] }
];
const PRODUCTS = [
  { id: 'dino', k: 'cookie', o: ['birthday'], p: 350, min: 6, n: ['Baby dinosaurs', 'Małe dinozaury'], d: ['Green dinosaurs on scalloped orange cookies.', 'Zielone dinozaury na pomarańczowych ciasteczkach.'] },
  { id: 'space', k: 'cookie', o: ['birthday'], p: 350, min: 6, n: ['Outer space', 'Kosmos'], d: ['Astronauts, planets and rockets, with a name plaque.', 'Astronauci, planety i rakiety, z tabliczką na imię.'] },
  { id: 'cows', k: 'cupcake', o: ['birthday'], p: 450, min: 6, n: ['Highland cows', 'Szkockie krowy'], d: ['Shaggy buttercream coats and fondant horns.', 'Kudłata sierść z kremu i rogi z fondantu.'] },
  { id: 'dinopops', k: 'pop', o: ['birthday'], p: 400, min: 6, n: ['Dinosaur cakesicles', 'Dinozaury na patyku'], d: ['Little cakes on a stick, one dinosaur each.', 'Ciastka na patyku, każde ze swoim dinozaurem.'] },
  { id: 'woodland', k: 'cookie', o: ['birthday'], p: 350, min: 6, n: ['Woodland friends', 'Leśni przyjaciele'], d: ['Owl, fox, fawn, squirrel, rabbit and a very calm snail.', 'Sowa, lis, sarenka, wiewiórka, zając i bardzo spokojny ślimak.'] },
  { id: 'diggers', k: 'cookie', o: ['birthday'], p: 350, min: 6, n: ['Little diggers', 'Małe koparki'], d: ['Diggers, dumper trucks and traffic cones.', 'Koparki, wywrotki i pachołki drogowe.'] },
  { id: 'safari', k: 'cookie', o: ['birthday'], p: 350, min: 6, n: ['Safari party', 'Safari'], d: ['Elephant, giraffe, tiger and zebra in the leaves.', 'Słoń, żyrafa, tygrys i zebra wśród liści.'] },
  { id: 'paintset', k: 'paint', o: ['birthday', 'christmas'], p: 300, min: 6, n: ['Paint-your-own cookies', 'Ciasteczka do malowania'], d: ['Plain white cookies with a picture pressed in, ready to colour.', 'Białe ciasteczka z odciśniętym obrazkiem, gotowe do kolorowania.'] },
  { id: 'teacup', k: 'cupcake', o: ['school', 'mum', 'birthday'], p: 450, min: 6, n: ['Flower garden cupcakes', 'Kwiatowe babeczki'], d: ['Roses, tulips and dahlias piped in buttercream.', 'Róże, tulipany i dalie wyciskane z kremu.'] },
  { id: 'xmas', k: 'cookie', o: ['christmas'], p: 350, min: 6, n: ['Christmas cookies', 'Świąteczne ciasteczka'], d: ['Santa, snowman, gnome, tree and a gingerbread house.', 'Mikołaj, bałwanek, skrzat, choinka i domek z piernika.'] },
  { id: 'ginger', k: 'cookie', o: ['christmas'], p: 350, min: 4, n: ['Gingerbread family', 'Piernikowa rodzina'], d: ['Big, small, with a bow or with a bow tie.', 'Duże, małe, z kokardką albo z muszką.'] },
  { id: 'xmascup', k: 'cupcake', o: ['christmas'], p: 450, min: 6, n: ['Winter cupcakes', 'Zimowe babeczki'], d: ['Santa, reindeer, elf and two chilly snowmen.', 'Mikołaj, renifer, elf i dwa zmarznięte bałwanki.'] },
  { id: 'teacher', k: 'cookie', o: ['school'], p: 300, min: 4, n: ['Thank you, teacher', 'Dla nauczyciela'], d: ['“Thank you for helping me grow”, with crayons.', '„Dziękuję, że pomagasz mi rosnąć”, z kredkami.'] },
  { id: 'bunny', k: 'cookie', o: ['easter'], p: 420, min: 4, n: ['Bunny with a bouquet', 'Zajączek z bukietem'], d: ['A large egg-shaped cookie with a 3D bunny.', 'Duże ciastko w kształcie jajka z zajączkiem 3D.'] },
  { id: 'easter', k: 'cupcake', o: ['easter'], p: 450, min: 6, n: ['Easter garden box', 'Wielkanocny ogródek'], d: ['Bunnies with carrots between spring flowers.', 'Zajączki z marchewkami wśród wiosennych kwiatów.'] },
  { id: 'baby', k: 'cookie', o: ['baby'], p: 480, min: 6, n: ['Sleeping baby', 'Śpiący maluszek'], d: ['A hand-shaped baby on a pink, blue or white cookie.', 'Ręcznie lepiony maluszek na różowym, niebieskim lub białym ciastku.'] },
  { id: 'wedding', k: 'cookie', o: ['wedding'], p: 280, min: 20, n: ['Wedding favours', 'Upominki ślubne'], d: ['Your names and date, individually wrapped.', 'Wasze imiona i data, każde osobno zapakowane.'] },
  { id: 'gold', k: 'cookie', o: ['wedding', 'birthday', 'mum'], p: 380, min: 6, n: ['Golden flowers', 'Złote kwiaty'], d: ['Pressed flowers painted in gold on deep violet.', 'Odciśnięte kwiaty malowane na złoto, na fiolecie.'] },
  { id: 'communion', k: 'cookie', o: ['communion'], p: 420, min: 10, n: ['First Communion', 'Pierwsza Komunia Święta'], d: ['Flower garland, gold lettering, wrapped with a bow.', 'Girlanda z kwiatów, złoty napis, pakowane z kokardką.'] },
  { id: 'valentine', k: 'gift', o: ['valentine', 'mum'], p: 3600, min: 1, n: ['Cupcake bouquet', 'Bukiet z babeczek'], d: ['Seven flower cupcakes wrapped like a florist would.', 'Siedem kwiatowych babeczek zapakowanych jak w kwiaciarni.'] },
  { id: 'mumbox', k: 'gift', o: ['mum'], p: 1800, min: 1, n: ['Box for Mum', 'Pudełko dla Mamy'], d: ['Five cookies in a window box with a satin ribbon.', 'Pięć ciasteczek w pudełku z okienkiem i satynową wstążką.'] },
  { id: 'mumpop', k: 'pop', o: ['mum', 'school'], p: 650, min: 1, n: ['Cookie flower', 'Ciastkowy kwiat'], d: ['One big cookie on a stem, wrapped in brown paper.', 'Jedno duże ciastko na łodydze, owinięte papierem.'] }
];
const CUSTOM_PRICE = 450;
const PILE = ['dino', 'bunny', 'ginger', 'snowman', 'gold', 'owl', 'rocket', 'teacher', 'pumpkin', 'blooms', 'santa', 'elephant', 'cone', 'deer', 'pinkhat', 'heart', 'tree', 'bdayboy', 'ginger2', 'snowy', 'yellow', 'house', 'autumn'];
