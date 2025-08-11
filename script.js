document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const refInput = document.getElementById('reference').value.trim();
    const lang = document.getElementById('language').value;

    const url = parseReferenceToUrl(refInput, lang);

    if (url) {
        window.open(url, '_blank', 'noopener');
    } else {
        alert("Referência inválida ou formato não reconhecido.");
    }
});

function removerAcentos(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function parseReferenceToUrl(reference, lang) {
    // Map sem acentos nos nomes dos livros
    const bookMap = {
        "1 nefi": "bofm/1-ne",
        "2 nefi": "bofm/2-ne",
        "jaco": "bofm/jacob",
        "enos": "bofm/enos",
        "jarom": "bofm/jarom",
        "omni": "bofm/omni",
        "palavras de mormon": "bofm/w-of-m",
        "mosias": "bofm/mosiah",
        "alma": "bofm/alma",
        "helama": "bofm/hel",
        "3 nefi": "bofm/3-ne",
        "4 nefi": "bofm/4-ne",
        "mormon": "bofm/morm",
        "eter": "bofm/ether",
        "moroni": "bofm/moro",

        "doutrina e convenios": "dc-testament/dc",
        "d&c": "dc-testament/dc",

        "moises": "pgp/moses",
        "abraao": "pgp/abr",
        "jose smith mateus": "pgp/js-m",
        "jose smith historia": "pgp/js-h",
        "artigos de fe": "pgp/a-of-f",

        "mateus": "nt/matt",
        "marcos": "nt/mark",
        "lucas": "nt/luke",
        "joao": "nt/john",
        "atos": "nt/acts",
        "romanos": "nt/rom",
        "1 corintios": "nt/1-cor",
        "2 corintios": "nt/2-cor",
        "galatas": "nt/gal",
        "efesios": "nt/eph",
        "filipenses": "nt/philip",
        "colossenses": "nt/col",
        "1 tessalonicense": "nt/1-thes",
        "2 tessalonicense": "nt/2-thes",
        "1 timoteo": "nt/1-tim",
        "2 timoteo": "nt/2-tim",
        "tito": "nt/titus",
        "filemon": "nt/philem",
        "hebreus": "nt/heb",
        "tiago": "nt/james",
        "1 pedro": "nt/1-pet",
        "2 pedro": "nt/2-pet",
        "1 joao": "nt/1-jn",
        "2 joao": "nt/2-jn",
        "3 joao": "nt/3-jn",
        "judas": "nt/jude",
        "apocalipse": "nt/rev",

        "genesis": "ot/gen",
        "exodo": "ot/ex",
        "levitico": "ot/lev",
        "numeros": "ot/num",
        "deuteronomio": "ot/deut",
        "josue": "ot/josh",
        "juizes": "ot/judg",
        "rute": "ot/ruth",
        "1 samuel": "ot/1-sam",
        "2 samuel": "ot/2-sam",
        "1 reis": "ot/1-kgs",
        "2 reis": "ot/2-kgs",
        "1 cronicas": "ot/1-chr",
        "2 cronicas": "ot/2-chr",
        "esdras": "ot/ezra",
        "neemias": "ot/neh",
        "ester": "ot/esth",
        "jo": "ot/job",
        "salmos": "ot/ps",
        "proverbios": "ot/prov",
        "eclesiastes": "ot/eccl",
        "cantares": "ot/song",
        "isaias": "ot/isa",
        "jeremias": "ot/jer",
        "lamentacoes": "ot/lam",
        "ezequiel": "ot/ezek",
        "daniel": "ot/dan",
        "oseias": "ot/hosea",
        "joel": "ot/joel",
        "amos": "ot/amos",
        "obadias": "ot/obad",
        "jonas": "ot/jonah",
        "miqueias": "ot/micah",
        "naum": "ot/nahum",
        "habacuque": "ot/hab",
        "sofonias": "ot/zeph",
        "ageu": "ot/hag",
        "zacarias": "ot/zech",
        "malaquias": "ot/mal"
    };

    // Remove acentos para facilitar comparação
    const referenciaSemAcento = removerAcentos(reference.toLowerCase());

    // Regex que captura intervalo opcional no versículo (ex: 16-19)
    const regex = /^(\d?\s?[a-z\s\-]+)\s+(\d+):(\d+)(-(\d+))?$/i;
    const match = referenciaSemAcento.match(regex);
    if (!match) return null;

    let livro = match[1].trim();
    const capitulo = match[2];
    const versiculoInicio = match[3];
    const temIntervalo = !!match[4];
    const versiculoFim = match[5];

    if (!bookMap[livro]) return null;

    // Para intervalo, a URL oficial permite destacar vários versículos com #p16-p19
    let ancora = temIntervalo ? `p${versiculoInicio}-p${versiculoFim}` : `p${versiculoInicio}`;

    return `https://www.churchofjesuschrist.org/study/scriptures/${bookMap[livro]}/${capitulo}?lang=${lang}#${ancora}`;
}