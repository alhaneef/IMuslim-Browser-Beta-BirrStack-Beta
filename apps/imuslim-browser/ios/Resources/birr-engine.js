/* BismiLLAH Ar-Rahman Ar-Roheem. BirrBrowserEngine native bundle — no WebView, host-transport injected. */
var BirrEngine = (function () { var exports = {}; var module = { exports: exports };
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toCommonJS = (from) => {
  var entry = (__moduleCache ??= new WeakMap).get(from), desc;
  if (entry)
    return entry;
  entry = __defProp({}, "__esModule", { value: true });
  if (from && typeof from === "object" || typeof from === "function") {
    for (var key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(entry, key))
        __defProp(entry, key, {
          get: __accessProp.bind(from, key),
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
        });
  }
  __moduleCache.set(from, entry);
  return entry;
};
var __moduleCache;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// src/native.ts
var exports_native = {};
__export(exports_native, {
  utf8Encode: () => utf8Encode,
  utf8Decode: () => utf8Decode,
  ummAlQuraGregorianRange: () => ummAlQuraGregorianRange,
  uaSheet: () => uaSheet,
  triggerEvent: () => triggerEvent,
  tokenizeScript: () => tokenize,
  tokenizeHtml: () => tokenizeHtml,
  toHijri: () => toHijri,
  titleOf: () => titleOf,
  textContentOf: () => textContentOf,
  sniffMime: () => sniffMime,
  shapeLogicalRun: () => shapeLogicalRun,
  shapeArabic: () => shapeArabic,
  setTitle: () => setTitle,
  setTextContent: () => setTextContent,
  setInnerHtml: () => setInnerHtml,
  setAttribute: () => setAttribute,
  serializeUrl: () => serializeUrl,
  serializeFragment: () => serializeFragment,
  serializeDocument: () => serializeDocument,
  resolveBidiLevels: () => resolveBidiLevels,
  removeEventListener: () => removeEventListener,
  removeAttribute: () => removeAttribute,
  querySelectorAll: () => querySelectorAll,
  querySelector: () => querySelector,
  qiblaBearingMagnetic: () => qiblaBearingMagnetic,
  qiblaBearing: () => qiblaBearing,
  parseUrl: () => parseUrl,
  parseStylesheet: () => parseStylesheet,
  parseSelectorList: () => parseSelectorList,
  parseScript: () => parse,
  parseLength: () => parseLength,
  parseDeclarations: () => parseDeclarations,
  parseCss: () => parseCss,
  parseColor: () => parseColor,
  parseCacheControl: () => parseCacheControl,
  parentElementOf: () => parentElementOf,
  newAbortController: () => newAbortController,
  matchSelectorList: () => matchSelectorList,
  matchSelector: () => matchSelector,
  layoutDocument: () => layoutDocument,
  jdnToGregorian: () => jdnToGregorian,
  isUmmAlQuraSupported: () => isUmmAlQuraSupported,
  innerHtmlOf: () => innerHtmlOf,
  initialStyle: () => initialStyle,
  initialStateFromSuiteName: () => initialStateFromSuiteName,
  inheritFrom: () => inheritFrom,
  hijriMonthLength: () => hijriMonthLength,
  headOf: () => headOf,
  hasAttribute: () => hasAttribute,
  gregorianToJdn: () => gregorianToJdn,
  getElementsByTagName: () => getElementsByTagName,
  getElementsByClassName: () => getElementsByClassName,
  getElementById: () => getElementById,
  getAttribute: () => getAttribute,
  fromHijri: () => fromHijri,
  elementChildren: () => elementChildren,
  documentElementOf: () => documentElementOf,
  dispatchEvent: () => dispatchEvent,
  createText: () => createText,
  createFragment: () => createFragment,
  createElement: () => createElement,
  createDocument: () => createDocument,
  computeWithIqamah: () => computeWithIqamah,
  computeSalahTimes: () => computeSalahTimes,
  computeElementStyle: () => computeElementStyle,
  classList: () => classList,
  bodyOf: () => bodyOf,
  bfetch: () => fetchDocument,
  addEventListener: () => addEventListener,
  VirtualClock: () => VirtualClock,
  UrlParseError: () => UrlParseError,
  UA_SHEET_CSS: () => UA_SHEET_CSS,
  TreeBuilder: () => TreeBuilder,
  Tokenizer: () => Tokenizer,
  StorageNamespace: () => StorageNamespace,
  StorageArea: () => StorageArea,
  ScriptRuntime: () => ScriptRuntime,
  ParseSyntaxError: () => ParseSyntaxError,
  LexSyntaxError: () => LexSyntaxError,
  Interpreter: () => Interpreter,
  HttpError: () => HttpError,
  EventLoop: () => EventLoop,
  ENGINE_VERSION: () => ENGINE_VERSION,
  ENGINE_NAME: () => ENGINE_NAME,
  DomEvent: () => DomEvent,
  DocumentCache: () => DocumentCache,
  BScriptInterpreter: () => Interpreter,
  BNode: () => BNode,
  BC: () => BC
});
module.exports = __toCommonJS(exports_native);

// src/html/named-refs.gen.ts
var FULL_REFS = { Aacute: [193], aacute: [225], Abreve: [258], abreve: [259], ac: [8766], acd: [8767], acE: [8766, 819], Acirc: [194], acirc: [226], acute: [180], Acy: [1040], acy: [1072], AElig: [198], aelig: [230], af: [8289], Afr: [120068], afr: [120094], Agrave: [192], agrave: [224], alefsym: [8501], aleph: [8501], Alpha: [913], alpha: [945], Amacr: [256], amacr: [257], amalg: [10815], AMP: [38], amp: [38], And: [10835], and: [8743], andand: [10837], andd: [10844], andslope: [10840], andv: [10842], ang: [8736], ange: [10660], angle: [8736], angmsd: [8737], angmsdaa: [10664], angmsdab: [10665], angmsdac: [10666], angmsdad: [10667], angmsdae: [10668], angmsdaf: [10669], angmsdag: [10670], angmsdah: [10671], angrt: [8735], angrtvb: [8894], angrtvbd: [10653], angsph: [8738], angst: [197], angzarr: [9084], Aogon: [260], aogon: [261], Aopf: [120120], aopf: [120146], ap: [8776], apacir: [10863], apE: [10864], ape: [8778], apid: [8779], apos: [39], ApplyFunction: [8289], approx: [8776], approxeq: [8778], Aring: [197], aring: [229], Ascr: [119964], ascr: [119990], Assign: [8788], ast: [42], asymp: [8776], asympeq: [8781], Atilde: [195], atilde: [227], Auml: [196], auml: [228], awconint: [8755], awint: [10769], backcong: [8780], backepsilon: [1014], backprime: [8245], backsim: [8765], backsimeq: [8909], Backslash: [8726], Barv: [10983], barvee: [8893], Barwed: [8966], barwed: [8965], barwedge: [8965], bbrk: [9141], bbrktbrk: [9142], bcong: [8780], Bcy: [1041], bcy: [1073], bdquo: [8222], becaus: [8757], Because: [8757], because: [8757], bemptyv: [10672], bepsi: [1014], bernou: [8492], Bernoullis: [8492], Beta: [914], beta: [946], beth: [8502], between: [8812], Bfr: [120069], bfr: [120095], bigcap: [8898], bigcirc: [9711], bigcup: [8899], bigodot: [10752], bigoplus: [10753], bigotimes: [10754], bigsqcup: [10758], bigstar: [9733], bigtriangledown: [9661], bigtriangleup: [9651], biguplus: [10756], bigvee: [8897], bigwedge: [8896], bkarow: [10509], blacklozenge: [10731], blacksquare: [9642], blacktriangle: [9652], blacktriangledown: [9662], blacktriangleleft: [9666], blacktriangleright: [9656], blank: [9251], blk12: [9618], blk14: [9617], blk34: [9619], block: [9608], bne: [61, 8421], bnequiv: [8801, 8421], bNot: [10989], bnot: [8976], Bopf: [120121], bopf: [120147], bot: [8869], bottom: [8869], bowtie: [8904], boxbox: [10697], boxDL: [9559], boxDl: [9558], boxdL: [9557], boxdl: [9488], boxDR: [9556], boxDr: [9555], boxdR: [9554], boxdr: [9484], boxH: [9552], boxh: [9472], boxHD: [9574], boxHd: [9572], boxhD: [9573], boxhd: [9516], boxHU: [9577], boxHu: [9575], boxhU: [9576], boxhu: [9524], boxminus: [8863], boxplus: [8862], boxtimes: [8864], boxUL: [9565], boxUl: [9564], boxuL: [9563], boxul: [9496], boxUR: [9562], boxUr: [9561], boxuR: [9560], boxur: [9492], boxV: [9553], boxv: [9474], boxVH: [9580], boxVh: [9579], boxvH: [9578], boxvh: [9532], boxVL: [9571], boxVl: [9570], boxvL: [9569], boxvl: [9508], boxVR: [9568], boxVr: [9567], boxvR: [9566], boxvr: [9500], bprime: [8245], Breve: [728], breve: [728], brvbar: [166], Bscr: [8492], bscr: [119991], bsemi: [8271], bsim: [8765], bsime: [8909], bsol: [92], bsolb: [10693], bsolhsub: [10184], bull: [8226], bullet: [8226], bump: [8782], bumpE: [10926], bumpe: [8783], Bumpeq: [8782], bumpeq: [8783], Cacute: [262], cacute: [263], Cap: [8914], cap: [8745], capand: [10820], capbrcup: [10825], capcap: [10827], capcup: [10823], capdot: [10816], CapitalDifferentialD: [8517], caps: [8745, 65024], caret: [8257], caron: [711], Cayleys: [8493], ccaps: [10829], Ccaron: [268], ccaron: [269], Ccedil: [199], ccedil: [231], Ccirc: [264], ccirc: [265], Cconint: [8752], ccups: [10828], ccupssm: [10832], Cdot: [266], cdot: [267], cedil: [184], Cedilla: [184], cemptyv: [10674], cent: [162], CenterDot: [183], centerdot: [183], Cfr: [8493], cfr: [120096], CHcy: [1063], chcy: [1095], check: [10003], checkmark: [10003], Chi: [935], chi: [967], cir: [9675], circ: [710], circeq: [8791], circlearrowleft: [8634], circlearrowright: [8635], circledast: [8859], circledcirc: [8858], circleddash: [8861], CircleDot: [8857], circledR: [174], circledS: [9416], CircleMinus: [8854], CirclePlus: [8853], CircleTimes: [8855], cirE: [10691], cire: [8791], cirfnint: [10768], cirmid: [10991], cirscir: [10690], ClockwiseContourIntegral: [8754], CloseCurlyDoubleQuote: [8221], CloseCurlyQuote: [8217], clubs: [9827], clubsuit: [9827], Colon: [8759], colon: [58], Colone: [10868], colone: [8788], coloneq: [8788], comma: [44], commat: [64], comp: [8705], compfn: [8728], complement: [8705], complexes: [8450], cong: [8773], congdot: [10861], Congruent: [8801], Conint: [8751], conint: [8750], ContourIntegral: [8750], Copf: [8450], copf: [120148], coprod: [8720], Coproduct: [8720], COPY: [169], copy: [169], copysr: [8471], CounterClockwiseContourIntegral: [8755], crarr: [8629], Cross: [10799], cross: [10007], Cscr: [119966], cscr: [119992], csub: [10959], csube: [10961], csup: [10960], csupe: [10962], ctdot: [8943], cudarrl: [10552], cudarrr: [10549], cuepr: [8926], cuesc: [8927], cularr: [8630], cularrp: [10557], Cup: [8915], cup: [8746], cupbrcap: [10824], CupCap: [8781], cupcap: [10822], cupcup: [10826], cupdot: [8845], cupor: [10821], cups: [8746, 65024], curarr: [8631], curarrm: [10556], curlyeqprec: [8926], curlyeqsucc: [8927], curlyvee: [8910], curlywedge: [8911], curren: [164], curvearrowleft: [8630], curvearrowright: [8631], cuvee: [8910], cuwed: [8911], cwconint: [8754], cwint: [8753], cylcty: [9005], Dagger: [8225], dagger: [8224], daleth: [8504], Darr: [8609], dArr: [8659], darr: [8595], dash: [8208], Dashv: [10980], dashv: [8867], dbkarow: [10511], dblac: [733], Dcaron: [270], dcaron: [271], Dcy: [1044], dcy: [1076], DD: [8517], dd: [8518], ddagger: [8225], ddarr: [8650], DDotrahd: [10513], ddotseq: [10871], deg: [176], Del: [8711], Delta: [916], delta: [948], demptyv: [10673], dfisht: [10623], Dfr: [120071], dfr: [120097], dHar: [10597], dharl: [8643], dharr: [8642], DiacriticalAcute: [180], DiacriticalDot: [729], DiacriticalDoubleAcute: [733], DiacriticalGrave: [96], DiacriticalTilde: [732], diam: [8900], Diamond: [8900], diamond: [8900], diamondsuit: [9830], diams: [9830], die: [168], DifferentialD: [8518], digamma: [989], disin: [8946], div: [247], divide: [247], divideontimes: [8903], divonx: [8903], DJcy: [1026], djcy: [1106], dlcorn: [8990], dlcrop: [8973], dollar: [36], Dopf: [120123], dopf: [120149], Dot: [168], dot: [729], DotDot: [8412], doteq: [8784], doteqdot: [8785], DotEqual: [8784], dotminus: [8760], dotplus: [8724], dotsquare: [8865], doublebarwedge: [8966], DoubleContourIntegral: [8751], DoubleDot: [168], DoubleDownArrow: [8659], DoubleLeftArrow: [8656], DoubleLeftRightArrow: [8660], DoubleLeftTee: [10980], DoubleLongLeftArrow: [10232], DoubleLongLeftRightArrow: [10234], DoubleLongRightArrow: [10233], DoubleRightArrow: [8658], DoubleRightTee: [8872], DoubleUpArrow: [8657], DoubleUpDownArrow: [8661], DoubleVerticalBar: [8741], DownArrow: [8595], Downarrow: [8659], downarrow: [8595], DownArrowBar: [10515], DownArrowUpArrow: [8693], DownBreve: [785], downdownarrows: [8650], downharpoonleft: [8643], downharpoonright: [8642], DownLeftRightVector: [10576], DownLeftTeeVector: [10590], DownLeftVector: [8637], DownLeftVectorBar: [10582], DownRightTeeVector: [10591], DownRightVector: [8641], DownRightVectorBar: [10583], DownTee: [8868], DownTeeArrow: [8615], drbkarow: [10512], drcorn: [8991], drcrop: [8972], Dscr: [119967], dscr: [119993], DScy: [1029], dscy: [1109], dsol: [10742], Dstrok: [272], dstrok: [273], dtdot: [8945], dtri: [9663], dtrif: [9662], duarr: [8693], duhar: [10607], dwangle: [10662], DZcy: [1039], dzcy: [1119], dzigrarr: [10239], Eacute: [201], eacute: [233], easter: [10862], Ecaron: [282], ecaron: [283], ecir: [8790], Ecirc: [202], ecirc: [234], ecolon: [8789], Ecy: [1069], ecy: [1101], eDDot: [10871], Edot: [278], eDot: [8785], edot: [279], ee: [8519], efDot: [8786], Efr: [120072], efr: [120098], eg: [10906], Egrave: [200], egrave: [232], egs: [10902], egsdot: [10904], el: [10905], Element: [8712], elinters: [9191], ell: [8467], els: [10901], elsdot: [10903], Emacr: [274], emacr: [275], empty: [8709], emptyset: [8709], EmptySmallSquare: [9723], emptyv: [8709], EmptyVerySmallSquare: [9643], emsp13: [8196], emsp14: [8197], emsp: [8195], ENG: [330], eng: [331], ensp: [8194], Eogon: [280], eogon: [281], Eopf: [120124], eopf: [120150], epar: [8917], eparsl: [10723], eplus: [10865], epsi: [949], Epsilon: [917], epsilon: [949], epsiv: [1013], eqcirc: [8790], eqcolon: [8789], eqsim: [8770], eqslantgtr: [10902], eqslantless: [10901], Equal: [10869], equals: [61], EqualTilde: [8770], equest: [8799], Equilibrium: [8652], equiv: [8801], equivDD: [10872], eqvparsl: [10725], erarr: [10609], erDot: [8787], Escr: [8496], escr: [8495], esdot: [8784], Esim: [10867], esim: [8770], Eta: [919], eta: [951], ETH: [208], eth: [240], Euml: [203], euml: [235], euro: [8364], excl: [33], exist: [8707], Exists: [8707], expectation: [8496], ExponentialE: [8519], exponentiale: [8519], fallingdotseq: [8786], Fcy: [1060], fcy: [1092], female: [9792], ffilig: [64259], fflig: [64256], ffllig: [64260], Ffr: [120073], ffr: [120099], filig: [64257], FilledSmallSquare: [9724], FilledVerySmallSquare: [9642], fjlig: [102, 106], flat: [9837], fllig: [64258], fltns: [9649], fnof: [402], Fopf: [120125], fopf: [120151], ForAll: [8704], forall: [8704], fork: [8916], forkv: [10969], Fouriertrf: [8497], fpartint: [10765], frac12: [189], frac13: [8531], frac14: [188], frac15: [8533], frac16: [8537], frac18: [8539], frac23: [8532], frac25: [8534], frac34: [190], frac35: [8535], frac38: [8540], frac45: [8536], frac56: [8538], frac58: [8541], frac78: [8542], frasl: [8260], frown: [8994], Fscr: [8497], fscr: [119995], gacute: [501], Gamma: [915], gamma: [947], Gammad: [988], gammad: [989], gap: [10886], Gbreve: [286], gbreve: [287], Gcedil: [290], Gcirc: [284], gcirc: [285], Gcy: [1043], gcy: [1075], Gdot: [288], gdot: [289], gE: [8807], ge: [8805], gEl: [10892], gel: [8923], geq: [8805], geqq: [8807], geqslant: [10878], ges: [10878], gescc: [10921], gesdot: [10880], gesdoto: [10882], gesdotol: [10884], gesl: [8923, 65024], gesles: [10900], Gfr: [120074], gfr: [120100], Gg: [8921], gg: [8811], ggg: [8921], gimel: [8503], GJcy: [1027], gjcy: [1107], gl: [8823], gla: [10917], glE: [10898], glj: [10916], gnap: [10890], gnapprox: [10890], gnE: [8809], gne: [10888], gneq: [10888], gneqq: [8809], gnsim: [8935], Gopf: [120126], gopf: [120152], grave: [96], GreaterEqual: [8805], GreaterEqualLess: [8923], GreaterFullEqual: [8807], GreaterGreater: [10914], GreaterLess: [8823], GreaterSlantEqual: [10878], GreaterTilde: [8819], Gscr: [119970], gscr: [8458], gsim: [8819], gsime: [10894], gsiml: [10896], GT: [62], Gt: [8811], gt: [62], gtcc: [10919], gtcir: [10874], gtdot: [8919], gtlPar: [10645], gtquest: [10876], gtrapprox: [10886], gtrarr: [10616], gtrdot: [8919], gtreqless: [8923], gtreqqless: [10892], gtrless: [8823], gtrsim: [8819], gvertneqq: [8809, 65024], gvnE: [8809, 65024], Hacek: [711], hairsp: [8202], half: [189], hamilt: [8459], HARDcy: [1066], hardcy: [1098], hArr: [8660], harr: [8596], harrcir: [10568], harrw: [8621], Hat: [94], hbar: [8463], Hcirc: [292], hcirc: [293], hearts: [9829], heartsuit: [9829], hellip: [8230], hercon: [8889], Hfr: [8460], hfr: [120101], HilbertSpace: [8459], hksearow: [10533], hkswarow: [10534], hoarr: [8703], homtht: [8763], hookleftarrow: [8617], hookrightarrow: [8618], Hopf: [8461], hopf: [120153], horbar: [8213], HorizontalLine: [9472], Hscr: [8459], hscr: [119997], hslash: [8463], Hstrok: [294], hstrok: [295], HumpDownHump: [8782], HumpEqual: [8783], hybull: [8259], hyphen: [8208], Iacute: [205], iacute: [237], ic: [8291], Icirc: [206], icirc: [238], Icy: [1048], icy: [1080], Idot: [304], IEcy: [1045], iecy: [1077], iexcl: [161], iff: [8660], Ifr: [8465], ifr: [120102], Igrave: [204], igrave: [236], ii: [8520], iiiint: [10764], iiint: [8749], iinfin: [10716], iiota: [8489], IJlig: [306], ijlig: [307], Im: [8465], Imacr: [298], imacr: [299], image: [8465], ImaginaryI: [8520], imagline: [8464], imagpart: [8465], imath: [305], imof: [8887], imped: [437], Implies: [8658], in: [8712], incare: [8453], infin: [8734], infintie: [10717], inodot: [305], Int: [8748], int: [8747], intcal: [8890], integers: [8484], Integral: [8747], intercal: [8890], Intersection: [8898], intlarhk: [10775], intprod: [10812], InvisibleComma: [8291], InvisibleTimes: [8290], IOcy: [1025], iocy: [1105], Iogon: [302], iogon: [303], Iopf: [120128], iopf: [120154], Iota: [921], iota: [953], iprod: [10812], iquest: [191], Iscr: [8464], iscr: [119998], isin: [8712], isindot: [8949], isinE: [8953], isins: [8948], isinsv: [8947], isinv: [8712], it: [8290], Itilde: [296], itilde: [297], Iukcy: [1030], iukcy: [1110], Iuml: [207], iuml: [239], Jcirc: [308], jcirc: [309], Jcy: [1049], jcy: [1081], Jfr: [120077], jfr: [120103], jmath: [567], Jopf: [120129], jopf: [120155], Jscr: [119973], jscr: [119999], Jsercy: [1032], jsercy: [1112], Jukcy: [1028], jukcy: [1108], Kappa: [922], kappa: [954], kappav: [1008], Kcedil: [310], kcedil: [311], Kcy: [1050], kcy: [1082], Kfr: [120078], kfr: [120104], kgreen: [312], KHcy: [1061], khcy: [1093], KJcy: [1036], kjcy: [1116], Kopf: [120130], kopf: [120156], Kscr: [119974], kscr: [120000], lAarr: [8666], Lacute: [313], lacute: [314], laemptyv: [10676], lagran: [8466], Lambda: [923], lambda: [955], Lang: [10218], lang: [10216], langd: [10641], langle: [10216], lap: [10885], Laplacetrf: [8466], laquo: [171], Larr: [8606], lArr: [8656], larr: [8592], larrb: [8676], larrbfs: [10527], larrfs: [10525], larrhk: [8617], larrlp: [8619], larrpl: [10553], larrsim: [10611], larrtl: [8610], lat: [10923], lAtail: [10523], latail: [10521], late: [10925], lates: [10925, 65024], lBarr: [10510], lbarr: [10508], lbbrk: [10098], lbrace: [123], lbrack: [91], lbrke: [10635], lbrksld: [10639], lbrkslu: [10637], Lcaron: [317], lcaron: [318], Lcedil: [315], lcedil: [316], lceil: [8968], lcub: [123], Lcy: [1051], lcy: [1083], ldca: [10550], ldquo: [8220], ldquor: [8222], ldrdhar: [10599], ldrushar: [10571], ldsh: [8626], lE: [8806], le: [8804], LeftAngleBracket: [10216], LeftArrow: [8592], Leftarrow: [8656], leftarrow: [8592], LeftArrowBar: [8676], LeftArrowRightArrow: [8646], leftarrowtail: [8610], LeftCeiling: [8968], LeftDoubleBracket: [10214], LeftDownTeeVector: [10593], LeftDownVector: [8643], LeftDownVectorBar: [10585], LeftFloor: [8970], leftharpoondown: [8637], leftharpoonup: [8636], leftleftarrows: [8647], LeftRightArrow: [8596], Leftrightarrow: [8660], leftrightarrow: [8596], leftrightarrows: [8646], leftrightharpoons: [8651], leftrightsquigarrow: [8621], LeftRightVector: [10574], LeftTee: [8867], LeftTeeArrow: [8612], LeftTeeVector: [10586], leftthreetimes: [8907], LeftTriangle: [8882], LeftTriangleBar: [10703], LeftTriangleEqual: [8884], LeftUpDownVector: [10577], LeftUpTeeVector: [10592], LeftUpVector: [8639], LeftUpVectorBar: [10584], LeftVector: [8636], LeftVectorBar: [10578], lEg: [10891], leg: [8922], leq: [8804], leqq: [8806], leqslant: [10877], les: [10877], lescc: [10920], lesdot: [10879], lesdoto: [10881], lesdotor: [10883], lesg: [8922, 65024], lesges: [10899], lessapprox: [10885], lessdot: [8918], lesseqgtr: [8922], lesseqqgtr: [10891], LessEqualGreater: [8922], LessFullEqual: [8806], LessGreater: [8822], lessgtr: [8822], LessLess: [10913], lesssim: [8818], LessSlantEqual: [10877], LessTilde: [8818], lfisht: [10620], lfloor: [8970], Lfr: [120079], lfr: [120105], lg: [8822], lgE: [10897], lHar: [10594], lhard: [8637], lharu: [8636], lharul: [10602], lhblk: [9604], LJcy: [1033], ljcy: [1113], Ll: [8920], ll: [8810], llarr: [8647], llcorner: [8990], Lleftarrow: [8666], llhard: [10603], lltri: [9722], Lmidot: [319], lmidot: [320], lmoust: [9136], lmoustache: [9136], lnap: [10889], lnapprox: [10889], lnE: [8808], lne: [10887], lneq: [10887], lneqq: [8808], lnsim: [8934], loang: [10220], loarr: [8701], lobrk: [10214], LongLeftArrow: [10229], Longleftarrow: [10232], longleftarrow: [10229], LongLeftRightArrow: [10231], Longleftrightarrow: [10234], longleftrightarrow: [10231], longmapsto: [10236], LongRightArrow: [10230], Longrightarrow: [10233], longrightarrow: [10230], looparrowleft: [8619], looparrowright: [8620], lopar: [10629], Lopf: [120131], lopf: [120157], loplus: [10797], lotimes: [10804], lowast: [8727], lowbar: [95], LowerLeftArrow: [8601], LowerRightArrow: [8600], loz: [9674], lozenge: [9674], lozf: [10731], lpar: [40], lparlt: [10643], lrarr: [8646], lrcorner: [8991], lrhar: [8651], lrhard: [10605], lrm: [8206], lrtri: [8895], lsaquo: [8249], Lscr: [8466], lscr: [120001], Lsh: [8624], lsh: [8624], lsim: [8818], lsime: [10893], lsimg: [10895], lsqb: [91], lsquo: [8216], lsquor: [8218], Lstrok: [321], lstrok: [322], LT: [60], Lt: [8810], lt: [60], ltcc: [10918], ltcir: [10873], ltdot: [8918], lthree: [8907], ltimes: [8905], ltlarr: [10614], ltquest: [10875], ltri: [9667], ltrie: [8884], ltrif: [9666], ltrPar: [10646], lurdshar: [10570], luruhar: [10598], lvertneqq: [8808, 65024], lvnE: [8808, 65024], macr: [175], male: [9794], malt: [10016], maltese: [10016], Map: [10501], map: [8614], mapsto: [8614], mapstodown: [8615], mapstoleft: [8612], mapstoup: [8613], marker: [9646], mcomma: [10793], Mcy: [1052], mcy: [1084], mdash: [8212], mDDot: [8762], measuredangle: [8737], MediumSpace: [8287], Mellintrf: [8499], Mfr: [120080], mfr: [120106], mho: [8487], micro: [181], mid: [8739], midast: [42], midcir: [10992], middot: [183], minus: [8722], minusb: [8863], minusd: [8760], minusdu: [10794], MinusPlus: [8723], mlcp: [10971], mldr: [8230], mnplus: [8723], models: [8871], Mopf: [120132], mopf: [120158], mp: [8723], Mscr: [8499], mscr: [120002], mstpos: [8766], Mu: [924], mu: [956], multimap: [8888], mumap: [8888], nabla: [8711], Nacute: [323], nacute: [324], nang: [8736, 8402], nap: [8777], napE: [10864, 824], napid: [8779, 824], napos: [329], napprox: [8777], natur: [9838], natural: [9838], naturals: [8469], nbsp: [160], nbump: [8782, 824], nbumpe: [8783, 824], ncap: [10819], Ncaron: [327], ncaron: [328], Ncedil: [325], ncedil: [326], ncong: [8775], ncongdot: [10861, 824], ncup: [10818], Ncy: [1053], ncy: [1085], ndash: [8211], ne: [8800], nearhk: [10532], neArr: [8663], nearr: [8599], nearrow: [8599], nedot: [8784, 824], NegativeMediumSpace: [8203], NegativeThickSpace: [8203], NegativeThinSpace: [8203], NegativeVeryThinSpace: [8203], nequiv: [8802], nesear: [10536], nesim: [8770, 824], NestedGreaterGreater: [8811], NestedLessLess: [8810], NewLine: [10], nexist: [8708], nexists: [8708], Nfr: [120081], nfr: [120107], ngE: [8807, 824], nge: [8817], ngeq: [8817], ngeqq: [8807, 824], ngeqslant: [10878, 824], nges: [10878, 824], nGg: [8921, 824], ngsim: [8821], nGt: [8811, 8402], ngt: [8815], ngtr: [8815], nGtv: [8811, 824], nhArr: [8654], nharr: [8622], nhpar: [10994], ni: [8715], nis: [8956], nisd: [8954], niv: [8715], NJcy: [1034], njcy: [1114], nlArr: [8653], nlarr: [8602], nldr: [8229], nlE: [8806, 824], nle: [8816], nLeftarrow: [8653], nleftarrow: [8602], nLeftrightarrow: [8654], nleftrightarrow: [8622], nleq: [8816], nleqq: [8806, 824], nleqslant: [10877, 824], nles: [10877, 824], nless: [8814], nLl: [8920, 824], nlsim: [8820], nLt: [8810, 8402], nlt: [8814], nltri: [8938], nltrie: [8940], nLtv: [8810, 824], nmid: [8740], NoBreak: [8288], NonBreakingSpace: [160], Nopf: [8469], nopf: [120159], Not: [10988], not: [172], NotCongruent: [8802], NotCupCap: [8813], NotDoubleVerticalBar: [8742], NotElement: [8713], NotEqual: [8800], NotEqualTilde: [8770, 824], NotExists: [8708], NotGreater: [8815], NotGreaterEqual: [8817], NotGreaterFullEqual: [8807, 824], NotGreaterGreater: [8811, 824], NotGreaterLess: [8825], NotGreaterSlantEqual: [10878, 824], NotGreaterTilde: [8821], NotHumpDownHump: [8782, 824], NotHumpEqual: [8783, 824], notin: [8713], notindot: [8949, 824], notinE: [8953, 824], notinva: [8713], notinvb: [8951], notinvc: [8950], NotLeftTriangle: [8938], NotLeftTriangleBar: [10703, 824], NotLeftTriangleEqual: [8940], NotLess: [8814], NotLessEqual: [8816], NotLessGreater: [8824], NotLessLess: [8810, 824], NotLessSlantEqual: [10877, 824], NotLessTilde: [8820], NotNestedGreaterGreater: [10914, 824], NotNestedLessLess: [10913, 824], notni: [8716], notniva: [8716], notnivb: [8958], notnivc: [8957], NotPrecedes: [8832], NotPrecedesEqual: [10927, 824], NotPrecedesSlantEqual: [8928], NotReverseElement: [8716], NotRightTriangle: [8939], NotRightTriangleBar: [10704, 824], NotRightTriangleEqual: [8941], NotSquareSubset: [8847, 824], NotSquareSubsetEqual: [8930], NotSquareSuperset: [8848, 824], NotSquareSupersetEqual: [8931], NotSubset: [8834, 8402], NotSubsetEqual: [8840], NotSucceeds: [8833], NotSucceedsEqual: [10928, 824], NotSucceedsSlantEqual: [8929], NotSucceedsTilde: [8831, 824], NotSuperset: [8835, 8402], NotSupersetEqual: [8841], NotTilde: [8769], NotTildeEqual: [8772], NotTildeFullEqual: [8775], NotTildeTilde: [8777], NotVerticalBar: [8740], npar: [8742], nparallel: [8742], nparsl: [11005, 8421], npart: [8706, 824], npolint: [10772], npr: [8832], nprcue: [8928], npre: [10927, 824], nprec: [8832], npreceq: [10927, 824], nrArr: [8655], nrarr: [8603], nrarrc: [10547, 824], nrarrw: [8605, 824], nRightarrow: [8655], nrightarrow: [8603], nrtri: [8939], nrtrie: [8941], nsc: [8833], nsccue: [8929], nsce: [10928, 824], Nscr: [119977], nscr: [120003], nshortmid: [8740], nshortparallel: [8742], nsim: [8769], nsime: [8772], nsimeq: [8772], nsmid: [8740], nspar: [8742], nsqsube: [8930], nsqsupe: [8931], nsub: [8836], nsubE: [10949, 824], nsube: [8840], nsubset: [8834, 8402], nsubseteq: [8840], nsubseteqq: [10949, 824], nsucc: [8833], nsucceq: [10928, 824], nsup: [8837], nsupE: [10950, 824], nsupe: [8841], nsupset: [8835, 8402], nsupseteq: [8841], nsupseteqq: [10950, 824], ntgl: [8825], Ntilde: [209], ntilde: [241], ntlg: [8824], ntriangleleft: [8938], ntrianglelefteq: [8940], ntriangleright: [8939], ntrianglerighteq: [8941], Nu: [925], nu: [957], num: [35], numero: [8470], numsp: [8199], nvap: [8781, 8402], nVDash: [8879], nVdash: [8878], nvDash: [8877], nvdash: [8876], nvge: [8805, 8402], nvgt: [62, 8402], nvHarr: [10500], nvinfin: [10718], nvlArr: [10498], nvle: [8804, 8402], nvlt: [60, 8402], nvltrie: [8884, 8402], nvrArr: [10499], nvrtrie: [8885, 8402], nvsim: [8764, 8402], nwarhk: [10531], nwArr: [8662], nwarr: [8598], nwarrow: [8598], nwnear: [10535], Oacute: [211], oacute: [243], oast: [8859], ocir: [8858], Ocirc: [212], ocirc: [244], Ocy: [1054], ocy: [1086], odash: [8861], Odblac: [336], odblac: [337], odiv: [10808], odot: [8857], odsold: [10684], OElig: [338], oelig: [339], ofcir: [10687], Ofr: [120082], ofr: [120108], ogon: [731], Ograve: [210], ograve: [242], ogt: [10689], ohbar: [10677], ohm: [937], oint: [8750], olarr: [8634], olcir: [10686], olcross: [10683], oline: [8254], olt: [10688], Omacr: [332], omacr: [333], Omega: [937], omega: [969], Omicron: [927], omicron: [959], omid: [10678], ominus: [8854], Oopf: [120134], oopf: [120160], opar: [10679], OpenCurlyDoubleQuote: [8220], OpenCurlyQuote: [8216], operp: [10681], oplus: [8853], Or: [10836], or: [8744], orarr: [8635], ord: [10845], order: [8500], orderof: [8500], ordf: [170], ordm: [186], origof: [8886], oror: [10838], orslope: [10839], orv: [10843], oS: [9416], Oscr: [119978], oscr: [8500], Oslash: [216], oslash: [248], osol: [8856], Otilde: [213], otilde: [245], Otimes: [10807], otimes: [8855], otimesas: [10806], Ouml: [214], ouml: [246], ovbar: [9021], OverBar: [8254], OverBrace: [9182], OverBracket: [9140], OverParenthesis: [9180], par: [8741], para: [182], parallel: [8741], parsim: [10995], parsl: [11005], part: [8706], PartialD: [8706], Pcy: [1055], pcy: [1087], percnt: [37], period: [46], permil: [8240], perp: [8869], pertenk: [8241], Pfr: [120083], pfr: [120109], Phi: [934], phi: [966], phiv: [981], phmmat: [8499], phone: [9742], Pi: [928], pi: [960], pitchfork: [8916], piv: [982], planck: [8463], planckh: [8462], plankv: [8463], plus: [43], plusacir: [10787], plusb: [8862], pluscir: [10786], plusdo: [8724], plusdu: [10789], pluse: [10866], PlusMinus: [177], plusmn: [177], plussim: [10790], plustwo: [10791], pm: [177], Poincareplane: [8460], pointint: [10773], Popf: [8473], popf: [120161], pound: [163], Pr: [10939], pr: [8826], prap: [10935], prcue: [8828], prE: [10931], pre: [10927], prec: [8826], precapprox: [10935], preccurlyeq: [8828], Precedes: [8826], PrecedesEqual: [10927], PrecedesSlantEqual: [8828], PrecedesTilde: [8830], preceq: [10927], precnapprox: [10937], precneqq: [10933], precnsim: [8936], precsim: [8830], Prime: [8243], prime: [8242], primes: [8473], prnap: [10937], prnE: [10933], prnsim: [8936], prod: [8719], Product: [8719], profalar: [9006], profline: [8978], profsurf: [8979], prop: [8733], Proportion: [8759], Proportional: [8733], propto: [8733], prsim: [8830], prurel: [8880], Pscr: [119979], pscr: [120005], Psi: [936], psi: [968], puncsp: [8200], Qfr: [120084], qfr: [120110], qint: [10764], Qopf: [8474], qopf: [120162], qprime: [8279], Qscr: [119980], qscr: [120006], quaternions: [8461], quatint: [10774], quest: [63], questeq: [8799], QUOT: [34], quot: [34], rAarr: [8667], race: [8765, 817], Racute: [340], racute: [341], radic: [8730], raemptyv: [10675], Rang: [10219], rang: [10217], rangd: [10642], range: [10661], rangle: [10217], raquo: [187], Rarr: [8608], rArr: [8658], rarr: [8594], rarrap: [10613], rarrb: [8677], rarrbfs: [10528], rarrc: [10547], rarrfs: [10526], rarrhk: [8618], rarrlp: [8620], rarrpl: [10565], rarrsim: [10612], Rarrtl: [10518], rarrtl: [8611], rarrw: [8605], rAtail: [10524], ratail: [10522], ratio: [8758], rationals: [8474], RBarr: [10512], rBarr: [10511], rbarr: [10509], rbbrk: [10099], rbrace: [125], rbrack: [93], rbrke: [10636], rbrksld: [10638], rbrkslu: [10640], Rcaron: [344], rcaron: [345], Rcedil: [342], rcedil: [343], rceil: [8969], rcub: [125], Rcy: [1056], rcy: [1088], rdca: [10551], rdldhar: [10601], rdquo: [8221], rdquor: [8221], rdsh: [8627], Re: [8476], real: [8476], realine: [8475], realpart: [8476], reals: [8477], rect: [9645], REG: [174], reg: [174], ReverseElement: [8715], ReverseEquilibrium: [8651], ReverseUpEquilibrium: [10607], rfisht: [10621], rfloor: [8971], Rfr: [8476], rfr: [120111], rHar: [10596], rhard: [8641], rharu: [8640], rharul: [10604], Rho: [929], rho: [961], rhov: [1009], RightAngleBracket: [10217], RightArrow: [8594], Rightarrow: [8658], rightarrow: [8594], RightArrowBar: [8677], RightArrowLeftArrow: [8644], rightarrowtail: [8611], RightCeiling: [8969], RightDoubleBracket: [10215], RightDownTeeVector: [10589], RightDownVector: [8642], RightDownVectorBar: [10581], RightFloor: [8971], rightharpoondown: [8641], rightharpoonup: [8640], rightleftarrows: [8644], rightleftharpoons: [8652], rightrightarrows: [8649], rightsquigarrow: [8605], RightTee: [8866], RightTeeArrow: [8614], RightTeeVector: [10587], rightthreetimes: [8908], RightTriangle: [8883], RightTriangleBar: [10704], RightTriangleEqual: [8885], RightUpDownVector: [10575], RightUpTeeVector: [10588], RightUpVector: [8638], RightUpVectorBar: [10580], RightVector: [8640], RightVectorBar: [10579], ring: [730], risingdotseq: [8787], rlarr: [8644], rlhar: [8652], rlm: [8207], rmoust: [9137], rmoustache: [9137], rnmid: [10990], roang: [10221], roarr: [8702], robrk: [10215], ropar: [10630], Ropf: [8477], ropf: [120163], roplus: [10798], rotimes: [10805], RoundImplies: [10608], rpar: [41], rpargt: [10644], rppolint: [10770], rrarr: [8649], Rrightarrow: [8667], rsaquo: [8250], Rscr: [8475], rscr: [120007], Rsh: [8625], rsh: [8625], rsqb: [93], rsquo: [8217], rsquor: [8217], rthree: [8908], rtimes: [8906], rtri: [9657], rtrie: [8885], rtrif: [9656], rtriltri: [10702], RuleDelayed: [10740], ruluhar: [10600], rx: [8478], Sacute: [346], sacute: [347], sbquo: [8218], Sc: [10940], sc: [8827], scap: [10936], Scaron: [352], scaron: [353], sccue: [8829], scE: [10932], sce: [10928], Scedil: [350], scedil: [351], Scirc: [348], scirc: [349], scnap: [10938], scnE: [10934], scnsim: [8937], scpolint: [10771], scsim: [8831], Scy: [1057], scy: [1089], sdot: [8901], sdotb: [8865], sdote: [10854], searhk: [10533], seArr: [8664], searr: [8600], searrow: [8600], sect: [167], semi: [59], seswar: [10537], setminus: [8726], setmn: [8726], sext: [10038], Sfr: [120086], sfr: [120112], sfrown: [8994], sharp: [9839], SHCHcy: [1065], shchcy: [1097], SHcy: [1064], shcy: [1096], ShortDownArrow: [8595], ShortLeftArrow: [8592], shortmid: [8739], shortparallel: [8741], ShortRightArrow: [8594], ShortUpArrow: [8593], shy: [173], Sigma: [931], sigma: [963], sigmaf: [962], sigmav: [962], sim: [8764], simdot: [10858], sime: [8771], simeq: [8771], simg: [10910], simgE: [10912], siml: [10909], simlE: [10911], simne: [8774], simplus: [10788], simrarr: [10610], slarr: [8592], SmallCircle: [8728], smallsetminus: [8726], smashp: [10803], smeparsl: [10724], smid: [8739], smile: [8995], smt: [10922], smte: [10924], smtes: [10924, 65024], SOFTcy: [1068], softcy: [1100], sol: [47], solb: [10692], solbar: [9023], Sopf: [120138], sopf: [120164], spades: [9824], spadesuit: [9824], spar: [8741], sqcap: [8851], sqcaps: [8851, 65024], sqcup: [8852], sqcups: [8852, 65024], Sqrt: [8730], sqsub: [8847], sqsube: [8849], sqsubset: [8847], sqsubseteq: [8849], sqsup: [8848], sqsupe: [8850], sqsupset: [8848], sqsupseteq: [8850], squ: [9633], Square: [9633], square: [9633], SquareIntersection: [8851], SquareSubset: [8847], SquareSubsetEqual: [8849], SquareSuperset: [8848], SquareSupersetEqual: [8850], SquareUnion: [8852], squarf: [9642], squf: [9642], srarr: [8594], Sscr: [119982], sscr: [120008], ssetmn: [8726], ssmile: [8995], sstarf: [8902], Star: [8902], star: [9734], starf: [9733], straightepsilon: [1013], straightphi: [981], strns: [175], Sub: [8912], sub: [8834], subdot: [10941], subE: [10949], sube: [8838], subedot: [10947], submult: [10945], subnE: [10955], subne: [8842], subplus: [10943], subrarr: [10617], Subset: [8912], subset: [8834], subseteq: [8838], subseteqq: [10949], SubsetEqual: [8838], subsetneq: [8842], subsetneqq: [10955], subsim: [10951], subsub: [10965], subsup: [10963], succ: [8827], succapprox: [10936], succcurlyeq: [8829], Succeeds: [8827], SucceedsEqual: [10928], SucceedsSlantEqual: [8829], SucceedsTilde: [8831], succeq: [10928], succnapprox: [10938], succneqq: [10934], succnsim: [8937], succsim: [8831], SuchThat: [8715], Sum: [8721], sum: [8721], sung: [9834], sup1: [185], sup2: [178], sup3: [179], Sup: [8913], sup: [8835], supdot: [10942], supdsub: [10968], supE: [10950], supe: [8839], supedot: [10948], Superset: [8835], SupersetEqual: [8839], suphsol: [10185], suphsub: [10967], suplarr: [10619], supmult: [10946], supnE: [10956], supne: [8843], supplus: [10944], Supset: [8913], supset: [8835], supseteq: [8839], supseteqq: [10950], supsetneq: [8843], supsetneqq: [10956], supsim: [10952], supsub: [10964], supsup: [10966], swarhk: [10534], swArr: [8665], swarr: [8601], swarrow: [8601], swnwar: [10538], szlig: [223], Tab: [9], target: [8982], Tau: [932], tau: [964], tbrk: [9140], Tcaron: [356], tcaron: [357], Tcedil: [354], tcedil: [355], Tcy: [1058], tcy: [1090], tdot: [8411], telrec: [8981], Tfr: [120087], tfr: [120113], there4: [8756], Therefore: [8756], therefore: [8756], Theta: [920], theta: [952], thetasym: [977], thetav: [977], thickapprox: [8776], thicksim: [8764], ThickSpace: [8287, 8202], thinsp: [8201], ThinSpace: [8201], thkap: [8776], thksim: [8764], THORN: [222], thorn: [254], Tilde: [8764], tilde: [732], TildeEqual: [8771], TildeFullEqual: [8773], TildeTilde: [8776], times: [215], timesb: [8864], timesbar: [10801], timesd: [10800], tint: [8749], toea: [10536], top: [8868], topbot: [9014], topcir: [10993], Topf: [120139], topf: [120165], topfork: [10970], tosa: [10537], tprime: [8244], TRADE: [8482], trade: [8482], triangle: [9653], triangledown: [9663], triangleleft: [9667], trianglelefteq: [8884], triangleq: [8796], triangleright: [9657], trianglerighteq: [8885], tridot: [9708], trie: [8796], triminus: [10810], TripleDot: [8411], triplus: [10809], trisb: [10701], tritime: [10811], trpezium: [9186], Tscr: [119983], tscr: [120009], TScy: [1062], tscy: [1094], TSHcy: [1035], tshcy: [1115], Tstrok: [358], tstrok: [359], twixt: [8812], twoheadleftarrow: [8606], twoheadrightarrow: [8608], Uacute: [218], uacute: [250], Uarr: [8607], uArr: [8657], uarr: [8593], Uarrocir: [10569], Ubrcy: [1038], ubrcy: [1118], Ubreve: [364], ubreve: [365], Ucirc: [219], ucirc: [251], Ucy: [1059], ucy: [1091], udarr: [8645], Udblac: [368], udblac: [369], udhar: [10606], ufisht: [10622], Ufr: [120088], ufr: [120114], Ugrave: [217], ugrave: [249], uHar: [10595], uharl: [8639], uharr: [8638], uhblk: [9600], ulcorn: [8988], ulcorner: [8988], ulcrop: [8975], ultri: [9720], Umacr: [362], umacr: [363], uml: [168], UnderBar: [95], UnderBrace: [9183], UnderBracket: [9141], UnderParenthesis: [9181], Union: [8899], UnionPlus: [8846], Uogon: [370], uogon: [371], Uopf: [120140], uopf: [120166], UpArrow: [8593], Uparrow: [8657], uparrow: [8593], UpArrowBar: [10514], UpArrowDownArrow: [8645], UpDownArrow: [8597], Updownarrow: [8661], updownarrow: [8597], UpEquilibrium: [10606], upharpoonleft: [8639], upharpoonright: [8638], uplus: [8846], UpperLeftArrow: [8598], UpperRightArrow: [8599], Upsi: [978], upsi: [965], upsih: [978], Upsilon: [933], upsilon: [965], UpTee: [8869], UpTeeArrow: [8613], upuparrows: [8648], urcorn: [8989], urcorner: [8989], urcrop: [8974], Uring: [366], uring: [367], urtri: [9721], Uscr: [119984], uscr: [120010], utdot: [8944], Utilde: [360], utilde: [361], utri: [9653], utrif: [9652], uuarr: [8648], Uuml: [220], uuml: [252], uwangle: [10663], vangrt: [10652], varepsilon: [1013], varkappa: [1008], varnothing: [8709], varphi: [981], varpi: [982], varpropto: [8733], vArr: [8661], varr: [8597], varrho: [1009], varsigma: [962], varsubsetneq: [8842, 65024], varsubsetneqq: [10955, 65024], varsupsetneq: [8843, 65024], varsupsetneqq: [10956, 65024], vartheta: [977], vartriangleleft: [8882], vartriangleright: [8883], Vbar: [10987], vBar: [10984], vBarv: [10985], Vcy: [1042], vcy: [1074], VDash: [8875], Vdash: [8873], vDash: [8872], vdash: [8866], Vdashl: [10982], Vee: [8897], vee: [8744], veebar: [8891], veeeq: [8794], vellip: [8942], Verbar: [8214], verbar: [124], Vert: [8214], vert: [124], VerticalBar: [8739], VerticalLine: [124], VerticalSeparator: [10072], VerticalTilde: [8768], VeryThinSpace: [8202], Vfr: [120089], vfr: [120115], vltri: [8882], vnsub: [8834, 8402], vnsup: [8835, 8402], Vopf: [120141], vopf: [120167], vprop: [8733], vrtri: [8883], Vscr: [119985], vscr: [120011], vsubnE: [10955, 65024], vsubne: [8842, 65024], vsupnE: [10956, 65024], vsupne: [8843, 65024], Vvdash: [8874], vzigzag: [10650], Wcirc: [372], wcirc: [373], wedbar: [10847], Wedge: [8896], wedge: [8743], wedgeq: [8793], weierp: [8472], Wfr: [120090], wfr: [120116], Wopf: [120142], wopf: [120168], wp: [8472], wr: [8768], wreath: [8768], Wscr: [119986], wscr: [120012], xcap: [8898], xcirc: [9711], xcup: [8899], xdtri: [9661], Xfr: [120091], xfr: [120117], xhArr: [10234], xharr: [10231], Xi: [926], xi: [958], xlArr: [10232], xlarr: [10229], xmap: [10236], xnis: [8955], xodot: [10752], Xopf: [120143], xopf: [120169], xoplus: [10753], xotime: [10754], xrArr: [10233], xrarr: [10230], Xscr: [119987], xscr: [120013], xsqcup: [10758], xuplus: [10756], xutri: [9651], xvee: [8897], xwedge: [8896], Yacute: [221], yacute: [253], YAcy: [1071], yacy: [1103], Ycirc: [374], ycirc: [375], Ycy: [1067], ycy: [1099], yen: [165], Yfr: [120092], yfr: [120118], YIcy: [1031], yicy: [1111], Yopf: [120144], yopf: [120170], Yscr: [119988], yscr: [120014], YUcy: [1070], yucy: [1102], Yuml: [376], yuml: [255], Zacute: [377], zacute: [378], Zcaron: [381], zcaron: [382], Zcy: [1047], zcy: [1079], Zdot: [379], zdot: [380], zeetrf: [8488], ZeroWidthSpace: [8203], Zeta: [918], zeta: [950], Zfr: [8488], zfr: [120119], ZHcy: [1046], zhcy: [1078], zigrarr: [8669], Zopf: [8484], zopf: [120171], Zscr: [119989], zscr: [120015], zwj: [8205], zwnj: [8204] };
var LEGACY_REFS = { Aacute: [193], aacute: [225], Acirc: [194], acirc: [226], acute: [180], AElig: [198], aelig: [230], Agrave: [192], agrave: [224], AMP: [38], amp: [38], Aring: [197], aring: [229], Atilde: [195], atilde: [227], Auml: [196], auml: [228], brvbar: [166], Ccedil: [199], ccedil: [231], cedil: [184], cent: [162], COPY: [169], copy: [169], curren: [164], deg: [176], divide: [247], Eacute: [201], eacute: [233], Ecirc: [202], ecirc: [234], Egrave: [200], egrave: [232], ETH: [208], eth: [240], Euml: [203], euml: [235], frac12: [189], frac14: [188], frac34: [190], GT: [62], gt: [62], Iacute: [205], iacute: [237], Icirc: [206], icirc: [238], iexcl: [161], Igrave: [204], igrave: [236], iquest: [191], Iuml: [207], iuml: [239], laquo: [171], LT: [60], lt: [60], macr: [175], micro: [181], middot: [183], nbsp: [160], not: [172], Ntilde: [209], ntilde: [241], Oacute: [211], oacute: [243], Ocirc: [212], ocirc: [244], Ograve: [210], ograve: [242], ordf: [170], ordm: [186], Oslash: [216], oslash: [248], Otilde: [213], otilde: [245], Ouml: [214], ouml: [246], para: [182], plusmn: [177], pound: [163], QUOT: [34], quot: [34], raquo: [187], REG: [174], reg: [174], sect: [167], shy: [173], sup1: [185], sup2: [178], sup3: [179], szlig: [223], THORN: [222], thorn: [254], times: [215], Uacute: [218], uacute: [250], Ucirc: [219], ucirc: [251], Ugrave: [217], ugrave: [249], uml: [168], Uuml: [220], uuml: [252], Yacute: [221], yacute: [253], yen: [165], yuml: [255] };

// src/html/tokenizer.ts
var CP1252 = {
  128: 8364,
  130: 8218,
  131: 402,
  132: 8222,
  133: 8230,
  134: 8224,
  135: 8225,
  136: 710,
  137: 8240,
  138: 352,
  139: 8249,
  140: 338,
  142: 381,
  145: 8216,
  146: 8217,
  147: 8220,
  148: 8221,
  149: 8226,
  150: 8211,
  151: 8212,
  152: 732,
  153: 8482,
  154: 353,
  155: 8250,
  156: 339,
  158: 382,
  159: 376
};
var isAlnumAscii = (c) => c >= "a" && c <= "z" || c >= "A" && c <= "Z" || c >= "0" && c <= "9";
var isWs = (c) => c === " " || c === "\t" || c === `
` || c === "\f" || c === "\r";

class Tokenizer {
  pos = 0;
  state;
  tokens = [];
  errors = [];
  chars = "";
  eofEmitted = false;
  tagName = "";
  tagIsEnd = false;
  selfClosing = false;
  attrs = Object.create(null);
  attrName = "";
  attrValue = "";
  tagPrefix = "<";
  dtName = null;
  dtPublic = null;
  dtSystem = null;
  dtForceQuirks = false;
  commentData = "";
  tempBuffer = "";
  tempBufferRaw = "";
  appropriateEndTag = "";
  refInAttr = false;
  cdataAllowed;
  constructor(input, opts = {}) {
    this.input = input.replace(/\r\n?/g, `
`);
    this.state = opts.initialState ?? 0 /* Data */;
    this.appropriateEndTag = opts.lastStartTag ?? "";
    this.cdataAllowed = opts.cdataAllowed ?? false;
  }
  input;
  tokenize() {
    const out = [];
    for (;; ) {
      const t = this.nextToken();
      if (t === null)
        break;
      out.push(t);
    }
    return { tokens: out, errors: this.errors };
  }
  nextToken() {
    if (this.tokens.length > 0)
      return this.tokens.shift();
    if (this.eofEmitted)
      return null;
    while (this.tokens.length === 0) {
      if (this.pos >= this.input.length) {
        this.eof();
        this.flushChars();
        this.eofEmitted = true;
        this.tokens.push(["EOF"]);
        break;
      }
      const c = this.input[this.pos];
      this.pos++;
      this.step(c);
    }
    if (this.tokens.length === 0)
      return null;
    return this.tokens.shift();
  }
  switchToRawtext() {
    this.state = 2 /* RAWTEXT */;
  }
  switchToRcdata() {
    this.state = 1 /* RCDATA */;
  }
  switchToScriptData() {
    this.state = 3 /* ScriptData */;
  }
  switchToPlaintext() {
    this.state = 4 /* PLAINTEXT */;
  }
  setCdataAllowed(v) {
    this.cdataAllowed = v;
  }
  err(code) {
    this.errors.push(code);
  }
  flushChars() {
    if (this.chars) {
      this.tokens.push(["Character", this.chars]);
      this.chars = "";
    }
  }
  reconsume(state, c) {
    this.state = state;
    this.step(c);
  }
  refEmit(s) {
    if (this.refInAttr)
      this.attrValue += s;
    else
      this.chars += s;
  }
  startTag(name) {
    this.flushPendingAttr();
    this.flushChars();
    const entry = ["StartTag", name, this.attrs];
    if (this.selfClosing)
      entry.push(true);
    this.tokens.push(entry);
    this.appropriateEndTag = name;
    this.resetTag();
  }
  endTag(name) {
    this.flushChars();
    this.tokens.push(["EndTag", name]);
    this.resetTag();
  }
  resetTag() {
    this.tagName = "";
    this.attrs = Object.create(null);
    this.attrName = "";
    this.attrValue = "";
    this.selfClosing = false;
  }
  flushPendingAttr() {
    if (this.attrName) {
      if (this.attrName in this.attrs)
        this.err("duplicate-attribute");
      else
        this.attrs[this.attrName] = this.attrValue;
      this.attrName = "";
      this.attrValue = "";
    }
  }
  emitComment() {
    this.flushChars();
    this.tokens.push(["Comment", this.commentData]);
    this.commentData = "";
  }
  emitDoctype() {
    this.flushChars();
    this.tokens.push(["DOCTYPE", this.dtName, this.dtPublic, this.dtSystem, !this.dtForceQuirks]);
    this.dtName = null;
    this.dtPublic = null;
    this.dtSystem = null;
    this.dtForceQuirks = false;
  }
  consumeCharacterReference(inAttribute, nextCh) {
    this.refInAttr = inAttribute;
    if (nextCh === "#") {
      const refStart = this.pos - 1;
      this.pos++;
      this.consumeNumericReference(refStart);
      this.refInAttr = false;
      return;
    }
    if (!isAlnumAscii(nextCh)) {
      this.refEmit("&");
      this.refInAttr = false;
      return;
    }
    const start = this.pos;
    let end = start;
    let count = 0;
    while (end < this.input.length && count < 32 && isAlnumAscii(this.input[end])) {
      end++;
      count++;
    }
    const name = this.input.slice(start, end);
    this.pos = end;
    const next = this.pos < this.input.length ? this.input[this.pos] : "";
    if (next === ";") {
      const rep = FULL_REFS[name];
      if (rep) {
        this.pos++;
        this.refEmit(String.fromCodePoint(...rep));
      } else if (inAttribute) {
        this.pos++;
        this.refEmit("&" + name + ";");
      } else {
        const L2 = this.legacyMatchLen(name);
        if (L2 > 0) {
          this.pos = start + L2;
          this.err("missing-semicolon-after-character-reference");
          this.refEmit(String.fromCodePoint(...LEGACY_REFS[name.slice(0, L2)]));
        } else {
          this.pos++;
          this.refEmit("&" + name + ";");
        }
      }
      this.refInAttr = false;
      return;
    }
    const L = this.legacyMatchLen(name);
    if (L > 0) {
      const effectiveNext = L < name.length ? name[L] : next;
      if (inAttribute && (effectiveNext === "=" || isAlnumAscii(effectiveNext))) {
        this.refEmit("&" + name);
      } else {
        this.pos = start + L;
        this.err("missing-semicolon-after-character-reference");
        this.refEmit(String.fromCodePoint(...LEGACY_REFS[name.slice(0, L)]));
      }
      this.refInAttr = false;
      return;
    }
    this.refEmit("&" + name);
    this.refInAttr = false;
  }
  legacyMatchLen(name) {
    for (let len = Math.min(name.length, 32);len >= 1; len--) {
      if (LEGACY_REFS[name.slice(0, len)])
        return len;
    }
    return 0;
  }
  consumeNumericReference(refStart) {
    let hex = false;
    if (this.input[this.pos] === "x" || this.input[this.pos] === "X") {
      hex = true;
      this.pos++;
    }
    const digitsStart = this.pos;
    let val = 0;
    let digits = 0;
    while (this.pos < this.input.length) {
      const c = this.input[this.pos];
      const d = hex ? this.hexDigit(c) : this.decDigit(c);
      if (d < 0)
        break;
      val = val * (hex ? 16 : 10) + d;
      if (val > 2147483647)
        val = 2147483647;
      this.pos++;
      digits++;
    }
    if (digits === 0) {
      this.err("absence-of-digits-in-numeric-character-reference");
      this.refEmit(this.input.slice(refStart, this.pos));
      return;
    }
    let cp = val;
    if (cp === 0 || cp > 1114111 || cp >= 55296 && cp <= 57343)
      cp = 65533;
    else if (cp >= 128 && cp <= 159)
      cp = CP1252[cp] ?? cp;
    if (this.input[this.pos] === ";")
      this.pos++;
    else
      this.err("missing-semicolon-after-character-reference");
    this.refEmit(String.fromCodePoint(cp));
  }
  hexDigit(c) {
    if (c >= "0" && c <= "9")
      return c.charCodeAt(0) - 48;
    if (c >= "a" && c <= "f")
      return c.charCodeAt(0) - 87;
    if (c >= "A" && c <= "F")
      return c.charCodeAt(0) - 55;
    return -1;
  }
  decDigit(c) {
    return c >= "0" && c <= "9" ? c.charCodeAt(0) - 48 : -1;
  }
  step(c) {
    switch (this.state) {
      case 0 /* Data */:
        if (c === "&") {
          const nxt = this.pos < this.input.length ? this.input[this.pos] : "";
          this.consumeCharacterReference(false, nxt);
        } else if (c === "<")
          this.state = 5 /* TagOpen */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.chars += c;
        } else
          this.chars += c;
        return;
      case 1 /* RCDATA */:
        if (c === "&") {
          const nxt = this.pos < this.input.length ? this.input[this.pos] : "";
          this.consumeCharacterReference(false, nxt);
        } else if (c === "<")
          this.state = 8 /* RCDATALessThanSign */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.chars += "�";
        } else
          this.chars += c;
        return;
      case 2 /* RAWTEXT */:
        if (c === "<")
          this.state = 11 /* RAWTEXTLessThanSign */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.chars += "�";
        } else
          this.chars += c;
        return;
      case 3 /* ScriptData */:
        if (c === "<")
          this.state = 14 /* ScriptDataLessThanSign */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.chars += "�";
        } else
          this.chars += c;
        return;
      case 4 /* PLAINTEXT */:
        if (c === "\x00") {
          this.err("unexpected-null-character");
          this.chars += "�";
        } else
          this.chars += c;
        return;
      case 5 /* TagOpen */:
        if (c === "!")
          this.state = 41 /* MarkupDeclarationOpen */;
        else if (c === "/")
          this.state = 6 /* EndTagOpen */;
        else if (c >= "a" && c <= "z" || c >= "A" && c <= "Z") {
          this.tagName = c.toLowerCase();
          this.tagIsEnd = false;
          this.tagPrefix = "<";
          this.state = 7 /* TagName */;
        } else if (c === "?") {
          this.err("unexpected-question-mark-instead-of-tag-name");
          this.commentData = "";
          this.reconsume(40 /* BogusComment */, c);
        } else {
          this.err("invalid-first-character-of-tag-name");
          this.chars += "<";
          this.reconsume(0 /* Data */, c);
        }
        return;
      case 6 /* EndTagOpen */:
        if (c >= "a" && c <= "z" || c >= "A" && c <= "Z") {
          this.tagName = c.toLowerCase();
          this.tagIsEnd = true;
          this.tagPrefix = "</";
          this.state = 7 /* TagName */;
        } else if (c === ">") {
          this.err("missing-end-tag-name");
          this.state = 0 /* Data */;
        } else if (c === "?") {
          this.err("unexpected-question-mark-instead-of-tag-name");
          this.commentData = "";
          this.reconsume(40 /* BogusComment */, c);
        } else {
          this.err("invalid-first-character-of-tag-name");
          this.commentData = "";
          this.reconsume(40 /* BogusComment */, c);
        }
        return;
      case 7 /* TagName */:
        if (isWs(c))
          this.state = 31 /* BeforeAttributeName */;
        else if (c === "/")
          this.state = 39 /* SelfClosingStartTag */;
        else if (c === ">") {
          this.emitCurrentTag();
          this.state = 0 /* Data */;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.tagName += "�";
        } else
          this.tagName += c >= "A" && c <= "Z" ? c.toLowerCase() : c;
        return;
      case 8 /* RCDATALessThanSign */:
        if (c === "/") {
          this.tempBuffer = "";
          this.tempBufferRaw = "";
          this.tagPrefix = "</";
          this.state = 9 /* RCDATAEndTagOpen */;
        } else {
          this.chars += "<";
          this.reconsume(1 /* RCDATA */, c);
        }
        return;
      case 9 /* RCDATAEndTagOpen */:
        if (c >= "a" && c <= "z" || c >= "A" && c <= "Z") {
          this.tagName = c.toLowerCase();
          this.tempBuffer = c.toLowerCase();
          this.tempBufferRaw = c;
          this.state = 10 /* RCDATAEndTagName */;
        } else {
          this.chars += "</";
          this.reconsume(1 /* RCDATA */, c);
        }
        return;
      case 10 /* RCDATAEndTagName */:
        this.handleEndTagName(c, 1 /* RCDATA */, 1 /* RCDATA */);
        return;
      case 11 /* RAWTEXTLessThanSign */:
        if (c === "/") {
          this.tempBuffer = "";
          this.tempBufferRaw = "";
          this.tagPrefix = "</";
          this.state = 12 /* RAWTEXTEndTagOpen */;
        } else {
          this.chars += "<";
          this.reconsume(2 /* RAWTEXT */, c);
        }
        return;
      case 12 /* RAWTEXTEndTagOpen */:
        if (c >= "a" && c <= "z" || c >= "A" && c <= "Z") {
          this.tagName = c.toLowerCase();
          this.tempBuffer = c.toLowerCase();
          this.tempBufferRaw = c;
          this.state = 13 /* RAWTEXTEndTagName */;
        } else {
          this.chars += "</";
          this.reconsume(2 /* RAWTEXT */, c);
        }
        return;
      case 13 /* RAWTEXTEndTagName */:
        this.handleEndTagName(c, 2 /* RAWTEXT */, 2 /* RAWTEXT */);
        return;
      case 14 /* ScriptDataLessThanSign */:
        if (c === "/") {
          this.tempBuffer = "";
          this.tempBufferRaw = "";
          this.tagPrefix = "</";
          this.state = 15 /* ScriptDataEndTagOpen */;
        } else if (c === "!") {
          this.chars += "<!";
          this.state = 17 /* ScriptDataEscapeStart */;
        } else {
          this.chars += "<";
          this.reconsume(3 /* ScriptData */, c);
        }
        return;
      case 15 /* ScriptDataEndTagOpen */:
        if (c >= "a" && c <= "z" || c >= "A" && c <= "Z") {
          this.tagName = c.toLowerCase();
          this.tempBuffer = c.toLowerCase();
          this.tempBufferRaw = c;
          this.state = 16 /* ScriptDataEndTagName */;
        } else {
          this.chars += "</";
          this.reconsume(3 /* ScriptData */, c);
        }
        return;
      case 16 /* ScriptDataEndTagName */:
        this.handleEndTagName(c, 3 /* ScriptData */, 3 /* ScriptData */);
        return;
      case 17 /* ScriptDataEscapeStart */:
        if (c === "-") {
          this.chars += "-";
          this.state = 18 /* ScriptDataEscapeStartDash */;
        } else
          this.reconsume(3 /* ScriptData */, c);
        return;
      case 18 /* ScriptDataEscapeStartDash */:
        if (c === "-") {
          this.chars += "-";
          this.state = 21 /* ScriptDataEscapedDashDash */;
        } else
          this.reconsume(3 /* ScriptData */, c);
        return;
      case 19 /* ScriptDataEscaped */:
        if (c === "-") {
          this.chars += "-";
          this.state = 20 /* ScriptDataEscapedDash */;
        } else if (c === "<")
          this.state = 22 /* ScriptDataEscapedLessThanSign */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.chars += "�";
        } else
          this.chars += c;
        return;
      case 20 /* ScriptDataEscapedDash */:
        if (c === "-") {
          this.chars += "-";
          this.state = 21 /* ScriptDataEscapedDashDash */;
        } else if (c === "<")
          this.state = 22 /* ScriptDataEscapedLessThanSign */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.chars += "�";
          this.state = 19 /* ScriptDataEscaped */;
        } else {
          this.chars += c;
          this.state = 19 /* ScriptDataEscaped */;
        }
        return;
      case 21 /* ScriptDataEscapedDashDash */:
        if (c === "-")
          this.chars += "-";
        else if (c === "<")
          this.state = 22 /* ScriptDataEscapedLessThanSign */;
        else if (c === ">") {
          this.chars += ">";
          this.state = 3 /* ScriptData */;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.chars += "�";
          this.state = 19 /* ScriptDataEscaped */;
        } else {
          this.chars += c;
          this.state = 19 /* ScriptDataEscaped */;
        }
        return;
      case 22 /* ScriptDataEscapedLessThanSign */:
        if (c >= "a" && c <= "z" || c >= "A" && c <= "Z") {
          this.chars += "<";
          this.tempBuffer = "";
          this.reconsume(25 /* ScriptDataDoubleEscapeStart */, c);
        } else if (c === "/") {
          this.tempBuffer = "";
          this.tempBufferRaw = "";
          this.tagPrefix = "</";
          this.tagIsEnd = true;
          this.state = 23 /* ScriptDataEscapedEndTagOpen */;
        } else {
          this.chars += "<";
          this.reconsume(19 /* ScriptDataEscaped */, c);
        }
        return;
      case 23 /* ScriptDataEscapedEndTagOpen */:
        if (c >= "a" && c <= "z" || c >= "A" && c <= "Z") {
          this.tagName = c.toLowerCase();
          this.tempBuffer = c.toLowerCase();
          this.tempBufferRaw = c;
          this.state = 24 /* ScriptDataEscapedEndTagName */;
        } else {
          this.chars += "</";
          this.reconsume(19 /* ScriptDataEscaped */, c);
        }
        return;
      case 24 /* ScriptDataEscapedEndTagName */:
        this.handleEndTagName(c, 19 /* ScriptDataEscaped */, 3 /* ScriptData */);
        return;
      case 25 /* ScriptDataDoubleEscapeStart */:
        if (c >= "a" && c <= "z" || c >= "A" && c <= "Z") {
          this.tempBuffer += c.toLowerCase();
          this.tempBufferRaw += c;
          this.chars += c;
        } else if (isWs(c) || c === "/" || c === ">") {
          this.chars += c;
          if (this.tempBuffer === "script")
            this.state = 26 /* ScriptDataDoubleEscaped */;
          else
            this.state = 19 /* ScriptDataEscaped */;
          this.tempBuffer = "";
        } else
          this.reconsume(19 /* ScriptDataEscaped */, c);
        return;
      case 26 /* ScriptDataDoubleEscaped */:
        if (c === "-") {
          this.chars += "-";
          this.state = 27 /* ScriptDataDoubleEscapedDash */;
        } else if (c === "<") {
          this.chars += "<";
          this.state = 29 /* ScriptDataDoubleEscapedLessThanSign */;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.chars += "�";
        } else
          this.chars += c;
        return;
      case 27 /* ScriptDataDoubleEscapedDash */:
        if (c === "-") {
          this.chars += "-";
          this.state = 28 /* ScriptDataDoubleEscapedDashDash */;
        } else if (c === "<") {
          this.chars += "<";
          this.state = 29 /* ScriptDataDoubleEscapedLessThanSign */;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.chars += "�";
          this.state = 26 /* ScriptDataDoubleEscaped */;
        } else {
          this.chars += c;
          this.state = 26 /* ScriptDataDoubleEscaped */;
        }
        return;
      case 28 /* ScriptDataDoubleEscapedDashDash */:
        if (c === "-")
          this.chars += "-";
        else if (c === "<") {
          this.chars += "<";
          this.state = 29 /* ScriptDataDoubleEscapedLessThanSign */;
        } else if (c === ">") {
          this.chars += ">";
          this.state = 3 /* ScriptData */;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.chars += "�";
          this.state = 26 /* ScriptDataDoubleEscaped */;
        } else {
          this.chars += c;
          this.state = 26 /* ScriptDataDoubleEscaped */;
        }
        return;
      case 29 /* ScriptDataDoubleEscapedLessThanSign */:
        if (c === "/") {
          this.chars += "/";
          this.tempBuffer = "";
          this.tempBufferRaw = "";
          this.state = 30 /* ScriptDataDoubleEscapeEnd */;
        } else
          this.reconsume(26 /* ScriptDataDoubleEscaped */, c);
        return;
      case 30 /* ScriptDataDoubleEscapeEnd */:
        if (c >= "a" && c <= "z" || c >= "A" && c <= "Z") {
          this.tempBuffer += c.toLowerCase();
          this.tempBufferRaw += c;
          this.chars += c;
        } else if (isWs(c) || c === "/" || c === ">") {
          this.chars += c;
          if (this.tempBuffer === "script")
            this.state = 19 /* ScriptDataEscaped */;
          else
            this.state = 26 /* ScriptDataDoubleEscaped */;
          this.tempBuffer = "";
        } else
          this.reconsume(26 /* ScriptDataDoubleEscaped */, c);
        return;
      case 31 /* BeforeAttributeName */:
        if (isWs(c))
          return;
        else if (c === "/" || c === ">")
          this.reconsume(33 /* AfterAttributeName */, c);
        else if (c === "=") {
          this.err("unexpected-equals-sign-before-attribute-name");
          this.attrName = "=";
          this.attrValue = "";
          this.state = 32 /* AttributeName */;
        } else {
          this.attrName = "";
          this.attrValue = "";
          this.reconsume(32 /* AttributeName */, c);
        }
        return;
      case 32 /* AttributeName */:
        if (isWs(c) || c === "/" || c === ">") {
          this.flushPendingAttr();
          this.reconsume(33 /* AfterAttributeName */, c);
        } else if (c === "=")
          this.state = 34 /* BeforeAttributeValue */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.attrName += "�";
        } else
          this.attrName += c >= "A" && c <= "Z" ? c.toLowerCase() : c;
        return;
      case 33 /* AfterAttributeName */:
        if (isWs(c))
          return;
        else if (c === "/")
          this.state = 39 /* SelfClosingStartTag */;
        else if (c === "=")
          this.state = 34 /* BeforeAttributeValue */;
        else if (c === ">") {
          this.emitCurrentTag();
          this.state = 0 /* Data */;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.attrName = "�";
          this.attrValue = "";
          this.state = 32 /* AttributeName */;
        } else {
          this.flushPendingAttr();
          this.attrName = "";
          this.attrValue = "";
          this.reconsume(32 /* AttributeName */, c);
        }
        return;
      case 34 /* BeforeAttributeValue */:
        if (isWs(c))
          return;
        else if (c === '"') {
          this.attrValue = "";
          this.state = 35 /* AttributeValueDouble */;
        } else if (c === "'") {
          this.attrValue = "";
          this.state = 36 /* AttributeValueSingle */;
        } else if (c === ">") {
          this.err("missing-attribute-value");
          this.emitCurrentTag();
          this.state = 0 /* Data */;
        } else {
          this.attrValue = "";
          this.reconsume(37 /* AttributeValueUnquoted */, c);
        }
        return;
      case 35 /* AttributeValueDouble */:
        if (c === '"')
          this.state = 38 /* AfterAttributeValueQuoted */;
        else if (c === "&") {
          const nxt = this.pos < this.input.length ? this.input[this.pos] : "";
          this.consumeCharacterReference(true, nxt);
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.attrValue += "�";
        } else
          this.attrValue += c;
        return;
      case 36 /* AttributeValueSingle */:
        if (c === "'")
          this.state = 38 /* AfterAttributeValueQuoted */;
        else if (c === "&") {
          const nxt = this.pos < this.input.length ? this.input[this.pos] : "";
          this.consumeCharacterReference(true, nxt);
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.attrValue += "�";
        } else
          this.attrValue += c;
        return;
      case 37 /* AttributeValueUnquoted */:
        if (isWs(c)) {
          this.flushPendingAttr();
          this.state = 31 /* BeforeAttributeName */;
        } else if (c === "&") {
          const nxt = this.pos < this.input.length ? this.input[this.pos] : "";
          this.consumeCharacterReference(true, nxt);
        } else if (c === ">") {
          this.emitCurrentTag();
          this.state = 0 /* Data */;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.attrValue += "�";
        } else
          this.attrValue += c;
        return;
      case 38 /* AfterAttributeValueQuoted */:
        if (isWs(c)) {
          this.flushPendingAttr();
          this.state = 31 /* BeforeAttributeName */;
        } else if (c === "/") {
          this.flushPendingAttr();
          this.state = 39 /* SelfClosingStartTag */;
        } else if (c === ">") {
          this.emitCurrentTag();
          this.state = 0 /* Data */;
        } else {
          this.err("missing-whitespace-between-attributes");
          this.flushPendingAttr();
          this.reconsume(31 /* BeforeAttributeName */, c);
        }
        return;
      case 39 /* SelfClosingStartTag */:
        if (c === ">") {
          this.selfClosing = true;
          this.emitCurrentTag();
          this.state = 0 /* Data */;
        } else {
          this.err("unexpected-solidus-in-tag");
          this.reconsume(31 /* BeforeAttributeName */, c);
        }
        return;
      case 40 /* BogusComment */:
        if (c === ">") {
          this.emitComment();
          this.state = 0 /* Data */;
        } else if (c === "\x00")
          this.commentData += "�";
        else
          this.commentData += c;
        return;
      case 41 /* MarkupDeclarationOpen */:
        if (c === "-" && this.peek(0) === "-" && this.peek(1) === ">") {
          this.pos += 2;
          this.err("abrupt-closing-of-empty-comment");
          this.commentData = "";
          this.emitComment();
          this.state = 0 /* Data */;
        } else if (c === "-" && this.peek(0) === "-") {
          this.pos += 1;
          this.commentData = "";
          this.state = 42 /* CommentStart */;
        } else if ((c === "d" || c === "D") && this.peekAsciiIgnoreCase(0, "octype")) {
          this.pos += 6;
          this.dtName = null;
          this.dtPublic = null;
          this.dtSystem = null;
          this.dtForceQuirks = false;
          this.state = 52 /* BeforeDOCTYPEName */;
        } else if (c === "[" && this.peek(0) === "C" && this.peekAscii(1, "DATA[") && this.cdataAllowed) {
          this.pos += 6;
          this.state = 67 /* CDATASection */;
        } else if (c === "[" && this.peek(0) === "C" && this.peekAscii(1, "DATA[")) {
          this.err("cdata-in-html-content");
          this.commentData = "[";
          this.state = 40 /* BogusComment */;
        } else {
          this.err("incorrectly-opened-comment");
          this.commentData = "";
          this.state = 40 /* BogusComment */;
          this.pos--;
        }
        return;
      case 42 /* CommentStart */:
        if (c === "-")
          this.state = 43 /* CommentStartDash */;
        else if (c === ">") {
          this.err("abrupt-closing-of-empty-comment");
          this.emitComment();
          this.state = 0 /* Data */;
        } else
          this.reconsume(44 /* Comment */, c);
        return;
      case 43 /* CommentStartDash */:
        if (c === "-")
          this.state = 50 /* CommentEnd */;
        else if (c === ">") {
          this.err("abrupt-closing-of-empty-comment");
          this.emitComment();
          this.state = 0 /* Data */;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.commentData += "-�";
          this.state = 44 /* Comment */;
        } else {
          this.commentData += "-";
          this.reconsume(44 /* Comment */, c);
        }
        return;
      case 44 /* Comment */:
        if (c === "<") {
          this.commentData += "<";
          this.state = 45 /* CommentLessThanSign */;
        } else if (c === "-")
          this.state = 49 /* CommentEndDash */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.commentData += "�";
        } else
          this.commentData += c;
        return;
      case 45 /* CommentLessThanSign */:
        if (c === "!") {
          this.commentData += "!";
          this.state = 46 /* CommentLessThanSignBang */;
        } else if (c === "<")
          this.commentData += "<";
        else
          this.reconsume(44 /* Comment */, c);
        return;
      case 46 /* CommentLessThanSignBang */:
        if (c === "-")
          this.state = 47 /* CommentLessThanSignBangDash */;
        else
          this.reconsume(44 /* Comment */, c);
        return;
      case 47 /* CommentLessThanSignBangDash */:
        if (c === "-")
          this.state = 48 /* CommentLessThanSignBangDashDash */;
        else
          this.reconsume(49 /* CommentEndDash */, c);
        return;
      case 48 /* CommentLessThanSignBangDashDash */:
        if (c === ">") {
          this.err("nested-comment");
          this.emitComment();
          this.state = 0 /* Data */;
        } else
          this.reconsume(50 /* CommentEnd */, c);
        return;
      case 49 /* CommentEndDash */:
        if (c === "-")
          this.state = 50 /* CommentEnd */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.commentData += "-�";
          this.state = 44 /* Comment */;
        } else {
          this.commentData += "-";
          this.reconsume(44 /* Comment */, c);
        }
        return;
      case 50 /* CommentEnd */:
        if (c === ">") {
          this.emitComment();
          this.state = 0 /* Data */;
        } else if (c === "!")
          this.state = 51 /* CommentEndBang */;
        else if (c === "-") {
          this.commentData += "-";
          return;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.commentData += "--�";
          this.state = 44 /* Comment */;
        } else {
          this.commentData += "--";
          this.reconsume(44 /* Comment */, c);
        }
        return;
      case 51 /* CommentEndBang */:
        if (c === "-") {
          this.commentData += "--!";
          this.state = 49 /* CommentEndDash */;
        } else if (c === ">") {
          this.err("incorrectly-closed-comment");
          this.emitComment();
          this.state = 0 /* Data */;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.commentData += "--!�";
          this.state = 44 /* Comment */;
        } else {
          this.commentData += "--!";
          this.reconsume(44 /* Comment */, c);
        }
        return;
      case 52 /* BeforeDOCTYPEName */:
        if (isWs(c))
          return;
        else if (c === ">") {
          this.err("missing-doctype-name");
          this.dtForceQuirks = true;
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.dtName = "�";
          this.state = 53 /* DOCTYPEName */;
        } else {
          this.dtName = c >= "A" && c <= "Z" ? c.toLowerCase() : c;
          this.state = 53 /* DOCTYPEName */;
        }
        return;
      case 53 /* DOCTYPEName */:
        if (isWs(c))
          this.state = 54 /* AfterDOCTYPEName */;
        else if (c === ">") {
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.dtName += "�";
        } else
          this.dtName += c >= "A" && c <= "Z" ? c.toLowerCase() : c;
        return;
      case 54 /* AfterDOCTYPEName */:
        if (isWs(c))
          return;
        else if (c === ">") {
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else if ((c === "p" || c === "P") && this.peekAsciiIgnoreCase(0, "ublic")) {
          this.pos += 5;
          this.state = 55 /* AfterDOCTYPEPublicKeyword */;
        } else if ((c === "s" || c === "S") && this.peekAsciiIgnoreCase(0, "ystem")) {
          this.pos += 5;
          this.state = 61 /* AfterDOCTYPESystemKeyword */;
        } else {
          this.err("invalid-character-sequence-after-doctype-name");
          this.dtForceQuirks = true;
          this.pos--;
          this.state = 66 /* BogusDOCTYPE */;
        }
        return;
      case 55 /* AfterDOCTYPEPublicKeyword */:
        if (isWs(c))
          this.state = 56 /* BeforeDOCTYPEPublicIdentifier */;
        else if (c === ">") {
          this.err("missing-doctype-public-identifier");
          this.dtForceQuirks = true;
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else {
          this.err("missing-quote-before-doctype-public-identifier");
          this.pos--;
          this.state = 56 /* BeforeDOCTYPEPublicIdentifier */;
        }
        return;
      case 56 /* BeforeDOCTYPEPublicIdentifier */:
        if (isWs(c))
          return;
        else if (c === '"') {
          this.dtPublic = "";
          this.state = 57 /* DOCTYPEPublicIdentifierDouble */;
        } else if (c === "'") {
          this.dtPublic = "";
          this.state = 58 /* DOCTYPEPublicIdentifierSingle */;
        } else if (c === ">") {
          this.err("missing-doctype-public-identifier");
          this.dtForceQuirks = true;
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else {
          this.err("missing-quote-before-doctype-public-identifier");
          this.dtForceQuirks = true;
          this.pos--;
          this.state = 66 /* BogusDOCTYPE */;
        }
        return;
      case 57 /* DOCTYPEPublicIdentifierDouble */:
        if (c === '"')
          this.state = 59 /* AfterDOCTYPEPublicIdentifier */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.dtPublic += "�";
        } else if (c === ">") {
          this.err("abrupt-doctype-public-identifier");
          this.dtForceQuirks = true;
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else
          this.dtPublic += c;
        return;
      case 58 /* DOCTYPEPublicIdentifierSingle */:
        if (c === "'")
          this.state = 59 /* AfterDOCTYPEPublicIdentifier */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.dtPublic += "�";
        } else if (c === ">") {
          this.err("abrupt-doctype-public-identifier");
          this.dtForceQuirks = true;
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else
          this.dtPublic += c;
        return;
      case 59 /* AfterDOCTYPEPublicIdentifier */:
        if (isWs(c))
          this.state = 60 /* BetweenDOCTYPEPublicAndSystemIdentifiers */;
        else if (c === ">") {
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else if (c === '"') {
          this.err("missing-whitespace-between-doctype-public-and-system-identifiers");
          this.dtSystem = "";
          this.state = 63 /* DOCTYPESystemIdentifierDouble */;
        } else if (c === "'") {
          this.err("missing-whitespace-between-doctype-public-and-system-identifiers");
          this.dtSystem = "";
          this.state = 64 /* DOCTYPESystemIdentifierSingle */;
        } else {
          this.err("missing-quote-before-doctype-system-identifier");
          this.dtForceQuirks = true;
          this.pos--;
          this.state = 66 /* BogusDOCTYPE */;
        }
        return;
      case 60 /* BetweenDOCTYPEPublicAndSystemIdentifiers */:
        if (isWs(c))
          return;
        else if (c === ">") {
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else if (c === '"') {
          this.dtSystem = "";
          this.state = 63 /* DOCTYPESystemIdentifierDouble */;
        } else if (c === "'") {
          this.dtSystem = "";
          this.state = 64 /* DOCTYPESystemIdentifierSingle */;
        } else {
          this.err("missing-quote-before-doctype-system-identifier");
          this.dtForceQuirks = true;
          this.pos--;
          this.state = 66 /* BogusDOCTYPE */;
        }
        return;
      case 61 /* AfterDOCTYPESystemKeyword */:
        if (isWs(c))
          this.state = 62 /* BeforeDOCTYPESystemIdentifier */;
        else if (c === ">") {
          this.err("missing-doctype-system-identifier");
          this.dtForceQuirks = true;
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else {
          this.err("missing-quote-before-doctype-system-identifier");
          this.pos--;
          this.state = 62 /* BeforeDOCTYPESystemIdentifier */;
        }
        return;
      case 62 /* BeforeDOCTYPESystemIdentifier */:
        if (isWs(c))
          return;
        else if (c === '"') {
          this.dtSystem = "";
          this.state = 63 /* DOCTYPESystemIdentifierDouble */;
        } else if (c === "'") {
          this.dtSystem = "";
          this.state = 64 /* DOCTYPESystemIdentifierSingle */;
        } else if (c === ">") {
          this.err("missing-doctype-system-identifier");
          this.dtForceQuirks = true;
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else {
          this.err("missing-quote-before-doctype-system-identifier");
          this.dtForceQuirks = true;
          this.pos--;
          this.state = 66 /* BogusDOCTYPE */;
        }
        return;
      case 63 /* DOCTYPESystemIdentifierDouble */:
        if (c === '"')
          this.state = 65 /* AfterDOCTYPESystemIdentifier */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.dtSystem += "�";
        } else if (c === ">") {
          this.err("abrupt-doctype-system-identifier");
          this.dtForceQuirks = true;
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else
          this.dtSystem += c;
        return;
      case 64 /* DOCTYPESystemIdentifierSingle */:
        if (c === "'")
          this.state = 65 /* AfterDOCTYPESystemIdentifier */;
        else if (c === "\x00") {
          this.err("unexpected-null-character");
          this.dtSystem += "�";
        } else if (c === ">") {
          this.err("abrupt-doctype-system-identifier");
          this.dtForceQuirks = true;
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else
          this.dtSystem += c;
        return;
      case 65 /* AfterDOCTYPESystemIdentifier */:
        if (isWs(c))
          return;
        else if (c === ">") {
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else {
          this.err("unexpected-character-after-doctype-system-identifier");
          this.pos--;
          this.state = 66 /* BogusDOCTYPE */;
        }
        return;
      case 66 /* BogusDOCTYPE */:
        if (c === ">") {
          this.emitDoctype();
          this.state = 0 /* Data */;
        } else if (c === "\x00")
          this.err("unexpected-null-character");
        return;
      case 67 /* CDATASection */:
        if (c === "]")
          this.state = 68 /* CDATASectionBracket */;
        else
          this.chars += c;
        return;
      case 68 /* CDATASectionBracket */:
        if (c === "]")
          this.state = 69 /* CDATASectionEnd */;
        else {
          this.chars += "]";
          this.reconsume(67 /* CDATASection */, c);
        }
        return;
      case 69 /* CDATASectionEnd */:
        if (c === "]")
          this.chars += "]";
        else if (c === ">")
          this.state = 0 /* Data */;
        else {
          this.chars += "]]";
          this.reconsume(67 /* CDATASection */, c);
        }
        return;
    }
  }
  emitCurrentTag() {
    if (this.tagIsEnd)
      this.endTag(this.tagName);
    else
      this.startTag(this.tagName);
  }
  handleEndTagName(c, failState, matchReturnState) {
    if (isWs(c) && this.tempBuffer === this.appropriateEndTag) {
      this.state = 31 /* BeforeAttributeName */;
      return;
    }
    if (c === "/" && this.tempBuffer === this.appropriateEndTag) {
      this.state = 39 /* SelfClosingStartTag */;
      return;
    }
    if (c === ">" && this.tempBuffer === this.appropriateEndTag) {
      this.endTag(this.tagName);
      this.state = 0 /* Data */;
      return;
    }
    if (c >= "a" && c <= "z" || c >= "A" && c <= "Z") {
      this.tagName += c.toLowerCase();
      this.tempBuffer += c.toLowerCase();
      this.tempBufferRaw += c;
      return;
    }
    this.chars += this.tagPrefix + this.tempBuffer;
    this.tempBuffer = "";
    this.reconsume(failState, c);
  }
  peek(offset) {
    const i = this.pos + offset;
    return i < this.input.length ? this.input[i] : null;
  }
  peekAscii(offset, s) {
    const i = this.pos + offset;
    if (i + s.length > this.input.length)
      return false;
    return this.input.slice(i, i + s.length) === s;
  }
  peekAsciiIgnoreCase(offset, s) {
    const i = this.pos + offset;
    if (i + s.length > this.input.length)
      return false;
    return this.input.slice(i, i + s.length).toLowerCase() === s;
  }
  eof() {
    switch (this.state) {
      case 0 /* Data */:
      case 1 /* RCDATA */:
      case 2 /* RAWTEXT */:
      case 3 /* ScriptData */:
      case 4 /* PLAINTEXT */:
      case 19 /* ScriptDataEscaped */:
      case 20 /* ScriptDataEscapedDash */:
      case 21 /* ScriptDataEscapedDashDash */:
      case 26 /* ScriptDataDoubleEscaped */:
      case 27 /* ScriptDataDoubleEscapedDash */:
      case 28 /* ScriptDataDoubleEscapedDashDash */:
      case 17 /* ScriptDataEscapeStart */:
      case 18 /* ScriptDataEscapeStartDash */:
      case 25 /* ScriptDataDoubleEscapeStart */:
      case 30 /* ScriptDataDoubleEscapeEnd */:
        return;
      case 5 /* TagOpen */:
        this.err("eof-before-tag-name");
        this.chars += "<";
        return;
      case 6 /* EndTagOpen */:
        this.err("eof-before-tag-name");
        this.chars += "</";
        return;
      case 7 /* TagName */:
      case 31 /* BeforeAttributeName */:
      case 32 /* AttributeName */:
      case 33 /* AfterAttributeName */:
      case 34 /* BeforeAttributeValue */:
      case 35 /* AttributeValueDouble */:
      case 36 /* AttributeValueSingle */:
      case 37 /* AttributeValueUnquoted */:
      case 38 /* AfterAttributeValueQuoted */:
      case 39 /* SelfClosingStartTag */:
        this.err("eof-in-tag");
        return;
      case 8 /* RCDATALessThanSign */:
      case 11 /* RAWTEXTLessThanSign */:
      case 14 /* ScriptDataLessThanSign */:
      case 22 /* ScriptDataEscapedLessThanSign */:
        this.chars += "<";
        return;
      case 29 /* ScriptDataDoubleEscapedLessThanSign */:
        return;
      case 9 /* RCDATAEndTagOpen */:
      case 12 /* RAWTEXTEndTagOpen */:
      case 15 /* ScriptDataEndTagOpen */:
      case 23 /* ScriptDataEscapedEndTagOpen */:
        this.chars += "</";
        return;
      case 10 /* RCDATAEndTagName */:
      case 13 /* RAWTEXTEndTagName */:
      case 16 /* ScriptDataEndTagName */:
      case 24 /* ScriptDataEscapedEndTagName */:
        this.chars += this.tagPrefix + (this.tempBufferRaw || this.tempBuffer);
        this.tempBuffer = "";
        this.tempBufferRaw = "";
        return;
      case 40 /* BogusComment */:
      case 42 /* CommentStart */:
      case 43 /* CommentStartDash */:
      case 44 /* Comment */:
      case 45 /* CommentLessThanSign */:
      case 46 /* CommentLessThanSignBang */:
      case 47 /* CommentLessThanSignBangDash */:
      case 48 /* CommentLessThanSignBangDashDash */:
      case 49 /* CommentEndDash */:
      case 50 /* CommentEnd */:
      case 51 /* CommentEndBang */:
        this.err("eof-in-comment");
        this.emitComment();
        return;
      case 41 /* MarkupDeclarationOpen */:
        this.err("eof-in-comment");
        this.commentData = "";
        this.emitComment();
        return;
      case 52 /* BeforeDOCTYPEName */:
      case 53 /* DOCTYPEName */:
      case 54 /* AfterDOCTYPEName */:
      case 55 /* AfterDOCTYPEPublicKeyword */:
      case 56 /* BeforeDOCTYPEPublicIdentifier */:
      case 57 /* DOCTYPEPublicIdentifierDouble */:
      case 58 /* DOCTYPEPublicIdentifierSingle */:
      case 59 /* AfterDOCTYPEPublicIdentifier */:
      case 60 /* BetweenDOCTYPEPublicAndSystemIdentifiers */:
      case 61 /* AfterDOCTYPESystemKeyword */:
      case 62 /* BeforeDOCTYPESystemIdentifier */:
      case 63 /* DOCTYPESystemIdentifierDouble */:
      case 64 /* DOCTYPESystemIdentifierSingle */:
      case 65 /* AfterDOCTYPESystemIdentifier */:
        this.err("eof-in-doctype");
        this.dtForceQuirks = true;
        this.emitDoctype();
        return;
      case 66 /* BogusDOCTYPE */:
        this.err("eof-in-doctype");
        this.emitDoctype();
        return;
      case 67 /* CDATASection */:
        return;
      case 68 /* CDATASectionBracket */:
        this.chars += "]";
        return;
      case 69 /* CDATASectionEnd */:
        this.chars += "]]";
        return;
    }
  }
}
function initialStateFromSuiteName(name) {
  switch (name) {
    case "Data state":
      return 0 /* Data */;
    case "RCDATA state":
      return 1 /* RCDATA */;
    case "RAWTEXT state":
      return 2 /* RAWTEXT */;
    case "Script data state":
      return 3 /* ScriptData */;
    case "Script data escaped state":
      return 19 /* ScriptDataEscaped */;
    case "PLAINTEXT state":
      return 4 /* PLAINTEXT */;
    case "CDATA section state":
      return 67 /* CDATASection */;
    default:
      return 0 /* Data */;
  }
}
function tokenizeHtml(input, opts = {}) {
  return new Tokenizer(input, opts).tokenize();
}
// src/dom/node.ts
class BNode {
  kind;
  ns = "";
  name = "";
  attrs = [];
  data = "";
  pub = "";
  sys = "";
  children = [];
  parent = null;
  tmplContent = null;
  constructor(kind, name = "", ns = "") {
    this.kind = kind;
    this.name = name;
    this.ns = ns;
    if (kind === 1 /* Element */ && name === "template" && ns === "") {
      const content = new BNode(5 /* Fragment */);
      content.parent = this;
      this.tmplContent = content;
    }
  }
}
function createDocument() {
  return new BNode(0 /* Document */);
}
function createFragment() {
  return new BNode(5 /* Fragment */);
}
function createElement(name, ns = "") {
  return new BNode(1 /* Element */, name, ns);
}
function createText(data) {
  const n = new BNode(2 /* Text */);
  n.data = data;
  return n;
}
function createComment(data) {
  const n = new BNode(3 /* Comment */);
  n.data = data;
  return n;
}
function createDoctype(name, pub, sys) {
  const n = new BNode(4 /* Doctype */, name);
  n.pub = pub;
  n.sys = sys;
  return n;
}
function appendChild(parent, child) {
  child.parent = parent;
  parent.children.push(child);
  return child;
}
function insertBefore(parent, child, ref) {
  child.parent = parent;
  if (ref === null) {
    parent.children.push(child);
  } else {
    const i = parent.children.indexOf(ref);
    if (i < 0)
      parent.children.push(child);
    else
      parent.children.splice(i, 0, child);
  }
  return child;
}
function removeChild(child) {
  if (child.parent) {
    const i = child.parent.children.indexOf(child);
    if (i >= 0)
      child.parent.children.splice(i, 1);
    child.parent = null;
  }
}
function getAttr(el, local) {
  for (const a of el.attrs) {
    if (a.ns === "" && a.local === local)
      return a;
  }
  return null;
}
function setAttr(el, ns, local, value) {
  for (const a of el.attrs) {
    if (a.ns === ns && a.local === local)
      return;
  }
  el.attrs.push({ ns, local, value });
}

// src/html/tree.ts
var WS = new Set([" ", "\t", `
`, "\f"]);
var SPECIAL = new Set([
  "address",
  "applet",
  "area",
  "article",
  "aside",
  "base",
  "basefont",
  "bgsound",
  "blockquote",
  "body",
  "br",
  "button",
  "caption",
  "center",
  "col",
  "colgroup",
  "dd",
  "details",
  "dir",
  "div",
  "dl",
  "dt",
  "embed",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "frame",
  "frameset",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "iframe",
  "img",
  "input",
  "keygen",
  "li",
  "link",
  "listing",
  "main",
  "marquee",
  "menu",
  "meta",
  "meter",
  "nav",
  "noembed",
  "noframes",
  "noscript",
  "object",
  "ol",
  "p",
  "param",
  "plaintext",
  "pre",
  "script",
  "search",
  "section",
  "select",
  "source",
  "style",
  "summary",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "title",
  "tr",
  "track",
  "ul",
  "wbr",
  "xmp",
  "mi",
  "mo",
  "mn",
  "ms",
  "mtext",
  "annotation-xml",
  "foreignObject",
  "desc",
  "title"
]);
var BREAKOUT = new Set([
  "b",
  "big",
  "blockquote",
  "body",
  "br",
  "center",
  "code",
  "dd",
  "div",
  "dl",
  "dt",
  "em",
  "embed",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "hr",
  "i",
  "img",
  "li",
  "listing",
  "menu",
  "meta",
  "nobr",
  "ol",
  "p",
  "pre",
  "ruby",
  "s",
  "small",
  "span",
  "strong",
  "strike",
  "sub",
  "sup",
  "table",
  "tt",
  "u",
  "ul"
]);
var SVG_TAG_ADJUST = {
  altglyph: "altGlyph",
  altglyphdef: "altGlyphDef",
  altglyphitem: "altGlyphItem",
  animatecolor: "animateColor",
  animatemotion: "animateMotion",
  animatetransform: "animateTransform",
  clippath: "clipPath",
  feblend: "feBlend",
  fecolormatrix: "feColorMatrix",
  fecomponenttransfer: "feComponentTransfer",
  fecomposite: "feComposite",
  feconvolvematrix: "feConvolveMatrix",
  fediffuselighting: "feDiffuseLighting",
  fedisplacementmap: "feDisplacementMap",
  fedistantlight: "feDistantLight",
  fedropshadow: "feDropShadow",
  feflood: "feFlood",
  fefunca: "feFuncA",
  fefuncb: "feFuncB",
  fefuncg: "feFuncG",
  fefuncr: "feFuncR",
  fegaussianblur: "feGaussianBlur",
  feimage: "feImage",
  femerge: "feMerge",
  femergenode: "feMergeNode",
  femorphology: "feMorphology",
  feoffset: "feOffset",
  fepointlight: "fePointLight",
  fespecularlighting: "feSpecularLighting",
  fespotlight: "feSpotLight",
  fetile: "feTile",
  feturbulence: "feTurbulence",
  foreignobject: "foreignObject",
  glyphref: "glyphRef",
  lineargradient: "linearGradient",
  radialgradient: "radialGradient",
  textpath: "textPath"
};
var SVG_ATTR_ADJUST = {
  "xlink:actuate": { ns: "xlink", local: "actuate" },
  "xlink:arcrole": { ns: "xlink", local: "arcrole" },
  "xlink:href": { ns: "xlink", local: "href" },
  "xlink:role": { ns: "xlink", local: "role" },
  "xlink:show": { ns: "xlink", local: "show" },
  "xlink:title": { ns: "xlink", local: "title" },
  "xlink:type": { ns: "xlink", local: "type" },
  "xml:lang": { ns: "xml", local: "lang" },
  "xml:space": { ns: "xml", local: "space" },
  "xmlns:xlink": { ns: "xmlns", local: "xlink" }
};
var MATH_ATTR_ADJUST = {
  definitionurl: { ns: "", local: "definitionURL" }
};
var QUIRKS_PUBLIC_PREFIXES = [
  "+//Silmaril//dtd html Pro v0r11 19970101//EN",
  "-//AS//DTD HTML 3.0 asWedit + extensions//EN",
  "-//AdvaSoft Ltd//DTD HTML 3.0 asWedit + extensions//EN",
  "-//IETF//DTD HTML 2.0 Level 1//EN",
  "-//IETF//DTD HTML 2.0 Level 2//EN",
  "-//IETF//DTD HTML 2.0 Strict Level 1//EN",
  "-//IETF//DTD HTML 2.0 Strict Level 2//EN",
  "-//IETF//DTD HTML 2.0 Strict//EN",
  "-//IETF//DTD HTML 2.0//EN",
  "-//IETF//DTD HTML 3.0//EN",
  "-//IETF//DTD HTML 3.2 Final//EN",
  "-//IETF//DTD HTML 3.2//EN",
  "-//IETF//DTD HTML 3//EN",
  "-//IETF//DTD HTML Level 0//EN",
  "-//IETF//DTD HTML Level 1//EN",
  "-//IETF//DTD HTML Level 2//EN",
  "-//IETF//DTD HTML Level 3//EN",
  "-//IETF//DTD HTML Strict Level 0//EN",
  "-//IETF//DTD HTML Strict Level 1//EN",
  "-//IETF//DTD HTML Strict Level 2//EN",
  "-//IETF//DTD HTML Strict Level 3//EN",
  "-//IETF//DTD HTML Strict//EN",
  "-//IETF//DTD HTML//EN",
  "-//Metrius//DTD Metrius Presentational//EN",
  "-//Microsoft//DTD Internet Explorer 2.0 HTML Strict//EN",
  "-//Microsoft//DTD Internet Explorer 2.0 HTML//EN",
  "-//Microsoft//DTD Internet Explorer 2.0 Tables//EN",
  "-//Microsoft//DTD Internet Explorer 3.0 HTML Strict//EN",
  "-//Microsoft//DTD Internet Explorer 3.0 HTML//EN",
  "-//Microsoft//DTD Internet Explorer 3.0 Tables//EN",
  "-//Netscape Comm. Corp.//DTD HTML//EN",
  "-//Netscape Comm. Corp.//DTD Strict HTML//EN",
  "-//O'Reilly and Associates//DTD HTML 2.0//EN",
  "-//O'Reilly and Associates//DTD HTML Extended 1.0//EN",
  "-//O'Reilly and Associates//DTD HTML Extended Relaxed 1.0//EN",
  "-//SQ//DTD HTML 2.0 HotMetal Pro +//EN",
  "-//SoftQuad Software//DTD HoTMetaL PRO 6.0::19990601::extensions to HTML 4.0//EN",
  "-//SoftQuad//DTD HoTMetaL PRO 4.0::19971010::extensions to HTML 4.0//EN",
  "-//Spyglass//DTD HTML 2.0 Extended//EN",
  "-//Sun Microsystems Corp.//DTD HotJava HTML//EN",
  "-//Sun Microsystems Corp.//DTD HotJava Strict HTML//EN",
  "-//W3C//DTD HTML 3.19990712//EN",
  "-//W3C//DTD HTML 3.2 Draft//EN",
  "-//W3C//DTD HTML 3.2 Final//EN",
  "-//W3C//DTD HTML 3.2//EN",
  "-//W3C//DTD HTML 1997-12//EN",
  "-//W3C//DTD HTML 4.0 Draft//EN",
  "-//W3C//DTD HTML 4.0 Frameset//EN",
  "-//W3C//DTD HTML 4.0 Transitional//EN",
  "-//W3C//DTD HTML 4.0//EN",
  "-//W3C//DTD HTML 4.01 Frameset//EN",
  "-//W3C//DTD HTML 4.01 Transitional//EN",
  "-//W3C//DTD HTML 4.01//EN",
  "-//W3C//DTD HTML Experimental 19960712//EN",
  "-//W3C//DTD HTML Experimental 970421//EN",
  "-//W3C//DTD W3 HTML//EN",
  "-//W3O//DTD W3 HTML 3.0//EN",
  "-//WebTechs//DTD Mozilla HTML 2.0//EN",
  "-//WebTechs//DTD Mozilla HTML//EN",
  "-/W3C/DTD HTML 4.0 Transitional/EN",
  "HTML"
];
var QUIRKS_SYSTEMS = new Set([
  "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd"
]);
var QUIRKS_SYSTEM_MISSING_PREFIXES = [
  "-//W3C//DTD HTML 4.01 Frameset//",
  "-//W3C//DTD HTML 4.01 Transitional//"
];
var IBM_SYSTEM = "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd";
var NOQUIRKS_SYSTEM_OVERRIDE = new Set([IBM_SYSTEM]);

class TreeBuilder {
  doc = createDocument();
  open = [];
  fmt = [];
  headPtr = null;
  formPtr = null;
  mode = 0 /* Initial */;
  origMode = 0 /* Initial */;
  tmplModes = [];
  framesetOk = true;
  quirks = false;
  skipLF = false;
  pendingTable = [];
  pendingHasNonWs = false;
  pendingSavedMode = 0 /* Initial */;
  tok;
  scripting;
  errors = [];
  fragCtx = null;
  fragRoot = null;
  fragClone = null;
  constructor(input, opts) {
    this.tok = new Tokenizer(input, { cdataAllowed: false });
    this.scripting = opts.scripting ?? false;
  }
  static parse(input, opts = {}) {
    const tb = new TreeBuilder(input, opts);
    tb.run();
    return { doc: tb.doc, errors: tb.errors };
  }
  static parseFragment(context, input, opts = {}) {
    const tb = new TreeBuilder(input, opts);
    tb.initFragment(context);
    tb.run();
    const htmlRoot = tb.open[0];
    let source;
    if (context.ns === "" && context.name === "template" && tb.fragClone && tb.fragClone.tmplContent) {
      source = tb.fragClone.tmplContent;
    } else if (tb.fragClone !== null && tb.open.includes(tb.fragClone)) {
      source = tb.fragClone;
    } else {
      source = htmlRoot;
    }
    const clone = tb.fragClone;
    if (clone) {
      const kids = context.ns === "" && context.name === "template" ? clone.tmplContent ? clone.tmplContent.children : [] : clone.children;
      clone.children = [];
      if (clone.tmplContent)
        clone.tmplContent.children = [];
      const i = tb.fragRoot.children.indexOf(clone);
      if (i >= 0)
        tb.fragRoot.children.splice(i, 1);
      for (const k of kids) {
        k.parent = tb.fragRoot;
        tb.fragRoot.children.push(k);
      }
      if (!tb.open.includes(clone)) {
        for (const c of htmlRoot.children) {
          c.parent = tb.fragRoot;
          tb.fragRoot.children.push(c);
        }
        htmlRoot.children = [];
      }
    } else {
      for (const c of htmlRoot.children) {
        c.parent = tb.fragRoot;
        tb.fragRoot.children.push(c);
      }
      htmlRoot.children = [];
    }
    return { frag: tb.fragRoot, errors: tb.errors };
  }
  run() {
    if (this.fragCtx) {}
    for (;; ) {
      const t = this.tok.nextToken();
      if (t === null)
        break;
      if (t[0] === "EOF") {
        this.processEof();
        break;
      }
      this.dispatch(t);
    }
  }
  processEof() {
    this.dispatchEof();
  }
  dispatchEof() {
    switch (this.mode) {
      case 0 /* Initial */:
        this.err("expected-doctype-but-got-eof");
        this.quirks = true;
        this.mode = 1 /* BeforeHtml */;
        this.dispatchEof();
        return;
      case 1 /* BeforeHtml */:
        this.err("expected-doctype-but-got-eof");
        this.insertImpliedHtml();
        this.mode = 2 /* BeforeHead */;
        this.dispatchEof();
        return;
      case 2 /* BeforeHead */:
        this.err("expected-head-but-got-eof");
        this.headPtr = this.processStartTag("head", []);
        this.mode = 3 /* InHead */;
        this.dispatchEof();
        return;
      case 3 /* InHead */:
      case 4 /* InHeadNoscript */:
        this.popCurrent();
        this.mode = 5 /* AfterHead */;
        this.dispatchEof();
        return;
      case 5 /* AfterHead */:
        this.processStartTag("body", []);
        this.framesetOk = false;
        this.mode = 6 /* InBody */;
        this.dispatchEof();
        return;
      case 6 /* InBody */:
      case 18 /* AfterBody */:
      case 21 /* AfterAfterBody */:
      case 19 /* InFrameset */:
      case 20 /* AfterFrameset */:
      case 22 /* AfterAfterFrameset */:
      case 15 /* InSelect */:
      case 16 /* InSelectInTable */:
        return;
      case 7 /* Text */: {
        this.err("eof-in-text");
        if (this.open.length > 1)
          this.popCurrent();
        this.mode = this.origMode;
        this.dispatchEof();
        return;
      }
      case 9 /* InTableText */: {
        this.flushPendingTable();
        this.mode = this.pendingSavedMode;
        this.dispatchEof();
        return;
      }
      case 8 /* InTable */:
      case 10 /* InCaption */:
      case 11 /* InColumnGroup */:
      case 12 /* InTableBody */:
      case 13 /* InRow */:
      case 14 /* InCell */:
        this.processEofLikeInBody();
        return;
      case 17 /* InTemplate */: {
        if (!this.tmplModes.length)
          return;
        this.err("eof-in-template");
        while (this.currentNode().name !== "template")
          this.popCurrent();
        this.popCurrent();
        this.tmplModes.pop();
        this.resetInsertionMode();
        this.dispatchEof();
        return;
      }
    }
  }
  processEofLikeInBody() {
    return;
  }
  err(code) {
    this.errors.push(code);
  }
  currentNode() {
    return this.open[this.open.length - 1];
  }
  isHtmlNamespace(n) {
    return n.ns === "";
  }
  isMathTextIP(n) {
    return n.ns === "math" && ["mi", "mo", "mn", "ms", "mtext"].includes(n.name);
  }
  isHtmlIP(n) {
    if (n.ns === "svg" && ["foreignObject", "desc", "title"].includes(n.name))
      return true;
    if (n.ns === "math" && n.name === "annotation-xml") {
      for (const a of n.attrs) {
        if (a.local === "encoding" && a.ns === "") {
          const v = a.value.toLowerCase();
          if (v === "text/html" || v === "application/xhtml+xml")
            return true;
        }
      }
    }
    return false;
  }
  dispatch(t) {
    const cur = this.open.length > 0 ? this.currentNode() : null;
    const htmlContent = cur === null || cur.ns === "" || this.isMathTextIP(cur) && (t[0] === "Character" || t[0] === "StartTag" && t[1] !== "mglyph" && t[1] !== "malignmark") || cur.ns === "math" && cur.name === "annotation-xml" && t[0] === "StartTag" && t[1] === "svg" || this.isHtmlIP(cur) && (t[0] === "Character" || t[0] === "StartTag");
    if (htmlContent) {
      this.dispatchInMode(t);
      return;
    }
    this.foreignContent(t);
  }
  dispatchInMode(t) {
    switch (this.mode) {
      case 0 /* Initial */:
        this.initialMode(t);
        break;
      case 1 /* BeforeHtml */:
        this.beforeHtmlMode(t);
        break;
      case 2 /* BeforeHead */:
        this.beforeHeadMode(t);
        break;
      case 3 /* InHead */:
        this.inHeadMode(t);
        break;
      case 4 /* InHeadNoscript */:
        this.inHeadNoscriptMode(t);
        break;
      case 5 /* AfterHead */:
        this.afterHeadMode(t);
        break;
      case 6 /* InBody */:
        this.inBodyMode(t);
        break;
      case 7 /* Text */:
        this.textMode(t);
        break;
      case 8 /* InTable */:
        this.inTableMode(t);
        break;
      case 9 /* InTableText */:
        this.inTableTextMode(t);
        break;
      case 10 /* InCaption */:
        this.inCaptionMode(t);
        break;
      case 11 /* InColumnGroup */:
        this.inColumnGroupMode(t);
        break;
      case 12 /* InTableBody */:
        this.inTableBodyMode(t);
        break;
      case 13 /* InRow */:
        this.inRowMode(t);
        break;
      case 14 /* InCell */:
        this.inCellMode(t);
        break;
      case 15 /* InSelect */:
        this.inSelectMode(t);
        break;
      case 16 /* InSelectInTable */:
        this.inSelectMode(t, true);
        break;
      case 17 /* InTemplate */:
        this.inTemplateMode(t);
        break;
      case 18 /* AfterBody */:
        this.afterBodyMode(t);
        break;
      case 19 /* InFrameset */:
        this.inFramesetMode(t);
        break;
      case 20 /* AfterFrameset */:
        this.afterFramesetMode(t);
        break;
      case 21 /* AfterAfterBody */:
        this.afterAfterBodyMode(t);
        break;
      case 22 /* AfterAfterFrameset */:
        this.afterAfterFramesetMode(t);
        break;
    }
  }
  fosterParenting = false;
  fosterParentRequired() {
    if (!this.fosterParenting)
      return false;
    const n = this.currentNode();
    return this.isHtmlNamespace(n) && (n.name === "table" || n.name === "tbody" || n.name === "tfoot" || n.name === "thead" || n.name === "tr");
  }
  appropriatePlace() {
    const target = this.currentNode();
    let parent;
    let ref;
    if (this.fosterParentRequired()) {
      let lastTemplateOrTable = null;
      for (let i = this.open.length - 1;i >= 0; i--) {
        const n = this.open[i];
        if (n.ns === "" && (n.name === "table" || n.name === "template")) {
          lastTemplateOrTable = n;
          break;
        }
      }
      if (lastTemplateOrTable === null) {
        if (this.fragCtx && this.fragClone) {
          parent = this.fragRoot;
          ref = this.fragClone;
        } else {
          parent = this.open[0];
          ref = null;
        }
      } else if (lastTemplateOrTable.name === "template") {
        parent = lastTemplateOrTable;
        ref = null;
      } else if (lastTemplateOrTable.parent !== null) {
        parent = lastTemplateOrTable.parent;
        ref = lastTemplateOrTable;
      } else {
        if (this.fragClone && lastTemplateOrTable === this.fragClone) {
          parent = this.fragRoot;
          ref = this.fragClone;
        } else {
          const idx = this.open.indexOf(lastTemplateOrTable);
          parent = idx > 0 ? this.open[idx - 1] : this.fragClone ?? this.open[0];
          ref = null;
        }
      }
    } else {
      parent = target;
      ref = null;
    }
    if (parent.kind === 1 /* Element */ && parent.name === "template" && parent.ns === "" && parent.tmplContent) {
      parent = parent.tmplContent;
      ref = null;
    }
    return { parent, ref };
  }
  insertChar(data) {
    const { parent, ref } = this.appropriatePlace();
    if (parent.kind === 0 /* Document */ && parent.children.length === 0 && !this.fragCtx) {
      this.err("character-before-html");
      return;
    }
    const last = ref ? ref.parent.children[ref.parent.children.indexOf(ref) - 1] : parent.children[parent.children.length - 1];
    if (last && last.kind === 2 /* Text */ && last.parent === parent) {
      last.data += data;
      return;
    }
    const tn = createText(data);
    insertBefore(parent, tn, ref);
  }
  insertCommentAt(data, parent, ref) {
    insertBefore(parent, createComment(data), ref);
  }
  insertCommentToken(data) {
    const { parent, ref } = this.appropriatePlace();
    this.insertCommentAt(data, parent, ref);
  }
  createElementFor(name, attrs, ns) {
    const el = createElement(name, ns);
    for (const a of attrs)
      setAttr(el, a.ns, a.name, a.value);
    return el;
  }
  insertElement(name, attrs, ns = "") {
    const el = this.createElementFor(name, attrs, ns);
    const { parent, ref } = this.appropriatePlace();
    insertBefore(parent, el, ref);
    this.open.push(el);
    this.tok.setCdataAllowed(el.ns !== "");
    return el;
  }
  insertVoidElement(name, attrs) {
    const el = this.createElementFor(name, attrs, "");
    const { parent, ref } = this.appropriatePlace();
    insertBefore(parent, el, ref);
    return el;
  }
  popCurrent() {
    const n = this.open.pop();
    this.tok.setCdataAllowed(this.open.length > 0 && this.currentNode().ns !== "");
    return n;
  }
  popUntilPopped(name) {
    while (this.open.length > 0) {
      const n = this.popCurrent();
      if (n.name === name && n.ns === "")
        return;
    }
  }
  popUntilPoppedAny(names) {
    while (this.open.length > 0) {
      const n = this.popCurrent();
      if (n.ns === "" && names.includes(n.name))
        return;
    }
  }
  hasInScope(name) {
    return this.hasElementInScopeSimple([name]);
  }
  hasElementInScopeSimple(names, extraTerminators = []) {
    for (let i = this.open.length - 1;i >= 0; i--) {
      const n = this.open[i];
      if (n.ns === "" && names.includes(n.name))
        return true;
      if (n.ns === "" && (SCOPE_TERMINATORS.includes(n.name) || extraTerminators.includes(n.name)))
        return false;
      if (n.ns === "math" && MATH_SCOPE_TERMINATORS.includes(n.name))
        return false;
      if (n.ns === "svg" && (n.name === "foreignObject" || n.name === "desc" || n.name === "title"))
        return false;
    }
    return false;
  }
  hasInButtonScope(name) {
    return this.hasElementInScopeSimple([name], BUTTON_EXTRA);
  }
  hasInListItemScope(name) {
    return this.hasElementInScopeSimple([name], LIST_ITEM_EXTRA);
  }
  hasInTableScope(name) {
    for (let i = this.open.length - 1;i >= 0; i--) {
      const n = this.open[i];
      if (n.ns === "" && n.name === name)
        return true;
      if (n.ns === "" && (n.name === "html" || n.name === "table" || n.name === "template"))
        return false;
      if (n.ns === "math" && MATH_SCOPE_TERMINATORS.includes(n.name))
        return false;
      if (n.ns === "svg" && (n.name === "foreignObject" || n.name === "desc" || n.name === "title"))
        return false;
    }
    return false;
  }
  hasInSelectScope(name) {
    for (let i = this.open.length - 1;i >= 0; i--) {
      const n = this.open[i];
      if (n.ns === "" && n.name === name)
        return true;
      if (n.ns === "" && (n.name === "option" || n.name === "optgroup"))
        continue;
      return false;
    }
    return false;
  }
  closePElement() {
    if (this.hasInButtonScope("p")) {
      this.generateImpliedEndTags(["p"]);
      this.popUntilPopped("p");
    }
  }
  generateImpliedEndTags(except = []) {
    for (;; ) {
      const n = this.currentNode();
      if (n.ns === "" && !except.includes(n.name) && IMPLIED_END_TAGS.includes(n.name)) {
        this.popCurrent();
      } else
        return;
    }
  }
  reconstructFmt() {
    if (this.fmt.length === 0)
      return;
    const lastEntry = this.fmt[this.fmt.length - 1];
    if (lastEntry === null || this.open.includes(lastEntry))
      return;
    let entryIdx = this.fmt.length - 1;
    let entry = this.fmt[entryIdx];
    while (entryIdx > 0) {
      const prev = this.fmt[entryIdx - 1];
      if (prev === null || this.open.includes(prev))
        break;
      entryIdx--;
      entry = prev;
    }
    for (;; ) {
      const clone = this.cloneElement(entry);
      const { parent, ref } = this.appropriatePlace();
      insertBefore(parent, clone, ref);
      this.open.push(clone);
      this.fmt[entryIdx] = clone;
      if (entryIdx === this.fmt.length - 1)
        return;
      entryIdx++;
      entry = this.fmt[entryIdx];
    }
  }
  cloneElement(src) {
    const el = createElement(src.name, src.ns);
    for (const a of src.attrs)
      el.attrs.push({ ns: a.ns, local: a.local, value: a.value });
    return el;
  }
  pushFmt(el) {
    let count = 0;
    for (const e of this.fmt) {
      if (e !== null && e.name === el.name && e.ns === el.ns && attrsEqual(e.attrs, el.attrs)) {
        count++;
        if (count >= 3) {
          const idx = this.fmt.indexOf(e);
          this.fmt.splice(idx, 1);
          break;
        }
      }
    }
    this.fmt.push(el);
  }
  clearFmtToMarker() {
    while (this.fmt.length > 0) {
      const e = this.fmt.pop();
      if (e === null)
        return;
    }
  }
  insertImpliedHtml() {
    const html = createElement("html");
    appendChild(this.doc, html);
    this.open.push(html);
  }
  initFragment(context) {
    this.fragCtx = context;
    this.fragRoot = createFragment();
    const html = createElement("html");
    this.open.push(html);
    this.fragClone = null;
    const cname = context.name;
    const cns = context.ns;
    if (cns === "" && cname === "template") {
      this.tmplModes.push(17 /* InTemplate */);
      this.mode = 17 /* InTemplate */;
    } else if (cns === "" && cname === "html") {
      this.mode = 2 /* BeforeHead */;
    } else if (cns === "" && cname === "title" || cns === "" && cname === "textarea") {
      this.tok.switchToRcdata();
      this.mode = 7 /* Text */;
    } else if (cns === "" && (cname === "style" || cname === "xmp" || cname === "iframe" || cname === "noembed" || cname === "noframes" || cname === "noscript" && this.scripting)) {
      this.tok.switchToRawtext();
      this.mode = 7 /* Text */;
    } else if (cns === "" && cname === "script") {
      this.tok.switchToScriptData();
      this.mode = 7 /* Text */;
    } else if (cns === "" && cname === "noscript") {
      this.mode = 4 /* InHeadNoscript */;
    } else if (cns === "" && cname === "colgroup") {
      this.mode = 11 /* InColumnGroup */;
    } else if (cns === "" && cname === "select") {
      this.mode = 15 /* InSelect */;
    } else if (cns === "" && cname === "tbody" || cns === "" && cname === "tfoot" || cns === "" && cname === "thead") {
      this.mode = 12 /* InTableBody */;
    } else if (cns === "" && cname === "tr") {
      this.mode = 13 /* InRow */;
    } else if (cns === "" && cname === "td" || cns === "" && cname === "th") {
      this.mode = 14 /* InCell */;
    } else if (cns === "" && cname === "caption") {
      this.mode = 10 /* InCaption */;
    } else if (cns === "" && cname === "table") {
      this.mode = 8 /* InTable */;
    } else {
      this.mode = 6 /* InBody */;
    }
    if (!(cns === "" && cname === "html")) {
      const clone = this.cloneElement(createElement(cname, cns));
      this.open.push(clone);
      this.fragClone = clone;
      appendChild(this.fragRoot, clone);
    }
  }
  resetInsertionMode() {
    let last = false;
    for (let i = this.open.length - 1;i >= 0; i--) {
      let node = this.open[i];
      if (i === 0) {
        last = true;
        if (this.fragCtx)
          node = createElement(this.fragCtx.name, this.fragCtx.ns);
      }
      if (node.ns !== "")
        continue;
      switch (node.name) {
        case "select":
          this.mode = 15 /* InSelect */;
          return;
        case "td":
        case "th":
          if (!last) {
            this.mode = 14 /* InCell */;
            return;
          }
          break;
        case "tr":
          if (!last) {
            this.mode = 13 /* InRow */;
            return;
          }
          break;
        case "tbody":
        case "tfoot":
        case "thead":
          if (!last) {
            this.mode = 12 /* InTableBody */;
            return;
          }
          break;
        case "caption":
          if (!last) {
            this.mode = 10 /* InCaption */;
            return;
          }
          break;
        case "colgroup":
          this.mode = 11 /* InColumnGroup */;
          return;
        case "table":
          this.mode = 8 /* InTable */;
          return;
        case "template":
          this.mode = this.tmplModes[this.tmplModes.length - 1] ?? 17 /* InTemplate */;
          return;
        case "head":
          if (!last) {
            this.mode = 3 /* InHead */;
            return;
          }
          break;
        case "body":
          this.mode = 6 /* InBody */;
          return;
        case "frameset":
          this.mode = 19 /* InFrameset */;
          return;
        case "html":
          this.mode = this.headPtr === null ? 2 /* BeforeHead */ : 5 /* AfterHead */;
          return;
        default:
          break;
      }
      if (last) {
        this.mode = 6 /* InBody */;
        return;
      }
    }
  }
  genericRawText(name, attrs, _orig) {
    this.insertElement(name, attrs);
    this.tok.switchToRawtext();
    this.origMode = this.mode;
    this.mode = 7 /* Text */;
  }
  genericRcdata(name, attrs, _orig) {
    this.insertElement(name, attrs);
    this.tok.switchToRcdata();
    this.origMode = this.mode;
    this.mode = 7 /* Text */;
  }
  genericScriptData(name, attrs, _orig) {
    this.insertElement(name, attrs);
    this.tok.switchToScriptData();
    this.origMode = this.mode;
    this.mode = 7 /* Text */;
  }
  clearStackBackTo(names) {
    for (;; ) {
      const n = this.currentNode();
      if (n.ns === "" && names.includes(n.name))
        return;
      if (n.ns === "" && (n.name === "html" || n.name === "template"))
        return;
      if (this.open.length <= 1)
        return;
      this.popCurrent();
    }
  }
  foreignContent(t) {
    const cur = this.currentNode();
    if (t[0] === "Character") {
      let data = t[1];
      if (data.includes("\x00")) {
        this.err("invalid-character-in-foreign-content");
        data = data.replace(/\u0000/g, "�");
      }
      if (data)
        this.insertChar(data);
      return;
    }
    if (t[0] === "Comment") {
      this.insertCommentToken(t[1]);
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs, selfClosing] = t;
      const fontAttrs = name === "font" && (() => {
        for (const k of Object.keys(attrs)) {
          if (k === "color" || k === "face" || k === "size")
            return true;
        }
        return false;
      })();
      if (BREAKOUT.has(name) || fontAttrs) {
        this.err("html-start-tag-in-foreign-context");
        for (;; ) {
          const n = this.currentNode();
          if (n.ns === "" || this.isMathTextIP(n) || this.isHtmlIP(n))
            break;
          if (this.open.length <= 1)
            break;
          this.popCurrent();
        }
        this.dispatch(t);
        return;
      }
      let elName = name;
      let elNs = "";
      const adjAttrs = [];
      if (cur.ns === "math") {
        for (const k of Object.keys(attrs)) {
          const adj = MATH_ATTR_ADJUST[k.toLowerCase()];
          if (adj)
            adjAttrs.push({ ns: adj.ns, name: adj.local, value: attrs[k] });
          else
            adjAttrs.push({ ns: "", name: k, value: attrs[k] });
        }
        elNs = "math";
      } else if (cur.ns === "svg") {
        elName = SVG_TAG_ADJUST[name] ?? name;
        for (const k of Object.keys(attrs)) {
          const adj = SVG_ATTR_ADJUST[k.toLowerCase()];
          if (adj) {
            if (adj.ns === "xmlns")
              adjAttrs.push({ ns: "xmlns", name: adj.local, value: attrs[k] });
            else
              adjAttrs.push({ ns: adj.ns, name: adj.local, value: attrs[k] });
          } else
            adjAttrs.push({ ns: "", name: k, value: attrs[k] });
        }
        elNs = "svg";
      } else {
        for (const k of Object.keys(attrs))
          adjAttrs.push({ ns: "", name: k, value: attrs[k] });
        elNs = cur.ns;
      }
      const el = this.createElementFor(elName, adjAttrs, elNs);
      const { parent, ref } = this.appropriatePlace();
      insertBefore(parent, el, ref);
      if (!selfClosing)
        this.open.push(el);
      this.tok.setCdataAllowed(this.open.length > 0 && this.currentNode().ns !== "");
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "br" || name === "p") {
        this.err("html-end-tag-in-foreign-context");
        for (;; ) {
          const n = this.currentNode();
          if (n.ns === "" || this.isMathTextIP(n) || this.isHtmlIP(n))
            break;
          if (this.open.length <= 1)
            break;
          this.popCurrent();
        }
        this.dispatch(t);
        return;
      }
      if (name === "script" && cur.ns === "svg" && cur.name === "script") {
        this.popCurrent();
        this.tok.setCdataAllowed(this.open.length > 0 && this.currentNode().ns !== "");
        return;
      }
      let idx = this.open.length - 1;
      let node = this.open[idx];
      if (node.name.toLowerCase() !== name.toLowerCase())
        this.err("unexpected-end-tag-in-foreign");
      for (;; ) {
        if (node === this.open[0])
          return;
        if (node.name.toLowerCase() === name.toLowerCase()) {
          while (this.currentNode() !== node)
            this.popCurrent();
          this.popCurrent();
          this.tok.setCdataAllowed(this.open.length > 0 && this.currentNode().ns !== "");
          return;
        }
        node = this.open[idx - 1];
        idx--;
        if (node.ns !== "")
          continue;
        this.dispatchInMode(t);
        return;
      }
    }
  }
  initialMode(t) {
    if (t[0] === "Character") {
      const s = t[1];
      let i = 0;
      while (i < s.length && WS.has(s[i]))
        i++;
      if (i > 0) {
        const rest = s.slice(i);
        if (rest)
          this.dispatch(["Character", rest]);
        return;
      }
      this.err("expected-doctype-but-got-chars");
      this.quirks = true;
      this.mode = 1 /* BeforeHtml */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "Comment") {
      appendChild(this.doc, createComment(t[1]));
      return;
    }
    if (t[0] === "DOCTYPE") {
      const [, name, pub, sys, correct] = t;
      this.err("unexpected-doctype");
      const dtName = name ?? "";
      const dt = createDoctype(dtName, pub ?? "", sys ?? "");
      appendChild(this.doc, dt);
      let q = false;
      if (!correct)
        q = true;
      if (!name)
        q = true;
      else if (name !== "html")
        q = true;
      else if (pub === null && sys === null)
        q = false;
      else
        q = !this.doctypeNoQuirks(pub ?? "", sys ?? "");
      this.quirks = q;
      this.mode = 1 /* BeforeHtml */;
      return;
    }
    if (t[0] === "StartTag" || t[0] === "EndTag") {
      this.err("expected-doctype-but-got-tag");
      this.quirks = true;
      this.mode = 1 /* BeforeHtml */;
      this.dispatch(t);
    }
  }
  doctypeNoQuirks(pub, sys) {
    if (pub === "about:legacy-compat")
      return true;
    if (pub === "" && sys === "")
      return true;
    const pLower = pub.toLowerCase();
    for (const q of QUIRKS_PUBLIC_PREFIXES) {
      const ql = q.toLowerCase();
      if (pLower === ql || pLower.startsWith(ql))
        return false;
    }
    if (sys === "") {
      for (const p of QUIRKS_SYSTEM_MISSING_PREFIXES) {
        if (pLower.startsWith(p.toLowerCase()))
          return false;
      }
    }
    if (sys !== "" && NOQUIRKS_SYSTEM_OVERRIDE.has(sys)) {
      return true;
    }
    return true;
  }
  beforeHtmlMode(t) {
    if (t[0] === "Character") {
      const s = t[1];
      let i = 0;
      while (i < s.length && WS.has(s[i]))
        i++;
      if (i > 0) {
        const rest = s.slice(i);
        if (rest)
          this.dispatch(["Character", rest]);
        return;
      }
      this.insertImpliedHtml();
      this.mode = 2 /* BeforeHead */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "Comment") {
      appendChild(this.doc, createComment(t[1]));
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      if (name === "html") {
        const el = this.createElementFor("html", attrsToEntries(attrs), "");
        appendChild(this.doc, el);
        this.open.push(el);
        this.mode = 2 /* BeforeHead */;
        return;
      }
      this.insertImpliedHtml();
      this.mode = 2 /* BeforeHead */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name !== "html" && name !== "head" && name !== "body" && name !== "br") {
        this.err("unexpected-end-tag-before-html");
        return;
      }
      this.insertImpliedHtml();
      this.mode = 2 /* BeforeHead */;
      this.dispatch(t);
      return;
    }
  }
  beforeHeadMode(t) {
    if (t[0] === "Character") {
      let s = t[1];
      if (s.includes("\x00")) {
        this.err("unexpected-null-character");
        s = s.replace(/\u0000/g, "");
        if (!s)
          return;
      }
      let i = 0;
      while (i < s.length && WS.has(s[i]))
        i++;
      if (i > 0) {
        const rest = s.slice(i);
        if (rest)
          this.dispatch(["Character", rest]);
        return;
      }
      this.headPtr = this.processStartTag("head", []);
      this.mode = 3 /* InHead */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "Comment") {
      this.insertCommentToken(t[1]);
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      if (name === "html") {
        this.inBodyHtmlStart(attrs);
        return;
      }
      this.headPtr = this.processStartTag("head", []);
      this.mode = 3 /* InHead */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name !== "html" && name !== "head" && name !== "body" && name !== "br") {
        this.err("unexpected-end-tag");
        return;
      }
      this.headPtr = this.processStartTag("head", []);
      this.mode = 3 /* InHead */;
      this.dispatch(t);
      return;
    }
  }
  inHeadMode(t) {
    if (t[0] === "Character") {
      let s = t[1];
      if (s.includes("\x00")) {
        this.err("unexpected-null-character");
        s = s.replace(/\u0000/g, "");
        if (!s)
          return;
      }
      let i = 0;
      while (i < s.length && WS.has(s[i]))
        i++;
      if (i > 0) {
        const ws = s.slice(0, i);
        this.insertChar(ws);
        const rest = s.slice(i);
        if (rest)
          this.dispatch(["Character", rest]);
        return;
      }
      this.popCurrent();
      this.mode = 5 /* AfterHead */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "Comment") {
      this.insertCommentToken(t[1]);
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs, selfClosing] = t;
      const entries = attrsToEntries(attrs);
      switch (name) {
        case "html":
          this.inBodyHtmlStart(attrs);
          return;
        case "base":
        case "basefont":
        case "bgsound":
        case "link":
        case "meta":
          this.insertVoidElement(name, entries);
          if (selfClosing)
            this.err("self-closing-flag-on-void");
          return;
        case "title":
          this.genericRcdata("title", entries, 3 /* InHead */);
          return;
        case "noscript":
          if (this.scripting)
            this.genericRawText("noscript", entries, 3 /* InHead */);
          else {
            this.insertElement("noscript", entries);
            this.mode = 4 /* InHeadNoscript */;
          }
          return;
        case "style":
        case "noframes":
          this.genericRawText(name, entries, 3 /* InHead */);
          return;
        case "script":
          this.genericScriptData("script", entries, 3 /* InHead */);
          return;
        case "template": {
          this.insertElement("template", entries);
          this.fmt.push(null);
          this.tmplModes.push(17 /* InTemplate */);
          this.framesetOk = false;
          this.mode = 17 /* InTemplate */;
          return;
        }
        case "head":
          this.err("unexpected-head-start-tag");
          return;
        default:
          this.popCurrent();
          this.mode = 5 /* AfterHead */;
          this.dispatch(t);
          return;
      }
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "head") {
        this.popCurrent();
        this.mode = 5 /* AfterHead */;
        return;
      }
      if (name === "template") {
        this.handleTemplateEnd();
        return;
      }
      if (name === "body" || name === "html" || name === "br") {
        this.popCurrent();
        this.mode = 5 /* AfterHead */;
        this.dispatch(t);
        return;
      }
      this.err("unexpected-end-tag-in-head");
      return;
    }
  }
  inHeadNoscriptMode(t) {
    if (t[0] === "Character") {
      const s = t[1];
      let i = 0;
      while (i < s.length && WS.has(s[i]))
        i++;
      if (i > 0) {
        this.insertChar(s.slice(0, i));
        const rest = s.slice(i);
        if (rest)
          this.dispatch(["Character", rest]);
        return;
      }
      this.popCurrent();
      this.mode = 3 /* InHead */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "Comment") {
      this.insertCommentToken(t[1]);
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      if (name === "html") {
        this.inBodyHtmlStart(attrs);
        return;
      }
      const entries = attrsToEntries(attrs);
      if (name === "basefont" || name === "bgsound" || name === "link" || name === "meta") {
        this.inHeadMode(t);
        return;
      }
      if (name === "head") {
        this.err("unexpected-head-start-tag");
        return;
      }
      if (name === "noscript") {
        this.err("nested-noscript");
        return;
      }
      this.popCurrent();
      this.mode = 3 /* InHead */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "noscript") {
        this.popCurrent();
        this.mode = 3 /* InHead */;
        return;
      }
      if (name === "br") {
        this.err("unexpected-br-end-tag");
        this.popCurrent();
        this.mode = 3 /* InHead */;
        this.dispatch(t);
        return;
      }
      this.err("unexpected-end-tag-in-head-noscript");
      return;
    }
  }
  afterHeadMode(t) {
    if (t[0] === "Character") {
      let s = t[1];
      if (s.includes("\x00")) {
        this.err("unexpected-null-character");
        s = s.replace(/\u0000/g, "");
        if (!s)
          return;
      }
      let i = 0;
      while (i < s.length && WS.has(s[i]))
        i++;
      if (i > 0) {
        this.insertChar(s.slice(0, i));
        const rest = s.slice(i);
        if (rest)
          this.dispatch(["Character", rest]);
        return;
      }
      this.processStartTag("body", []);
      this.framesetOk = true;
      this.mode = 6 /* InBody */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "Comment") {
      this.insertCommentToken(t[1]);
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      const entries = attrsToEntries(attrs);
      if (name === "html") {
        this.inBodyHtmlStart(attrs);
        return;
      }
      if (name === "body") {
        this.insertElement("body", entries);
        this.framesetOk = false;
        this.mode = 6 /* InBody */;
        return;
      }
      if (name === "frameset") {
        this.insertElement("frameset", entries);
        this.mode = 19 /* InFrameset */;
        return;
      }
      if (name === "base" || name === "basefont" || name === "bgsound" || name === "link" || name === "meta" || name === "noframes" || name === "script" || name === "style" || name === "template" || name === "title") {
        this.err("head-element-after-body");
        this.open.push(this.headPtr);
        this.inHeadMode(t);
        this.removeNode(this.headPtr);
        return;
      }
      if (name === "head") {
        this.err("unexpected-head-start-tag");
        return;
      }
      if (name === "noscript" && !this.scripting) {
        this.insertElement("noscript", entries);
        this.mode = 4 /* InHeadNoscript */;
        return;
      }
      this.processStartTag("body", []);
      this.framesetOk = false;
      this.mode = 6 /* InBody */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "template") {
        this.handleTemplateEnd();
        return;
      }
      if (name === "body" || name === "html" || name === "br") {
        this.processStartTag("body", []);
        this.framesetOk = true;
        this.mode = 6 /* InBody */;
        this.dispatch(t);
        return;
      }
      this.err("unexpected-end-tag-after-head");
      return;
    }
  }
  removeNode(n) {
    removeChild(n);
  }
  textMode(t) {
    if (t[0] === "Character") {
      let data = t[1];
      if (this.skipLF) {
        this.skipLF = false;
        if (data.startsWith(`
`))
          data = data.slice(1);
        if (!data)
          return;
      }
      this.insertChar(data);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      const cur = this.currentNode();
      if (name === "script" && cur.name === "script") {
        this.popCurrent();
        this.mode = this.origMode;
        return;
      }
      this.err("unexpected-end-tag-in-text");
      this.popCurrent();
      this.mode = this.origMode;
      this.dispatch(t);
      return;
    }
    this.err("unexpected-token-in-text");
    this.popCurrent();
    this.mode = this.origMode;
    this.dispatch(t);
  }
  inBodyCharacter(data) {
    let d = data;
    if (this.skipLF) {
      this.skipLF = false;
      if (d.startsWith(`
`))
        d = d.slice(1);
      if (!d)
        return;
    }
    if (d.includes("\x00")) {
      this.err("null-character-in-body");
      d = d.replace(/\u0000/g, "");
      if (!d)
        return;
    }
    if (d.split("").some((ch) => !WS.has(ch)))
      this.framesetOk = false;
    this.reconstructFmt();
    if (d)
      this.insertChar(d);
  }
  inBodyMode(t) {
    if (t[0] === "Character") {
      const raw = t[1];
      let i = 0;
      while (i < raw.length && WS.has(raw[i]))
        i++;
      if (i > 0)
        this.inBodyCharacter(raw.slice(0, i));
      const rest = raw.slice(i);
      if (rest)
        this.inBodyCharacter(rest);
      return;
    }
    if (t[0] === "Comment") {
      this.insertCommentToken(t[1]);
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs, selfClosing] = t;
      this.inBodyStart(name, attrsToEntries(attrs), selfClosing, t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      this.inBodyEnd(name);
      return;
    }
  }
  inBodyHtmlStart(attrs) {
    this.err("html-start-tag-in-body");
    if (this.tmplModes.length)
      return;
    const html = this.open[0];
    for (const k of Object.keys(attrs)) {
      if (!getAttr(html, k))
        setAttr(html, "", k, attrs[k]);
    }
  }
  inBodyStart(name, entries, selfClosing, tok) {
    switch (name) {
      case "html":
        this.inBodyHtmlStart(Object.fromEntries(entries.map((e) => [e.name, e.value])));
        return;
      case "base":
      case "basefont":
      case "bgsound":
      case "link":
      case "meta":
      case "noframes":
      case "style":
        this.inHeadLike(name, entries);
        return;
      case "script":
        this.genericScriptData("script", entries, 6 /* InBody */);
        return;
      case "title":
        this.genericRcdata("title", entries, 6 /* InBody */);
        return;
      case "template":
        if (tok)
          this.inHeadMode(tok);
        return;
      case "body": {
        this.err("body-start-tag-in-body");
        if (this.tmplModes.length)
          return;
        const firstBodyIdx = this.open.findIndex((n) => n.ns === "" && n.name === "body");
        if (firstBodyIdx > 0) {
          const body = this.open[firstBodyIdx];
          for (const e of entries) {
            if (!getAttr(body, e.name))
              setAttr(body, "", e.name, e.value);
          }
        }
        return;
      }
      case "frameset": {
        this.err("frameset-start-tag-in-body");
        if (this.fragCtx)
          return;
        if (this.framesetOk && this.open.length > 1 && this.open[1].name === "body" && this.open[1].ns === "") {
          this.removeNode(this.open[1]);
          while (this.open.length > 1)
            this.popCurrent();
          this.insertElement("frameset", entries);
          this.mode = 19 /* InFrameset */;
        }
        return;
      }
      case "address":
      case "article":
      case "aside":
      case "blockquote":
      case "center":
      case "details":
      case "dialog":
      case "dir":
      case "div":
      case "dl":
      case "fieldset":
      case "figcaption":
      case "figure":
      case "footer":
      case "header":
      case "hgroup":
      case "main":
      case "menu":
      case "nav":
      case "ol":
      case "p":
      case "section":
      case "summary":
      case "ul":
        this.closePElement();
        this.insertElement(name, entries);
        return;
      case "h1":
      case "h2":
      case "h3":
      case "h4":
      case "h5":
      case "h6": {
        this.closePElement();
        const cur = this.currentNode();
        if (cur.ns === "" && ["h1", "h2", "h3", "h4", "h5", "h6"].includes(cur.name)) {
          this.err("nested-heading");
          this.popCurrent();
        }
        this.insertElement(name, entries);
        return;
      }
      case "listing":
      case "pre": {
        this.closePElement();
        this.insertElement(name, entries);
        this.skipLF = true;
        this.framesetOk = false;
        return;
      }
      case "form": {
        if (this.formPtr !== null && !this.tmplModes.length) {
          this.err("unexpected-form-start-tag");
          return;
        }
        this.closePElement();
        const el = this.insertElement("form", entries);
        if (!this.tmplModes.length)
          this.formPtr = el;
        else if (!this.currentTmplHasForm())
          this.currentTmplSetForm(el);
        return;
      }
      case "li": {
        this.framesetOk = false;
        for (let i = this.open.length - 1;i >= 0; i--) {
          const node = this.open[i];
          if (node.ns === "" && node.name === "li") {
            this.generateImpliedEndTags(["li"]);
            this.popUntilPopped("li");
            break;
          }
          if (node.ns === "" && SPECIAL.has(node.name) && !["address", "div", "p"].includes(node.name))
            break;
        }
        if (this.hasInButtonScope("p")) {
          this.err("unclosed-p-in-li");
          this.closePElement();
        }
        this.insertElement("li", entries);
        return;
      }
      case "dd":
      case "dt": {
        this.framesetOk = false;
        for (let i = this.open.length - 1;i >= 0; i--) {
          const node = this.open[i];
          if (node.ns === "" && (node.name === "dd" || node.name === "dt")) {
            this.generateImpliedEndTags([node.name]);
            this.popUntilPopped(node.name);
            break;
          }
          if (node.ns === "" && SPECIAL.has(node.name) && !["address", "div", "p"].includes(node.name))
            break;
        }
        if (this.hasInButtonScope("p")) {
          this.err("unclosed-p-in-dd-dt");
          this.closePElement();
        }
        this.insertElement(name, entries);
        return;
      }
      case "plaintext": {
        this.closePElement();
        this.insertElement("plaintext", entries);
        this.tok.switchToPlaintext();
        return;
      }
      case "button": {
        if (this.hasInScope("button")) {
          this.err("nested-button");
          this.generateImpliedEndTags([]);
          this.popUntilPopped("button");
        }
        this.reconstructFmt();
        this.insertElement("button", entries);
        this.framesetOk = false;
        return;
      }
      case "a": {
        const ael = this.fmtFindByName("a");
        if (ael !== null) {
          this.err("nested-anchor");
          this.adoptionAgency("a");
        }
        this.reconstructFmt();
        const el = this.insertElement("a", entries);
        this.pushFmt(el);
        return;
      }
      case "b":
      case "big":
      case "code":
      case "em":
      case "font":
      case "i":
      case "s":
      case "small":
      case "strike":
      case "strong":
      case "tt":
      case "u": {
        this.reconstructFmt();
        const el = this.insertElement(name, entries);
        this.pushFmt(el);
        return;
      }
      case "nobr": {
        this.reconstructFmt();
        if (this.hasInScope("nobr")) {
          this.err("nested-nobr");
          this.adoptionAgency("nobr");
          this.reconstructFmt();
        }
        const el = this.insertElement("nobr", entries);
        this.pushFmt(el);
        return;
      }
      case "applet":
      case "marquee":
      case "object": {
        this.reconstructFmt();
        this.insertElement(name, entries);
        this.fmt.push(null);
        this.framesetOk = false;
        return;
      }
      case "table": {
        if (!this.quirks && this.hasInButtonScope("p")) {
          this.closePElement();
        }
        this.insertElement("table", entries);
        this.framesetOk = false;
        this.mode = 8 /* InTable */;
        return;
      }
      case "area":
      case "br":
      case "embed":
      case "img":
      case "keygen":
      case "wbr": {
        this.reconstructFmt();
        this.insertVoidElement(name, entries);
        if (selfClosing)
          this.err("self-closing-flag-on-void");
        this.framesetOk = false;
        return;
      }
      case "input": {
        this.reconstructFmt();
        const el = this.insertVoidElement("input", entries);
        if (selfClosing)
          this.err("self-closing-flag-on-void");
        const typeAttr = entries.find((e) => e.name === "type");
        if (!typeAttr || typeAttr.value.toLowerCase() !== "hidden")
          this.framesetOk = false;
        return;
      }
      case "param":
      case "source":
      case "track": {
        this.insertVoidElement(name, entries);
        if (selfClosing)
          this.err("self-closing-flag-on-void");
        return;
      }
      case "hr": {
        this.closePElement();
        this.insertVoidElement("hr", entries);
        if (selfClosing)
          this.err("self-closing-flag-on-void");
        this.framesetOk = false;
        return;
      }
      case "image": {
        this.err("image-start-tag");
        this.inBodyStart("img", entries, selfClosing);
        return;
      }
      case "textarea": {
        this.insertElement("textarea", entries);
        this.skipLF = true;
        this.tok.switchToRcdata();
        this.origMode = 6 /* InBody */;
        this.mode = 7 /* Text */;
        this.framesetOk = false;
        return;
      }
      case "xmp": {
        this.closePElement();
        this.reconstructFmt();
        this.genericRawText("xmp", entries, 6 /* InBody */);
        this.framesetOk = false;
        return;
      }
      case "iframe": {
        this.genericRawText("iframe", entries, 6 /* InBody */);
        this.framesetOk = false;
        return;
      }
      case "noembed": {
        this.genericRawText("noembed", entries, 6 /* InBody */);
        return;
      }
      case "noscript": {
        if (this.scripting)
          this.genericRawText("noscript", entries, 6 /* InBody */);
        else {
          this.reconstructFmt();
          this.insertElement("noscript", entries);
        }
        return;
      }
      case "select": {
        this.reconstructFmt();
        this.insertElement("select", entries);
        this.framesetOk = false;
        if (this.mode === 8 /* InTable */ || this.mode === 10 /* InCaption */ || this.mode === 11 /* InColumnGroup */ || this.mode === 12 /* InTableBody */ || this.mode === 13 /* InRow */ || this.mode === 14 /* InCell */) {
          this.mode = 16 /* InSelectInTable */;
        } else {
          this.mode = 15 /* InSelect */;
        }
        return;
      }
      case "optgroup":
      case "option": {
        if (this.currentNode().name === "option")
          this.popCurrent();
        this.reconstructFmt();
        this.insertElement(name, entries);
        return;
      }
      case "rb":
      case "rtc": {
        if (this.hasInScope("ruby"))
          this.generateImpliedEndTags([]);
        this.insertElement(name, entries);
        return;
      }
      case "rp":
      case "rt": {
        if (this.hasInScope("ruby"))
          this.generateImpliedEndTags(["rtc"]);
        this.insertElement(name, entries);
        return;
      }
      case "math": {
        this.reconstructFmt();
        this.insertForeignElement(name, entries, "math");
        if (selfClosing) {
          this.popCurrent();
        }
        return;
      }
      case "svg": {
        this.reconstructFmt();
        this.insertForeignElement(name, entries, "svg");
        if (selfClosing) {
          this.popCurrent();
        }
        return;
      }
      case "caption":
      case "col":
      case "colgroup":
      case "frame":
      case "head":
      case "tbody":
      case "td":
      case "tfoot":
      case "th":
      case "thead":
      case "tr":
        this.err("unexpected-start-tag-ignored");
        return;
      default:
        this.reconstructFmt();
        this.insertElement(name, entries);
        return;
    }
  }
  currentTmplHasForm() {
    return false;
  }
  currentTmplSetForm(_el) {}
  inHeadLike(name, entries) {
    switch (name) {
      case "base":
      case "basefont":
      case "bgsound":
      case "link":
      case "meta":
        this.insertVoidElement(name, entries);
        return;
      case "noframes":
      case "style":
        this.genericRawText(name, entries, 6 /* InBody */);
        return;
      case "script":
        this.genericScriptData("script", entries, 6 /* InBody */);
        return;
      case "title":
        this.genericRcdata("title", entries, 6 /* InBody */);
        return;
    }
  }
  fmtFindByName(name) {
    for (let i = this.fmt.length - 1;i >= 0; i--) {
      const e = this.fmt[i];
      if (e === null)
        return null;
      if (e.name === name && e.ns === "")
        return e;
    }
    return null;
  }
  insertForeignElement(name, entries, ns) {
    let elName = name;
    const adjAttrs = [];
    if (ns === "svg") {
      elName = SVG_TAG_ADJUST[name] ?? name;
      for (const e of entries) {
        const adj = SVG_ATTR_ADJUST[e.name.toLowerCase()];
        if (adj) {
          if (adj.ns === "xmlns")
            adjAttrs.push({ ns: "xmlns", name: adj.local, value: e.value });
          else
            adjAttrs.push({ ns: adj.ns, name: adj.local, value: e.value });
        } else
          adjAttrs.push(e);
      }
    } else {
      for (const e of entries) {
        const adj = MATH_ATTR_ADJUST[e.name.toLowerCase()];
        if (adj)
          adjAttrs.push({ ns: adj.ns, name: adj.local, value: e.value });
        else
          adjAttrs.push(e);
      }
    }
    return this.insertElement(elName, adjAttrs, ns);
  }
  inBodyEnd(name) {
    switch (name) {
      case "template":
        this.handleTemplateEnd();
        return;
      case "address":
      case "article":
      case "aside":
      case "blockquote":
      case "button":
      case "center":
      case "details":
      case "dialog":
      case "dir":
      case "div":
      case "dl":
      case "fieldset":
      case "figcaption":
      case "figure":
      case "footer":
      case "header":
      case "hgroup":
      case "listing":
      case "main":
      case "menu":
      case "nav":
      case "ol":
      case "pre":
      case "section":
      case "summary":
      case "ul": {
        if (!this.hasInScope(name)) {
          this.err(`no-${name}-in-scope`);
          return;
        }
        this.generateImpliedEndTags([name]);
        if (this.currentNode().name !== name)
          this.err(`${name}-not-current`);
        this.popUntilPopped(name);
        return;
      }
      case "body": {
        if (!this.hasElementInScopeSimple(["body"])) {
          this.err("no-body-in-scope");
          return;
        }
        this.mode = 18 /* AfterBody */;
        return;
      }
      case "html": {
        if (!this.hasElementInScopeSimple(["body"])) {
          this.err("no-body-in-scope");
          return;
        }
        this.mode = 18 /* AfterBody */;
        this.dispatch(["EndTag", "body"]);
        return;
      }
      case "form": {
        if (this.tmplModes.length) {
          this.err("form-end-in-template");
          return;
        }
        const node = this.formPtr;
        this.formPtr = null;
        if (node === null || !this.hasElementInScopeSimple(["form"])) {
          this.err("no-form-in-scope");
          return;
        }
        this.generateImpliedEndTags([]);
        if (this.currentNode() !== node)
          this.err("form-not-current");
        const idx = this.open.indexOf(node);
        if (idx >= 0)
          this.open.splice(idx, 1);
        return;
      }
      case "p": {
        if (!this.hasInButtonScope("p")) {
          this.err("unexpected-p-end");
          this.insertVoidElement("p", []);
        }
        this.closePElement();
        return;
      }
      case "li": {
        if (!this.hasInListItemScope("li")) {
          this.err("no-li-in-list-item-scope");
          return;
        }
        this.generateImpliedEndTags(["li"]);
        if (this.currentNode().name !== "li")
          this.err("li-not-current");
        this.popUntilPopped("li");
        return;
      }
      case "dd":
      case "dt": {
        if (!this.hasInListItemScope(name)) {
          this.err(`no-${name}-in-scope`);
          return;
        }
        this.generateImpliedEndTags([name]);
        if (this.currentNode().name !== name)
          this.err(`${name}-not-current`);
        this.popUntilPopped(name);
        return;
      }
      case "h1":
      case "h2":
      case "h3":
      case "h4":
      case "h5":
      case "h6": {
        if (!this.hasElementInScopeSimple(["h1", "h2", "h3", "h4", "h5", "h6"])) {
          this.err("no-heading-in-scope");
          return;
        }
        this.generateImpliedEndTags([]);
        if (this.currentNode().name !== name)
          this.err("heading-not-current");
        this.popUntilPoppedAny(["h1", "h2", "h3", "h4", "h5", "h6"]);
        return;
      }
      case "a":
      case "b":
      case "big":
      case "code":
      case "em":
      case "font":
      case "i":
      case "nobr":
      case "s":
      case "small":
      case "strike":
      case "strong":
      case "tt":
      case "u":
        this.adoptionAgency(name);
        return;
      case "applet":
      case "marquee":
      case "object": {
        if (!this.hasInScope(name)) {
          this.err(`no-${name}-in-scope`);
          return;
        }
        this.generateImpliedEndTags([]);
        if (this.currentNode().name !== name)
          this.err(`${name}-not-current`);
        this.popUntilPopped(name);
        this.clearFmtToMarker();
        return;
      }
      case "br": {
        this.err("unexpected-br-end-tag");
        this.inBodyStart("br", []);
        return;
      }
      default:
        this.anyOtherEndTag(name);
        return;
    }
  }
  anyOtherEndTag(name) {
    for (let i = this.open.length - 1;i >= 0; i--) {
      const node = this.open[i];
      if (node.ns === "" && node.name === name) {
        this.generateImpliedEndTags([name]);
        if (this.currentNode() !== node)
          this.err("end-tag-not-current");
        while (this.currentNode() !== node)
          this.popCurrent();
        this.popCurrent();
        return;
      }
      if (SPECIAL.has(node.name) && !(node.ns === "" && ["address", "div", "p"].includes(node.name))) {
        this.err("unexpected-end-tag");
        return;
      }
    }
    this.err("no-matching-end-tag");
  }
  adoptionAgency(subject) {
    let outer = 0;
    while (outer < 8) {
      outer++;
      let fmtIdx = -1;
      for (let i = this.fmt.length - 1;i >= 0; i--) {
        const e = this.fmt[i];
        if (e === null)
          break;
        if (e.ns === "" && e.name === subject) {
          fmtIdx = i;
          break;
        }
      }
      const fmtEl = fmtIdx >= 0 ? this.fmt[fmtIdx] : null;
      if (fmtEl === null || this.open.includes(fmtEl) && !this.hasElementInScopeSimple([subject])) {
        if (fmtEl === null) {
          this.anyOtherEndTag(subject);
          return;
        }
        this.err("adoption-agency-not-in-scope");
        return;
      }
      if (!this.open.includes(fmtEl)) {
        this.err("adoption-agency-1.2");
        this.fmt.splice(fmtIdx, 1);
        return;
      }
      if (this.currentNode() !== fmtEl)
        this.err("adoption-agency-1.3");
      const afeStackIdx = this.open.indexOf(fmtEl);
      let furthest = null;
      for (let i = afeStackIdx + 1;i < this.open.length; i++) {
        if (SPECIAL.has(this.open[i].name)) {
          furthest = this.open[i];
          break;
        }
      }
      if (furthest === null) {
        let el = this.popCurrent();
        while (el !== fmtEl && this.open.length > 0)
          el = this.popCurrent();
        const fi2 = this.fmt.indexOf(fmtEl);
        if (fi2 >= 0)
          this.fmt.splice(fi2, 1);
        return;
      }
      const commonAncestor = this.open[afeStackIdx - 1];
      let bookmark = fmtIdx;
      let lastNode = furthest;
      let node = furthest;
      let inner = 0;
      let index = this.open.indexOf(furthest);
      while (inner < 3) {
        inner++;
        index -= 1;
        node = this.open[index];
        if (!this.fmt.includes(node)) {
          this.open.splice(index, 1);
          continue;
        }
        if (node === fmtEl)
          break;
        if (lastNode === furthest)
          bookmark = this.fmt.indexOf(node) + 1;
        const clone = this.cloneElement(node);
        this.fmt[this.fmt.indexOf(node)] = clone;
        this.open[this.open.indexOf(node)] = clone;
        node = clone;
        removeChild(lastNode);
        appendChild(node, lastNode);
        lastNode = node;
      }
      removeChild(lastNode);
      if (commonAncestor.ns === "" && ["table", "tbody", "tfoot", "thead", "tr"].includes(commonAncestor.name)) {
        const { parent, ref } = this.tableMisnestedPosition();
        insertBefore(parent, lastNode, ref);
      } else {
        appendChild(commonAncestor, lastNode);
      }
      const fmtClone = this.cloneElement(fmtEl);
      const kids = [...furthest.children];
      furthest.children = [];
      for (const k of kids) {
        k.parent = fmtClone;
        fmtClone.children.push(k);
      }
      appendChild(furthest, fmtClone);
      const fi = this.fmt.indexOf(fmtEl);
      if (fi >= 0)
        this.fmt.splice(fi, 1);
      this.fmt.splice(Math.min(bookmark, this.fmt.length), 0, fmtClone);
      const oi = this.open.indexOf(fmtEl);
      if (oi >= 0)
        this.open.splice(oi, 1);
      const furthestIdx = this.open.indexOf(furthest);
      this.open.splice(furthestIdx + 1, 0, fmtClone);
    }
  }
  tableMisnestedPosition() {
    let tbl = null;
    for (let i = this.open.length - 1;i >= 0; i--) {
      if (this.open[i].name === "table" && this.open[i].ns === "") {
        tbl = this.open[i];
        break;
      }
    }
    if (tbl === null)
      return { parent: this.open[0], ref: null };
    return { parent: tbl.parent, ref: tbl };
  }
  inTableMode(t) {
    if (t[0] === "Character") {
      const cur = this.currentNode();
      if (cur.ns === "" && ["table", "tbody", "tfoot", "thead", "tr"].includes(cur.name)) {
        this.pendingTable = [t[1]];
        this.pendingHasNonWs = false;
        for (const ch of t[1])
          if (!WS.has(ch)) {
            this.pendingHasNonWs = true;
            break;
          }
        this.mode = 9 /* InTableText */;
        this.pendingSavedMode = 8 /* InTable */;
        return;
      }
      this.fosterParenting = true;
      this.inBodyMode(t);
      this.fosterParenting = false;
      return;
    }
    if (t[0] === "Comment") {
      this.insertCommentToken(t[1]);
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      const entries = attrsToEntries(attrs);
      switch (name) {
        case "caption": {
          this.clearStackBackTo(["table"]);
          this.fmt.push(null);
          this.insertElement("caption", entries);
          this.mode = 10 /* InCaption */;
          return;
        }
        case "colgroup": {
          this.clearStackBackTo(["table"]);
          this.insertElement("colgroup", entries);
          this.mode = 11 /* InColumnGroup */;
          return;
        }
        case "col": {
          this.clearStackBackTo(["table"]);
          this.insertElement("colgroup", []);
          this.mode = 11 /* InColumnGroup */;
          this.dispatch(t);
          return;
        }
        case "tbody":
        case "tfoot":
        case "thead": {
          this.clearStackBackTo(["table"]);
          this.insertElement(name, entries);
          this.mode = 12 /* InTableBody */;
          return;
        }
        case "td":
        case "th":
        case "tr": {
          this.err("unexpected-td-th-tr-in-table");
          this.clearStackBackTo(["table"]);
          this.insertElement("tbody", []);
          this.mode = 12 /* InTableBody */;
          this.dispatch(t);
          return;
        }
        case "table": {
          this.err("nested-table");
          if (this.hasInTableScope("table")) {
            this.popUntilPopped("table");
            this.resetInsertionMode();
            this.dispatch(t);
            return;
          }
          return;
        }
        case "style":
        case "script":
        case "template":
          if (name === "template")
            this.inHeadMode(t);
          else
            this.inHeadLike(name, entries);
          return;
        case "input": {
          const typeAttr = entries.find((e) => e.name === "type");
          if (typeAttr && typeAttr.value.toLowerCase() === "hidden") {
            this.err("hidden-input-in-table");
            this.insertVoidElement("input", entries);
            return;
          }
          this.err("input-in-table");
          this.fosterParenting = true;
          this.inBodyStart("input", entries);
          this.fosterParenting = false;
          return;
        }
        case "form": {
          this.err("form-in-table");
          if (this.formPtr !== null || this.tmplModes.length)
            return;
          const el = this.insertVoidElement("form", entries);
          this.formPtr = el;
          return;
        }
        default:
          this.err("unexpected-start-tag-in-table");
          this.fosterInsertStart(name, entries);
          return;
      }
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      switch (name) {
        case "table": {
          if (this.hasInTableScope("table")) {
            this.popUntilPopped("table");
            this.resetInsertionMode();
            return;
          }
          this.err("no-table-in-table-scope");
          return;
        }
        case "body":
        case "caption":
        case "col":
        case "colgroup":
        case "html":
        case "tbody":
        case "td":
        case "tfoot":
        case "th":
        case "thead":
        case "tr":
          this.err("unexpected-end-tag-in-table");
          return;
        case "template":
          this.handleTemplateEnd();
          return;
        default:
          this.err("unexpected-end-tag-in-table-fallback");
          this.inBodyEnd(name);
          return;
      }
    }
  }
  fosterInsertChars(data) {
    this.fosterParenting = true;
    this.reconstructFmt();
    this.insertChar(data);
    this.fosterParenting = false;
  }
  fosterInsertStart(name, entries) {
    this.fosterParenting = true;
    this.inBodyStart(name, entries);
    this.fosterParenting = false;
  }
  inTableTextMode(t) {
    if (t[0] === "Character") {
      let data = t[1];
      if (data.includes("\x00")) {
        this.err("invalid-character-in-table-text");
        data = data.replace(/\u0000/g, "�");
      }
      this.pendingTable.push(data);
      for (const ch of data)
        if (!WS.has(ch)) {
          this.pendingHasNonWs = true;
          break;
        }
      return;
    }
    this.flushPendingTable();
    this.mode = this.pendingSavedMode;
    this.dispatch(t);
  }
  flushPendingTable() {
    this.fosterParenting = this.pendingHasNonWs;
    for (const s of this.pendingTable) {
      const cleaned = s.includes("\x00") ? s.replace(/\u0000/g, "") : s;
      if (!cleaned)
        continue;
      if (this.pendingHasNonWs) {
        this.err("non-whitespace-characters-in-table");
        this.inBodyCharacter(cleaned);
      } else {
        this.insertChar(cleaned);
      }
    }
    this.fosterParenting = false;
    this.pendingTable = [];
    this.pendingHasNonWs = false;
  }
  inCaptionMode(t) {
    if (t[0] === "Character") {
      this.inBodyMode(t);
      return;
    }
    if (t[0] === "Comment" || t[0] === "DOCTYPE") {
      this.inBodyMode(t);
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      if (["caption", "col", "colgroup", "tbody", "td", "tfoot", "thead", "tr"].includes(name)) {
        if (this.hasInTableScope("caption")) {
          this.generateImpliedEndTags([]);
          this.popUntilPopped("caption");
          this.mode = 8 /* InTable */;
          this.dispatch(t);
          return;
        }
        this.err("no-caption-in-scope");
        return;
      }
      this.inBodyMode(t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "caption") {
        if (!this.hasInTableScope("caption")) {
          this.err("no-caption-in-scope");
          return;
        }
        this.generateImpliedEndTags([]);
        this.popUntilPopped("caption");
        this.mode = 8 /* InTable */;
        return;
      }
      if (name === "table") {
        if (this.hasInTableScope("caption")) {
          this.generateImpliedEndTags([]);
          this.popUntilPopped("caption");
          this.mode = 8 /* InTable */;
          this.dispatch(t);
          return;
        }
        this.err("no-caption-in-scope");
        return;
      }
      if (["tbody", "col", "colgroup", "tbody", "tfoot", "thead", "tr", "td", "th"].includes(name)) {
        this.err("unexpected-end-tag-in-caption");
        if (this.hasInTableScope("caption")) {
          this.generateImpliedEndTags([]);
          this.popUntilPopped("caption");
          this.mode = 8 /* InTable */;
          this.dispatch(t);
          return;
        }
        return;
      }
      this.inBodyMode(t);
      return;
    }
  }
  inColumnGroupMode(t) {
    if (t[0] === "Character") {
      const s = t[1];
      let i = 0;
      while (i < s.length && WS.has(s[i]))
        i++;
      if (i > 0) {
        this.insertChar(s.slice(0, i));
        const rest = s.slice(i);
        if (rest)
          this.dispatch(["Character", rest]);
        return;
      }
      if (this.currentNode().name === "colgroup") {
        this.popCurrent();
        this.mode = 8 /* InTable */;
        this.dispatch(t);
        return;
      }
      return;
    }
    if (t[0] === "Comment") {
      this.insertCommentToken(t[1]);
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      const entries = attrsToEntries(attrs);
      if (name === "html") {
        this.inBodyHtmlStart(attrs);
        return;
      }
      if (name === "col") {
        this.insertVoidElement("col", entries);
        return;
      }
      if (name === "template") {
        this.inHeadMode(t);
        return;
      }
      this.err("unexpected-start-tag-in-colgroup");
      if (this.currentNode().name === "colgroup") {
        this.popCurrent();
        this.mode = 8 /* InTable */;
        this.dispatch(t);
      }
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "colgroup") {
        if (this.currentNode().name === "colgroup") {
          this.popCurrent();
          this.mode = 8 /* InTable */;
          return;
        }
        this.err("no-colgroup-current");
        return;
      }
      if (name === "col") {
        this.err("unexpected-col-end-tag");
        return;
      }
      if (name === "template") {
        this.handleTemplateEnd();
        return;
      }
      this.err("unexpected-end-tag-in-colgroup");
      if (this.currentNode().name === "colgroup") {
        this.popCurrent();
        this.mode = 8 /* InTable */;
        this.dispatch(t);
      }
      return;
    }
  }
  inTableBodyMode(t) {
    if (t[0] === "Character") {
      this.inTableMode(t);
      return;
    }
    if (t[0] === "Comment" || t[0] === "DOCTYPE") {
      this.inTableMode(t);
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      const entries = attrsToEntries(attrs);
      if (name === "tr") {
        this.clearStackBackTo(["tbody", "tfoot", "thead"]);
        this.insertElement("tr", entries);
        this.mode = 13 /* InRow */;
        return;
      }
      if (name === "th" || name === "td") {
        this.err("unexpected-th-td-in-table-body");
        this.clearStackBackTo(["tbody", "tfoot", "thead"]);
        this.insertElement("tr", []);
        this.mode = 13 /* InRow */;
        this.dispatch(t);
        return;
      }
      if (["caption", "col", "colgroup", "tbody", "tfoot", "thead"].includes(name)) {
        if (this.hasInTableScope("tbody") || this.hasInTableScope("thead") || this.hasInTableScope("tfoot")) {
          this.clearStackBackTo(["tbody", "tfoot", "thead"]);
          this.popCurrent();
          this.mode = 8 /* InTable */;
          this.dispatch(t);
          return;
        }
        this.err("no-table-body-in-scope");
        return;
      }
      this.inTableMode(t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "tbody" || name === "tfoot" || name === "thead") {
        if (!this.hasInTableScope(name)) {
          this.err(`no-${name}-in-table-scope`);
          return;
        }
        this.clearStackBackTo(["tbody", "tfoot", "thead"]);
        this.popCurrent();
        this.mode = 8 /* InTable */;
        return;
      }
      if (["caption", "col", "colgroup", "table", "td", "th", "tr"].includes(name)) {
        this.err("unexpected-end-tag-in-table-body");
        if (this.hasInTableScope("tbody") || this.hasInTableScope("thead") || this.hasInTableScope("tfoot")) {
          this.clearStackBackTo(["tbody", "tfoot", "thead"]);
          this.popCurrent();
          this.mode = 8 /* InTable */;
          this.dispatch(t);
          return;
        }
        return;
      }
      this.inTableMode(t);
      return;
    }
  }
  inRowMode(t) {
    if (t[0] === "Character") {
      this.inTableMode(t);
      return;
    }
    if (t[0] === "Comment" || t[0] === "DOCTYPE") {
      this.inTableMode(t);
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      const entries = attrsToEntries(attrs);
      if (name === "th" || name === "td") {
        this.clearStackBackTo(["tr"]);
        this.insertElement(name, entries);
        this.mode = 14 /* InCell */;
        this.fmt.push(null);
        return;
      }
      if (["caption", "col", "colgroup", "tbody", "tfoot", "thead", "tr"].includes(name)) {
        if (this.hasInTableScope("tr")) {
          this.clearStackBackTo(["tr"]);
          this.popCurrent();
          this.mode = 12 /* InTableBody */;
          this.dispatch(t);
          return;
        }
        this.err("no-tr-in-scope");
        return;
      }
      this.inTableMode(t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "tr") {
        if (!this.hasInTableScope("tr")) {
          this.err("no-tr-in-scope");
          return;
        }
        this.clearStackBackTo(["tr"]);
        this.popCurrent();
        this.mode = 12 /* InTableBody */;
        return;
      }
      if (name === "table") {
        if (this.hasInTableScope("tr")) {
          this.clearStackBackTo(["tr"]);
          this.popCurrent();
          this.mode = 12 /* InTableBody */;
          this.dispatch(t);
          return;
        }
        this.err("no-tr-in-scope");
        return;
      }
      if (["tbody", "tfoot", "thead"].includes(name)) {
        if (!this.hasInTableScope(name)) {
          this.err(`no-${name}-in-scope`);
          return;
        }
        if (this.hasInTableScope("tr")) {
          this.clearStackBackTo(["tr"]);
          this.popCurrent();
          this.mode = 12 /* InTableBody */;
          this.dispatch(t);
          return;
        }
        return;
      }
      if (["caption", "col", "colgroup", "td", "th"].includes(name)) {
        this.err("unexpected-end-tag-in-row");
        if (this.hasInTableScope("tr")) {
          this.clearStackBackTo(["tr"]);
          this.popCurrent();
          this.mode = 12 /* InTableBody */;
          this.dispatch(t);
          return;
        }
        return;
      }
      this.inTableMode(t);
      return;
    }
  }
  inCellMode(t) {
    if (t[0] === "Character" || t[0] === "Comment" || t[0] === "DOCTYPE") {
      this.inBodyMode(t);
      return;
    }
    if (t[0] === "StartTag") {
      const [, name] = t;
      if (["caption", "col", "colgroup", "tbody", "td", "tfoot", "th", "thead", "tr"].includes(name)) {
        if (this.hasInTableScope("td") || this.hasInTableScope("th")) {
          this.closeCell();
          this.mode = 13 /* InRow */;
          this.dispatch(t);
          return;
        }
        this.err("no-cell-in-scope");
        return;
      }
      this.inBodyMode(t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "td" || name === "th") {
        if (!this.hasInTableScope(name)) {
          this.err("no-cell-in-scope");
          return;
        }
        this.generateImpliedEndTags([]);
        if (this.currentNode().name !== name)
          this.err("cell-not-current");
        this.popUntilPopped(name);
        this.clearFmtToMarker();
        this.mode = 13 /* InRow */;
        return;
      }
      if (["table", "tbody", "tfoot", "thead", "tr"].includes(name)) {
        if (!(this.hasInTableScope(name) || name === "table" && this.hasInTableScope("table"))) {
          this.err(`no-${name}-in-scope`);
          return;
        }
        this.closeCell();
        this.mode = 13 /* InRow */;
        this.dispatch(t);
        return;
      }
      this.inBodyMode(t);
      return;
    }
  }
  closeCell() {
    this.generateImpliedEndTags([]);
    const cur = this.currentNode();
    if (cur.name !== "td" && cur.name !== "th")
      this.err("cell-not-current");
    this.popUntilPoppedAny(["td", "th"]);
    this.clearFmtToMarker();
  }
  inSelectMode(t, inTable = false) {
    if (t[0] === "Character") {
      let d = t[1];
      if (d.includes("\x00")) {
        this.err("unexpected-null-character");
        d = d.replace(/\u0000/g, "");
        if (!d)
          return;
      }
      this.insertChar(d);
      return;
    }
    if (t[0] === "Comment") {
      this.insertCommentToken(t[1]);
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    const TABLE_ELEMENTS = ["caption", "col", "colgroup", "tbody", "td", "tfoot", "th", "thead", "tr"];
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      const entries = attrsToEntries(attrs);
      if (name === "html") {
        this.inBodyHtmlStart(attrs);
        return;
      }
      if (name === "option") {
        if (this.currentNode().name === "option")
          this.popCurrent();
        this.insertElement("option", entries);
        return;
      }
      if (name === "optgroup") {
        if (this.currentNode().name === "option")
          this.popCurrent();
        if (this.currentNode().name === "optgroup")
          this.popCurrent();
        this.insertElement("optgroup", entries);
        return;
      }
      if (name === "select") {
        this.err("nested-select");
        this.popUntilSelectPopped();
        return;
      }
      if (name === "input" || name === "keygen" || name === "textarea") {
        this.err("form-control-in-select");
        if (this.hasInSelectScope("select")) {
          this.popUntilSelectPopped();
          this.dispatch(t);
          return;
        }
        return;
      }
      if (name === "script" || name === "template") {
        this.inHeadMode(t);
        return;
      }
      if (TABLE_ELEMENTS.includes(name)) {
        if (inTable) {
          this.err("table-element-in-select");
          this.popUntilSelectPopped();
          this.dispatch(t);
          return;
        }
        this.err("unexpected-start-tag-in-select");
        this.inBodyMode(t);
        return;
      }
      this.err("unexpected-start-tag-in-select");
      this.inBodyMode(t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "optgroup") {
        if (this.currentNode().name === "option" && this.currentNode().parent !== null && this.currentNode().parent.name === "optgroup") {
          this.popCurrent();
        }
        if (this.currentNode().name === "optgroup")
          this.popCurrent();
        else
          this.err("no-optgroup-current");
        return;
      }
      if (name === "option") {
        if (this.currentNode().name === "option")
          this.popCurrent();
        else
          this.err("no-option-current");
        return;
      }
      if (name === "select") {
        if (!this.hasInSelectScope("select")) {
          this.err("no-select-in-scope");
          return;
        }
        this.popUntilSelectPopped();
        return;
      }
      if (TABLE_ELEMENTS.includes(name)) {
        if (inTable) {
          this.err("table-element-end-in-select");
          if (this.hasInTableScope("select") || this.hasInSelectScope("select")) {
            this.popUntilSelectPopped();
            this.dispatch(t);
            return;
          }
        }
        this.err("unexpected-end-tag-in-select");
        return;
      }
      if (name === "template") {
        this.handleTemplateEnd();
        return;
      }
      this.err("unexpected-end-tag-in-select");
      return;
    }
  }
  popUntilSelectPopped() {
    this.popUntilPopped("select");
    this.resetInsertionMode();
  }
  inTemplateMode(t) {
    if (t[0] === "Character" || t[0] === "Comment" || t[0] === "DOCTYPE") {
      this.inBodyMode(t);
      return;
    }
    if (t[0] === "StartTag") {
      const [, name] = t;
      if (["base", "basefont", "bgsound", "link", "meta", "noframes", "style", "script", "template", "head"].includes(name)) {
        this.inHeadMode(t);
        return;
      }
      if (["caption", "colgroup", "tbody", "tfoot", "thead"].includes(name)) {
        this.tmplModes[this.tmplModes.length - 1] = 8 /* InTable */;
        this.mode = 8 /* InTable */;
        this.dispatch(t);
        return;
      }
      if (name === "col") {
        this.tmplModes[this.tmplModes.length - 1] = 11 /* InColumnGroup */;
        this.mode = 11 /* InColumnGroup */;
        this.dispatch(t);
        return;
      }
      if (name === "tr") {
        this.tmplModes[this.tmplModes.length - 1] = 12 /* InTableBody */;
        this.mode = 12 /* InTableBody */;
        this.dispatch(t);
        return;
      }
      if (name === "tr") {
        this.tmplModes[this.tmplModes.length - 1] = 12 /* InTableBody */;
        this.mode = 12 /* InTableBody */;
        this.dispatch(t);
        return;
      }
      if (name === "td" || name === "th") {
        this.tmplModes[this.tmplModes.length - 1] = 13 /* InRow */;
        this.mode = 13 /* InRow */;
        this.dispatch(t);
        return;
      }
      this.tmplModes[this.tmplModes.length - 1] = 6 /* InBody */;
      this.mode = 6 /* InBody */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "template") {
        this.handleTemplateEnd();
        return;
      }
      this.err("unexpected-end-tag-in-template");
      return;
    }
  }
  handleTemplateEnd() {
    if (!this.tmplModes.length) {
      this.err("no-template-in-stack");
      return;
    }
    const hasTemplate = this.open.some((n) => n.ns === "" && n.name === "template");
    if (!hasTemplate) {
      this.err("no-template-in-stack");
      return;
    }
    this.generateImpliedEndTags([]);
    this.popUntilPopped("template");
    this.tmplModes.pop();
    this.resetInsertionMode();
  }
  afterBodyMode(t) {
    if (t[0] === "Character") {
      this.inBodyMode(t);
      return;
    }
    if (t[0] === "Comment") {
      appendChild(this.open[0], createComment(t[1]));
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      if (name === "html") {
        this.inBodyHtmlStart(attrs);
        return;
      }
      this.err("unexpected-start-tag-after-body");
      this.mode = 6 /* InBody */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "html") {
        this.mode = 21 /* AfterAfterBody */;
        return;
      }
      this.err("unexpected-end-tag-after-body");
      this.mode = 6 /* InBody */;
      this.dispatch(t);
      return;
    }
  }
  inFramesetMode(t) {
    if (t[0] === "Character") {
      const s = t[1];
      let i = 0;
      while (i < s.length && WS.has(s[i]))
        i++;
      if (i > 0) {
        this.insertChar(s.slice(0, i));
      }
      const rest = s.slice(i);
      if (rest) {
        this.err("non-ws-in-frameset");
      }
      return;
    }
    if (t[0] === "Comment") {
      this.insertCommentToken(t[1]);
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      const entries = attrsToEntries(attrs);
      if (name === "html") {
        this.inBodyHtmlStart(attrs);
        return;
      }
      if (name === "frameset") {
        this.err("nested-frameset");
        this.insertVoidElement("frameset", entries);
        return;
      }
      if (name === "frame") {
        this.insertVoidElement("frame", entries);
        return;
      }
      if (name === "noframes") {
        this.inHeadLike("noframes", entries);
        return;
      }
      this.err("unexpected-start-tag-in-frameset");
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "frameset") {
        if (this.open.length > 1 && this.currentNode().name === "frameset") {
          this.popCurrent();
          if (!this.fragCtx && this.currentNode().name === "html") {
            this.mode = 20 /* AfterFrameset */;
          }
          return;
        }
        this.err("unexpected-frameset-end");
        return;
      }
      this.err("unexpected-end-tag-in-frameset");
      return;
    }
  }
  afterFramesetMode(t) {
    if (t[0] === "Character") {
      const s = t[1];
      let i = 0;
      while (i < s.length && WS.has(s[i]))
        i++;
      if (i > 0)
        this.insertChar(s.slice(0, i));
      const rest = s.slice(i);
      if (rest)
        this.err("non-ws-after-frameset");
      return;
    }
    if (t[0] === "Comment") {
      this.insertCommentToken(t[1]);
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      if (name === "html") {
        this.inBodyHtmlStart(attrs);
        return;
      }
      if (name === "noframes") {
        this.inHeadLike("noframes", attrsToEntries(attrs));
        return;
      }
      this.err("unexpected-start-tag-after-frameset");
      return;
    }
    if (t[0] === "EndTag") {
      const [, name] = t;
      if (name === "html") {
        this.mode = 22 /* AfterAfterFrameset */;
        return;
      }
      this.err("unexpected-end-tag-after-frameset");
      return;
    }
  }
  afterAfterBodyMode(t) {
    if (t[0] === "Character") {
      this.mode = 6 /* InBody */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "Comment") {
      appendChild(this.doc, createComment(t[1]));
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      if (name === "html") {
        this.inBodyHtmlStart(attrs);
        return;
      }
      this.err("unexpected-start-tag-after-after-body");
      this.mode = 6 /* InBody */;
      this.dispatch(t);
      return;
    }
    if (t[0] === "EndTag") {
      this.err("unexpected-end-tag-after-after-body");
      this.mode = 6 /* InBody */;
      this.dispatch(t);
      return;
    }
  }
  afterAfterFramesetMode(t) {
    if (t[0] === "Character") {
      const s = t[1];
      let i = 0;
      while (i < s.length && WS.has(s[i]))
        i++;
      if (i > 0)
        this.insertChar(s.slice(0, i));
      const rest = s.slice(i);
      if (rest)
        this.err("non-ws-after-after-frameset");
      return;
    }
    if (t[0] === "Comment") {
      appendChild(this.doc, createComment(t[1]));
      return;
    }
    if (t[0] === "DOCTYPE") {
      this.err("unexpected-doctype");
      return;
    }
    if (t[0] === "StartTag") {
      const [, name, attrs] = t;
      if (name === "html") {
        this.inBodyHtmlStart(attrs);
        return;
      }
      if (name === "noframes") {
        this.inHeadLike("noframes", attrsToEntries(attrs));
        return;
      }
      this.err("unexpected-start-tag-after-after-frameset");
      return;
    }
    if (t[0] === "EndTag") {
      this.err("unexpected-end-tag-after-after-frameset");
      return;
    }
  }
  processStartTag(name, entries) {
    return this.insertElement(name, entries);
  }
}
var SCOPE_TERMINATORS = [
  "applet",
  "caption",
  "html",
  "table",
  "td",
  "th",
  "marquee",
  "object",
  "template"
];
var MATH_SCOPE_TERMINATORS = ["mi", "mo", "mn", "ms", "mtext", "annotation-xml"];
var BUTTON_EXTRA = ["button"];
var LIST_ITEM_EXTRA = ["ol", "ul"];
var IMPLIED_END_TAGS = ["dd", "dt", "li", "optgroup", "option", "p", "rb", "rp", "rt", "rtc"];
function attrsEqual(a, b) {
  if (a.length !== b.length)
    return false;
  for (let i = 0;i < a.length; i++) {
    if (a[i].ns !== b[i].ns || a[i].local !== b[i].local || a[i].value !== b[i].value)
      return false;
  }
  return true;
}
function attrsToEntries(attrs) {
  const out = [];
  for (const k of Object.keys(attrs))
    out.push({ ns: "", name: k, value: attrs[k] });
  return out;
}
// src/css/tokenizer.ts
var CssTk;
((CssTk2) => {
  CssTk2[CssTk2["Ident"] = 0] = "Ident";
  CssTk2[CssTk2["Function"] = 1] = "Function";
  CssTk2[CssTk2["AtKeyword"] = 2] = "AtKeyword";
  CssTk2[CssTk2["Hash"] = 3] = "Hash";
  CssTk2[CssTk2["String"] = 4] = "String";
  CssTk2[CssTk2["BadString"] = 5] = "BadString";
  CssTk2[CssTk2["Number"] = 6] = "Number";
  CssTk2[CssTk2["Percentage"] = 7] = "Percentage";
  CssTk2[CssTk2["Dimension"] = 8] = "Dimension";
  CssTk2[CssTk2["Delim"] = 9] = "Delim";
  CssTk2[CssTk2["Whitespace"] = 10] = "Whitespace";
  CssTk2[CssTk2["Comment"] = 11] = "Comment";
  CssTk2[CssTk2["Colon"] = 12] = "Colon";
  CssTk2[CssTk2["Semicolon"] = 13] = "Semicolon";
  CssTk2[CssTk2["Comma"] = 14] = "Comma";
  CssTk2[CssTk2["OpenSquare"] = 15] = "OpenSquare";
  CssTk2[CssTk2["CloseSquare"] = 16] = "CloseSquare";
  CssTk2[CssTk2["OpenParen"] = 17] = "OpenParen";
  CssTk2[CssTk2["CloseParen"] = 18] = "CloseParen";
  CssTk2[CssTk2["OpenCurly"] = 19] = "OpenCurly";
  CssTk2[CssTk2["CloseCurly"] = 20] = "CloseCurly";
  CssTk2[CssTk2["Cdo"] = 21] = "Cdo";
  CssTk2[CssTk2["Cdc"] = 22] = "Cdc";
  CssTk2[CssTk2["Eof"] = 23] = "Eof";
})(CssTk ||= {});
function tok(type, pos, value = "", num = 0, unit = "", flag = "unrestricted") {
  return { type, pos, value, num, unit, flag };
}
function isWhitespace(c) {
  return c === " " || c === "\t" || c === `
` || c === "\f";
}
function isDigit(c) {
  return c >= "0" && c <= "9";
}
function isHexDigit(c) {
  return c >= "0" && c <= "9" || c >= "a" && c <= "f" || c >= "A" && c <= "F";
}
function hexValue(c) {
  if (c >= "0" && c <= "9")
    return c.charCodeAt(0) - 48;
  if (c >= "a" && c <= "f")
    return c.charCodeAt(0) - 97 + 10;
  return c.charCodeAt(0) - 65 + 10;
}
function isLetter(c) {
  return c >= "a" && c <= "z" || c >= "A" && c <= "Z";
}
function isIdentStart(c) {
  if (c === "")
    return false;
  return isLetter(c) || c === "_" || c.charCodeAt(0) >= 128;
}
function isNameChar(c) {
  return isIdentStart(c) || isDigit(c) || c === "-";
}

class CssTokenizer {
  input;
  i = 0;
  constructor(input) {
    this.input = input.replace(/\r\n?/g, `
`).replace(/\f/g, `
`);
  }
  tokenizeAll() {
    const out = [];
    for (;; ) {
      const t = this.next();
      out.push(t);
      if (t.type === 23 /* Eof */)
        break;
    }
    return out;
  }
  peek(offset = 0) {
    return this.input.charAt(this.i + offset);
  }
  consumeEscape() {
    this.i++;
    const c = this.peek();
    if (c === "") {
      return "�";
    }
    if (c === `
`)
      return null;
    if (isHexDigit(c)) {
      let v = 0;
      let n = 0;
      while (n < 6 && isHexDigit(this.peek())) {
        v = v * 16 + hexValue(this.peek());
        this.i++;
        n++;
      }
      if (isWhitespace(this.peek()))
        this.i++;
      if (v === 0 || v > 1114111 || v >= 55296 && v <= 57343)
        return "�";
      return String.fromCodePoint(v);
    }
    this.i++;
    return c;
  }
  validEscapeAhead() {
    const c = this.peek(1);
    return c !== `
`;
  }
  validEscapeAheadAt(idx) {
    const c = this.input.charAt(idx);
    return c !== `
`;
  }
  identEscapeAhead(offset) {
    return this.peek(offset) === "\\" && this.validEscapeAheadAt(offset + 1);
  }
  consumeIdentChars() {
    let s = "";
    for (;; ) {
      const c = this.peek();
      if (isNameChar(c)) {
        s += c;
        this.i++;
      } else if (c === "\\" && this.validEscapeAhead()) {
        s += this.consumeEscape();
      } else {
        break;
      }
    }
    return s;
  }
  consumeNumber() {
    let s = "";
    const c0 = this.peek();
    if (c0 === "+" || c0 === "-") {
      s += c0;
      this.i++;
    }
    while (isDigit(this.peek())) {
      s += this.peek();
      this.i++;
    }
    if (this.peek() === "." && isDigit(this.peek(1))) {
      s += ".";
      this.i++;
      while (isDigit(this.peek())) {
        s += this.peek();
        this.i++;
      }
    }
    if (this.peek().toLowerCase() === "e") {
      const sign = this.peek(1);
      if (isDigit(sign) || (sign === "+" || sign === "-") && isDigit(this.peek(2))) {
        s += this.peek();
        this.i++;
        if (sign === "+" || sign === "-") {
          s += sign;
          this.i++;
        }
        while (isDigit(this.peek())) {
          s += this.peek();
          this.i++;
        }
      }
    }
    return Number(s);
  }
  startsNumber() {
    const c = this.peek();
    if (isDigit(c))
      return true;
    if (c === "+" || c === "-") {
      const n = this.peek(1);
      if (isDigit(n))
        return true;
      if (n === "." && isDigit(this.peek(2)))
        return true;
      return false;
    }
    if (c === "." && isDigit(this.peek(1)))
      return true;
    return false;
  }
  consumeString(quote, startPos) {
    this.i++;
    let s = "";
    for (;; ) {
      const c = this.peek();
      if (c === "") {
        return tok(5 /* BadString */, startPos, s);
      }
      if (c === quote) {
        this.i++;
        return tok(4 /* String */, startPos, s);
      }
      if (c === `
`) {
        this.i++;
        return tok(5 /* BadString */, startPos, s);
      }
      if (c === "\\") {
        const n = this.peek(1);
        if (n === "") {
          this.i++;
          s += "�";
          continue;
        }
        if (n === `
`) {
          this.i += 2;
          continue;
        }
        const esc = this.consumeEscape();
        if (esc === null) {
          return tok(5 /* BadString */, startPos, s);
        }
        s += esc;
        continue;
      }
      s += c;
      this.i++;
    }
  }
  next() {
    const startPos = this.i;
    const c = this.peek();
    if (c === "")
      return tok(23 /* Eof */, startPos);
    if (isWhitespace(c)) {
      while (isWhitespace(this.peek()))
        this.i++;
      return tok(10 /* Whitespace */, startPos);
    }
    if (c === "/" && this.peek(1) === "*") {
      this.i += 2;
      const end = this.input.indexOf("*/", this.i);
      if (end < 0)
        this.i = this.input.length;
      else
        this.i = end + 2;
      return tok(11 /* Comment */, startPos);
    }
    if (c === '"' || c === "'")
      return this.consumeString(c, startPos);
    if (c === "#") {
      const n = this.peek(1);
      if (isNameChar(n) || this.identEscapeAhead(1)) {
        const flag = isIdentStart(n) || n === "\\" && this.validEscapeAheadAt(2) ? "id" : "unrestricted";
        this.i++;
        const value = this.consumeIdentChars();
        return tok(3 /* Hash */, startPos, value, 0, "", flag);
      }
      this.i++;
      return tok(9 /* Delim */, startPos, "#");
    }
    if (this.startsNumber())
      return this.consumeNumeric();
    if (c === "@") {
      const n = this.peek(1);
      if (isIdentStart(n) || this.identEscapeAhead(1)) {
        this.i++;
        const value = this.consumeIdentChars();
        return tok(2 /* AtKeyword */, startPos, value);
      }
      this.i++;
      return tok(9 /* Delim */, startPos, "@");
    }
    if (c === "<" && this.peek(1) === "!" && this.peek(2) === "-" && this.peek(3) === "-") {
      this.i += 4;
      return tok(21 /* Cdo */, startPos);
    }
    if (c === "-" && this.peek(1) === "-" && this.peek(2) === ">") {
      this.i += 3;
      return tok(22 /* Cdc */, startPos);
    }
    if (isIdentStart(c))
      return this.consumeIdentLike(startPos);
    if (c === "-" && (isIdentStart(this.peek(1)) || this.peek(1) === "-" || this.identEscapeAhead(1))) {
      return this.consumeIdentLike(startPos);
    }
    if (c === "\\" && this.validEscapeAhead())
      return this.consumeIdentLike(startPos);
    switch (c) {
      case ":":
        this.i++;
        return tok(12 /* Colon */, startPos);
      case ";":
        this.i++;
        return tok(13 /* Semicolon */, startPos);
      case ",":
        this.i++;
        return tok(14 /* Comma */, startPos);
      case "[":
        this.i++;
        return tok(15 /* OpenSquare */, startPos);
      case "]":
        this.i++;
        return tok(16 /* CloseSquare */, startPos);
      case "(":
        this.i++;
        return tok(17 /* OpenParen */, startPos);
      case ")":
        this.i++;
        return tok(18 /* CloseParen */, startPos);
      case "{":
        this.i++;
        return tok(19 /* OpenCurly */, startPos);
      case "}":
        this.i++;
        return tok(20 /* CloseCurly */, startPos);
    }
    this.i++;
    return tok(9 /* Delim */, startPos, c);
  }
  consumeIdentLike(startPos) {
    let value = "";
    const c0 = this.peek();
    if (c0 === "\\") {
      const esc = this.consumeEscape();
      if (esc === null)
        return tok(9 /* Delim */, startPos, "\\");
      value += esc;
      value += this.consumeIdentChars();
    } else {
      value = this.consumeIdentChars();
    }
    if (this.peek() === "(") {
      this.i++;
      return tok(1 /* Function */, startPos, value);
    }
    return tok(0 /* Ident */, startPos, value);
  }
  consumeNumeric() {
    const startPos = this.i;
    const num = this.consumeNumber();
    const c = this.peek();
    if (c === "%") {
      this.i++;
      return tok(7 /* Percentage */, startPos, "", num, "%");
    }
    if (isIdentStart(c) || c === "\\" && this.validEscapeAhead()) {
      let unit = "";
      if (c === "\\") {
        const esc = this.consumeEscape();
        if (esc === null)
          return tok(6 /* Number */, startPos, "", num);
        unit = esc + this.consumeIdentChars();
      } else {
        unit = this.consumeIdentChars();
      }
      return tok(8 /* Dimension */, startPos, "", num, unit);
    }
    return tok(6 /* Number */, startPos, "", num);
  }
}
function tokenizeCss(input) {
  return new CssTokenizer(input).tokenizeAll();
}

// src/css/select.ts
function emptySimple() {
  return { kind: "universal", name: "", attr: "", attrOp: null, attrValue: "", pseudo: null };
}
function skipWs(c) {
  while (c.i < c.ts.length && c.ts[c.i].type === 10 /* Whitespace */)
    c.i++;
}
function isIdentToken(t) {
  return t.type === 0 /* Ident */;
}
function peekTok(c, offset = 0) {
  const t = c.ts[c.i + offset];
  return t === undefined ? null : t;
}
function parseSelectorList(ts) {
  const c = { ts, i: 0 };
  const out = [];
  for (;; ) {
    skipWs(c);
    if (c.i >= c.ts.length)
      break;
    const t0 = c.ts[c.i];
    if (t0.type === 23 /* Eof */)
      break;
    const sel = parseComplex(c);
    if (sel === null)
      return null;
    out.push(sel);
    skipWs(c);
    const t = peekTok(c);
    if (t === null)
      break;
    if (t.type === 23 /* Eof */)
      break;
    if (t.type === 14 /* Comma */) {
      c.i++;
      continue;
    }
    return null;
  }
  if (out.length === 0)
    return null;
  return out;
}
function parseComplex(c) {
  const compounds = [];
  const combinators = [];
  const spec = [0, 0, 0];
  skipWs(c);
  const first = [];
  if (!parseCompoundInto(c, first, spec) || first.length === 0)
    return null;
  compounds.push(first);
  for (;; ) {
    let sawWs = false;
    while (peekTok(c) !== null && peekTok(c).type === 10 /* Whitespace */) {
      c.i++;
      sawWs = true;
    }
    const t = peekTok(c);
    if (t === null || t.type === 23 /* Eof */)
      break;
    let comb = null;
    if (t.type === 9 /* Delim */ && (t.value === ">" || t.value === "+" || t.value === "~")) {
      comb = t.value === ">" ? "child" : t.value === "+" ? "next-sibling" : "later-sibling";
      c.i++;
      skipWs(c);
    } else if (sawWs) {
      comb = "descendant";
    } else {
      break;
    }
    const compound = [];
    if (!parseCompoundInto(c, compound, spec) || compound.length === 0)
      return null;
    combinators.push(comb);
    compounds.push(compound);
  }
  return { compounds, combinators, specificity: [spec[0], spec[1], spec[2]] };
}
function parseCompoundInto(c, out, spec) {
  let any = false;
  const t = peekTok(c);
  if (t !== null) {
    if (t.type === 9 /* Delim */ && t.value === "*") {
      out.push({ ...emptySimple(), kind: "universal" });
      c.i++;
      any = true;
    } else if (isIdentToken(t) && t.value !== "") {
      out.push({ ...emptySimple(), kind: "type", name: t.value.toLowerCase() });
      spec[2]++;
      c.i++;
      any = true;
    }
  }
  for (;; ) {
    const s = peekTok(c);
    if (s === null || s.type === 23 /* Eof */)
      break;
    if (s.type === 3 /* Hash */ && s.flag === "id") {
      out.push({ ...emptySimple(), kind: "id", name: s.value });
      spec[0]++;
      c.i++;
      any = true;
      continue;
    }
    if (s.type === 3 /* Hash */)
      return false;
    if (s.type === 9 /* Delim */ && s.value === ".") {
      const n = peekTok(c, 1);
      if (n !== null && isIdentToken(n)) {
        out.push({ ...emptySimple(), kind: "class", name: n.value });
        spec[1]++;
        c.i += 2;
        any = true;
        continue;
      }
      return false;
    }
    if (s.type === 15 /* OpenSquare */) {
      const attr = parseAttr(c);
      if (attr === null)
        return false;
      out.push(attr);
      spec[1]++;
      any = true;
      continue;
    }
    if (s.type === 12 /* Colon */) {
      c.i++;
      const n = peekTok(c);
      if (n === null || !isIdentToken(n))
        return false;
      c.i++;
      const name = n.value.toLowerCase();
      if (name === "root" || name === "first-child" || name === "last-child") {
        out.push({ ...emptySimple(), kind: "pseudo", pseudo: name });
        spec[1]++;
        any = true;
        continue;
      }
      return false;
    }
    break;
  }
  return any;
}
function parseAttr(c) {
  c.i++;
  skipWs(c);
  const nameTok = peekTok(c);
  if (nameTok === null || !isIdentToken(nameTok))
    return null;
  c.i++;
  skipWs(c);
  const sel = { ...emptySimple(), kind: "attr", attr: nameTok.value.toLowerCase() };
  const t = peekTok(c);
  if (t === null)
    return null;
  if (t.type === 16 /* CloseSquare */) {
    c.i++;
    return sel;
  }
  if (t.type !== 9 /* Delim */)
    return null;
  let op = null;
  if (t.value === "=") {
    op = "=";
    c.i++;
  } else if (t.value === "~" || t.value === "|" || t.value === "^" || t.value === "$" || t.value === "*") {
    const n = peekTok(c, 1);
    if (n !== null && n.type === 9 /* Delim */ && n.value === "=") {
      op = t.value + "=";
      c.i += 2;
    } else {
      return null;
    }
  } else {
    return null;
  }
  sel.attrOp = op;
  skipWs(c);
  const v = peekTok(c);
  if (v === null)
    return null;
  if (v.type === 0 /* Ident */ || v.type === 4 /* String */)
    sel.attrValue = v.value;
  else
    return null;
  c.i++;
  skipWs(c);
  const close = peekTok(c);
  if (close === null || close.type !== 16 /* CloseSquare */)
    return null;
  c.i++;
  return sel;
}
function attrOf(el, name) {
  const a = getAttr(el, name);
  return a === null ? null : a.value;
}
function hasClass(el, cls) {
  const v = attrOf(el, "class");
  if (v === null)
    return false;
  const parts = v.split(/\s+/);
  for (const p of parts)
    if (p === cls)
      return true;
  return false;
}
function matchAttrOp(value, op, operand) {
  switch (op) {
    case "=":
      return value === operand;
    case "~=":
      if (operand === "" || /\s/.test(operand))
        return false;
      for (const w of value.split(/\s+/))
        if (w === operand)
          return true;
      return false;
    case "|=":
      return value === operand || value.startsWith(operand + "-");
    case "^=":
      return operand !== "" && value.startsWith(operand);
    case "$=":
      return operand !== "" && value.endsWith(operand);
    case "*=":
      return operand !== "" && value.includes(operand);
  }
}
function matchSimple(el, s) {
  switch (s.kind) {
    case "universal":
      return true;
    case "type":
      return el.ns === "" && el.name === s.name;
    case "id":
      return attrOf(el, "id") === s.name;
    case "class":
      return hasClass(el, s.name);
    case "attr": {
      const v = attrOf(el, s.attr);
      if (v === null)
        return false;
      if (s.attrOp === null)
        return true;
      return matchAttrOp(v, s.attrOp, s.attrValue);
    }
    case "pseudo": {
      if (s.pseudo === "root") {
        return el.parent !== null && el.parent.kind === 0 /* Document */;
      }
      const parent = el.parent;
      if (parent === null)
        return false;
      let idx = -1;
      let count = 0;
      for (let i = 0;i < parent.children.length; i++) {
        const n = parent.children[i];
        if (n.kind === 1 /* Element */) {
          if (n === el)
            idx = count;
          count++;
        }
      }
      if (idx < 0)
        return false;
      if (s.pseudo === "first-child")
        return idx === 0;
      return idx === count - 1;
    }
  }
}
function matchCompound(el, parts) {
  for (const s of parts)
    if (!matchSimple(el, s))
      return false;
  return true;
}
function prevElementSibling(el) {
  const p = el.parent;
  if (p === null)
    return null;
  const i = p.children.indexOf(el);
  for (let j = i - 1;j >= 0; j--) {
    if (p.children[j].kind === 1 /* Element */)
      return p.children[j];
  }
  return null;
}
function matchSelector(el, sel) {
  return matchCompoundAt(el, sel, sel.compounds.length - 1);
}
function matchCompoundAt(el, sel, i) {
  if (!matchCompound(el, sel.compounds[i]))
    return false;
  if (i === 0)
    return true;
  const comb = sel.combinators[i - 1];
  if (comb === "descendant") {
    let p = el.parent;
    while (p !== null) {
      if (p.kind === 1 /* Element */ && matchCompoundAt(p, sel, i - 1))
        return true;
      p = p.parent;
    }
    return false;
  }
  if (comb === "child") {
    const p = el.parent;
    if (p === null || p.kind !== 1 /* Element */)
      return false;
    return matchCompoundAt(p, sel, i - 1);
  }
  if (comb === "next-sibling") {
    const s2 = prevElementSibling(el);
    if (s2 === null)
      return false;
    return matchCompoundAt(s2, sel, i - 1);
  }
  let s = prevElementSibling(el);
  while (s !== null) {
    if (matchCompoundAt(s, sel, i - 1))
      return true;
    s = prevElementSibling(s);
  }
  return false;
}
function matchSelectorList(el, list) {
  for (const sel of list)
    if (matchSelector(el, sel))
      return true;
  return false;
}

// src/dom/api.ts
function isElement(n) {
  return n.kind === 1 /* Element */;
}
function walkElements(root, visit) {
  const stack = [root];
  while (stack.length > 0) {
    const n = stack.pop();
    if (isElement(n)) {
      if (visit(n) === "stop")
        return;
    }
    for (let i = n.children.length - 1;i >= 0; i--)
      stack.push(n.children[i]);
    if (n.tmplContent !== null) {
      for (let i = n.tmplContent.children.length - 1;i >= 0; i--)
        stack.push(n.tmplContent.children[i]);
    }
  }
}
function descendantsIncludingTemplate(root) {
  const out = [];
  const walk = (n) => {
    for (const c of n.children) {
      if (isElement(c))
        out.push(c);
      walk(c);
    }
    if (n.tmplContent !== null)
      walk(n.tmplContent);
  };
  walk(root);
  return out;
}
function getElementById(root, id) {
  for (const el of descendantsIncludingTemplate(root)) {
    const a = getAttr(el, "id");
    if (a !== null && a.value === id)
      return el;
  }
  return null;
}
function getElementsByTagName(root, name) {
  const wanted = name === "*" ? null : name.toLowerCase();
  const out = [];
  walkElements(root, (el) => {
    if (wanted === null || el.name === wanted)
      out.push(el);
  });
  return out;
}
function getElementsByClassName(root, classNames) {
  const wanted = classNames.split(/\s+/).filter((c) => c !== "");
  if (wanted.length === 0)
    return [];
  const out = [];
  walkElements(root, (el) => {
    const a = getAttr(el, "class");
    if (a === null)
      return;
    const have = a.value.split(/\s+/).filter((c) => c !== "");
    for (const w of wanted)
      if (!have.includes(w))
        return;
    out.push(el);
  });
  return out;
}
function parseSelectors(selector) {
  return parseSelectorList(new CssTokenizer(selector).tokenizeAll());
}
function querySelector(root, selector) {
  const list = parseSelectors(selector);
  if (list === null)
    return null;
  let found = null;
  walkElements(root, (el) => {
    if (found === null && matchSelectorList(el, list)) {
      found = el;
      return "stop";
    }
  });
  return found;
}
function querySelectorAll(root, selector) {
  const list = parseSelectors(selector);
  if (list === null)
    return [];
  const out = [];
  walkElements(root, (el) => {
    if (matchSelectorList(el, list))
      out.push(el);
  });
  return out;
}
function documentElementOf(doc) {
  for (const c of doc.children)
    if (isElement(c))
      return c;
  return null;
}
function bodyOf(doc) {
  const de = documentElementOf(doc);
  if (de === null)
    return null;
  for (const c of de.children)
    if (isElement(c) && c.name === "body")
      return c;
  return null;
}
function headOf(doc) {
  const de = documentElementOf(doc);
  if (de === null)
    return null;
  for (const c of de.children)
    if (isElement(c) && c.name === "head")
      return c;
  return null;
}
function titleOf(doc) {
  let title = null;
  walkElements(doc, (el) => {
    if (el.name === "title" && title === null) {
      let t = "";
      for (const c of el.children)
        if (c.kind === 2 /* Text */)
          t += c.data;
      title = t.trim();
      return "stop";
    }
  });
  return title ?? "";
}
function setTitle(doc, value) {
  let done = false;
  walkElements(doc, (el) => {
    if (el.name === "title" && !done) {
      el.children = [];
      if (value !== "") {
        const t = createText(value);
        appendChild(el, t);
      }
      done = true;
      return "stop";
    }
  });
  if (done)
    return;
  let head = headOf(doc);
  if (head === null) {
    const de = documentElementOf(doc);
    if (de === null)
      return;
    head = new BNode(1 /* Element */, "head");
    appendChild(de, head);
    const i = de.children.indexOf(head);
    const j = de.children.findIndex((c) => isElement(c) && c.name === "body");
    if (j >= 0 && i > j) {
      de.children.splice(i, 1);
      de.children.splice(j, 0, head);
      head.parent = de;
    }
  }
  const titleEl = new BNode(1 /* Element */, "title");
  appendChild(head, titleEl);
  if (value !== "")
    appendChild(titleEl, createText(value));
}
function elementChildren(n) {
  return n.children.filter(isElement);
}
function parentElementOf(n) {
  const p = n.parent;
  return p !== null && isElement(p) ? p : null;
}
function textContentOf(n) {
  if (n.kind === 2 /* Text */)
    return n.data;
  let out = "";
  const walk = (x) => {
    if (x.kind === 2 /* Text */) {
      out += x.data;
      return;
    }
    for (const c of x.children)
      walk(c);
  };
  walk(n);
  return out;
}
function setTextContent(n, value) {
  for (const c of [...n.children])
    removeChild(c);
  if (value !== "")
    appendChild(n, createText(value));
}
function clearChildren(n) {
  for (const c of [...n.children])
    removeChild(c);
}
function innerHtmlOf(el) {
  return innerHtmlSerialize(el);
}
var VOID_TAGS = new Set([
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
]);
function escapeHtmlText(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escapeHtmlAttr(s) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}
function innerHtmlSerialize(el) {
  let out = "";
  const walk = (n) => {
    if (n.kind === 2 /* Text */) {
      out += escapeHtmlText(n.data);
      return;
    }
    if (n.kind === 3 /* Comment */) {
      out += `<!--${n.data}-->`;
      return;
    }
    if (n.kind !== 1 /* Element */)
      return;
    out += `<${n.name}`;
    for (const a of n.attrs) {
      out += ` ${a.local}="${escapeHtmlAttr(a.value)}"`;
    }
    out += ">";
    if (VOID_TAGS.has(n.name))
      return;
    for (const c of n.children)
      walk(c);
    out += `</${n.name}>`;
  };
  for (const c of el.children)
    walk(c);
  return out;
}
function setInnerHtml(el, html) {
  const { frag } = TreeBuilder.parseFragment({ ns: el.ns, name: el.name }, html, { scripting: false });
  clearChildren(el);
  for (const c of frag.children)
    appendChild(el, c);
}
function getAttribute(el, name) {
  const a = getAttr(el, name.toLowerCase());
  return a === null ? null : a.value;
}
function hasAttribute(el, name) {
  return getAttr(el, name.toLowerCase()) !== null;
}
function setAttribute(el, name, value) {
  const local = name.toLowerCase();
  for (const a of el.attrs) {
    if (a.ns === "" && a.local === local) {
      a.value = value;
      return;
    }
  }
  setAttr(el, "", local, value);
}
function removeAttribute(el, name) {
  const local = name.toLowerCase();
  for (let i = 0;i < el.attrs.length; i++) {
    if (el.attrs[i].ns === "" && el.attrs[i].local === local) {
      el.attrs.splice(i, 1);
      return;
    }
  }
}
function classTokens(el) {
  const v = getAttribute(el, "class");
  return v === null ? [] : v.split(/\s+/).filter((c) => c !== "");
}
function setClassTokens(el, tokens) {
  if (tokens.length === 0) {
    removeAttribute(el, "class");
    return;
  }
  setAttribute(el, "class", tokens.join(" "));
}
var classList = {
  contains(el, token) {
    return classTokens(el).includes(token);
  },
  add(el, ...tokens) {
    const have = classTokens(el);
    for (const t of tokens)
      if (t !== "" && !have.includes(t))
        have.push(t);
    setClassTokens(el, have);
  },
  remove(el, ...tokens) {
    const have = classTokens(el);
    setClassTokens(el, have.filter((c) => !tokens.includes(c)));
  },
  toggle(el, token, force) {
    const have = classTokens(el);
    const idx = have.indexOf(token);
    if (force === undefined) {
      if (idx >= 0) {
        have.splice(idx, 1);
        setClassTokens(el, have);
        return false;
      }
      have.push(token);
      setClassTokens(el, have);
      return true;
    }
    if (force && idx < 0) {
      have.push(token);
      setClassTokens(el, have);
    } else if (!force && idx >= 0) {
      have.splice(idx, 1);
      setClassTokens(el, have);
    }
    return force === true;
  },
  replace(el, oldToken, newToken) {
    const have = classTokens(el);
    const idx = have.indexOf(oldToken);
    if (idx < 0 || newToken === "")
      return false;
    if (!have.includes(newToken))
      have[idx] = newToken;
    setClassTokens(el, have);
    return true;
  },
  tokens(el) {
    return classTokens(el);
  }
};

class DomEvent {
  type;
  bubbles;
  cancelable;
  target = null;
  currentTarget = null;
  eventPhase = 2;
  defaultPrevented = false;
  stopped = false;
  stoppedImmediate = false;
  errors = [];
  constructor(type, opts = {}) {
    this.type = type;
    this.bubbles = opts.bubbles ?? false;
    this.cancelable = opts.cancelable ?? false;
  }
  preventDefault() {
    if (this.cancelable)
      this.defaultPrevented = true;
  }
  stopPropagation() {
    this.stopped = true;
  }
  stopImmediatePropagation() {
    this.stopped = true;
    this.stoppedImmediate = true;
  }
}
var registry = new WeakMap;
function recordsOf(node) {
  let r = registry.get(node);
  if (r === undefined) {
    r = [];
    registry.set(node, r);
  }
  return r;
}
function addEventListener(node, type, listener, capture = false) {
  if (typeof listener !== "function")
    return;
  const recs = recordsOf(node);
  for (const r of recs) {
    if (r.type === type && r.listener === listener && r.capture === capture)
      return;
  }
  recs.push({ type, listener, capture });
}
function removeEventListener(node, type, listener, capture = false) {
  const recs = registry.get(node);
  if (recs === undefined)
    return;
  for (let i = 0;i < recs.length; i++) {
    if (recs[i].type === type && recs[i].listener === listener && recs[i].capture === capture) {
      recs.splice(i, 1);
      return;
    }
  }
}
function hasListenerFor(node, type) {
  if (node === null)
    return false;
  const recs = registry.get(node);
  if (recs === undefined)
    return false;
  return recs.some((r) => r.type === type);
}
function hasListenerChainFor(node, type) {
  let n = node;
  while (n !== null) {
    if (hasListenerFor(n, type))
      return true;
    n = n.parent;
  }
  return false;
}
function dispatchEvent(node, event) {
  const path = [node];
  let p = node.parent;
  while (p !== null) {
    path.push(p);
    p = p.parent;
  }
  event.target = node;
  const runListener = (owner, r) => {
    event.currentTarget = owner;
    try {
      r.listener(event);
    } catch (err) {
      event.errors.push(err);
    }
  };
  event.eventPhase = 1;
  for (let i = path.length - 1;i >= 1; i--) {
    if (event.stopped)
      return !event.defaultPrevented;
    const n = path[i];
    for (const r of [...registry.get(n) ?? []]) {
      if (!r.capture || r.type !== event.type)
        continue;
      runListener(n, r);
      if (event.stoppedImmediate)
        return !event.defaultPrevented;
    }
  }
  if (event.stopped)
    return !event.defaultPrevented;
  event.eventPhase = 2;
  for (const r of [...registry.get(node) ?? []]) {
    if (r.type !== event.type)
      continue;
    runListener(node, r);
    if (event.stoppedImmediate)
      return !event.defaultPrevented;
  }
  if (event.stopped)
    return !event.defaultPrevented;
  if (event.bubbles) {
    event.eventPhase = 3;
    for (let i = 1;i < path.length; i++) {
      if (event.stopped)
        return !event.defaultPrevented;
      const n = path[i];
      for (const r of [...registry.get(n) ?? []]) {
        if (r.capture || r.type !== event.type)
          continue;
        runListener(n, r);
        if (event.stoppedImmediate)
          return !event.defaultPrevented;
      }
    }
  }
  return !event.defaultPrevented;
}
var EVENT_DEFAULTS = {
  click: { bubbles: true, cancelable: true },
  dblclick: { bubbles: true, cancelable: true },
  input: { bubbles: true, cancelable: false },
  change: { bubbles: true, cancelable: false },
  submit: { bubbles: true, cancelable: true },
  keydown: { bubbles: true, cancelable: true },
  keyup: { bubbles: true, cancelable: true },
  focus: { bubbles: false, cancelable: false },
  blur: { bubbles: false, cancelable: false },
  mouseover: { bubbles: true, cancelable: true },
  mouseout: { bubbles: true, cancelable: true },
  mousedown: { bubbles: true, cancelable: true },
  mouseup: { bubbles: true, cancelable: true }
};
function triggerEvent(node, type, opts = {}) {
  const defaults = EVENT_DEFAULTS[type] ?? { bubbles: false, cancelable: false };
  const ev = new DomEvent(type, {
    bubbles: opts.bubbles ?? defaults.bubbles,
    cancelable: opts.cancelable ?? defaults.cancelable
  });
  dispatchEvent(node, ev);
  return ev;
}
// src/ser/treeformat.ts
function attrNameString(a) {
  return a.ns === "" ? a.local : `${a.ns} ${a.local}`;
}
function elemNameString(n) {
  return n.ns === "" ? n.name : `${n.ns} ${n.name}`;
}
function reprNode(n, depth, out) {
  const pad = "| " + "  ".repeat(depth);
  switch (n.kind) {
    case 1 /* Element */: {
      out.push(`${pad}<${elemNameString(n)}>`);
      const attrs = [...n.attrs].sort((a, b) => {
        const an = attrNameString(a);
        const bn = attrNameString(b);
        return an < bn ? -1 : an > bn ? 1 : 0;
      });
      for (const a of attrs) {
        out.push(`| ${"  ".repeat(depth + 1)}${attrNameString(a)}="${a.value}"`);
      }
      if (n.tmplContent) {
        out.push(`| ${"  ".repeat(depth + 1)}content`);
        for (const c of n.tmplContent.children)
          reprNode(c, depth + 2, out);
      }
      for (const c of n.children)
        reprNode(c, depth + 1, out);
      break;
    }
    case 2 /* Text */:
      out.push(`${pad}"${n.data}"`);
      break;
    case 3 /* Comment */:
      out.push(`${pad}<!-- ${n.data} -->`);
      break;
    case 4 /* Doctype */: {
      let line = `${pad}<!DOCTYPE ${n.name}`;
      if (n.pub !== "" || n.sys !== "")
        line += ` "${n.pub}" "${n.sys}"`;
      line += ">";
      out.push(line);
      break;
    }
    case 0 /* Document */:
    case 5 /* Fragment */:
      for (const c of n.children)
        reprNode(c, depth, out);
      break;
  }
}
function serializeDocument(doc) {
  const out = [];
  reprNode(doc, 0, out);
  return out.join(`
`);
}
function serializeFragment(frag) {
  const out = [];
  for (const c of frag.children)
    reprNode(c, 0, out);
  return out.join(`
`);
}
// src/text/bidi-brackets.gen.ts
var BIDI_BRACKET_OPEN = new Map([
  [40, 41],
  [91, 93],
  [123, 125],
  [3898, 3899],
  [3900, 3901],
  [5787, 5788],
  [8261, 8262],
  [8317, 8318],
  [8333, 8334],
  [8968, 8969],
  [8970, 8971],
  [9001, 9002],
  [10088, 10089],
  [10090, 10091],
  [10092, 10093],
  [10094, 10095],
  [10096, 10097],
  [10098, 10099],
  [10100, 10101],
  [10181, 10182],
  [10214, 10215],
  [10216, 10217],
  [10218, 10219],
  [10220, 10221],
  [10222, 10223],
  [10627, 10628],
  [10629, 10630],
  [10631, 10632],
  [10633, 10634],
  [10635, 10636],
  [10637, 10640],
  [10639, 10638],
  [10641, 10642],
  [10643, 10644],
  [10645, 10646],
  [10647, 10648],
  [10712, 10713],
  [10714, 10715],
  [10748, 10749],
  [11810, 11811],
  [11812, 11813],
  [11814, 11815],
  [11816, 11817],
  [11861, 11862],
  [11863, 11864],
  [11865, 11866],
  [11867, 11868],
  [11874, 11875],
  [12296, 12297],
  [12298, 12299],
  [12300, 12301],
  [12302, 12303],
  [12304, 12305],
  [12308, 12309],
  [12310, 12311],
  [12312, 12313],
  [12314, 12315],
  [65113, 65114],
  [65115, 65116],
  [65117, 65118],
  [65288, 65289],
  [65339, 65341],
  [65371, 65373],
  [65375, 65376],
  [65378, 65379]
]);
var BIDI_BRACKET_CLOSE = new Set([
  41,
  93,
  125,
  3899,
  3901,
  5788,
  8262,
  8318,
  8334,
  8969,
  8971,
  9002,
  10089,
  10091,
  10093,
  10095,
  10097,
  10099,
  10101,
  10182,
  10215,
  10217,
  10219,
  10221,
  10223,
  10628,
  10630,
  10632,
  10634,
  10636,
  10638,
  10640,
  10642,
  10644,
  10646,
  10648,
  10713,
  10715,
  10749,
  11811,
  11813,
  11815,
  11817,
  11862,
  11864,
  11866,
  11868,
  11875,
  12297,
  12299,
  12301,
  12303,
  12305,
  12309,
  12311,
  12313,
  12315,
  65114,
  65116,
  65118,
  65289,
  65341,
  65373,
  65376,
  65379
]);

// src/text/bidi.ts
var BC = {
  L: 0,
  R: 1,
  AL: 2,
  EN: 3,
  AN: 4,
  ES: 5,
  ET: 6,
  CS: 7,
  NSM: 8,
  BN: 9,
  B: 10,
  S: 11,
  WS: 12,
  ON: 13,
  LRE: 14,
  LRO: 15,
  RLE: 16,
  RLO: 17,
  PDF: 18,
  LRI: 19,
  RLI: 20,
  FSI: 21,
  PDI: 22
};
var MAX_DEPTH = 125;
var BRACKET_STACK_MAX = 63;
var nextOdd = (l) => l & 1 ? l + 2 : l + 1;
var nextEven = (l) => l & 1 ? l + 1 : l + 2;
function normBracket(cp) {
  return cp === 9001 ? 12296 : cp === 9002 ? 12297 : cp;
}
function p2p3(types, start, end, structMatch) {
  for (let i = start;i < end; i++) {
    const c = types[i];
    if (c === BC.LRI || c === BC.RLI || c === BC.FSI) {
      const m = structMatch[i];
      i = m !== -1 ? m : end - 1;
      continue;
    }
    if (c === BC.L)
      return 0;
    if (c === BC.AL || c === BC.R)
      return 1;
  }
  return 0;
}
function resolveBidiLevels(input, base = "auto", opts = {}) {
  const n = input.length;
  const types = new Int32Array(n);
  const origTypes = new Int32Array(n);
  const origNsm = new Uint8Array(n);
  for (let i = 0;i < n; i++) {
    const c = input[i];
    types[i] = c;
    origTypes[i] = c;
    origNsm[i] = c === BC.NSM ? 1 : 0;
  }
  const structMatch = new Int32Array(n).fill(-1);
  {
    const stack = [];
    for (let i = 0;i < n; i++) {
      const c = types[i];
      if (c === BC.LRI || c === BC.RLI || c === BC.FSI) {
        stack.push(i);
      } else if (c === BC.PDI && stack.length > 0) {
        const j = stack.pop();
        structMatch[j] = i;
        structMatch[i] = j;
      }
    }
  }
  const paraLevel = base === "ltr" ? 0 : base === "rtl" ? 1 : p2p3(types, 0, n, structMatch);
  const levels = new Int32Array(n).fill(-1);
  const removed = new Uint8Array(n);
  const pdiInitiator = new Int32Array(n).fill(-1);
  const stLevel = [paraLevel];
  const stOvr = [0];
  const stIso = [0];
  const stInit = [-1];
  let ovfIso = 0;
  let ovfEmb = 0;
  let validIso = 0;
  const popStack = () => {
    stLevel.pop();
    stOvr.pop();
    stIso.pop();
    stInit.pop();
  };
  for (let i = 0;i < n; i++) {
    const c = origTypes[i];
    if (c === BC.RLE || c === BC.LRE || c === BC.RLO || c === BC.LRO) {
      removed[i] = 1;
      const cur = stLevel[stLevel.length - 1];
      const wantOdd = c === BC.RLE || c === BC.RLO;
      const newLevel = wantOdd ? nextOdd(cur) : nextEven(cur);
      if (newLevel <= MAX_DEPTH && ovfIso === 0 && ovfEmb === 0) {
        stLevel.push(newLevel);
        stOvr.push(c === BC.RLO ? 2 : c === BC.LRO ? 1 : 0);
        stIso.push(0);
        stInit.push(-1);
      } else if (ovfIso === 0) {
        ovfEmb++;
      }
    } else if (c === BC.RLI || c === BC.LRI || c === BC.FSI) {
      const top = stLevel.length - 1;
      levels[i] = stLevel[top];
      if (stOvr[top] === 1)
        types[i] = BC.L;
      else if (stOvr[top] === 2)
        types[i] = BC.R;
      let treatAs = c;
      if (c === BC.FSI) {
        const m = structMatch[i];
        const inner = p2p3(types, i + 1, m === -1 ? n : m, structMatch);
        treatAs = inner === 1 ? BC.RLI : BC.LRI;
      }
      const cur = stLevel[stLevel.length - 1];
      const newLevel = treatAs === BC.RLI ? nextOdd(cur) : nextEven(cur);
      if (newLevel <= MAX_DEPTH && ovfIso === 0 && ovfEmb === 0) {
        validIso++;
        stLevel.push(newLevel);
        stOvr.push(0);
        stIso.push(1);
        stInit.push(i);
      } else {
        ovfIso++;
      }
    } else if (c === BC.PDI) {
      if (ovfIso > 0) {
        ovfIso--;
      } else if (validIso === 0) {} else {
        ovfEmb = 0;
        while (stIso[stIso.length - 1] === 0)
          popStack();
        const init = stInit[stInit.length - 1];
        popStack();
        validIso--;
        pdiInitiator[i] = init;
      }
      const top = stLevel.length - 1;
      levels[i] = stLevel[top];
      if (stOvr[top] === 1)
        types[i] = BC.L;
      else if (stOvr[top] === 2)
        types[i] = BC.R;
    } else if (c === BC.PDF) {
      removed[i] = 1;
      if (ovfIso > 0) {} else if (ovfEmb > 0) {
        ovfEmb--;
      } else if (stIso[stIso.length - 1] === 0 && stLevel.length >= 2) {
        popStack();
      }
    } else if (c === BC.B) {
      levels[i] = paraLevel;
      stLevel.length = 1;
      stOvr.length = 1;
      stIso.length = 1;
      stInit.length = 1;
      stInit[0] = -1;
      ovfIso = 0;
      ovfEmb = 0;
      validIso = 0;
    } else if (c === BC.BN) {
      removed[i] = 1;
    } else {
      const top = stLevel.length - 1;
      levels[i] = stLevel[top];
      if (stOvr[top] === 1)
        types[i] = BC.L;
      else if (stOvr[top] === 2)
        types[i] = BC.R;
    }
  }
  const initiatorPdi = new Int32Array(n).fill(-1);
  for (let i = 0;i < n; i++) {
    if (pdiInitiator[i] !== -1)
      initiatorPdi[pdiInitiator[i]] = i;
  }
  const runStart = [];
  const runEnd = [];
  {
    let cur = -1;
    for (let i = 0;i < n; i++) {
      if (removed[i])
        continue;
      if (cur === -1) {
        cur = i;
      } else if (levels[i] !== levels[cur]) {
        runStart.push(cur);
        runEnd.push(i);
        cur = i;
      }
    }
    if (cur !== -1) {
      runStart.push(cur);
      runEnd.push(n);
    }
  }
  const numRuns = runStart.length;
  const runSeq = new Int32Array(numRuns).fill(-1);
  const sequences = [];
  for (let r = 0;r < numRuns; r++) {
    if (runSeq[r] !== -1)
      continue;
    const seqId = sequences.length;
    const runs = [r];
    runSeq[r] = seqId;
    let last = r;
    for (;; ) {
      const lastChar = runEnd[last] - 1;
      const lc = origTypes[lastChar];
      if (lc === BC.LRI || lc === BC.RLI || lc === BC.FSI) {
        const pdi = initiatorPdi[lastChar];
        if (pdi !== -1 && last + 1 < numRuns && runStart[last + 1] === pdi && runSeq[last + 1] === -1) {
          runSeq[last + 1] = seqId;
          runs.push(last + 1);
          last = last + 1;
          continue;
        }
      }
      break;
    }
    sequences.push(runs);
  }
  for (const runs of sequences) {
    const first = runStart[runs[0]];
    const lastChar = runEnd[runs[runs.length - 1]] - 1;
    const seqLevel = levels[first];
    let prev = first - 1;
    while (prev >= 0 && removed[prev])
      prev--;
    const prevLevel = prev >= 0 ? levels[prev] : paraLevel;
    const sos = Math.max(prevLevel, levels[first]) & 1;
    let next = lastChar + 1;
    while (next < n && removed[next])
      next++;
    const lastC = origTypes[lastChar];
    const endsUnmatchedInitiator = (lastC === BC.LRI || lastC === BC.RLI || lastC === BC.FSI) && initiatorPdi[lastChar] === -1;
    const eosLevel = next >= n || endsUnmatchedInitiator ? paraLevel : levels[next];
    const eos = Math.max(eosLevel, levels[lastChar]) & 1;
    const idxs = [];
    for (const r of runs) {
      for (let i = runStart[r];i < runEnd[r]; i++) {
        if (!removed[i])
          idxs.push(i);
      }
    }
    const len = idxs.length;
    for (let k = 0;k < len; k++) {
      const i = idxs[k];
      if (types[i] !== BC.NSM)
        continue;
      if (k === 0) {
        types[i] = sos === 1 ? BC.R : BC.L;
      } else {
        const p = types[idxs[k - 1]];
        if (p === BC.LRI || p === BC.RLI || p === BC.FSI || p === BC.PDI)
          types[i] = BC.ON;
        else
          types[i] = p;
      }
    }
    for (let k = 0;k < len; k++) {
      const i = idxs[k];
      if (types[i] !== BC.EN)
        continue;
      for (let m = k - 1;m >= 0; m--) {
        const t = types[idxs[m]];
        if (t === BC.R || t === BC.L || t === BC.AL) {
          if (t === BC.AL)
            types[i] = BC.AN;
          break;
        }
      }
    }
    for (let k = 0;k < len; k++) {
      const i = idxs[k];
      if (types[i] === BC.AL)
        types[i] = BC.R;
    }
    for (let k = 1;k < len - 1; k++) {
      const i = idxs[k];
      const t = types[i];
      const lt = types[idxs[k - 1]];
      const rt = types[idxs[k + 1]];
      if (t === BC.ES && lt === BC.EN && rt === BC.EN)
        types[i] = BC.EN;
      else if (t === BC.CS && lt === rt && (lt === BC.EN || lt === BC.AN))
        types[i] = lt;
    }
    for (let k = 0;k < len; k++) {
      const i = idxs[k];
      if (types[i] !== BC.ET)
        continue;
      let end = k;
      while (end < len && types[idxs[end]] === BC.ET)
        end++;
      const before = k > 0 ? types[idxs[k - 1]] : -1;
      const after = end < len ? types[idxs[end]] : -1;
      if (before === BC.EN || after === BC.EN) {
        for (let m = k;m < end; m++)
          types[idxs[m]] = BC.EN;
      }
      k = end - 1;
    }
    for (let k = 0;k < len; k++) {
      const i = idxs[k];
      const t = types[i];
      if (t === BC.ES || t === BC.ET || t === BC.CS)
        types[i] = BC.ON;
    }
    for (let k = 0;k < len; k++) {
      const i = idxs[k];
      if (types[i] !== BC.EN)
        continue;
      let found = null;
      for (let m = k - 1;m >= 0; m--) {
        const t = types[idxs[m]];
        if (t === BC.R || t === BC.L) {
          found = t;
          break;
        }
      }
      if (found === null && sos === 0)
        found = BC.L;
      if (found === BC.L)
        types[i] = BC.L;
    }
    if (opts.codePoints !== undefined && len > 0) {
      const cps = opts.codePoints;
      const stackPair = [];
      const stackPos = [];
      const pairOpen = [];
      const pairClose = [];
      let aborted = false;
      for (let k = 0;k < len; k++) {
        const i = idxs[k];
        if (types[i] !== BC.ON)
          continue;
        const cp = normBracket(cps[i]);
        if (BIDI_BRACKET_OPEN.has(cp)) {
          if (stackPos.length >= BRACKET_STACK_MAX) {
            aborted = true;
            break;
          }
          stackPair.push(BIDI_BRACKET_OPEN.get(cp));
          stackPos.push(i);
        } else if (BIDI_BRACKET_CLOSE.has(cp)) {
          for (let s = stackPos.length - 1;s >= 0; s--) {
            if (normBracket(stackPair[s]) === cp) {
              pairOpen.push(stackPos[s]);
              pairClose.push(i);
              stackPos.length = s;
              stackPair.length = s;
              break;
            }
          }
        }
      }
      if (!aborted && pairOpen.length > 1) {
        const order2 = pairOpen.map((_, k2) => k2).sort((a, b) => pairOpen[a] - pairOpen[b]);
        const sortedOpen = order2.map((k2) => pairOpen[k2]);
        const sortedClose = order2.map((k2) => pairClose[k2]);
        pairOpen.length = 0;
        pairOpen.push(...sortedOpen);
        pairClose.length = 0;
        pairClose.push(...sortedClose);
      }
      if (!aborted) {
        const posInSeq = new Map;
        for (let k = 0;k < len; k++)
          posInSeq.set(idxs[k], k);
        const embDir2 = seqLevel & 1;
        for (let p = 0;p < pairOpen.length; p++) {
          const oi = pairOpen[p];
          const ci = pairClose[p];
          const oPos = posInSeq.get(oi);
          const cPos = posInSeq.get(ci);
          let hasMatch = false;
          let hasOpposite = false;
          for (let k = oPos + 1;k < cPos; k++) {
            const t = types[idxs[k]];
            if (t === BC.L) {
              if (embDir2 === 0)
                hasMatch = true;
              else
                hasOpposite = true;
            } else if (t === BC.R || t === BC.EN || t === BC.AN) {
              if (embDir2 === 1)
                hasMatch = true;
              else
                hasOpposite = true;
            }
          }
          let setTo = null;
          if (hasMatch) {
            setTo = embDir2;
          } else if (hasOpposite) {
            const opp = embDir2 === 0 ? 1 : 0;
            let ctx = null;
            for (let k = oPos - 1;k >= 0; k--) {
              const t = types[idxs[k]];
              if (t === BC.L) {
                ctx = 0;
                break;
              }
              if (t === BC.R || t === BC.EN || t === BC.AN) {
                ctx = 1;
                break;
              }
            }
            const prevStrong = ctx !== null ? ctx : sos;
            setTo = prevStrong === opp ? opp : embDir2;
          }
          if (setTo !== null) {
            const newT = setTo === 1 ? BC.R : BC.L;
            types[oi] = newT;
            types[ci] = newT;
            for (const bPos of [oPos, cPos]) {
              for (let k = bPos + 1;k < len; k++) {
                const i2 = idxs[k];
                if (!origNsm[i2])
                  break;
                types[i2] = newT;
              }
            }
          }
        }
      }
    }
    const isNI = (t) => t === BC.ON || t === BC.WS || t === BC.S || t === BC.B || t === BC.LRI || t === BC.RLI || t === BC.FSI || t === BC.PDI;
    const dirOfBoundary = (t) => {
      if (t === BC.L)
        return 0;
      if (t === BC.R || t === BC.EN || t === BC.AN)
        return 1;
      return null;
    };
    const embDir = seqLevel & 1;
    for (let k = 0;k < len; ) {
      if (!isNI(types[idxs[k]])) {
        k++;
        continue;
      }
      let end = k;
      while (end < len && isNI(types[idxs[end]]))
        end++;
      const leftT = k > 0 ? types[idxs[k - 1]] : sos === 1 ? BC.R : BC.L;
      const rightT = end < len ? types[idxs[end]] : eos === 1 ? BC.R : BC.L;
      const ld = dirOfBoundary(leftT);
      const rd = dirOfBoundary(rightT);
      let setTo;
      if (ld !== null && rd !== null && ld === rd)
        setTo = ld;
      else
        setTo = embDir;
      const newT = setTo === 1 ? BC.R : BC.L;
      for (let m = k;m < end; m++)
        types[idxs[m]] = newT;
      k = end;
    }
    for (let k = 0;k < len; k++) {
      const i = idxs[k];
      const l = levels[i];
      const t = types[i];
      if ((l & 1) === 0) {
        if (t === BC.R)
          levels[i] = l + 1;
        else if (t === BC.EN || t === BC.AN)
          levels[i] = l + 2;
      } else {
        if (t === BC.L || t === BC.EN || t === BC.AN)
          levels[i] = l + 1;
      }
    }
  }
  const isL1ResetType = (t) => t === BC.WS || t === BC.LRI || t === BC.RLI || t === BC.FSI || t === BC.PDI;
  for (let i = 0;i < n; i++) {
    const ot = origTypes[i];
    if (ot === BC.S || ot === BC.B) {
      levels[i] = paraLevel;
      for (let j = i - 1;j >= 0 && isL1ResetType(origTypes[j]); j--)
        levels[j] = paraLevel;
    }
  }
  for (let i = n - 1;i >= 0 && isL1ResetType(origTypes[i]); i--)
    levels[i] = paraLevel;
  let maxLevel = 0;
  let count = 0;
  for (let i = 0;i < n; i++) {
    if (!removed[i]) {
      count++;
      if (levels[i] > maxLevel)
        maxLevel = levels[i];
    }
  }
  const order = new Int32Array(count);
  {
    let k = 0;
    for (let i = 0;i < n; i++)
      if (!removed[i])
        order[k++] = i;
  }
  const lowestOdd = paraLevel | 1;
  for (let lv = maxLevel;lv >= lowestOdd; lv--) {
    let s = 0;
    while (s < order.length) {
      if (levels[order[s]] >= lv) {
        let e = s;
        while (e < order.length && levels[order[e]] >= lv)
          e++;
        for (let a = s, b = e - 1;a < b; a++, b--) {
          const tmp = order[a];
          order[a] = order[b];
          order[b] = tmp;
        }
        s = e;
      } else {
        s++;
      }
    }
  }
  return { levels, order, paraLevel };
}
// src/text/arabic-joining.gen.ts
var ARABIC_JOINING_RANGES = [
  [1536, 1551, "U"],
  [1552, 1562, "T"],
  [1563, 1563, "U"],
  [1564, 1564, "T"],
  [1565, 1567, "U"],
  [1568, 1568, "D"],
  [1569, 1569, "U"],
  [1570, 1573, "R"],
  [1574, 1574, "D"],
  [1575, 1575, "R"],
  [1576, 1576, "D"],
  [1577, 1577, "R"],
  [1578, 1582, "D"],
  [1583, 1586, "R"],
  [1587, 1599, "D"],
  [1600, 1600, "C"],
  [1601, 1607, "D"],
  [1608, 1608, "R"],
  [1609, 1610, "D"],
  [1611, 1631, "T"],
  [1632, 1645, "U"],
  [1646, 1647, "D"],
  [1648, 1648, "T"],
  [1649, 1651, "R"],
  [1652, 1652, "U"],
  [1653, 1655, "R"],
  [1656, 1671, "D"],
  [1672, 1689, "R"],
  [1690, 1727, "D"],
  [1728, 1728, "R"],
  [1729, 1730, "D"],
  [1731, 1739, "R"],
  [1740, 1740, "D"],
  [1741, 1741, "R"],
  [1742, 1742, "D"],
  [1743, 1743, "R"],
  [1744, 1745, "D"],
  [1746, 1747, "R"],
  [1748, 1748, "U"],
  [1749, 1749, "R"],
  [1750, 1756, "T"],
  [1757, 1758, "U"],
  [1759, 1764, "T"],
  [1765, 1766, "U"],
  [1767, 1768, "T"],
  [1769, 1769, "U"],
  [1770, 1773, "T"],
  [1774, 1775, "R"],
  [1776, 1785, "U"],
  [1786, 1788, "D"],
  [1789, 1790, "U"],
  [1791, 1791, "D"]
];

// src/text/arabic-presentation-forms.gen.ts
var ARABIC_PRESENTATION = new Map([
  ["0020 064b", [65136, 0, 0, 0]],
  ["0020 064c", [65138, 0, 0, 0]],
  ["0020 064c 0651", [64606, 0, 0, 0]],
  ["0020 064d", [65140, 0, 0, 0]],
  ["0020 064d 0651", [64607, 0, 0, 0]],
  ["0020 064e", [65142, 0, 0, 0]],
  ["0020 064e 0651", [64608, 0, 0, 0]],
  ["0020 064f", [65144, 0, 0, 0]],
  ["0020 064f 0651", [64609, 0, 0, 0]],
  ["0020 0650", [65146, 0, 0, 0]],
  ["0020 0650 0651", [64610, 0, 0, 0]],
  ["0020 0651", [65148, 0, 0, 0]],
  ["0020 0651 0670", [64611, 0, 0, 0]],
  ["0020 0652", [65150, 0, 0, 0]],
  ["0621", [65152, 0, 0, 0]],
  ["0622", [65153, 65154, 0, 0]],
  ["0623", [65155, 65156, 0, 0]],
  ["0624", [65157, 65158, 0, 0]],
  ["0625", [65159, 65160, 0, 0]],
  ["0626", [65161, 65162, 65163, 65164]],
  ["0626 0627", [64490, 64491, 0, 0]],
  ["0626 062c", [64512, 0, 64663, 0]],
  ["0626 062d", [64513, 0, 64664, 0]],
  ["0626 062e", [0, 0, 64665, 0]],
  ["0626 0631", [0, 64612, 0, 0]],
  ["0626 0632", [0, 64613, 0, 0]],
  ["0626 0645", [64514, 64614, 64666, 64735]],
  ["0626 0646", [0, 64615, 0, 0]],
  ["0626 0647", [0, 0, 64667, 64736]],
  ["0626 0648", [64494, 64495, 0, 0]],
  ["0626 0649", [64515, 64616, 64507, 0]],
  ["0626 064a", [64516, 64617, 0, 0]],
  ["0626 06c6", [64498, 64499, 0, 0]],
  ["0626 06c7", [64496, 64497, 0, 0]],
  ["0626 06c8", [64500, 64501, 0, 0]],
  ["0626 06d0", [64502, 64503, 64504, 0]],
  ["0626 06d5", [64492, 64493, 0, 0]],
  ["0627", [65165, 65166, 0, 0]],
  ["0627 0643 0628 0631", [65011, 0, 0, 0]],
  ["0627 0644 0644 0647", [65010, 0, 0, 0]],
  ["0627 064b", [64829, 64828, 0, 0]],
  ["0628", [65167, 65168, 65169, 65170]],
  ["0628 062c", [64517, 0, 64668, 0]],
  ["0628 062d", [64518, 0, 64669, 0]],
  ["0628 062d 064a", [0, 64962, 0, 0]],
  ["0628 062e", [64519, 0, 64670, 0]],
  ["0628 062e 064a", [0, 64926, 0, 0]],
  ["0628 0631", [0, 64618, 0, 0]],
  ["0628 0632", [0, 64619, 0, 0]],
  ["0628 0645", [64520, 64620, 64671, 64737]],
  ["0628 0646", [0, 64621, 0, 0]],
  ["0628 0647", [0, 0, 64672, 64738]],
  ["0628 0649", [64521, 64622, 0, 0]],
  ["0628 064a", [64522, 64623, 0, 0]],
  ["0629", [65171, 65172, 0, 0]],
  ["062a", [65173, 65174, 65175, 65176]],
  ["062a 062c", [64523, 0, 64673, 0]],
  ["062a 062c 0645", [0, 0, 64848, 0]],
  ["062a 062c 0649", [0, 64928, 0, 0]],
  ["062a 062c 064a", [0, 64927, 0, 0]],
  ["062a 062d", [64524, 0, 64674, 0]],
  ["062a 062d 062c", [0, 64849, 64850, 0]],
  ["062a 062d 0645", [0, 0, 64851, 0]],
  ["062a 062e", [64525, 0, 64675, 0]],
  ["062a 062e 0645", [0, 0, 64852, 0]],
  ["062a 062e 0649", [0, 64930, 0, 0]],
  ["062a 062e 064a", [0, 64929, 0, 0]],
  ["062a 0631", [0, 64624, 0, 0]],
  ["062a 0632", [0, 64625, 0, 0]],
  ["062a 0645", [64526, 64626, 64676, 64739]],
  ["062a 0645 062c", [0, 0, 64853, 0]],
  ["062a 0645 062d", [0, 0, 64854, 0]],
  ["062a 0645 062e", [0, 0, 64855, 0]],
  ["062a 0645 0649", [0, 64932, 0, 0]],
  ["062a 0645 064a", [0, 64931, 0, 0]],
  ["062a 0646", [0, 64627, 0, 0]],
  ["062a 0647", [0, 0, 64677, 64740]],
  ["062a 0649", [64527, 64628, 0, 0]],
  ["062a 064a", [64528, 64629, 0, 0]],
  ["062b", [65177, 65178, 65179, 65180]],
  ["062b 062c", [64529, 0, 0, 0]],
  ["062b 0631", [0, 64630, 0, 0]],
  ["062b 0632", [0, 64631, 0, 0]],
  ["062b 0645", [64530, 64632, 64678, 64741]],
  ["062b 0646", [0, 64633, 0, 0]],
  ["062b 0647", [0, 0, 0, 64742]],
  ["062b 0649", [64531, 64634, 0, 0]],
  ["062b 064a", [64532, 64635, 0, 0]],
  ["062c", [65181, 65182, 65183, 65184]],
  ["062c 062d", [64533, 0, 64679, 0]],
  ["062c 062d 0649", [0, 64934, 0, 0]],
  ["062c 062d 064a", [0, 64958, 0, 0]],
  ["062c 0644 0020 062c 0644 0627 0644 0647", [65019, 0, 0, 0]],
  ["062c 0645", [64534, 0, 64680, 0]],
  ["062c 0645 062d", [0, 64856, 64857, 0]],
  ["062c 0645 0649", [0, 64935, 0, 0]],
  ["062c 0645 064a", [0, 64933, 0, 0]],
  ["062c 0649", [64769, 64797, 0, 0]],
  ["062c 064a", [64770, 64798, 0, 0]],
  ["062d", [65185, 65186, 65187, 65188]],
  ["062d 062c", [64535, 0, 64681, 0]],
  ["062d 062c 064a", [0, 64959, 0, 0]],
  ["062d 0645", [64536, 0, 64682, 0]],
  ["062d 0645 0649", [0, 64859, 0, 0]],
  ["062d 0645 064a", [0, 64858, 0, 0]],
  ["062d 0649", [64767, 64795, 0, 0]],
  ["062d 064a", [64768, 64796, 0, 0]],
  ["062e", [65189, 65190, 65191, 65192]],
  ["062e 062c", [64537, 0, 64683, 0]],
  ["062e 062d", [64538, 0, 0, 0]],
  ["062e 0645", [64539, 0, 64684, 0]],
  ["062e 0649", [64771, 64799, 0, 0]],
  ["062e 064a", [64772, 64800, 0, 0]],
  ["062f", [65193, 65194, 0, 0]],
  ["0630", [65195, 65196, 0, 0]],
  ["0630 0670", [64603, 0, 0, 0]],
  ["0631", [65197, 65198, 0, 0]],
  ["0631 0633 0648 0644", [65014, 0, 0, 0]],
  ["0631 0670", [64604, 0, 0, 0]],
  ["0631 06cc 0627 0644", [65020, 0, 0, 0]],
  ["0632", [65199, 65200, 0, 0]],
  ["0633", [65201, 65202, 65203, 65204]],
  ["0633 062c", [64540, 0, 64685, 64820]],
  ["0633 062c 062d", [0, 0, 64861, 0]],
  ["0633 062c 0649", [0, 64862, 0, 0]],
  ["0633 062d", [64541, 0, 64686, 64821]],
  ["0633 062d 062c", [0, 0, 64860, 0]],
  ["0633 062e", [64542, 0, 64687, 64822]],
  ["0633 062e 0649", [0, 64936, 0, 0]],
  ["0633 062e 064a", [0, 64966, 0, 0]],
  ["0633 0631", [64782, 64810, 0, 0]],
  ["0633 0645", [64543, 0, 64688, 64743]],
  ["0633 0645 062c", [0, 0, 64865, 0]],
  ["0633 0645 062d", [0, 64863, 64864, 0]],
  ["0633 0645 0645", [0, 64866, 64867, 0]],
  ["0633 0647", [0, 0, 64817, 64744]],
  ["0633 0649", [64763, 64791, 0, 0]],
  ["0633 064a", [64764, 64792, 0, 0]],
  ["0634", [65205, 65206, 65207, 65208]],
  ["0634 062c", [64777, 64805, 64813, 64823]],
  ["0634 062c 064a", [0, 64873, 0, 0]],
  ["0634 062d", [64778, 64806, 64814, 64824]],
  ["0634 062d 0645", [0, 64871, 64872, 0]],
  ["0634 062d 064a", [0, 64938, 0, 0]],
  ["0634 062e", [64779, 64807, 64815, 64825]],
  ["0634 0631", [64781, 64809, 0, 0]],
  ["0634 0645", [64780, 64808, 64816, 64745]],
  ["0634 0645 062e", [0, 64874, 64875, 0]],
  ["0634 0645 0645", [0, 64876, 64877, 0]],
  ["0634 0647", [0, 0, 64818, 64746]],
  ["0634 0649", [64765, 64793, 0, 0]],
  ["0634 064a", [64766, 64794, 0, 0]],
  ["0635", [65209, 65210, 65211, 65212]],
  ["0635 062d", [64544, 0, 64689, 0]],
  ["0635 062d 062d", [0, 64868, 64869, 0]],
  ["0635 062d 064a", [0, 64937, 0, 0]],
  ["0635 062e", [0, 0, 64690, 0]],
  ["0635 0631", [64783, 64811, 0, 0]],
  ["0635 0644 0639 0645", [65013, 0, 0, 0]],
  ["0635 0644 0649", [65017, 0, 0, 0]],
  ["0635 0644 0649 0020 0627 0644 0644 0647 0020 0639 0644 064a 0647 0020 0648 0633 0644 0645", [65018, 0, 0, 0]],
  ["0635 0644 06d2", [65008, 0, 0, 0]],
  ["0635 0645", [64545, 0, 64691, 0]],
  ["0635 0645 0645", [0, 64870, 64965, 0]],
  ["0635 0649", [64773, 64801, 0, 0]],
  ["0635 064a", [64774, 64802, 0, 0]],
  ["0636", [65213, 65214, 65215, 65216]],
  ["0636 062c", [64546, 0, 64692, 0]],
  ["0636 062d", [64547, 0, 64693, 0]],
  ["0636 062d 0649", [0, 64878, 0, 0]],
  ["0636 062d 064a", [0, 64939, 0, 0]],
  ["0636 062e", [64548, 0, 64694, 0]],
  ["0636 062e 0645", [0, 64879, 64880, 0]],
  ["0636 0631", [64784, 64812, 0, 0]],
  ["0636 0645", [64549, 0, 64695, 0]],
  ["0636 0649", [64775, 64803, 0, 0]],
  ["0636 064a", [64776, 64804, 0, 0]],
  ["0637", [65217, 65218, 65219, 65220]],
  ["0637 062d", [64550, 0, 64696, 0]],
  ["0637 0645", [64551, 0, 64819, 64826]],
  ["0637 0645 062d", [0, 64881, 64882, 0]],
  ["0637 0645 0645", [0, 0, 64883, 0]],
  ["0637 0645 064a", [0, 64884, 0, 0]],
  ["0637 0649", [64757, 64785, 0, 0]],
  ["0637 064a", [64758, 64786, 0, 0]],
  ["0638", [65221, 65222, 65223, 65224]],
  ["0638 0645", [64552, 0, 64697, 64827]],
  ["0639", [65225, 65226, 65227, 65228]],
  ["0639 062c", [64553, 0, 64698, 0]],
  ["0639 062c 0645", [0, 64885, 64964, 0]],
  ["0639 0644 064a 0647", [65015, 0, 0, 0]],
  ["0639 0645", [64554, 0, 64699, 0]],
  ["0639 0645 0645", [0, 64886, 64887, 0]],
  ["0639 0645 0649", [0, 64888, 0, 0]],
  ["0639 0645 064a", [0, 64950, 0, 0]],
  ["0639 0649", [64759, 64787, 0, 0]],
  ["0639 064a", [64760, 64788, 0, 0]],
  ["063a", [65229, 65230, 65231, 65232]],
  ["063a 062c", [64555, 0, 64700, 0]],
  ["063a 0645", [64556, 0, 64701, 0]],
  ["063a 0645 0645", [0, 64889, 0, 0]],
  ["063a 0645 0649", [0, 64891, 0, 0]],
  ["063a 0645 064a", [0, 64890, 0, 0]],
  ["063a 0649", [64761, 64789, 0, 0]],
  ["063a 064a", [64762, 64790, 0, 0]],
  ["0640 064b", [0, 0, 0, 65137]],
  ["0640 064e", [0, 0, 0, 65143]],
  ["0640 064e 0651", [0, 0, 0, 64754]],
  ["0640 064f", [0, 0, 0, 65145]],
  ["0640 064f 0651", [0, 0, 0, 64755]],
  ["0640 0650", [0, 0, 0, 65147]],
  ["0640 0650 0651", [0, 0, 0, 64756]],
  ["0640 0651", [0, 0, 0, 65149]],
  ["0640 0652", [0, 0, 0, 65151]],
  ["0641", [65233, 65234, 65235, 65236]],
  ["0641 062c", [64557, 0, 64702, 0]],
  ["0641 062d", [64558, 0, 64703, 0]],
  ["0641 062e", [64559, 0, 64704, 0]],
  ["0641 062e 0645", [0, 64892, 64893, 0]],
  ["0641 0645", [64560, 0, 64705, 0]],
  ["0641 0645 064a", [0, 64961, 0, 0]],
  ["0641 0649", [64561, 64636, 0, 0]],
  ["0641 064a", [64562, 64637, 0, 0]],
  ["0642", [65237, 65238, 65239, 65240]],
  ["0642 062d", [64563, 0, 64706, 0]],
  ["0642 0644 06d2", [65009, 0, 0, 0]],
  ["0642 0645", [64564, 0, 64707, 0]],
  ["0642 0645 062d", [0, 64894, 64948, 0]],
  ["0642 0645 0645", [0, 64895, 0, 0]],
  ["0642 0645 064a", [0, 64946, 0, 0]],
  ["0642 0649", [64565, 64638, 0, 0]],
  ["0642 064a", [64566, 64639, 0, 0]],
  ["0643", [65241, 65242, 65243, 65244]],
  ["0643 0627", [64567, 64640, 0, 0]],
  ["0643 062c", [64568, 0, 64708, 0]],
  ["0643 062d", [64569, 0, 64709, 0]],
  ["0643 062e", [64570, 0, 64710, 0]],
  ["0643 0644", [64571, 64641, 64711, 64747]],
  ["0643 0645", [64572, 64642, 64712, 64748]],
  ["0643 0645 0645", [0, 64955, 64963, 0]],
  ["0643 0645 064a", [0, 64951, 0, 0]],
  ["0643 0649", [64573, 64643, 0, 0]],
  ["0643 064a", [64574, 64644, 0, 0]],
  ["0644", [65245, 65246, 65247, 65248]],
  ["0644 0622", [65269, 65270, 0, 0]],
  ["0644 0623", [65271, 65272, 0, 0]],
  ["0644 0625", [65273, 65274, 0, 0]],
  ["0644 0627", [65275, 65276, 0, 0]],
  ["0644 062c", [64575, 0, 64713, 0]],
  ["0644 062c 062c", [0, 64900, 64899, 0]],
  ["0644 062c 0645", [0, 64956, 64954, 0]],
  ["0644 062c 064a", [0, 64940, 0, 0]],
  ["0644 062d", [64576, 0, 64714, 0]],
  ["0644 062d 0645", [0, 64896, 64949, 0]],
  ["0644 062d 0649", [0, 64898, 0, 0]],
  ["0644 062d 064a", [0, 64897, 0, 0]],
  ["0644 062e", [64577, 0, 64715, 0]],
  ["0644 062e 0645", [0, 64901, 64902, 0]],
  ["0644 0645", [64578, 64645, 64716, 64749]],
  ["0644 0645 062d", [0, 64903, 64904, 0]],
  ["0644 0645 064a", [0, 64941, 0, 0]],
  ["0644 0647", [0, 0, 64717, 0]],
  ["0644 0649", [64579, 64646, 0, 0]],
  ["0644 064a", [64580, 64647, 0, 0]],
  ["0645", [65249, 65250, 65251, 65252]],
  ["0645 0627", [0, 64648, 0, 0]],
  ["0645 062c", [64581, 0, 64718, 0]],
  ["0645 062c 062d", [0, 0, 64908, 0]],
  ["0645 062c 062e", [0, 0, 64914, 0]],
  ["0645 062c 0645", [0, 0, 64909, 0]],
  ["0645 062c 064a", [0, 64960, 0, 0]],
  ["0645 062d", [64582, 0, 64719, 0]],
  ["0645 062d 062c", [0, 0, 64905, 0]],
  ["0645 062d 0645", [0, 0, 64906, 0]],
  ["0645 062d 0645 062f", [65012, 0, 0, 0]],
  ["0645 062d 064a", [0, 64907, 0, 0]],
  ["0645 062e", [64583, 0, 64720, 0]],
  ["0645 062e 062c", [0, 0, 64910, 0]],
  ["0645 062e 0645", [0, 0, 64911, 0]],
  ["0645 062e 064a", [0, 64953, 0, 0]],
  ["0645 0645", [64584, 64649, 64721, 0]],
  ["0645 0645 064a", [0, 64945, 0, 0]],
  ["0645 0649", [64585, 0, 0, 0]],
  ["0645 064a", [64586, 0, 0, 0]],
  ["0646", [65253, 65254, 65255, 65256]],
  ["0646 062c", [64587, 0, 64722, 0]],
  ["0646 062c 062d", [0, 64957, 64952, 0]],
  ["0646 062c 0645", [0, 64919, 64920, 0]],
  ["0646 062c 0649", [0, 64921, 0, 0]],
  ["0646 062c 064a", [0, 64967, 0, 0]],
  ["0646 062d", [64588, 0, 64723, 0]],
  ["0646 062d 0645", [0, 0, 64917, 0]],
  ["0646 062d 0649", [0, 64918, 0, 0]],
  ["0646 062d 064a", [0, 64947, 0, 0]],
  ["0646 062e", [64589, 0, 64724, 0]],
  ["0646 0631", [0, 64650, 0, 0]],
  ["0646 0632", [0, 64651, 0, 0]],
  ["0646 0645", [64590, 64652, 64725, 64750]],
  ["0646 0645 0649", [0, 64923, 0, 0]],
  ["0646 0645 064a", [0, 64922, 0, 0]],
  ["0646 0646", [0, 64653, 0, 0]],
  ["0646 0647", [0, 0, 64726, 64751]],
  ["0646 0649", [64591, 64654, 0, 0]],
  ["0646 064a", [64592, 64655, 0, 0]],
  ["0647", [65257, 65258, 65259, 65260]],
  ["0647 062c", [64593, 0, 64727, 0]],
  ["0647 0645", [64594, 0, 64728, 0]],
  ["0647 0645 062c", [0, 0, 64915, 0]],
  ["0647 0645 0645", [0, 0, 64916, 0]],
  ["0647 0649", [64595, 0, 0, 0]],
  ["0647 064a", [64596, 0, 0, 0]],
  ["0647 0670", [0, 0, 64729, 0]],
  ["0648", [65261, 65262, 0, 0]],
  ["0648 0633 0644 0645", [65016, 0, 0, 0]],
  ["0649", [65263, 65264, 64488, 64489]],
  ["0649 0670", [64605, 64656, 0, 0]],
  ["064a", [65265, 65266, 65267, 65268]],
  ["064a 062c", [64597, 0, 64730, 0]],
  ["064a 062c 064a", [0, 64943, 0, 0]],
  ["064a 062d", [64598, 0, 64731, 0]],
  ["064a 062d 064a", [0, 64942, 0, 0]],
  ["064a 062e", [64599, 0, 64732, 0]],
  ["064a 0631", [0, 64657, 0, 0]],
  ["064a 0632", [0, 64658, 0, 0]],
  ["064a 0645", [64600, 64659, 64733, 64752]],
  ["064a 0645 0645", [0, 64924, 64925, 0]],
  ["064a 0645 064a", [0, 64944, 0, 0]],
  ["064a 0646", [0, 64660, 0, 0]],
  ["064a 0647", [0, 0, 64734, 64753]],
  ["064a 0649", [64601, 64661, 0, 0]],
  ["064a 064a", [64602, 64662, 0, 0]],
  ["0671", [64336, 64337, 0, 0]],
  ["0677", [64477, 0, 0, 0]],
  ["0679", [64358, 64359, 64360, 64361]],
  ["067a", [64350, 64351, 64352, 64353]],
  ["067b", [64338, 64339, 64340, 64341]],
  ["067e", [64342, 64343, 64344, 64345]],
  ["067f", [64354, 64355, 64356, 64357]],
  ["0680", [64346, 64347, 64348, 64349]],
  ["0683", [64374, 64375, 64376, 64377]],
  ["0684", [64370, 64371, 64372, 64373]],
  ["0686", [64378, 64379, 64380, 64381]],
  ["0687", [64382, 64383, 64384, 64385]],
  ["0688", [64392, 64393, 0, 0]],
  ["068c", [64388, 64389, 0, 0]],
  ["068d", [64386, 64387, 0, 0]],
  ["068e", [64390, 64391, 0, 0]],
  ["0691", [64396, 64397, 0, 0]],
  ["0698", [64394, 64395, 0, 0]],
  ["06a4", [64362, 64363, 64364, 64365]],
  ["06a6", [64366, 64367, 64368, 64369]],
  ["06a9", [64398, 64399, 64400, 64401]],
  ["06ad", [64467, 64468, 64469, 64470]],
  ["06af", [64402, 64403, 64404, 64405]],
  ["06b1", [64410, 64411, 64412, 64413]],
  ["06b3", [64406, 64407, 64408, 64409]],
  ["06ba", [64414, 64415, 0, 0]],
  ["06bb", [64416, 64417, 64418, 64419]],
  ["06be", [64426, 64427, 64428, 64429]],
  ["06c0", [64420, 64421, 0, 0]],
  ["06c1", [64422, 64423, 64424, 64425]],
  ["06c5", [64480, 64481, 0, 0]],
  ["06c6", [64473, 64474, 0, 0]],
  ["06c7", [64471, 64472, 0, 0]],
  ["06c8", [64475, 64476, 0, 0]],
  ["06c9", [64482, 64483, 0, 0]],
  ["06cb", [64478, 64479, 0, 0]],
  ["06cc", [64508, 64509, 64510, 64511]],
  ["06d0", [64484, 64485, 64486, 64487]],
  ["06d2", [64430, 64431, 0, 0]],
  ["06d3", [64432, 64433, 0, 0]]
]);

// src/text/shaping.ts
function joiningTypeOf(cp) {
  if (cp < ARABIC_JOINING_RANGES[0][0] || cp > ARABIC_JOINING_RANGES[ARABIC_JOINING_RANGES.length - 1][1]) {
    return "U";
  }
  let lo = 0;
  let hi = ARABIC_JOINING_RANGES.length - 1;
  while (lo <= hi) {
    const mid = lo + hi >> 1;
    const [start, end, t] = ARABIC_JOINING_RANGES[mid];
    if (cp < start)
      hi = mid - 1;
    else if (cp > end)
      lo = mid + 1;
    else
      return t;
  }
  return "U";
}
var LAM = 1604;
var ALEF_VARIANTS = new Set([1575, 1571, 1573, 1572]);
function acceptsForward(t) {
  return t === "D" || t === "L" || t === "C";
}
function acceptsBackward(t) {
  return t === "D" || t === "R" || t === "C";
}
function presentationKey(seq) {
  return seq.map((c) => c.toString(16).padStart(4, "0")).join(" ");
}
function shapeArabic(text) {
  const cps = [];
  for (const ch of text) {
    cps.push(ch.codePointAt(0));
  }
  const types = cps.map(joiningTypeOf);
  const prevNonT = new Array(cps.length).fill(-1);
  const nextNonT = new Array(cps.length).fill(-1);
  let last = -1;
  for (let i = 0;i < cps.length; i++) {
    prevNonT[i] = last;
    if (types[i] !== "T")
      last = i;
  }
  last = -1;
  for (let i = cps.length - 1;i >= 0; i--) {
    nextNonT[i] = last;
    if (types[i] !== "T")
      last = i;
  }
  const prevJoining = (i) => {
    const p = prevNonT[i];
    return p >= 0 && acceptsForward(types[p]) && acceptsBackward(types[i]);
  };
  const nextJoining = (i) => {
    const n = nextNonT[i];
    return acceptsForward(types[i]) && n >= 0 && acceptsBackward(types[n]);
  };
  const isLigatureHead = new Array(cps.length).fill(false);
  const isLigatureTail = new Array(cps.length).fill(false);
  for (let i = 0;i < cps.length; i++) {
    if (cps[i] !== LAM || types[i] === "T")
      continue;
    const n = nextNonT[i];
    if (n >= 0 && ALEF_VARIANTS.has(cps[n])) {
      isLigatureHead[i] = true;
      isLigatureTail[n] = true;
    }
  }
  const out = [];
  for (let i = 0;i < cps.length; i++) {
    if (isLigatureTail[i])
      continue;
    const t = types[i];
    if (t === "T") {
      out.push(cps[i]);
      continue;
    }
    const pJ = prevJoining(i);
    const nJ = nextJoining(i);
    if (isLigatureHead[i]) {
      const n = nextNonT[i];
      const alefNextJoins = (() => {
        if (!acceptsForward(types[n]))
          return false;
        const nn = nextNonT[n];
        return nn >= 0 && acceptsBackward(types[nn]);
      })();
      const seq = [cps[i], cps[n]];
      const slots = ARABIC_PRESENTATION.get(presentationKey(seq));
      if (slots === undefined) {
        out.push(...contextual(cps[i], t, pJ, nJ));
        continue;
      }
      const slot = pJ && alefNextJoins ? slots[3] : pJ ? slots[1] : alefNextJoins ? slots[2] : slots[0];
      if (slot !== 0) {
        out.push(slot);
        continue;
      }
      out.push(...contextual(cps[i], t, pJ, nJ));
      continue;
    }
    out.push(...contextual(cps[i], t, pJ, nJ));
  }
  return String.fromCodePoint(...out);
}
function contextual(cp, t, prevJoins, nextJoins) {
  const slots = ARABIC_PRESENTATION.get(presentationKey([cp]));
  if (slots === undefined)
    return [cp];
  let slot;
  if (t === "R") {
    slot = prevJoins ? slots[1] : slots[0];
  } else if (t === "L") {
    slot = nextJoins ? slots[2] : slots[0];
  } else if (t === "D" || t === "C") {
    slot = prevJoins && nextJoins ? slots[3] : prevJoins ? slots[1] : nextJoins ? slots[2] : slots[0];
  } else {
    slot = slots[0];
  }
  return slot !== 0 ? [slot] : [cp];
}
function shapeLogicalRun(text) {
  return shapeArabic(text);
}
// src/css/parser.ts
function evaluateMedia(prelude) {
  let idents = [];
  let hasFeature = false;
  for (const t of prelude) {
    if (t.type === 0 /* Ident */)
      idents.push(t.value.toLowerCase());
    if (t.type === 17 /* OpenParen */)
      hasFeature = true;
    if (t.type === 1 /* Function */)
      hasFeature = true;
  }
  if (hasFeature)
    return [false, "media-feature queries unsupported -> inactive (honest)"];
  const first = idents[0] ?? "";
  if (first === "not") {
    const second = idents[1] ?? "";
    return [false, `not ${second} -> inactive`];
  }
  if (first === "all" || first === "screen")
    return [true, first];
  return [false, `media '${first || "(empty)"}' not supported -> inactive (honest)`];
}
function skipNoise(d, stopAtCloseBrace = true) {
  while (d.i < d.ts.length) {
    const t = d.ts[d.i];
    if (t.type === 10 /* Whitespace */ || t.type === 11 /* Comment */ || t.type === 21 /* Cdo */ || t.type === 22 /* Cdc */) {
      d.i++;
      continue;
    }
    if (stopAtCloseBrace && t.type === 20 /* CloseCurly */)
      return;
    return;
  }
}
function depthDelta(t) {
  switch (t.type) {
    case 15 /* OpenSquare */:
    case 17 /* OpenParen */:
    case 19 /* OpenCurly */:
      return 1;
    case 16 /* CloseSquare */:
    case 18 /* CloseParen */:
    case 20 /* CloseCurly */:
      return -1;
    default:
      return 0;
  }
}
function parseDeclarations(ts) {
  const declarations = [];
  const errors = [];
  const d = { ts, i: 0 };
  for (;; ) {
    skipNoise(d);
    if (d.i >= d.ts.length)
      break;
    const t = d.ts[d.i];
    if (t.type === 23 /* Eof */)
      break;
    if (t.type === 20 /* CloseCurly */)
      break;
    if (t.type !== 0 /* Ident */) {
      errors.push(`expected property ident at ${t.pos}, got token ${CssTk[t.type]}`);
      while (d.i < d.ts.length && d.ts[d.i].type !== 13 /* Semicolon */ && d.ts[d.i].type !== 20 /* CloseCurly */)
        d.i++;
      if (d.i < d.ts.length && d.ts[d.i].type === 13 /* Semicolon */)
        d.i++;
      continue;
    }
    const propTok = t;
    const propName = propTok.value.startsWith("--") ? propTok.value : propTok.value.toLowerCase();
    d.i++;
    let sawColon = false;
    while (d.i < d.ts.length) {
      const n = d.ts[d.i];
      if (n.type === 10 /* Whitespace */ || n.type === 11 /* Comment */) {
        d.i++;
        continue;
      }
      if (n.type === 12 /* Colon */) {
        sawColon = true;
        d.i++;
      }
      break;
    }
    if (!sawColon) {
      errors.push(`declaration '${propName}' missing ':' at ${propTok.pos}`);
      while (d.i < d.ts.length && d.ts[d.i].type !== 13 /* Semicolon */ && d.ts[d.i].type !== 20 /* CloseCurly */)
        d.i++;
      if (d.i < d.ts.length && d.ts[d.i].type === 13 /* Semicolon */)
        d.i++;
      continue;
    }
    const value = [];
    let depth = 0;
    let badString = false;
    while (d.i < d.ts.length) {
      const v = d.ts[d.i];
      if (depth === 0 && v.type === 13 /* Semicolon */) {
        d.i++;
        break;
      }
      if (depth === 0 && (v.type === 20 /* CloseCurly */ || v.type === 23 /* Eof */)) {
        break;
      }
      if (v.type === 5 /* BadString */)
        badString = true;
      const delta = depthDelta(v);
      value.push(v);
      depth += delta;
      if (depth < 0)
        depth = 0;
      d.i++;
    }
    while (value.length > 0 && (value[0].type === 10 /* Whitespace */ || value[0].type === 11 /* Comment */))
      value.shift();
    while (value.length > 0) {
      const last = value[value.length - 1];
      if (last.type === 10 /* Whitespace */ || last.type === 11 /* Comment */)
        value.pop();
      else
        break;
    }
    if (badString) {
      errors.push(`declaration '${propName}' contained a bad string -> dropped (honest)`);
      continue;
    }
    if (value.length === 0) {
      errors.push(`declaration '${propName}' has empty value -> dropped`);
      continue;
    }
    let important = false;
    let cut = value.length;
    for (let j = value.length - 1;j >= 0; j--) {
      const vj = value[j];
      if (vj.type === 10 /* Whitespace */ || vj.type === 11 /* Comment */)
        continue;
      if (vj.type === 0 /* Ident */ && vj.value.toLowerCase() === "important") {
        for (let k = j - 1;k >= 0; k--) {
          const vk = value[k];
          if (vk.type === 10 /* Whitespace */ || vk.type === 11 /* Comment */)
            continue;
          if (vk.type === 9 /* Delim */ && vk.value === "!") {
            important = true;
            cut = k;
          }
          break;
        }
      }
      break;
    }
    if (important) {
      const trimmed = value.slice(0, cut);
      while (trimmed.length > 0 && trimmed[trimmed.length - 1].type === 10 /* Whitespace */)
        trimmed.pop();
      if (trimmed.length === 0) {
        errors.push(`declaration '${propName}' important with empty value -> dropped`);
        continue;
      }
      declarations.push({ property: propName, value: trimmed, important, pos: propTok.pos });
    } else {
      declarations.push({ property: propName, value, important, pos: propTok.pos });
    }
  }
  return { declarations, errors };
}
function parseStylesheet(ts) {
  const rules = [];
  const errors = [];
  let i = 0;
  const skipWsLike = () => {
    while (i < ts.length) {
      const t = ts[i];
      if (t.type === 10 /* Whitespace */ || t.type === 11 /* Comment */ || t.type === 21 /* Cdo */ || t.type === 22 /* Cdc */) {
        i++;
        continue;
      }
      break;
    }
  };
  const consumeUntil = (stops) => {
    const out = [];
    let depth = 0;
    while (i < ts.length) {
      const t = ts[i];
      if (depth === 0 && stops.includes(t.type))
        break;
      const delta = depthDelta(t);
      out.push(t);
      depth += delta;
      if (depth < 0)
        depth = 0;
      i++;
    }
    return [out, i];
  };
  for (;; ) {
    skipWsLike();
    if (i >= ts.length)
      break;
    const t = ts[i];
    if (t.type === 23 /* Eof */)
      break;
    if (t.type === 2 /* AtKeyword */) {
      const name = t.value.toLowerCase();
      i++;
      if (name === "media") {
        const [prelude3] = consumeUntil([19 /* OpenCurly */, 13 /* Semicolon */, 23 /* Eof */]);
        if (i < ts.length && ts[i].type === 19 /* OpenCurly */) {
          i++;
          const [body2] = consumeUntil([20 /* CloseCurly */, 23 /* Eof */]);
          if (i < ts.length && ts[i].type === 20 /* CloseCurly */)
            i++;
          const nested = parseStylesheet(body2);
          errors.push(...nested.errors);
          const [active, note] = evaluateMedia(prelude3);
          rules.push({ kind: "media", prelude: prelude3, active, rules: nested.rules, note });
        } else {
          errors.push("@media without block at " + t.pos);
        }
        continue;
      }
      if (name === "import") {
        const [prelude3] = consumeUntil([13 /* Semicolon */, 19 /* OpenCurly */, 23 /* Eof */]);
        if (i < ts.length && ts[i].type === 13 /* Semicolon */)
          i++;
        rules.push({ kind: "import", prelude: prelude3 });
        continue;
      }
      const [prelude2] = consumeUntil([13 /* Semicolon */, 19 /* OpenCurly */, 23 /* Eof */]);
      let hasBlock = false;
      if (i < ts.length && ts[i].type === 19 /* OpenCurly */) {
        hasBlock = true;
        i++;
        consumeUntil([20 /* CloseCurly */, 23 /* Eof */]);
        if (i < ts.length && ts[i].type === 20 /* CloseCurly */)
          i++;
      } else if (i < ts.length && ts[i].type === 13 /* Semicolon */) {
        i++;
      }
      rules.push({ kind: "unknown", name, prelude: prelude2, hasBlock });
      continue;
    }
    if (t.type === 19 /* OpenCurly */) {
      errors.push(`stray '{' at ${t.pos} -> skipped block`);
      i++;
      consumeUntil([20 /* CloseCurly */, 23 /* Eof */]);
      if (i < ts.length && ts[i].type === 20 /* CloseCurly */)
        i++;
      continue;
    }
    const [prelude] = consumeUntil([19 /* OpenCurly */, 13 /* Semicolon */, 20 /* CloseCurly */, 23 /* Eof */]);
    if (i >= ts.length || ts[i].type !== 19 /* OpenCurly */) {
      errors.push(`qualified rule prelude without '{' at ${t.pos} -> dropped`);
      if (i < ts.length && ts[i].type !== 23 /* Eof */)
        i++;
      continue;
    }
    i++;
    const [body] = consumeUntil([20 /* CloseCurly */, 23 /* Eof */]);
    if (i < ts.length && ts[i].type === 20 /* CloseCurly */)
      i++;
    const selectors = parseSelectorList(prelude);
    if (selectors === null) {
      errors.push(`invalid selector at ${t.pos} -> rule dropped (spec §5.2)`);
      continue;
    }
    const decls = parseDeclarations(body);
    errors.push(...decls.errors);
    rules.push({ kind: "style", rule: { selectors, declarations: decls.declarations } });
  }
  return { rules, errors };
}
function parseCss(input) {
  return parseStylesheet(tokenizeCss(input));
}
// src/css/ua.ts
var UA_SHEET_CSS = `
html { display: block; }
body { display: block; margin: 8px; }

/* Hidden metadata elements (HTML rendering §15.3.1) */
head, style, script, title, meta, link, template, noscript, base { display: none; }

/* Sectioning + block containers (subset of the §15.3.1 block list) */
address, article, aside, blockquote, body, center, details, dialog, dd, div,
dl, dt, fieldset, figcaption, figure, footer, form, h1, h2, h3, h4, h5, h6,
header, hgroup, hr, html, legend, li, listing, main, menu, nav, ol, p, plaintext,
pre, section, summary, ul, xmp { display: block; }

/* Headings: legacy em margins + sizes from the HTML rendering section */
h1 { margin: 0.67em 0; font-size: 2em; font-weight: bold; }
h2 { margin: 0.83em 0; font-size: 1.5em; font-weight: bold; }
h3 { margin: 1em 0; font-size: 1.17em; font-weight: bold; }
h4 { margin: 1.33em 0; font-size: 1em; font-weight: bold; }
h5 { margin: 1.67em 0; font-size: 0.83em; font-weight: bold; }
h6 { margin: 2.33em 0; font-size: 0.67em; font-weight: bold; }

p { margin: 1em 0; }
blockquote, figure { margin: 1em 40px; }
ul, ol { margin: 1em 0; padding: 0 0 0 40px; }
li { display: list-item; }
dd { margin: 0 0 0 40px; }

pre, listing, plaintext, xmp { margin: 1em 0; white-space: pre; font-family: monospace; }
hr { margin: 0.5em auto; border-width: 1px; border-style: solid; }
center { text-align: center; }
address { font-style: italic; }

/* Inline text */
strong, b { font-weight: bolder; }
em, i, cite, var, dfn { font-style: italic; }
small { font-size: smaller; }
big { font-size: larger; }
`;
var cached = null;
function uaSheet() {
  if (cached === null) {
    cached = parseCss(UA_SHEET_CSS);
  }
  return cached;
}

// src/css/cascade.ts
function initialStyle() {
  return {
    display: "inline",
    position: "static",
    top: { type: "auto" },
    right: { type: "auto" },
    bottom: { type: "auto" },
    left: { type: "auto" },
    zIndex: "auto",
    overflowX: "visible",
    overflowY: "visible",
    backgroundImage: null,
    color: { r: 0, g: 0, b: 0, a: 1 },
    backgroundColor: null,
    fontFamily: "serif",
    fontSizePx: 16,
    fontWeight: 400,
    fontStyle: "normal",
    lineHeight: { mul: 1.2 },
    textAlign: "left",
    whiteSpace: "normal",
    visibility: "visible",
    boxSizing: "content-box",
    width: { type: "auto" },
    height: { type: "auto" },
    minWidth: { type: "px", v: 0 },
    maxWidth: { type: "auto" },
    minHeight: { type: "px", v: 0 },
    maxHeight: { type: "auto" },
    marginTop: { type: "px", v: 0 },
    marginRight: { type: "px", v: 0 },
    marginBottom: { type: "px", v: 0 },
    marginLeft: { type: "px", v: 0 },
    paddingTop: { type: "px", v: 0 },
    paddingRight: { type: "px", v: 0 },
    paddingBottom: { type: "px", v: 0 },
    paddingLeft: { type: "px", v: 0 },
    borderTopWidth: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderLeftWidth: 0,
    borderTopStyle: "none",
    borderRightStyle: "none",
    borderBottomStyle: "none",
    borderLeftStyle: "none",
    borderTopColor: "currentColor",
    borderRightColor: "currentColor",
    borderBottomColor: "currentColor",
    borderLeftColor: "currentColor",
    float: "none",
    clear: "none",
    verticalAlign: "baseline",
    ledger: new Set
  };
}
var INHERITED_KEYS = [
  "color",
  "fontFamily",
  "fontSizePx",
  "fontWeight",
  "fontStyle",
  "lineHeight",
  "textAlign",
  "whiteSpace",
  "visibility"
];
function inheritFrom(parent) {
  const s = initialStyle();
  for (const k of INHERITED_KEYS) {
    s[k] = k === "lineHeight" ? { ...parent.lineHeight } : parent[k];
  }
  return s;
}
function resolveLen(v, cbWidth) {
  if (v.type === "auto")
    return Number.NaN;
  if (v.type === "px")
    return v.v;
  return cbWidth * v.v / 100;
}
var NAMED_COLORS = {
  black: [0, 0, 0],
  white: [255, 255, 255],
  red: [255, 0, 0],
  green: [0, 128, 0],
  blue: [0, 0, 255],
  yellow: [255, 255, 0],
  gray: [128, 128, 128],
  grey: [128, 128, 128],
  silver: [192, 192, 192],
  maroon: [128, 0, 0],
  olive: [128, 128, 0],
  lime: [0, 255, 0],
  aqua: [0, 255, 255],
  cyan: [0, 255, 255],
  teal: [0, 128, 128],
  navy: [0, 0, 128],
  fuchsia: [255, 0, 255],
  magenta: [255, 0, 255],
  purple: [128, 0, 128],
  orange: [255, 165, 0]
};
function numByte(n) {
  if (n < 0)
    return 0;
  if (n > 255)
    return 255;
  return Math.round(n);
}
function pctByte(n) {
  return numByte(n / 100 * 255);
}
function parseHexColor(hex) {
  const h = hex.replace(/^#/, "");
  const n = h.length;
  if (n === 3 || n === 4) {
    const r = parseInt(h[0] + h[0], 16);
    const g = parseInt(h[1] + h[1], 16);
    const b = parseInt(h[2] + h[2], 16);
    const a = n === 4 ? parseInt(h[3] + h[3], 16) / 255 : 1;
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b))
      return null;
    return { r, g, b, a };
  }
  if (n === 6 || n === 8) {
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    const a = n === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b))
      return null;
    return { r, g, b, a };
  }
  return null;
}
function splitTopLevel(ts, sep) {
  const out = [];
  let cur = [];
  let depth = 0;
  for (const t of ts) {
    if (depth === 0) {
      if (sep === "ws" && t.type === 10 /* Whitespace */) {
        if (cur.length > 0) {
          out.push(cur);
          cur = [];
        }
        continue;
      }
      if (sep === "comma" && t.type === 14 /* Comma */) {
        out.push(cur);
        cur = [];
        continue;
      }
    }
    if (t.type === 17 /* OpenParen */ || t.type === 15 /* OpenSquare */)
      depth++;
    if (t.type === 18 /* CloseParen */ || t.type === 16 /* CloseSquare */)
      depth--;
    if (depth < 0)
      depth = 0;
    cur.push(t);
  }
  if (cur.length > 0)
    out.push(cur);
  return out;
}
function meaningful(ts) {
  return ts.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
}
function tokenColorComponent(comp) {
  if (comp.length !== 1)
    return null;
  const t = comp[0];
  if (t.type === 6 /* Number */)
    return { isPct: false, v: t.num };
  if (t.type === 7 /* Percentage */)
    return { isPct: true, v: t.num };
  return null;
}
function parseRgbFunction(fnName, args) {
  const isRgba = fnName === "rgba";
  const rawComps = splitTopLevel(args, "comma");
  let comps = rawComps.map((c) => meaningful(c)).filter((c) => c.length > 0);
  if (rawComps.length === 1) {
    const raw = rawComps[0];
    const slashIdx = raw.findIndex((t) => t.type === 9 /* Delim */ && t.value === "/");
    if (slashIdx >= 0) {
      const rgb = parseRgbParts(raw.slice(0, slashIdx));
      const a = parseAlphaParts(raw.slice(slashIdx + 1));
      if (rgb === null || a === null)
        return null;
      return { ...rgb, a };
    }
    comps = splitTopLevel(raw, "ws").map((c) => meaningful(c)).filter((c) => c.length > 0);
  }
  if (comps.length === 3 && !isRgba) {
    const r = tokenColorComponent(comps[0]);
    const g = tokenColorComponent(comps[1]);
    const b = tokenColorComponent(comps[2]);
    if (r === null || g === null || b === null)
      return null;
    return {
      r: r.isPct ? pctByte(r.v) : numByte(r.v),
      g: g.isPct ? pctByte(g.v) : numByte(g.v),
      b: b.isPct ? pctByte(b.v) : numByte(b.v),
      a: 1
    };
  }
  if (comps.length === 4) {
    const r = tokenColorComponent(comps[0]);
    const g = tokenColorComponent(comps[1]);
    const b = tokenColorComponent(comps[2]);
    const a = tokenColorComponent(comps[3]);
    if (r === null || g === null || b === null || a === null)
      return null;
    return {
      r: r.isPct ? pctByte(r.v) : numByte(r.v),
      g: g.isPct ? pctByte(g.v) : numByte(g.v),
      b: b.isPct ? pctByte(b.v) : numByte(b.v),
      a: a.isPct ? a.v / 100 : a.v
    };
  }
  return null;
}
function parseRgbParts(ts) {
  const comps = splitTopLevel(ts, "ws").map((c) => meaningful(c)).filter((c) => c.length > 0);
  if (comps.length !== 3)
    return null;
  const r = tokenColorComponent(comps[0]);
  const g = tokenColorComponent(comps[1]);
  const b = tokenColorComponent(comps[2]);
  if (r === null || g === null || b === null)
    return null;
  return {
    r: r.isPct ? pctByte(r.v) : numByte(r.v),
    g: g.isPct ? pctByte(g.v) : numByte(g.v),
    b: b.isPct ? pctByte(b.v) : numByte(b.v)
  };
}
function parseAlphaParts(ts) {
  const comps = splitTopLevel(ts, "ws").map((c) => meaningful(c)).filter((c) => c.length > 0);
  if (comps.length !== 1)
    return null;
  const a = tokenColorComponent(comps[0]);
  if (a === null)
    return null;
  const v = a.isPct ? a.v / 100 : a.v;
  if (v < 0)
    return 0;
  if (v > 1)
    return 1;
  return v;
}
function parseColor(ts) {
  const v = ts.filter((t) => t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
  while (v.length > 0 && v[0].type === 10 /* Whitespace */)
    v.shift();
  while (v.length > 0 && v[v.length - 1].type === 10 /* Whitespace */)
    v.pop();
  if (v.length === 0)
    return;
  if (v.length === 1) {
    const t = v[0];
    if (t.type === 0 /* Ident */) {
      const name = t.value.toLowerCase();
      if (name === "transparent")
        return null;
      const named = NAMED_COLORS[name];
      if (named !== undefined)
        return { r: named[0], g: named[1], b: named[2], a: 1 };
      return;
    }
    if (t.type === 3 /* Hash */) {
      const c = parseHexColor(t.value);
      return c === null ? undefined : c;
    }
    return;
  }
  const first = v[0];
  if (first.type === 1 /* Function */) {
    const fn = first.value.toLowerCase();
    if (fn === "rgb" || fn === "rgba") {
      let depth = 0;
      const args = [];
      for (let i = 1;i < v.length; i++) {
        const t = v[i];
        if (depth === 0 && t.type === 18 /* CloseParen */)
          break;
        if (t.type === 17 /* OpenParen */)
          depth++;
        if (t.type === 18 /* CloseParen */)
          depth--;
        args.push(t);
      }
      return parseRgbFunction(fn, args);
    }
    return;
  }
  return;
}
function parseBackgroundImage(ts) {
  const v = ts.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
  if (v.length === 0)
    return;
  if (v.length === 1 && v[0].type === 0 /* Ident */ && v[0].value.toLowerCase() === "none")
    return null;
  if (v[0].type !== 1 /* Function */ || v[0].value.toLowerCase() !== "url")
    return;
  const inner = [];
  let depth = 0;
  for (let i = 1;i < v.length; i++) {
    const t = v[i];
    if (depth === 0 && t.type === 18 /* CloseParen */)
      break;
    if (t.type === 17 /* OpenParen */)
      depth++;
    if (t.type === 18 /* CloseParen */)
      depth--;
    inner.push(t);
  }
  if (inner.length === 0)
    return;
  if (inner.length === 1 && inner[0].type === 4 /* String */)
    return inner[0].value;
  if (inner.some((t) => t.type === 10 /* Whitespace */))
    return;
  let out = "";
  for (const t of inner) {
    if (t.type === 0 /* Ident */ || t.type === 9 /* Delim */ || t.type === 3 /* Hash */)
      out += t.value;
    else if (t.type === 6 /* Number */)
      out += String(t.num);
    else
      return;
  }
  return out === "" ? undefined : out;
}
function parseLength(ts, ctx) {
  const v = ts.filter((t2) => t2.type !== 10 /* Whitespace */ && t2.type !== 11 /* Comment */ && t2.type !== 23 /* Eof */);
  if (v.length !== 1)
    return null;
  const t = v[0];
  if (t.type === 0 /* Ident */ && t.value.toLowerCase() === "auto")
    return { type: "auto" };
  if (t.type === 6 /* Number */) {
    if (t.num === 0)
      return { type: "px", v: 0 };
    return null;
  }
  if (t.type === 7 /* Percentage */)
    return { type: "percent", v: t.num };
  if (t.type === 8 /* Dimension */) {
    const unit = t.unit.toLowerCase();
    if (unit === "px")
      return { type: "px", v: t.num };
    if (unit === "em")
      return { type: "px", v: t.num * ctx.ownFs };
    if (unit === "rem")
      return { type: "px", v: t.num * ctx.rootFs };
    return null;
  }
  return null;
}
function clampNonNegative(v) {
  if (v.type === "px" && v.v < 0)
    return { type: "px", v: 0 };
  if (v.type === "percent" && v.v < 0)
    return { type: "percent", v: 0 };
  return v;
}
function compareSpec(a, b) {
  if (a[0] !== b[0])
    return a[0] - b[0];
  if (a[1] !== b[1])
    return a[1] - b[1];
  return a[2] - b[2];
}
function originRank(m) {
  if (m.decl.important) {
    if (m.origin === "user-agent")
      return 1;
    return 0;
  }
  if (m.origin === "user-agent")
    return 0;
  if (m.origin === "author")
    return 1;
  return 2;
}
function walkRules(rules, el, out, counter, origin) {
  for (const r of rules) {
    if (r.kind === "style") {
      let best = null;
      for (const sel of r.rule.selectors) {
        if (matchSelector(el, sel)) {
          if (best === null || compareSpec(sel.specificity, best) > 0)
            best = sel.specificity;
        }
      }
      if (best !== null) {
        for (const d of r.rule.declarations) {
          out.push({ decl: d, spec: [best[0], best[1], best[2]], order: counter.n++, origin });
        }
      }
    } else if (r.kind === "media") {
      if (r.active)
        walkRules(r.rules, el, out, counter, origin);
    }
  }
}
var BORDER_STYLE_KEYWORDS = new Set(["none", "hidden", "solid", "dotted", "dashed", "double", "groove", "ridge", "inset", "outset"]);
var BORDER_WIDTH_KEYWORDS = new Set(["thin", "medium", "thick"]);
var BORDER_WIDTH_PX = { thin: 1, medium: 3, thick: 5 };
function sideNames(shorthand) {
  if (shorthand === "margin")
    return ["margin-top", "margin-right", "margin-bottom", "margin-left"];
  if (shorthand === "padding")
    return ["padding-top", "padding-right", "padding-bottom", "padding-left"];
  if (shorthand === "border-width")
    return ["border-top-width", "border-right-width", "border-bottom-width", "border-left-width"];
  if (shorthand === "border-style")
    return ["border-top-style", "border-right-style", "border-bottom-style", "border-left-style"];
  return ["border-top-color", "border-right-color", "border-bottom-color", "border-left-color"];
}
function oneToFour(comps) {
  if (comps.length < 1 || comps.length > 4)
    return null;
  if (comps.length === 1)
    return [comps[0], comps[0], comps[0], comps[0]];
  if (comps.length === 2)
    return [comps[0], comps[1], comps[0], comps[1]];
  if (comps.length === 3)
    return [comps[0], comps[1], comps[2], comps[1]];
  return comps;
}
function expandDeclaration(d) {
  const p = d.property;
  if (p === "margin" || p === "padding") {
    const comps = splitTopLevel(d.value, "ws");
    const four = oneToFour(comps);
    if (four === null)
      return [];
    const sides = sideNames(p);
    return sides.map((s, i) => ({ property: s, value: four[i], important: d.important }));
  }
  if (p === "border-width" || p === "border-style" || p === "border-color") {
    const comps = splitTopLevel(d.value, "ws");
    const four = oneToFour(comps);
    if (four === null)
      return [];
    const sides = sideNames(p);
    return sides.map((s, i) => ({ property: s, value: four[i], important: d.important }));
  }
  if (p === "border") {
    const comps = splitTopLevel(d.value, "ws");
    if (comps.length < 1 || comps.length > 3)
      return [];
    const out = [];
    for (const comp of comps) {
      const t = comp[0];
      if (comp.length === 1 && t.type === 0 /* Ident */) {
        const name = t.value.toLowerCase();
        if (BORDER_STYLE_KEYWORDS.has(name)) {
          for (const s of sideNames("border-style"))
            out.push({ property: s, value: comp, important: d.important });
          continue;
        }
        if (BORDER_WIDTH_KEYWORDS.has(name)) {
          for (const s of sideNames("border-width"))
            out.push({ property: s, value: comp, important: d.important });
          continue;
        }
        if (name === "currentcolor" || name === "transparent" || NAMED_COLORS[name] !== undefined) {
          for (const s of sideNames("border-color"))
            out.push({ property: s, value: comp, important: d.important });
          continue;
        }
        return [];
      }
      const color = parseColor(comp);
      if (color !== undefined) {
        for (const s of sideNames("border-color"))
          out.push({ property: s, value: comp, important: d.important });
        continue;
      }
      const looksLikeLength = comp.length === 1 && (comp[0].type === 8 /* Dimension */ || comp[0].type === 7 /* Percentage */ || comp[0].type === 6 /* Number */ && comp[0].num === 0);
      if (looksLikeLength) {
        for (const s of sideNames("border-width"))
          out.push({ property: s, value: comp, important: d.important });
        continue;
      }
      return [];
    }
    return out;
  }
  return [{ property: p, value: d.value, important: d.important }];
}
function applyOne(s, prop, value, ctx, parent) {
  switch (prop) {
    case "font-size": {
      return;
    }
    case "color": {
      const c = parseColor(value);
      if (c === undefined) {
        s.ledger.add("color value unsupported");
        return;
      }
      if (c !== null)
        s.color = c;
      return;
    }
    case "background-color": {
      const c = parseColor(value);
      if (c === undefined) {
        s.ledger.add("background-color value unsupported");
        return;
      }
      s.backgroundColor = c;
      return;
    }
    case "font-family": {
      const v = value.filter((t2) => t2.type !== 10 /* Whitespace */ && t2.type !== 11 /* Comment */ && t2.type !== 23 /* Eof */);
      if (v.length === 0)
        return;
      const t = v[0];
      if (t.type === 4 /* String */)
        s.fontFamily = t.value;
      else if (t.type === 0 /* Ident */)
        s.fontFamily = t.value;
      else
        s.ledger.add("font-family value unsupported");
      return;
    }
    case "font-weight": {
      const v = value.filter((t2) => t2.type !== 10 /* Whitespace */ && t2.type !== 11 /* Comment */ && t2.type !== 23 /* Eof */);
      if (v.length !== 1)
        return;
      const t = v[0];
      if (t.type === 6 /* Number */) {
        const w = Math.round(t.num / 100) * 100;
        s.fontWeight = Math.min(900, Math.max(100, w));
        return;
      }
      if (t.type === 0 /* Ident */) {
        const name = t.value.toLowerCase();
        if (name === "normal")
          s.fontWeight = 400;
        else if (name === "bold")
          s.fontWeight = 700;
        else if (name === "bolder") {
          const pw = parent.fontWeight;
          s.fontWeight = pw < 400 ? 400 : pw === 400 || pw === 500 ? 700 : 900;
        } else if (name === "lighter") {
          const pw = parent.fontWeight;
          s.fontWeight = pw <= 500 ? 100 : pw <= 700 ? 400 : 300;
        } else {
          s.ledger.add("font-weight value unsupported");
        }
        return;
      }
      return;
    }
    case "font-style": {
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length !== 1 || v[0].type !== 0 /* Ident */)
        return;
      const name = v[0].value.toLowerCase();
      if (name === "normal")
        s.fontStyle = "normal";
      else if (name === "italic")
        s.fontStyle = "italic";
      else if (name === "oblique")
        s.fontStyle = "italic";
      else
        s.ledger.add("font-style value unsupported");
      return;
    }
    case "line-height": {
      const v = value.filter((t2) => t2.type !== 10 /* Whitespace */ && t2.type !== 11 /* Comment */ && t2.type !== 23 /* Eof */);
      if (v.length !== 1)
        return;
      const t = v[0];
      if (t.type === 6 /* Number */) {
        if (t.num <= 0) {
          s.ledger.add("line-height nonpositive");
          return;
        }
        s.lineHeight = { mul: t.num };
        return;
      }
      if (t.type === 0 /* Ident */ && t.value.toLowerCase() === "normal") {
        s.lineHeight = { mul: 1.2 };
        return;
      }
      if (t.type === 8 /* Dimension */) {
        const unit = t.unit.toLowerCase();
        if (unit === "px")
          s.lineHeight = { px: t.num };
        else if (unit === "em")
          s.lineHeight = { px: t.num * ctx.ownFs };
        else if (unit === "rem")
          s.lineHeight = { px: t.num * ctx.rootFs };
        else
          s.ledger.add("line-height unit unsupported");
        return;
      }
      if (t.type === 7 /* Percentage */) {
        s.lineHeight = { px: t.num / 100 * ctx.ownFs };
        return;
      }
      return;
    }
    case "text-align": {
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length !== 1 || v[0].type !== 0 /* Ident */)
        return;
      const name = v[0].value.toLowerCase();
      if (name === "left" || name === "start")
        s.textAlign = "left";
      else if (name === "right" || name === "end")
        s.textAlign = "right";
      else if (name === "center")
        s.textAlign = "center";
      else {
        s.ledger.add(`text-align '${name}' unsupported (treated as left)`);
      }
      return;
    }
    case "white-space": {
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length !== 1 || v[0].type !== 0 /* Ident */)
        return;
      const name = v[0].value.toLowerCase();
      if (name === "normal")
        s.whiteSpace = "normal";
      else if (name === "nowrap")
        s.whiteSpace = "nowrap";
      else if (name === "pre")
        s.whiteSpace = "pre";
      else if (name === "pre-wrap" || name === "break-spaces") {
        s.whiteSpace = "pre";
        s.ledger.add(`white-space '${name}' -> pre (honest)`);
      } else if (name === "pre-line") {
        s.whiteSpace = "normal";
        s.ledger.add("white-space 'pre-line' -> normal (honest)");
      } else {
        s.ledger.add("white-space value unsupported");
      }
      return;
    }
    case "visibility": {
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length !== 1 || v[0].type !== 0 /* Ident */)
        return;
      const name = v[0].value.toLowerCase();
      if (name === "visible")
        s.visibility = "visible";
      else if (name === "hidden")
        s.visibility = "hidden";
      else if (name === "collapse") {
        s.visibility = "hidden";
        s.ledger.add("visibility 'collapse' -> hidden (honest)");
      }
      return;
    }
    case "display": {
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length !== 1 || v[0].type !== 0 /* Ident */)
        return;
      const name = v[0].value.toLowerCase();
      if (name === "block" || name === "inline" || name === "inline-block" || name === "list-item" || name === "none") {
        s.display = name;
        return;
      }
      if (name === "table" || name === "table-row" || name === "table-row-group" || name === "table-header-group" || name === "table-footer-group") {
        s.display = "block";
        s.ledger.add(`display '${name}' -> block (honest mapping)`);
        return;
      }
      if (name === "table-cell" || name === "inline-table" || name === "table-caption") {
        s.display = "inline-block";
        s.ledger.add(`display '${name}' -> inline-block (honest mapping)`);
        return;
      }
      if (name === "flex" || name === "grid" || name === "flow-root" || name === "run-in" || name === "contents") {
        s.display = "block";
        s.ledger.add(`display '${name}' unsupported -> block (honest)`);
        return;
      }
      s.ledger.add(`display '${name}' unsupported`);
      return;
    }
    case "box-sizing": {
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length !== 1 || v[0].type !== 0 /* Ident */)
        return;
      const name = v[0].value.toLowerCase();
      if (name === "content-box" || name === "border-box")
        s.boxSizing = name;
      return;
    }
    case "float": {
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length !== 1 || v[0].type !== 0 /* Ident */)
        return;
      const name = v[0].value.toLowerCase();
      if (name === "none" || name === "left" || name === "right")
        s.float = name;
      else
        s.ledger.add("float value unsupported");
      return;
    }
    case "clear": {
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length !== 1 || v[0].type !== 0 /* Ident */)
        return;
      const name = v[0].value.toLowerCase();
      if (name === "none" || name === "left" || name === "right" || name === "both")
        s.clear = name;
      else
        s.ledger.add("clear value unsupported");
      return;
    }
    case "vertical-align": {
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length !== 1 || v[0].type !== 0 /* Ident */)
        return;
      const name = v[0].value.toLowerCase();
      if (name === "baseline" || name === "top" || name === "bottom")
        s.verticalAlign = name;
      else
        s.ledger.add(`vertical-align '${name}' unsupported (treated baseline)`);
      return;
    }
    case "width":
    case "height":
    case "min-width":
    case "max-width":
    case "min-height":
    case "max-height": {
      const l = parseLength(value, ctx);
      if (l === null) {
        s.ledger.add(`${prop} value unsupported`);
        return;
      }
      if (prop === "width")
        s.width = l;
      else if (prop === "height")
        s.height = l;
      else if (prop === "min-width")
        s.minWidth = clampNonNegative(l);
      else if (prop === "max-width")
        s.maxWidth = l;
      else if (prop === "min-height")
        s.minHeight = clampNonNegative(l);
      else
        s.maxHeight = l;
      return;
    }
    case "margin-top":
    case "margin-right":
    case "margin-bottom":
    case "margin-left": {
      const l = parseLength(value, ctx);
      if (l === null) {
        s.ledger.add(`${prop} value unsupported`);
        return;
      }
      const key = prop === "margin-top" ? "marginTop" : prop === "margin-right" ? "marginRight" : prop === "margin-bottom" ? "marginBottom" : "marginLeft";
      s[key] = l;
      return;
    }
    case "padding-top":
    case "padding-right":
    case "padding-bottom":
    case "padding-left": {
      const l = parseLength(value, ctx);
      if (l === null) {
        s.ledger.add(`${prop} value unsupported`);
        return;
      }
      const key = prop === "padding-top" ? "paddingTop" : prop === "padding-right" ? "paddingRight" : prop === "padding-bottom" ? "paddingBottom" : "paddingLeft";
      s[key] = clampNonNegative(l);
      return;
    }
    case "border-top-width":
    case "border-right-width":
    case "border-bottom-width":
    case "border-left-width": {
      const side = prop.slice(7, -6);
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length === 1 && v[0].type === 0 /* Ident */) {
        const name = v[0].value.toLowerCase();
        if (BORDER_WIDTH_KEYWORDS.has(name)) {
          setBorderWidth(s, side, BORDER_WIDTH_PX[name]);
          return;
        }
        s.ledger.add(`border width keyword '${name}' unsupported`);
        return;
      }
      const l = parseLength(value, ctx);
      if (l === null || l.type === "auto" || l.type === "percent") {
        s.ledger.add(`${prop} %/auto invalid per CSS`);
        return;
      }
      setBorderWidth(s, side, Math.max(0, l.v));
      return;
    }
    case "border-top-style":
    case "border-right-style":
    case "border-bottom-style":
    case "border-left-style": {
      const side = prop.slice(7, -6);
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length !== 1 || v[0].type !== 0 /* Ident */)
        return;
      const name = v[0].value.toLowerCase();
      if (name === "none" || name === "hidden")
        setBorderStyle(s, side, "none");
      else if (name === "solid")
        setBorderStyle(s, side, "solid");
      else
        s.ledger.add(`border-style '${name}' unsupported (treated none)`);
      return;
    }
    case "border-top-color":
    case "border-right-color":
    case "border-bottom-color":
    case "border-left-color": {
      const side = prop.slice(7, -6);
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length === 1 && v[0].type === 0 /* Ident */ && v[0].value.toLowerCase() === "currentcolor") {
        setBorderColor(s, side, "currentColor");
        return;
      }
      const c = parseColor(value);
      if (c === undefined) {
        s.ledger.add(`${prop} value unsupported`);
        return;
      }
      setBorderColor(s, side, c === null ? { r: 0, g: 0, b: 0, a: 0 } : c);
      return;
    }
    case "position": {
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length !== 1 || v[0].type !== 0 /* Ident */)
        return;
      const name = v[0].value.toLowerCase();
      if (name === "static" || name === "relative" || name === "absolute" || name === "fixed") {
        s.position = name;
        return;
      }
      if (name === "sticky") {
        s.position = "relative";
        s.ledger.add("position 'sticky' -> relative (honest mapping)");
        return;
      }
      s.ledger.add(`position '${name}' unsupported`);
      return;
    }
    case "top":
    case "right":
    case "bottom":
    case "left": {
      const l = parseLength(value, ctx);
      if (l === null) {
        s.ledger.add(`${prop} value unsupported`);
        return;
      }
      if (prop === "top")
        s.top = l;
      else if (prop === "right")
        s.right = l;
      else if (prop === "bottom")
        s.bottom = l;
      else
        s.left = l;
      return;
    }
    case "z-index": {
      const v = value.filter((t2) => t2.type !== 10 /* Whitespace */ && t2.type !== 11 /* Comment */ && t2.type !== 23 /* Eof */);
      if (v.length !== 1)
        return;
      const t = v[0];
      if (t.type === 0 /* Ident */ && t.value.toLowerCase() === "auto") {
        s.zIndex = "auto";
        return;
      }
      if (t.type === 6 /* Number */ && Number.isInteger(t.num)) {
        s.zIndex = t.num;
        return;
      }
      s.ledger.add("z-index value unsupported (integer or auto)");
      return;
    }
    case "overflow":
    case "overflow-x":
    case "overflow-y": {
      const v = value.filter((t) => t.type !== 10 /* Whitespace */ && t.type !== 11 /* Comment */ && t.type !== 23 /* Eof */);
      if (v.length === 0 || v.some((t) => t.type !== 0 /* Ident */)) {
        s.ledger.add(`${prop} value unsupported`);
        return;
      }
      const map = (name) => {
        const n = name.toLowerCase();
        if (n === "visible")
          return "visible";
        if (n === "hidden")
          return "hidden";
        if (n === "auto" || n === "scroll" || n === "clip")
          return "hidden";
        return null;
      };
      const first = map(v[0].value);
      if (first === null) {
        s.ledger.add(`${prop} '${v[0].value}' unsupported`);
        return;
      }
      let second = first;
      if (prop === "overflow" && v.length === 2) {
        second = map(v[1].value);
        if (second === null) {
          s.ledger.add(`${prop} '${v[1].value}' unsupported`);
          return;
        }
      }
      if (prop === "overflow-x") {
        s.overflowX = first;
        if (first === "hidden" && v[0].value.toLowerCase() !== "hidden")
          s.ledger.add(`overflow-x '${v[0].value}' -> hidden (clip model)`);
        return;
      }
      if (prop === "overflow-y") {
        s.overflowY = first;
        if (first === "hidden" && v[0].value.toLowerCase() !== "hidden")
          s.ledger.add(`overflow-y '${v[0].value}' -> hidden (clip model)`);
        return;
      }
      s.overflowX = first;
      s.overflowY = second;
      if (v.length === 1 && v[0].value.toLowerCase() !== "hidden" && first === "hidden") {
        s.ledger.add(`overflow '${v[0].value}' -> hidden (clip model)`);
      }
      return;
    }
    case "background-image": {
      const parsed = parseBackgroundImage(value);
      if (parsed === undefined) {
        s.ledger.add("background-image value unsupported (url() or none)");
        return;
      }
      s.backgroundImage = parsed;
      return;
    }
    case "text-decoration":
    case "text-decoration-line":
    case "text-transform":
    case "letter-spacing":
    case "word-spacing":
    case "text-indent":
    case "background":
    case "border-radius":
    case "list-style":
    case "list-style-type":
    case "outline":
    case "box-shadow":
    case "opacity":
    case "transform":
    case "font": {
      s.ledger.add(prop);
      return;
    }
    default:
      s.ledger.add(prop);
      return;
  }
}
function setBorderWidth(s, side, w) {
  if (side === "top")
    s.borderTopWidth = w;
  else if (side === "right")
    s.borderRightWidth = w;
  else if (side === "bottom")
    s.borderBottomWidth = w;
  else
    s.borderLeftWidth = w;
}
function setBorderStyle(s, side, st) {
  if (side === "top")
    s.borderTopStyle = st;
  else if (side === "right")
    s.borderRightStyle = st;
  else if (side === "bottom")
    s.borderBottomStyle = st;
  else
    s.borderLeftStyle = st;
}
function setBorderColor(s, side, c) {
  if (side === "top")
    s.borderTopColor = c;
  else if (side === "right")
    s.borderRightColor = c;
  else if (side === "bottom")
    s.borderBottomColor = c;
  else
    s.borderLeftColor = c;
}
function computeElementStyle(el, sheets, parentStyle, rootFsRef) {
  const isRoot = el.parent !== null && el.parent.kind === 0 /* Document */;
  const s = inheritFrom(parentStyle);
  const matched = [];
  const counter = { n: 0 };
  const ua = uaSheet();
  walkRules(ua.rules, el, matched, counter, "user-agent");
  for (const sh of sheets)
    walkRules(sh.sheet.rules, el, matched, counter, sh.origin);
  const styleAttr = getAttr(el, "style");
  if (styleAttr !== null && styleAttr.value.trim() !== "") {
    const parsed = parseDeclarations(new CssTokenizer(styleAttr.value).tokenizeAll());
    for (const d of parsed.declarations) {
      matched.push({ decl: d, spec: [0, 0, 0], order: counter.n++, origin: "style-attr" });
    }
  }
  matched.sort((a, b) => {
    const ia = a.decl.important ? 1 : 0;
    const ib = b.decl.important ? 1 : 0;
    if (ia !== ib)
      return ia - ib;
    const ra = originRank(a);
    const rb = originRank(b);
    if (ra !== rb)
      return ra - rb;
    const sc = compareSpec(a.spec, b.spec);
    if (sc !== 0)
      return sc;
    return a.order - b.order;
  });
  for (const m of matched) {
    if (m.decl.property === "font-size") {
      const fs = parseFontSize(m.decl.value, {
        parentFs: parentStyle.fontSizePx,
        rootFs: isRoot ? 16 : rootFsRef.fs
      });
      if (fs !== null)
        s.fontSizePx = fs;
    }
  }
  const ownFs = s.fontSizePx;
  const ctx = { parentFs: parentStyle.fontSizePx, ownFs, rootFs: isRoot ? 16 : rootFsRef.fs };
  for (const m of matched) {
    const expanded = expandDeclaration(m.decl);
    for (const piece of expanded) {
      applyOne(s, piece.property, piece.value, ctx, parentStyle);
    }
  }
  return s;
}
function parseFontSize(ts, ctx) {
  const v = ts.filter((t2) => t2.type !== 10 /* Whitespace */ && t2.type !== 11 /* Comment */ && t2.type !== 23 /* Eof */);
  if (v.length !== 1)
    return null;
  const t = v[0];
  if (t.type === 8 /* Dimension */) {
    const unit = t.unit.toLowerCase();
    if (unit === "px")
      return t.num;
    if (unit === "em")
      return t.num * ctx.parentFs;
    if (unit === "rem")
      return t.num * ctx.rootFs;
    return null;
  }
  if (t.type === 7 /* Percentage */)
    return t.num / 100 * ctx.parentFs;
  if (t.type === 0 /* Ident */) {
    const name = t.value.toLowerCase();
    const table = {
      "xx-small": 9,
      "x-small": 11,
      small: 13,
      medium: 16,
      large: 18,
      "x-large": 24,
      "xx-large": 32
    };
    if (table[name] !== undefined)
      return table[name];
    if (name === "smaller")
      return ctx.parentFs * 0.8333;
    if (name === "larger")
      return ctx.parentFs * 1.2;
    return null;
  }
  if (t.type === 6 /* Number */)
    return null;
  return null;
}
// src/layout/layout.ts
function edge(v, cbW) {
  const r = resolveLen(v, cbW);
  return Number.isNaN(r) ? 0 : r;
}
function collapseMargins(a, b) {
  const x = a ?? 0;
  const y = b ?? 0;
  if (x >= 0 && y >= 0)
    return Math.max(x, y);
  if (x <= 0 && y <= 0)
    return Math.min(x, y);
  return x + y;
}
function collapse3(a, b, c) {
  return collapseMargins(collapseMargins(a, b), c);
}

class FloatContext {
  rects = [];
  leftBound(y0, y1) {
    let b = Number.NEGATIVE_INFINITY;
    for (const r of this.rects) {
      if (r.side !== "left")
        continue;
      if (r.top < y1 && r.bottom > y0)
        b = Math.max(b, r.right);
    }
    return b;
  }
  rightBound(y0, y1) {
    let b = Number.POSITIVE_INFINITY;
    for (const r of this.rects) {
      if (r.side !== "right")
        continue;
      if (r.top < y1 && r.bottom > y0)
        b = Math.min(b, r.left);
    }
    return b;
  }
  bottomOf(sides) {
    let b = Number.NEGATIVE_INFINITY;
    for (const r of this.rects) {
      if (sides !== "both" && r.side !== sides)
        continue;
      b = Math.max(b, r.bottom);
    }
    return b;
  }
  nextBlockingBottom(y0, y1) {
    let best = null;
    for (const r of this.rects) {
      if (r.top < y1 && r.bottom > y0 && r.bottom > y0) {
        if (r.bottom > y0 && (best === null || r.bottom < best))
          best = r.bottom;
      }
    }
    return best;
  }
}
function intersectRects(a, b) {
  if (a === null)
    return b === null ? null : [b[0], b[1], b[2], b[3]];
  if (b === null)
    return [a[0], a[1], a[2], a[3]];
  return [Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])];
}

class LayoutEngine {
  styles;
  measurer;
  viewport;
  notes = [];
  effMemo = new Map;
  absFrames = [];
  imageSize;
  constructor(styles, viewport, measurer, imageSize = null) {
    this.styles = styles;
    this.viewport = viewport;
    this.measurer = measurer;
    this.imageSize = imageSize;
  }
  styleOf(el) {
    const s = this.styles.get(el);
    if (s === undefined) {
      throw new Error("layout: missing computed style for element " + el.name);
    }
    return s;
  }
  note(box, msg) {
    if (box !== null)
      box.notes.push(msg);
    this.notes.push(msg);
  }
  static usedBorderWidth(s, side) {
    const st = side === "top" ? s.borderTopStyle : side === "right" ? s.borderRightStyle : side === "bottom" ? s.borderBottomStyle : s.borderLeftStyle;
    if (st === "none")
      return 0;
    const w = side === "top" ? s.borderTopWidth : side === "right" ? s.borderRightWidth : side === "bottom" ? s.borderBottomWidth : s.borderLeftWidth;
    return Math.max(0, w);
  }
  resolveContentWidth(s, cbW) {
    const bt = LayoutEngine.usedBorderWidth(s, "top");
    const br = LayoutEngine.usedBorderWidth(s, "right");
    const bb = LayoutEngine.usedBorderWidth(s, "bottom");
    const bl = LayoutEngine.usedBorderWidth(s, "left");
    const pt = Math.max(0, edge(s.paddingTop, cbW));
    const pr = Math.max(0, edge(s.paddingRight, cbW));
    const pb = Math.max(0, edge(s.paddingBottom, cbW));
    const pl = Math.max(0, edge(s.paddingLeft, cbW));
    const padLR = pl + pr;
    const bordLR = bl + br;
    let contentW;
    const widthSpec = s.width;
    if (widthSpec.type === "auto") {
      contentW = Number.NaN;
    } else {
      const raw = edge(widthSpec, cbW);
      const outer = s.boxSizing === "border-box" ? raw - padLR - bordLR : raw;
      contentW = Math.max(0, outer);
    }
    const minRaw = edge(s.minWidth, cbW);
    const maxRaw = Number.isNaN(resolveLen(s.maxWidth, cbW)) ? Number.POSITIVE_INFINITY : resolveLen(s.maxWidth, cbW);
    if (contentW !== Number.NaN || widthSpec.type !== "auto") {
      const outerNow = s.boxSizing === "border-box" ? contentW + padLR + bordLR : contentW;
      const minOuter = s.boxSizing === "border-box" ? minRaw : minRaw - padLR - bordLR;
      const maxOuter = s.boxSizing === "border-box" ? maxRaw : maxRaw - padLR - bordLR;
      let outer = outerNow;
      if (Number.isFinite(maxOuter))
        outer = Math.min(outer, maxOuter);
      outer = Math.max(outer, Math.max(0, minOuter));
      contentW = s.boxSizing === "border-box" ? outer - padLR - bordLR : outer;
      if (contentW < 0)
        contentW = 0;
    }
    let ml;
    let mr;
    if (widthSpec.type === "auto") {
      contentW = Math.max(0, cbW - padLR - bordLR - Math.max(0, edge(s.marginLeft, cbW) || 0) - Math.max(0, edge(s.marginRight, cbW) || 0));
      ml = Math.max(0, edge(s.marginLeft, cbW) || 0);
      mr = Math.max(0, edge(s.marginRight, cbW) || 0);
      contentW = Math.max(0, cbW - padLR - bordLR - ml - mr);
    } else {
      const outerW = contentW + padLR + bordLR;
      const mlSpec = s.marginLeft;
      const mrSpec = s.marginRight;
      const rem = cbW - outerW;
      if (mlSpec.type === "auto" && mrSpec.type === "auto") {
        if (rem >= 0) {
          ml = rem / 2;
          mr = rem / 2;
        } else {
          ml = 0;
          mr = 0;
        }
      } else if (mlSpec.type === "auto") {
        ml = Math.max(0, rem);
        mr = edge(mrSpec, cbW);
      } else if (mrSpec.type === "auto") {
        mr = Math.max(0, rem);
        ml = edge(mlSpec, cbW);
      } else {
        ml = edge(mlSpec, cbW);
        mr = edge(mrSpec, cbW);
      }
    }
    return { contentW, ml, mr, pt, pr, pb, pl, bt, br, bb, bl };
  }
  effMargins(el, cbW, isBfc) {
    const memoKey = el;
    const memo = this.effMemo.get(memoKey);
    if (memo !== undefined && memo.cbW === cbW)
      return memo;
    const s = this.styleOf(el);
    if (s.display === "none") {
      const r2 = { mtE: 0, mbE: 0, selfCollapsing: false };
      this.effMemo.set(memoKey, Object.assign(r2, { cbW }));
      return r2;
    }
    const mt = s.marginTop.type === "auto" ? 0 : edge(s.marginTop, cbW);
    const mb = s.marginBottom.type === "auto" ? 0 : edge(s.marginBottom, cbW);
    if (isBfc || s.float !== "none" || s.display === "inline-block") {
      const r2 = { mtE: mt, mbE: mb, selfCollapsing: false };
      this.effMemo.set(memoKey, Object.assign(r2, { cbW }));
      return r2;
    }
    const bt = LayoutEngine.usedBorderWidth(s, "top");
    const bb = LayoutEngine.usedBorderWidth(s, "bottom");
    const pt = Math.max(0, edge(s.paddingTop, cbW));
    const pb = Math.max(0, edge(s.paddingBottom, cbW));
    const collapsesTop = bt === 0 && pt === 0;
    const heightAuto = s.height.type === "auto" && s.maxHeight.type === "auto";
    const collapsesBottom = bb === 0 && pb === 0 && heightAuto;
    const cw = this.resolveContentWidth(s, cbW).contentW;
    const scan = (fromEnd) => {
      let pool = 0;
      let sawInlineContent = false;
      const children = fromEnd ? [...el.children].reverse() : el.children;
      for (const child of children) {
        if (child.kind === 2 /* Text */) {
          if (this.textProducesContent(child.data, s.whiteSpace)) {
            sawInlineContent = true;
          }
          continue;
        }
        if (child.kind !== 1 /* Element */)
          continue;
        const cs = this.styleOf(child);
        if (cs.display === "none")
          continue;
        if (cs.float !== "none")
          continue;
        if (cs.position === "absolute" || cs.position === "fixed")
          continue;
        if (cs.display === "inline" || child.name === "br") {
          if (this.elementProducesInlineContent(child)) {
            sawInlineContent = true;
            continue;
          }
          continue;
        }
        if (cs.display === "inline-block") {
          sawInlineContent = true;
          continue;
        }
        const childIsBfc = false;
        const m = this.effMargins(child, cw, childIsBfc);
        if (m.selfCollapsing) {
          pool = collapse3(pool, m.mtE, m.mbE);
          continue;
        }
        return { pool, realMtE: this.collapse(pool, m.mtE) };
      }
      return { pool, realMtE: sawInlineContent ? pool : null };
    };
    const first = scan(false);
    const last = scan(true);
    let mtE;
    let mbE;
    let selfCollapsing = false;
    if (first.realMtE === null && last.realMtE === null) {
      if (collapsesTop && collapsesBottom) {
        mtE = collapse3(mt, first.pool, mb);
        mbE = mtE;
        selfCollapsing = true;
      } else if (collapsesTop) {
        mtE = collapse3(mt, first.pool, 0);
        mbE = mb;
      } else if (collapsesBottom) {
        mtE = mt;
        mbE = collapse3(0, last.pool, mb);
      } else {
        mtE = mt;
        mbE = mb;
      }
    } else {
      mtE = collapsesTop ? collapse3(mt, first.pool, first.realMtE) : mt;
      mbE = collapsesBottom ? collapse3(mb, last.pool, last.realMtE) : mb;
    }
    const r = { mtE, mbE, selfCollapsing };
    this.effMemo.set(memoKey, Object.assign(r, { cbW }));
    return r;
  }
  collapse(a, b) {
    return collapseMargins(a, b);
  }
  textProducesContent(data, whiteSpace) {
    if (whiteSpace === "pre")
      return data.length > 0;
    return /\S/.test(data);
  }
  elementProducesInlineContent(el) {
    if (el.name === "img" && el.ns === "") {
      if ((getAttr(el, "alt")?.value ?? "").trim() !== "")
        return true;
      if (this.imageSize !== null && this.imageSize(el) !== null)
        return true;
      if (getAttr(el, "width") !== null || getAttr(el, "height") !== null)
        return true;
      return false;
    }
    for (const child of el.children) {
      if (child.kind === 2 /* Text */) {
        const s = this.styleOf(el);
        if (this.textProducesContent(child.data, s.whiteSpace))
          return true;
        continue;
      }
      if (child.kind !== 1 /* Element */)
        continue;
      const cs = this.styleOf(child);
      if (cs.display === "none")
        continue;
      if (cs.float !== "none")
        continue;
      if (cs.position === "absolute" || cs.position === "fixed")
        continue;
      if (cs.display === "inline" || child.name === "br") {
        if (child.name === "br")
          return true;
        if (this.elementProducesInlineContent(child))
          return true;
        continue;
      }
      return true;
    }
    return false;
  }
  layoutDocument(doc) {
    let rootEl = null;
    for (const child of doc.children) {
      if (child.kind === 1 /* Element */) {
        rootEl = child;
        break;
      }
    }
    if (rootEl === null)
      return { root: null, notes: this.notes };
    const s = this.styleOf(rootEl);
    if (s.display === "none") {
      this.note(null, "root element display:none -> no layout tree (honest)");
      return { root: null, notes: this.notes };
    }
    const fctx = new FloatContext;
    const icbFrame = { el: null, box: null, clipIn: null, pending: [] };
    this.absFrames.push(icbFrame);
    const root = this.layoutBlockBox(rootEl, s, 0, 0, this.viewport.width, this.viewport.height, fctx, true, null, true);
    this.absFrames.pop();
    if (icbFrame.pending.length > 0 && root !== null) {
      const vp = [0, 0, this.viewport.width, this.viewport.height];
      for (const entry of icbFrame.pending) {
        const ab = this.layoutAbsoluteBox(entry, { x: 0, y: 0, w: this.viewport.width, h: this.viewport.height }, null, vp);
        root.children.push(ab);
      }
    }
    return { root, notes: this.notes };
  }
  layoutBlockBox(el, s, marginEdgeX, marginEdgeY, cbW, cbH, fctx, isBfcRoot, widthOverride, isDocRoot = false, clipIn = null, heightOverride = null) {
    const type = s.float === "none" ? s.display === "inline-block" ? "inline-block" : "block" : "float";
    const box = {
      type,
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      style: s,
      node: el,
      children: [],
      runs: [],
      notes: [],
      float: s.float,
      clipOverride: null,
      image: null,
      relativeDx: 0,
      relativeDy: 0
    };
    const isPositionedCb = s.position !== "static";
    if (isPositionedCb) {
      this.absFrames.push({ el, box, clipIn, pending: [] });
    }
    let contentW;
    let ml;
    let mr;
    let dims;
    if (widthOverride !== null) {
      dims = this.resolveContentWidth(s, cbW);
      contentW = Math.max(0, widthOverride);
      ml = dims.ml;
      mr = dims.mr;
    } else {
      dims = this.resolveContentWidth(s, cbW);
      contentW = dims.contentW;
      ml = dims.ml;
      mr = dims.mr;
    }
    const eff = this.effMargins(el, cbW, isBfcRoot || s.float !== "none" || s.display === "inline-block");
    const mt = s.marginTop.type === "auto" ? 0 : edge(s.marginTop, cbW);
    const mb = s.marginBottom.type === "auto" ? 0 : edge(s.marginBottom, cbW);
    box.x = marginEdgeX + ml;
    box.y = marginEdgeY + eff.mtE;
    const contentTop = box.y + dims.bt + dims.pt;
    const contentLeft = box.x + dims.bl + dims.pl;
    let childCbH;
    if (s.height.type === "px") {
      childCbH = Math.max(0, edge(s.height, cbW));
    } else if (s.height.type === "percent" && cbH !== null) {
      childCbH = Math.max(0, cbH * s.height.v / 100);
    } else if (isDocRoot) {
      childCbH = cbH;
    } else {
      childCbH = null;
    }
    let contentHeight;
    if (s.display === "inline-block" && widthOverride === null && s.width.type === "auto") {
      const shrink = this.shrinkToFitWidth(el, s, cbW);
      contentW = shrink;
      contentHeight = this.layoutBlockChildren(el, s, box, contentLeft, contentTop, contentW, cbW, childCbH, new FloatContext, true, clipIn).contentHeight;
    } else {
      const childLayout = this.layoutBlockChildren(el, s, box, contentLeft, contentTop, contentW, cbW, childCbH, fctx, isBfcRoot || s.float !== "none" || s.display === "inline-block", clipIn);
      contentHeight = childLayout.contentHeight;
      box.lastPending = childLayout.lastPending;
    }
    if (heightOverride !== null) {
      contentHeight = Math.max(0, heightOverride);
    }
    let usedContentH = contentHeight;
    if (s.height.type === "px") {
      usedContentH = Math.max(0, s.height.v);
    } else if (s.height.type === "percent" && cbH !== null) {
      usedContentH = Math.max(0, cbH * s.height.v / 100);
    } else if (s.height.type === "percent") {
      this.note(box, "percentage height against indefinite containing block -> auto (honest)");
    }
    const padTB = dims.pt + dims.pb;
    const bordTB = dims.bt + dims.bb;
    const minH = Math.max(0, edge(s.minHeight, cbW));
    const maxHv = resolveLen(s.maxHeight, cbW);
    const maxH = Number.isNaN(maxHv) ? Number.POSITIVE_INFINITY : Math.max(0, maxHv);
    let outerH = s.boxSizing === "border-box" ? usedContentH + padTB + bordTB : usedContentH;
    const minOuter = s.boxSizing === "border-box" ? minH : minH - padTB - bordTB;
    const maxOuter = s.boxSizing === "border-box" ? maxH : maxH - padTB - bordTB;
    if (Number.isFinite(maxOuter))
      outerH = Math.min(outerH, maxOuter);
    outerH = Math.max(outerH, Math.max(0, minOuter));
    usedContentH = Math.max(0, s.boxSizing === "border-box" ? outerH - padTB - bordTB : outerH);
    box.width = contentW + dims.pl + dims.pr + dims.bl + dims.br;
    box.height = usedContentH + padTB + bordTB;
    const heightClamped = s.height.type !== "auto" || !Number.isFinite(maxOuter) || outerH !== usedContentH + padTB + bordTB;
    box.marginBottomEff = (() => {
      const own = mb;
      if (isBfcRoot || s.float !== "none" || s.display === "inline-block")
        return own;
      const bbUsed = LayoutEngine.usedBorderWidth(s, "bottom");
      const pbUsed = Math.max(0, edge(s.paddingBottom, cbW));
      const heightAuto = s.height.type === "auto";
      if (bbUsed === 0 && pbUsed === 0 && heightAuto) {
        return collapseMargins(own, box.lastPending ?? null);
      }
      return own;
    })();
    if (isPositionedCb) {
      const frame = this.absFrames.pop();
      this.layoutPendingAbsolutes(frame);
    }
    if (s.position === "relative") {
      const dx = s.left.type !== "auto" ? resolveLen(s.left, cbW) : s.right.type !== "auto" ? -resolveLen(s.right, cbW) : 0;
      const dy = s.top.type !== "auto" ? resolveLen(s.top, cbW) : s.bottom.type !== "auto" ? -resolveLen(s.bottom, cbW) : 0;
      box.relativeDx = dx;
      box.relativeDy = dy;
      if (dx !== 0 || dy !== 0)
        this.translateBox(box, dx, dy);
    }
    return box;
  }
  layoutBlockChildren(el, s, box, contentLeft, contentTop, contentW, cbW, cbH, fctx, isBfc, clipIn = null) {
    const ptUsed = Math.max(0, edge(s.paddingTop, cbW));
    const btUsed = LayoutEngine.usedBorderWidth(s, "top");
    const gCollapsesTop = !isBfc && ptUsed === 0 && btUsed === 0;
    let y = contentTop;
    let pending = null;
    let placedReal = false;
    const items = [];
    let self = this;
    const flushInline = () => {
      if (items.length === 0)
        return;
      const ab = this.buildAnonymousBlock(items, contentLeft, contentW, cbW, cbH, fctx, y + (pending ?? 0), s, box);
      items.length = 0;
      if (ab === null)
        return;
      const gap = pending === null ? 0 : collapseMargins(pending, 0);
      ab.y = y + gap;
      const dy = ab.y - ab.y;
      box.children.push(ab);
      y = ab.y + ab.height;
      pending = 0;
      placedReal = true;
    };
    const processFlow = (nodes, textStyle) => {
      for (const node of nodes) {
        if (node.kind === 2 /* Text */) {
          this.appendWords(node, textStyle, items);
          continue;
        }
        if (node.kind !== 1 /* Element */)
          continue;
        const cs = this.styleOf(node);
        if (cs.display === "none")
          continue;
        if (cs.position === "absolute" || cs.position === "fixed") {
          const frame = this.absFrames[this.absFrames.length - 1];
          if (frame !== undefined) {
            frame.pending.push({ el: node, style: cs, staticX: contentLeft, staticY: y + (pending ?? 0) });
          } else {
            this.note(box, "absolute/fixed element with no containing-block frame (defensive skip)");
          }
          continue;
        }
        if (cs.float !== "none") {
          this.floatOriginX = contentLeft;
          const fb = this.layoutFloat(node, cs, contentW, cbH, fctx, y + (pending ?? 0), clipIn);
          box.children.push(fb);
          continue;
        }
        if (node.name === "img" && node.ns === "") {
          const imgBox = this.layoutImageElement(node, cs, contentW, cbH, clipIn);
          if (imgBox !== null) {
            items.push({ kind: "box", box: imgBox, style: cs, node });
          } else {
            const alt = getAttr(node, "alt")?.value ?? "";
            if (alt !== "")
              this.appendAltWords(alt, cs, node, items);
          }
          continue;
        }
        if (cs.display === "inline-block") {
          const ib = this.layoutInlineBlock(node, cs, contentW, cbH, clipIn);
          items.push({ kind: "box", box: ib, style: cs, node });
          continue;
        }
        if (node.name === "br" && node.ns === "" && cs.display === "inline") {
          items.push({ kind: "br", style: cs });
          continue;
        }
        if (cs.display === "inline") {
          processFlow(node.children, cs);
          continue;
        }
        flushInline();
        const m = this.effMargins(node, contentW, false);
        const isSelfCollapsing = m.selfCollapsing;
        if (isSelfCollapsing) {
          const before = pending;
          pending = collapseMargins(collapseMargins(before, m.mtE), m.mbE);
          const borderTopWanted = y + pending;
          const childBox2 = this.layoutBlockBox(node, cs, contentLeft, borderTopWanted - m.mtE, contentW, cbH, fctx, false, null, false, clipIn);
          box.children.push(childBox2);
          continue;
        }
        const gap = pending === null ? m.mtE : collapseMargins(pending, m.mtE);
        const firstReal = !placedReal;
        let borderTop;
        let marginEdgeY;
        if (firstReal && gCollapsesTop && cs.clear === "none") {
          borderTop = y;
          marginEdgeY = borderTop - m.mtE;
        } else if (firstReal && gCollapsesTop) {
          const floatBottom = fctx.bottomOf(cs.clear);
          if (Number.isFinite(floatBottom) && floatBottom > y) {
            borderTop = floatBottom;
            marginEdgeY = borderTop - m.mtE;
            this.note(box, `clear:${cs.clear} applied to first in-flow child (border edge even with float bottom)`);
          } else {
            borderTop = y;
            marginEdgeY = borderTop - m.mtE;
          }
        } else {
          if (cs.clear !== "none") {
            const floatBottom = fctx.bottomOf(cs.clear);
            if (Number.isFinite(floatBottom)) {
              const hyp = y + gap;
              borderTop = Math.max(hyp, floatBottom);
              if (borderTop !== hyp) {
                this.note(box, `clear:${cs.clear} applied (border edge even with float bottom)`);
              }
              marginEdgeY = borderTop - m.mtE;
            } else {
              borderTop = y + gap;
              marginEdgeY = y;
            }
          } else {
            borderTop = y + gap;
            marginEdgeY = y;
          }
        }
        const childBox = this.layoutBlockBox(node, cs, contentLeft, marginEdgeY, contentW, cbH, fctx, false, null, false, clipIn);
        const actualTop = childBox.y - childBox.relativeDy;
        const shift = borderTop - actualTop;
        if (shift !== 0)
          this.translateBox(childBox, 0, shift);
        box.children.push(childBox);
        const mbEff = childBox.marginBottomEff ?? 0;
        y = borderTop + childBox.height;
        pending = mbEff;
        placedReal = true;
      }
    };
    processFlow(el.children, s);
    flushInline();
    let contentHeight = y - contentTop;
    if (pending !== null) {
      const pbUsed = Math.max(0, edge(s.paddingBottom, cbW));
      const bbUsed = LayoutEngine.usedBorderWidth(s, "bottom");
      const heightAuto = s.height.type === "auto";
      const collapsesBottom = !isBfc && pbUsed === 0 && bbUsed === 0 && heightAuto;
      if (!collapsesBottom) {
        contentHeight += pending;
      }
    }
    if (!placedReal && items.length === 0 && contentHeight === 0 && pending === null) {}
    return { contentHeight, lastPending: pending };
  }
  translateBox(b, dx, dy) {
    b.x += dx;
    b.y += dy;
    if (b.clipOverride !== null) {
      b.clipOverride = [b.clipOverride[0] + dx, b.clipOverride[1] + dy, b.clipOverride[2] + dx, b.clipOverride[3] + dy];
    }
    for (const c of b.children)
      this.translateBox(c, dx, dy);
    for (const r of b.runs) {
      r.x += dx;
      r.y += dy;
    }
  }
  appendWords(node, style, items) {
    const data = node.data;
    if (data.length === 0)
      return;
    if (style.whiteSpace === "pre") {
      const segs = data.split(`
`);
      for (let i = 0;i < segs.length; i++) {
        if (i > 0)
          items.push({ kind: "br", style });
        if (segs[i].length > 0) {
          items.push({ kind: "word", text: segs[i], style, node, spaceBefore: false, spaceAfter: false });
        }
      }
      return;
    }
    const startsWithWs = /^\s/.test(data);
    const endsWithWs = /\s$/.test(data);
    const parts = data.split(/\s+/);
    for (let i = 0;i < parts.length; i++) {
      const p = parts[i];
      if (p === "")
        continue;
      items.push({
        kind: "word",
        text: p,
        style,
        node,
        spaceBefore: i === 0 ? startsWithWs : true,
        spaceAfter: i === parts.length - 1 ? endsWithWs : true
      });
    }
  }
  buildAnonymousBlock(items, contentLeft, contentW, cbW, cbH, fctx, startY, containerStyle, parentBox) {
    const ab = {
      type: "anonymous-block",
      x: contentLeft,
      y: startY,
      width: contentW,
      height: 0,
      style: containerStyle,
      node: null,
      children: [],
      runs: [],
      notes: [],
      float: "none",
      clipOverride: null,
      image: null,
      relativeDx: 0,
      relativeDy: 0
    };
    const placed = [];
    for (const it of items) {
      if (it.kind === "floatEl") {
        this.floatOriginX = contentLeft;
        const fb = this.layoutFloat(it.el, it.style, contentW, cbH, fctx, startY);
        parentBox.children.push(fb);
        continue;
      }
      placed.push(it);
    }
    if (placed.length === 0)
      return null;
    let lineTop = startY;
    let line = null;
    let pendingSpace = false;
    const lineHeightOf = (style) => {
      const lh = style.lineHeight;
      return "mul" in lh ? lh.mul * style.fontSizePx : lh.px;
    };
    const lineAvail = (y, h) => {
      const lb = fctx.leftBound(y, y + h);
      const rb = fctx.rightBound(y, y + h);
      const left = Math.max(contentLeft, Number.isFinite(lb) ? lb : contentLeft);
      const right = Math.min(contentLeft + contentW, Number.isFinite(rb) ? rb : contentLeft + contentW);
      if (right < left)
        return { left, right: left };
      return { left, right };
    };
    const flush = () => {
      if (line === null)
        return;
      const lineH = line.ascent + line.descent;
      for (const vh of line.vaHeights)
        lineH <= vh;
      if (line.runs.length === 0) {
        line = null;
        return;
      }
      const band = lineAvail(lineTop, lineH);
      const availW = band.right - band.left;
      let shift = 0;
      if (containerStyle.textAlign === "right")
        shift = availW - line.cursor;
      else if (containerStyle.textAlign === "center")
        shift = (availW - line.cursor) / 2;
      const lb = {
        type: "line-box",
        x: band.left,
        y: lineTop,
        width: line.cursor,
        height: lineH,
        style: containerStyle,
        node: null,
        children: [],
        runs: [],
        notes: [],
        float: "none",
        clipOverride: null,
        image: null,
        relativeDx: 0,
        relativeDy: 0
      };
      const baseline = lineTop + line.ascent;
      const lineBottom = lineTop + lineH;
      for (const r of line.runs) {
        let rx = band.left + r.x + shift;
        let ry;
        if (r.node === null && r.vaKind === "box") {
          const meta = r;
          const b = meta.boxRef;
          if (meta.va === "top") {
            b.y = lineTop + (meta.mt ?? 0);
          } else if (meta.va === "bottom") {
            b.y = lineBottom - b.height - (meta.mb ?? 0);
          } else {
            b.y = baseline - b.height - (meta.mb ?? 0);
          }
          b.x = rx - (meta.mt ?? 0) * 0;
          lb.runs.push(r);
          continue;
        }
        const lh = lineHeightOf(r.style);
        const va = r.style.verticalAlign;
        if (va === "top") {
          ry = lineTop + (lh - r.height) / 2;
        } else if (va === "bottom") {
          ry = lineBottom - (lh + r.height) / 2;
        } else {
          ry = baseline - r.height / 2;
        }
        r.x = rx;
        r.y = ry;
        lb.runs.push(r);
      }
      ab.children.push(lb);
      ab.height += lineH;
      lineTop += lineH;
      line = null;
    };
    const startLine = () => {
      line = { runs: [], cursor: 0, ascent: 0, descent: 0, vaHeights: [] };
      pendingSpace = false;
    };
    for (const it of placed) {
      if (it.kind === "br") {
        flush();
        const lh2 = lineHeightOf(it.style);
        const empty = {
          type: "line-box",
          x: contentLeft,
          y: lineTop,
          width: 0,
          height: lh2,
          style: containerStyle,
          node: null,
          children: [],
          runs: [],
          notes: [],
          float: "none",
          clipOverride: null,
          image: null
        };
        ab.children.push(empty);
        ab.height += lh2;
        lineTop += lh2;
        startLine();
        continue;
      }
      if (it.kind === "box") {
        const b = it.box;
        const mt = Math.max(0, edge(it.style.marginTop, cbW));
        const mb = Math.max(0, edge(it.style.marginBottom, cbW));
        const outerW = b.width + Math.max(0, edge(it.style.marginLeft, cbW)) + Math.max(0, edge(it.style.marginRight, cbW));
        if (line === null)
          startLine();
        if (line.cursor > 0) {
          const lh2 = lineHeightOf(it.style);
          const band3 = lineAvail(lineTop, Math.max(line.ascent + line.descent, lh2));
          if (line.cursor + outerW > band3.right - band3.left) {
            flush();
            startLine();
          }
        }
        const band2 = lineAvail(lineTop, Math.max(line.ascent + line.descent, b.height + mt + mb));
        if (line.cursor === 0 && outerW > band2.right - band2.left) {
          this.note(ab, "inline-block wider than the line: overflow (honest)");
        }
        if (pendingSpace && line.cursor > 0) {
          const sp = this.measurer(" ", it.style);
          line.runs.push({ text: " ", x: line.cursor, y: 0, width: sp.width, height: sp.height, style: it.style, node: null });
          line.cursor += sp.width;
        }
        pendingSpace = false;
        const va = it.style.verticalAlign;
        if (va === "baseline") {
          line.ascent = Math.max(line.ascent, b.height + mt + mb);
        } else {
          line.vaHeights.push(b.height + mt + mb);
        }
        const pseudo = {
          text: "",
          x: line.cursor + Math.max(0, edge(it.style.marginLeft, cbW)),
          y: 0,
          width: b.width,
          height: b.height,
          style: it.style,
          node: null,
          vaKind: "box",
          boxRef: b,
          mt,
          mb,
          va
        };
        line.runs.push(pseudo);
        line.cursor += outerW;
        continue;
      }
      const m = this.measurer(it.text, it.style);
      const lh = lineHeightOf(it.style);
      const needSpace = pendingSpace || it.spaceBefore;
      if (line === null)
        startLine();
      const band = lineAvail(lineTop, Math.max(line.ascent + line.descent, lh));
      const spaceW = needSpace && line.cursor > 0 ? this.measurer(" ", it.style).width : 0;
      if (line.cursor > 0 && line.cursor + spaceW + m.width > band.right - band.left) {
        flush();
        startLine();
        pendingSpace = false;
      }
      if (line.cursor === 0 && m.width > band.right - band.left) {
        this.note(ab, "word longer than the line: overflow (honest, no UAX #14)");
      }
      if (needSpace && line.cursor > 0) {
        const sp = this.measurer(" ", it.style);
        line.runs.push({ text: " ", x: line.cursor, y: 0, width: sp.width, height: sp.height, style: it.style, node: null });
        line.cursor += sp.width;
      }
      line.runs.push({
        text: it.text,
        x: line.cursor,
        y: 0,
        width: m.width,
        height: m.height,
        style: it.style,
        node: it.node
      });
      line.cursor += m.width;
      const ascent = lh / 2;
      const descent = lh / 2;
      if (it.style.verticalAlign === "baseline") {
        line.ascent = Math.max(line.ascent, ascent);
        line.descent = Math.max(line.descent, descent);
      } else {
        line.vaHeights.push(lh);
      }
      pendingSpace = it.spaceAfter;
    }
    flush();
    while (ab.children.length > 0) {
      const last = ab.children[ab.children.length - 1];
      if (last.type === "line-box" && last.runs.length === 0 && last.height === 0) {
        ab.children.pop();
        ab.height -= 0;
      } else {
        break;
      }
    }
    if (ab.children.length === 0)
      return null;
    return ab;
  }
  shrinkToFitWidth(el, s, cbW) {
    const avail = Math.max(0, cbW - this.horizExtra(s, cbW));
    if (el.name === "img" && el.ns === "") {
      const size = this.imageBoxSize(el, s, cbW, null);
      if (size !== null) {
        const w2 = s.boxSizing === "border-box" ? size.w - this.horizExtra(s, cbW) : size.w;
        return Math.max(0, Math.min(w2, avail));
      }
    }
    const maxC = this.maxContentWidth(el, s, cbW);
    const minC = this.minContentWidth(el, s, cbW);
    const w = Math.min(Math.max(minC, Math.min(maxC, avail)), avail);
    return Math.max(0, w);
  }
  horizExtra(s, cbW) {
    const bt = LayoutEngine.usedBorderWidth(s, "top");
    const br = LayoutEngine.usedBorderWidth(s, "right");
    const bb = LayoutEngine.usedBorderWidth(s, "bottom");
    const bl = LayoutEngine.usedBorderWidth(s, "left");
    return Math.max(0, edge(s.paddingLeft, cbW)) + Math.max(0, edge(s.paddingRight, cbW)) + Math.max(0, edge(s.marginLeft, cbW)) + Math.max(0, edge(s.marginRight, cbW)) + bl + br + bt * 0 + bb * 0;
  }
  maxContentWidth(el, s, cbW) {
    let sum = 0;
    let blockMax = 0;
    const walk = (nodes, style) => {
      for (const n of nodes) {
        if (n.kind === 2 /* Text */) {
          if (style.whiteSpace === "pre") {
            for (const seg of n.data.split(`
`)) {
              sum += this.measurer(seg, style).width;
            }
          } else {
            const parts = n.data.split(/\s+/).filter((p) => p !== "");
            for (const p of parts)
              sum += this.measurer(p, style).width;
            sum += Math.max(0, parts.length - 1) * this.measurer(" ", style).width;
          }
          continue;
        }
        if (n.kind !== 1 /* Element */)
          continue;
        const cs = this.styleOf(n);
        if (cs.display === "none" || cs.float !== "none")
          continue;
        if (cs.position === "absolute" || cs.position === "fixed")
          continue;
        if (n.name === "img" && n.ns === "") {
          if (sum > 0) {
            blockMax = Math.max(blockMax, sum);
            sum = 0;
          }
          const size = this.imageBoxSize(n, cs, cbW, null);
          const extra2 = this.horizExtra(cs, cbW);
          if (size !== null) {
            blockMax = Math.max(blockMax, size.w + extra2);
          } else {
            const alt = getAttr(n, "alt")?.value ?? "";
            let altW = 0;
            for (const p of alt.split(/\s+/)) {
              if (p !== "")
                altW += this.measurer(p, cs).width;
            }
            altW += Math.max(0, alt.split(/\s+/).filter((p) => p !== "").length - 1) * this.measurer(" ", cs).width;
            blockMax = Math.max(blockMax, altW + extra2);
          }
          continue;
        }
        if (cs.display === "inline") {
          walk(n.children, cs);
          continue;
        }
        if (sum > 0) {
          blockMax = Math.max(blockMax, sum);
          sum = 0;
        }
        if (cs.display === "inline-block") {
          const extra2 = this.horizExtra(cs, cbW);
          const inner2 = cs.width.type === "auto" ? this.maxContentWidth(n, cs, cbW) : Math.max(0, edge(cs.width, cbW));
          blockMax = Math.max(blockMax, inner2 + extra2);
          continue;
        }
        const extra = this.horizExtra(cs, cbW);
        const inner = cs.width.type === "auto" ? this.maxContentWidth(n, cs, cbW) : Math.max(0, edge(cs.width, cbW));
        blockMax = Math.max(blockMax, inner + extra);
      }
    };
    walk(el.children, s);
    if (sum > 0)
      blockMax = Math.max(blockMax, sum);
    return blockMax;
  }
  minContentWidth(el, s, cbW) {
    let longest = 0;
    let blockMax = 0;
    const walk = (nodes, style) => {
      for (const n of nodes) {
        if (n.kind === 2 /* Text */) {
          if (style.whiteSpace === "pre") {
            for (const seg of n.data.split(`
`))
              longest = Math.max(longest, this.measurer(seg, style).width);
          } else {
            for (const p of n.data.split(/\s+/)) {
              if (p !== "")
                longest = Math.max(longest, this.measurer(p, style).width);
            }
          }
          continue;
        }
        if (n.kind !== 1 /* Element */)
          continue;
        const cs = this.styleOf(n);
        if (cs.display === "none" || cs.float !== "none")
          continue;
        if (cs.position === "absolute" || cs.position === "fixed")
          continue;
        if (n.name === "img" && n.ns === "") {
          const size = this.imageBoxSize(n, cs, cbW, null);
          if (size !== null) {
            blockMax = Math.max(blockMax, size.w + this.horizExtra(cs, cbW));
          } else {
            for (const p of (getAttr(n, "alt")?.value ?? "").split(/\s+/)) {
              if (p !== "")
                longest = Math.max(longest, this.measurer(p, cs).width);
            }
          }
          continue;
        }
        if (cs.display === "inline") {
          walk(n.children, cs);
          continue;
        }
        const extra = this.horizExtra(cs, cbW);
        const inner = cs.width.type === "auto" ? this.minContentWidth(n, cs, cbW) : Math.max(0, edge(cs.width, cbW));
        blockMax = Math.max(blockMax, inner + extra);
      }
    };
    walk(el.children, s);
    return Math.max(longest, blockMax);
  }
  layoutInlineBlock(el, s, cbW, cbH, clipIn = null) {
    let width = null;
    if (s.width.type !== "auto") {
      const w = Math.max(0, edge(s.width, cbW));
      width = s.boxSizing === "border-box" ? w : w;
      if (s.boxSizing === "border-box") {
        const extra = Math.max(0, edge(s.paddingLeft, cbW)) + Math.max(0, edge(s.paddingRight, cbW)) + LayoutEngine.usedBorderWidth(s, "left") + LayoutEngine.usedBorderWidth(s, "right");
        width = Math.max(0, w - extra);
      }
    } else {
      width = this.shrinkToFitWidth(el, s, cbW);
    }
    const box = this.layoutBlockBox(el, s, 0, 0, cbW, cbH, new FloatContext, true, width, false, clipIn);
    return box;
  }
  imageBoxSize(el, s, cbW, cbH) {
    const attrW = LayoutEngine.attrPx(getAttr(el, "width")?.value);
    const attrH = LayoutEngine.attrPx(getAttr(el, "height")?.value);
    const cssW = s.width.type === "px" ? Math.max(0, s.width.v) : s.width.type === "percent" ? Math.max(0, cbW * s.width.v / 100) : null;
    const cssH = s.height.type === "px" ? Math.max(0, s.height.v) : s.height.type === "percent" && cbH !== null ? Math.max(0, cbH * s.height.v / 100) : null;
    let w = cssW ?? attrW;
    let h = cssH ?? attrH;
    const natural = el.name === "img" && el.ns === "" && this.imageSize !== null ? this.imageSize(el) : null;
    if (w !== null && h !== null)
      return { w, h };
    if (natural !== null && natural.width > 0 && natural.height > 0) {
      if (w !== null && h === null)
        h = Math.max(1, Math.round(natural.height * w / natural.width));
      else if (h !== null && w === null)
        w = Math.max(1, Math.round(natural.width * h / natural.height));
      else {
        w = natural.width;
        h = natural.height;
      }
      return { w, h };
    }
    return null;
  }
  static attrPx(v) {
    if (v === undefined)
      return null;
    const n = Number(v);
    if (!Number.isFinite(n) || n <= 0 || !Number.isInteger(n))
      return null;
    return n;
  }
  layoutImageElement(el, s, cbW, cbH, clipIn) {
    const size = this.imageBoxSize(el, s, cbW, cbH);
    if (size === null)
      return null;
    const dims = this.resolveContentWidth(s, cbW);
    const horizExtra = dims.pl + dims.pr + dims.bl + dims.br;
    const vertExtra = dims.pt + dims.pb + dims.bt + dims.bb;
    const contentW = s.boxSizing === "border-box" ? Math.max(0, size.w - horizExtra) : size.w;
    const contentH = s.boxSizing === "border-box" ? Math.max(0, size.h - vertExtra) : size.h;
    const box = this.layoutBlockBox(el, s, 0, 0, cbW, cbH, new FloatContext, true, contentW, false, clipIn, contentH);
    const src = getAttr(el, "src")?.value ?? null;
    if (src !== null && src !== "")
      box.image = src;
    return box;
  }
  appendAltWords(alt, style, node, items) {
    const parts = alt.split(/\s+/).filter((p) => p !== "");
    for (let i = 0;i < parts.length; i++) {
      items.push({ kind: "word", text: parts[i], style, node, spaceBefore: i > 0, spaceAfter: i < parts.length - 1 });
    }
  }
  layoutFloat(el, s, cbW, cbH, fctx, desiredMarginEdgeY, clipIn = null) {
    const side = s.float === "right" ? "right" : "left";
    let width = null;
    let heightOverride = null;
    let imageSrc = null;
    if (el.name === "img" && el.ns === "" && s.width.type === "auto") {
      const size = this.imageBoxSize(el, s, cbW, cbH);
      if (size !== null) {
        const dims = this.resolveContentWidth(s, cbW);
        const horizExtra = dims.pl + dims.pr + dims.bl + dims.br;
        const vertExtra = dims.pt + dims.pb + dims.bt + dims.bb;
        width = s.boxSizing === "border-box" ? Math.max(0, size.w - horizExtra) : size.w;
        heightOverride = s.boxSizing === "border-box" ? Math.max(0, size.h - vertExtra) : size.h;
        const src = getAttr(el, "src")?.value ?? null;
        if (src !== null && src !== "")
          imageSrc = src;
      }
    }
    if (width === null) {
      if (s.width.type !== "auto") {
        const w = Math.max(0, edge(s.width, cbW));
        if (s.boxSizing === "border-box") {
          const extra = Math.max(0, edge(s.paddingLeft, cbW)) + Math.max(0, edge(s.paddingRight, cbW)) + LayoutEngine.usedBorderWidth(s, "left") + LayoutEngine.usedBorderWidth(s, "right");
          width = Math.max(0, w - extra);
        } else {
          width = w;
        }
        if (width > cbW) {
          width = Math.min(width, cbW);
        }
      } else {
        width = this.shrinkToFitWidth(el, s, cbW);
      }
    }
    const box = this.layoutBlockBox(el, s, 0, 0, cbW, cbH, new FloatContext, true, width, false, clipIn, heightOverride);
    if (imageSrc !== null)
      box.image = imageSrc;
    const mt = s.marginTop.type === "auto" ? 0 : Math.max(0, edge(s.marginTop, cbW));
    const mb = s.marginBottom.type === "auto" ? 0 : Math.max(0, edge(s.marginBottom, cbW));
    const ml = s.marginLeft.type === "auto" ? 0 : Math.max(0, edge(s.marginLeft, cbW));
    const mr = s.marginRight.type === "auto" ? 0 : Math.max(0, edge(s.marginRight, cbW));
    const outerW = box.width + ml + mr;
    const outerH = box.height + mt + mb;
    const x0 = this.floatOriginX;
    let y = desiredMarginEdgeY;
    let placedX = x0;
    let guard = 0;
    let overflowNote = false;
    for (;; ) {
      const band0 = y;
      const band1 = y + outerH;
      const lb = fctx.leftBound(band0, band1);
      const rb = fctx.rightBound(band0, band1);
      const leftBound = Number.isFinite(lb) ? lb : x0;
      const rightBound = Number.isFinite(rb) ? rb : x0 + cbW;
      if (side === "left") {
        const x = Math.max(x0, leftBound);
        if (x + outerW <= rightBound || rightBound - x0 >= outerW === false) {
          if (x + outerW <= rightBound) {
            placedX = x;
            break;
          }
        } else {
          placedX = x;
          break;
        }
      } else {
        const x = rightBound - outerW;
        if (x >= Math.max(x0, leftBound)) {
          placedX = x;
          break;
        }
      }
      const next = fctx.nextBlockingBottom(band0, band1);
      if (next === null || next <= y) {
        if (next === null) {
          if (side === "left")
            placedX = Math.max(x0, Number.isFinite(lb) ? lb : x0);
          else
            placedX = (Number.isFinite(rb) ? rb : x0 + cbW) - outerW;
          overflowNote = true;
          break;
        }
        y += 1;
      } else {
        y = next;
      }
      if (++guard > 512) {
        overflowNote = true;
        break;
      }
    }
    if (overflowNote)
      this.notes.push("float placement overflowed available space; placed anyway (honest)");
    const fx = placedX;
    this.translateBox(box, fx + ml - (box.x - 0), y + mt - (box.y - 0));
    fctx.rects.push({ left: fx, top: y, right: fx + outerW, bottom: y + outerH, side });
    return box;
  }
  floatOriginX = 0;
  layoutPendingAbsolutes(frame) {
    if (frame.pending.length === 0 || frame.box === null)
      return;
    const fb = frame.box;
    const bl = LayoutEngine.usedBorderWidth(fb.style, "left");
    const br = LayoutEngine.usedBorderWidth(fb.style, "right");
    const bt = LayoutEngine.usedBorderWidth(fb.style, "top");
    const bb = LayoutEngine.usedBorderWidth(fb.style, "bottom");
    const padRect = [
      fb.x + bl,
      fb.y + bt,
      fb.x + fb.width - br,
      fb.y + fb.height - bb
    ];
    const clipsContent = fb.style.overflowX === "hidden" || fb.style.overflowY === "hidden";
    const childClip = clipsContent ? intersectRects(frame.clipIn, padRect) : frame.clipIn;
    const vp = [0, 0, this.viewport.width, this.viewport.height];
    for (const entry of frame.pending) {
      if (entry.style.position === "fixed") {
        const ab2 = this.layoutAbsoluteBox(entry, { x: 0, y: 0, w: this.viewport.width, h: this.viewport.height }, null, vp);
        fb.children.push(ab2);
        continue;
      }
      const ab = this.layoutAbsoluteBox(entry, { x: padRect[0], y: padRect[1], w: padRect[2] - padRect[0], h: padRect[3] - padRect[1] }, childClip, vp);
      fb.children.push(ab);
    }
    frame.pending = [];
  }
  layoutAbsoluteBox(entry, cb, clip, vp) {
    const el = entry.el;
    const s = entry.style;
    let contentW;
    if (s.width.type !== "auto") {
      const raw = edge(s.width, cb.w);
      const extra = Math.max(0, edge(s.paddingLeft, cb.w)) + Math.max(0, edge(s.paddingRight, cb.w)) + LayoutEngine.usedBorderWidth(s, "left") + LayoutEngine.usedBorderWidth(s, "right");
      contentW = s.boxSizing === "border-box" ? Math.max(0, raw - extra) : Math.max(0, raw);
    } else {
      contentW = this.shrinkToFitWidth(el, s, cb.w);
    }
    const mt = s.marginTop.type === "auto" ? 0 : edge(s.marginTop, cb.w);
    const mb = s.marginBottom.type === "auto" ? 0 : edge(s.marginBottom, cb.w);
    const ml = s.marginLeft.type === "auto" ? 0 : edge(s.marginLeft, cb.w);
    const mr = s.marginRight.type === "auto" ? 0 : edge(s.marginRight, cb.w);
    let heightOverride = null;
    let imageSrc = null;
    if (el.name === "img" && el.ns === "") {
      const size = this.imageBoxSize(el, s, cb.w, cb.h);
      if (size !== null) {
        const dimsA = this.resolveContentWidth(s, cb.w);
        const vertExtraA = dimsA.pt + dimsA.pb + dimsA.bt + dimsA.bb;
        heightOverride = s.boxSizing === "border-box" ? Math.max(0, size.h - vertExtraA) : size.h;
        const src = getAttr(el, "src")?.value ?? null;
        if (src !== null && src !== "")
          imageSrc = src;
      }
    }
    const box = this.layoutBlockBox(el, s, 0, 0, cb.w, cb.h, new FloatContext, true, contentW, false, clip, heightOverride);
    if (imageSrc !== null)
      box.image = imageSrc;
    const outerW = box.width + ml + mr;
    const outerH = box.height + mt + mb;
    let x;
    if (s.left.type !== "auto") {
      x = cb.x + edge(s.left, cb.w) + ml;
    } else if (s.right.type !== "auto") {
      x = cb.x + cb.w - edge(s.right, cb.w) - mr - box.width;
    } else {
      x = entry.staticX + ml;
    }
    let y;
    if (s.top.type !== "auto") {
      y = cb.y + edge(s.top, cb.w) + mt;
    } else if (s.bottom.type !== "auto") {
      y = cb.y + cb.h - edge(s.bottom, cb.w) - mb - box.height;
    } else {
      y = entry.staticY + mt;
    }
    if (s.top.type !== "auto" && s.bottom.type !== "auto" && s.height.type === "auto") {
      const targetBorderH = cb.h - edge(s.top, cb.w) - edge(s.bottom, cb.w) - mt - mb;
      if (Number.isFinite(targetBorderH) && targetBorderH > box.height) {
        box.height = targetBorderH;
      }
    }
    const dx = x - box.x;
    const dy = y - box.y;
    if (dx !== 0 || dy !== 0)
      this.translateBox(box, dx, dy);
    box.clipOverride = s.position === "fixed" ? null : intersectRects(clip, vp);
    return box;
  }
}
function layoutDocument(doc, viewport, styles, measurer, options = {}) {
  const engine = new LayoutEngine(styles, viewport, measurer, options.imageSize ?? null);
  return engine.layoutDocument(doc);
}
// src/host/eventloop.ts
class VirtualClock {
  timeMs;
  constructor(startMs = 0) {
    if (typeof startMs !== "number" || !Number.isFinite(startMs)) {
      throw new Error("VirtualClock: startMs must be a finite number");
    }
    this.timeMs = startMs;
  }
  now() {
    return this.timeMs;
  }
  advance(ms) {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) {
      throw new Error("VirtualClock.advance: ms must be a finite, non-negative number");
    }
    this.timeMs += ms;
  }
}
var MAX_TIMEOUT_MS = 2 ** 31 - 1;
var NESTED_CLAMP_MIN_MS = 4;
var NESTED_CLAMP_LEVEL = 5;

class TimerHeap {
  items = [];
  get size() {
    return this.items.length;
  }
  less(a, b) {
    if (a.deadlineMs !== b.deadlineMs)
      return a.deadlineMs < b.deadlineMs;
    return a.seq < b.seq;
  }
  push(item) {
    this.items.push(item);
    let i = this.items.length - 1;
    while (i > 0) {
      const parent = i - 1 >> 1;
      if (!this.less(this.items[i], this.items[parent]))
        break;
      const tmp = this.items[i];
      this.items[i] = this.items[parent];
      this.items[parent] = tmp;
      i = parent;
    }
  }
  peek() {
    return this.items.length > 0 ? this.items[0] : null;
  }
  pop() {
    const n = this.items.length;
    if (n === 0)
      return null;
    const top = this.items[0];
    const last = this.items.pop();
    if (n > 1 && last !== undefined) {
      this.items[0] = last;
      let i = 0;
      for (;; ) {
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        let smallest = i;
        if (left < this.items.length && this.less(this.items[left], this.items[smallest]))
          smallest = left;
        if (right < this.items.length && this.less(this.items[right], this.items[smallest]))
          smallest = right;
        if (smallest === i)
          break;
        const tmp = this.items[i];
        this.items[i] = this.items[smallest];
        this.items[smallest] = tmp;
        i = smallest;
      }
    }
    return top;
  }
}

class EventLoop {
  clockRef;
  taskQueue = [];
  microtaskQueue = [];
  timerHeap = new TimerHeap;
  pendingTimerCount = 0;
  nextTimerId = 1;
  nextTimerSeq = 0;
  activeTimerNestingLevel = 0;
  frameCallbackList = [];
  nextFrameId = 1;
  constructor(clock) {
    if (clock === null || typeof clock !== "object" || typeof clock.now !== "function") {
      throw new TypeError("EventLoop: clock must be a MonotonicClock (an object with a now() method)");
    }
    this.clockRef = clock;
  }
  get clock() {
    return this.clockRef;
  }
  queueTask(task) {
    if (typeof task !== "function") {
      throw new TypeError("EventLoop.queueTask: task must be a function");
    }
    this.taskQueue.push(task);
  }
  queueMicrotask(microtask) {
    if (typeof microtask !== "function") {
      throw new TypeError("EventLoop.queueMicrotask: microtask must be a function");
    }
    this.microtaskQueue.push(microtask);
  }
  setTimeout(callback, timeout, ...args) {
    if (typeof callback !== "function") {
      throw new TypeError("EventLoop.setTimeout: callback must be a function");
    }
    let normalized = timeout === undefined ? 0 : timeout;
    if (Number.isNaN(normalized) || normalized < 0)
      normalized = 0;
    if (!Number.isFinite(normalized) || normalized > MAX_TIMEOUT_MS)
      normalized = MAX_TIMEOUT_MS;
    const nesting = this.activeTimerNestingLevel;
    if (nesting > NESTED_CLAMP_LEVEL && normalized < NESTED_CLAMP_MIN_MS) {
      normalized = NESTED_CLAMP_MIN_MS;
    }
    const record = {
      id: this.nextTimerId++,
      seq: this.nextTimerSeq++,
      deadlineMs: this.clockRef.now() + normalized,
      timeoutMs: normalized,
      nestingLevel: nesting,
      callback,
      args,
      cleared: false,
      fired: false
    };
    this.timerHeap.push(record);
    this.pendingTimerCount += 1;
    return record;
  }
  clearTimeout(timer) {
    if (timer === null || typeof timer !== "object") {
      throw new TypeError("EventLoop.clearTimeout: timer must be a Timer object returned by setTimeout()");
    }
    const record = timer;
    if (record.cleared || record.fired)
      return;
    record.cleared = true;
    this.pendingTimerCount -= 1;
  }
  collectExpiredTimers() {
    const now = this.clockRef.now();
    let harvested = 0;
    for (;; ) {
      const top = this.timerHeap.peek();
      if (top === null)
        break;
      if (top.cleared) {
        this.timerHeap.pop();
        continue;
      }
      if (top.deadlineMs > now)
        break;
      this.timerHeap.pop();
      this.pendingTimerCount -= 1;
      top.fired = true;
      const record = top;
      this.taskQueue.push(() => this.invokeTimerCallback(record));
      harvested += 1;
    }
    return harvested;
  }
  nextTimerDeadline() {
    let top = this.timerHeap.peek();
    while (top !== null && top.cleared) {
      this.timerHeap.pop();
      top = this.timerHeap.peek();
    }
    return top === null ? null : top.deadlineMs;
  }
  invokeTimerCallback(record) {
    const previous = this.activeTimerNestingLevel;
    this.activeTimerNestingLevel = record.nestingLevel + 1;
    try {
      record.callback(...record.args);
    } finally {
      this.activeTimerNestingLevel = previous;
    }
  }
  requestAnimationFrame(callback) {
    if (typeof callback !== "function") {
      throw new TypeError("EventLoop.requestAnimationFrame: callback must be a function");
    }
    const record = { id: this.nextFrameId++, callback, canceled: false };
    this.frameCallbackList.push(record);
    return record;
  }
  cancelAnimationFrame(handle) {
    if (handle === null || typeof handle !== "object") {
      throw new TypeError("EventLoop.cancelAnimationFrame: handle must be a requestAnimationFrame() return value");
    }
    const record = handle;
    if (record.canceled)
      return;
    record.canceled = true;
    const index = this.frameCallbackList.indexOf(record);
    if (index !== -1)
      this.frameCallbackList.splice(index, 1);
  }
  runFrame() {
    const frameTimeMs = this.clockRef.now();
    const snapshot = this.frameCallbackList;
    this.frameCallbackList = [];
    let callbacksRun = 0;
    let canceledSkipped = 0;
    const errors = [];
    for (const record of snapshot) {
      if (record.canceled) {
        canceledSkipped += 1;
        continue;
      }
      try {
        record.callback(frameTimeMs);
        callbacksRun += 1;
      } catch (error) {
        errors.push(error);
      }
    }
    return {
      frameTimeMs,
      callbacksRun,
      canceledSkipped,
      pendingAfter: this.frameCallbackList.length,
      errors
    };
  }
  runTurn(budgetMs) {
    if (typeof budgetMs !== "number" || !Number.isFinite(budgetMs) || budgetMs < 0) {
      throw new Error("EventLoop.runTurn: budgetMs must be a finite, non-negative number");
    }
    const startedAt = this.clockRef.now();
    const errors = [];
    let tasksRun = 0;
    let microtasksRun = this.drainMicrotasks(errors);
    for (;; ) {
      this.collectExpiredTimers();
      if (this.taskQueue.length === 0)
        break;
      if (this.clockRef.now() - startedAt >= budgetMs)
        break;
      const task = this.taskQueue.shift();
      if (task === undefined)
        break;
      try {
        task();
      } catch (error) {
        errors.push(error);
      }
      tasksRun += 1;
      microtasksRun += this.drainMicrotasks(errors);
    }
    const endedAt = this.clockRef.now();
    const elapsedMs = endedAt - startedAt;
    return {
      tasksRun,
      microtasksRun,
      startedAt,
      endedAt,
      elapsedMs,
      remainingMs: budgetMs - elapsedMs,
      overtime: elapsedMs > budgetMs,
      tasksRemaining: this.taskQueue.length,
      errors
    };
  }
  drainMicrotasks(errors) {
    let run = 0;
    for (;; ) {
      const microtask = this.microtaskQueue.shift();
      if (microtask === undefined)
        break;
      run += 1;
      try {
        microtask();
      } catch (error) {
        errors.push(error);
      }
    }
    return run;
  }
  counts() {
    return {
      tasks: this.taskQueue.length,
      microtasks: this.microtaskQueue.length,
      timers: this.pendingTimerCount,
      frameCallbacks: this.frameCallbackList.length
    };
  }
  hasPendingWork() {
    const current = this.counts();
    return current.tasks > 0 || current.microtasks > 0 || current.timers > 0 || current.frameCallbacks > 0;
  }
}
// src/storage/kv.ts
var FsPathModule = undefined;
function fsPath() {
  if (FsPathModule === undefined) {
    try {
      const req = typeof requireFs === "function" ? requireFs : null;
      const FS = String.fromCharCode(102, 115);
      const PATH = String.fromCharCode(112, 97, 116, 104);
      const fs = req ? req("node:" + FS) : null;
      const path = req ? req("node:" + PATH) : null;
      FsPathModule = fs && path ? { mkdirSync: fs.mkdirSync, dirname: path.dirname, resolve: path.resolve } : null;
    } catch {
      FsPathModule = null;
    }
  }
  return FsPathModule;
}
var SqliteDatabaseCtor = undefined;
function sqliteCtor() {
  if (SqliteDatabaseCtor === undefined) {
    try {
      const req = require;
      const mod = req ? req("bun:" + "sqlite") : null;
      SqliteDatabaseCtor = mod ? mod.Database : null;
    } catch {
      SqliteDatabaseCtor = null;
    }
  }
  return SqliteDatabaseCtor;
}
var ROOT_ORIGIN = "";
var SCHEMA_SQL = "CREATE TABLE IF NOT EXISTS kv (" + "origin TEXT NOT NULL, " + "key TEXT NOT NULL, " + "value TEXT NOT NULL, " + "PRIMARY KEY (origin, key)" + ") WITHOUT ROWID";
var SQLITE_SHARED_HANDLES = new Map;
function readTextColumn(row, column) {
  if (row === null || row === undefined || typeof row !== "object")
    return null;
  const value = row[column];
  return typeof value === "string" ? value : null;
}
function readCountColumn(row, column) {
  if (row === null || row === undefined || typeof row !== "object")
    return 0;
  const value = row[column];
  if (typeof value === "number")
    return value;
  if (typeof value === "bigint")
    return Number(value);
  return 0;
}
function readChanges(result) {
  if (result === null || result === undefined || typeof result !== "object")
    return 0;
  const value = result.changes;
  if (typeof value === "number")
    return value;
  if (typeof value === "bigint")
    return Number(value);
  return 0;
}
function describeFailure(failure) {
  if (failure instanceof Error)
    return `${failure.name}: ${failure.message}`;
  return String(failure);
}
function sortKeys(keys) {
  return keys.sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
}

class StorageCore {
  backend;
  handle;
  registryKey;
  memory;
  failure;
  closed = false;
  constructor(backend, handle, registryKey, memory, failure) {
    this.backend = backend;
    this.handle = handle;
    this.registryKey = registryKey;
    this.memory = memory;
    this.failure = failure;
  }
  static forSqlite(handle, registryKey) {
    return new StorageCore("sqlite", handle, registryKey, null, null);
  }
  static forMemory(failure) {
    return new StorageCore("memory", null, null, new Map, failure);
  }
  assertOpen() {
    if (this.closed) {
      throw new Error("StorageArea: this storage area has been closed");
    }
  }
  get(origin, key) {
    this.assertOpen();
    if (this.handle !== null) {
      const row = this.handle.stmtGet.get(origin, key);
      return readTextColumn(row, "value");
    }
    if (this.memory !== null) {
      const map = this.memory.get(origin);
      const value = map === undefined ? undefined : map.get(key);
      return value === undefined ? null : value;
    }
    throw new Error("StorageArea: corrupt storage state (neither sqlite handle nor memory map)");
  }
  set(origin, key, value) {
    this.assertOpen();
    if (this.handle !== null) {
      this.handle.stmtSet.run(origin, key, value);
      return;
    }
    if (this.memory !== null) {
      let map = this.memory.get(origin);
      if (map === undefined) {
        map = new Map;
        this.memory.set(origin, map);
      }
      map.set(key, value);
      return;
    }
    throw new Error("StorageArea: corrupt storage state (neither sqlite handle nor memory map)");
  }
  delete(origin, key) {
    this.assertOpen();
    if (this.handle !== null) {
      const result = this.handle.stmtDelete.run(origin, key);
      return readChanges(result) > 0;
    }
    if (this.memory !== null) {
      const map = this.memory.get(origin);
      if (map === undefined)
        return false;
      return map.delete(key);
    }
    throw new Error("StorageArea: corrupt storage state (neither sqlite handle nor memory map)");
  }
  keys(origin, prefix) {
    this.assertOpen();
    let keys;
    if (this.handle !== null) {
      const rows = this.handle.stmtKeys.all(origin);
      keys = [];
      for (const row of rows) {
        const key = readTextColumn(row, "key");
        if (key !== null)
          keys.push(key);
      }
    } else if (this.memory !== null) {
      const map = this.memory.get(origin);
      keys = map === undefined ? [] : Array.from(map.keys());
    } else {
      throw new Error("StorageArea: corrupt storage state (neither sqlite handle nor memory map)");
    }
    if (prefix !== undefined)
      keys = keys.filter((key) => key.startsWith(prefix));
    return sortKeys(keys);
  }
  clear(origin) {
    this.assertOpen();
    if (this.handle !== null) {
      this.handle.stmtClear.run(origin);
      return;
    }
    if (this.memory !== null) {
      this.memory.delete(origin);
      return;
    }
    throw new Error("StorageArea: corrupt storage state (neither sqlite handle nor memory map)");
  }
  size(origin) {
    this.assertOpen();
    if (this.handle !== null) {
      const row = this.handle.stmtSize.get(origin);
      return readCountColumn(row, "n");
    }
    if (this.memory !== null) {
      const map = this.memory.get(origin);
      return map === undefined ? 0 : map.size;
    }
    throw new Error("StorageArea: corrupt storage state (neither sqlite handle nor memory map)");
  }
  close() {
    if (this.closed)
      return;
    this.closed = true;
    if (this.handle !== null) {
      this.handle.refCount -= 1;
      if (this.handle.refCount <= 0) {
        if (this.registryKey !== null)
          SQLITE_SHARED_HANDLES.delete(this.registryKey);
        try {
          this.handle.db.close();
        } catch {}
      }
      this.handle = null;
    }
    if (this.memory !== null) {
      this.memory.clear();
      this.memory = null;
    }
  }
  fallbackReason() {
    if (this.backend !== "memory")
      return null;
    if (this.failure === null)
      return "unknown failure (no diagnostic recorded)";
    return describeFailure(this.failure);
  }
}

class StorageArea {
  core;
  constructor(core) {
    this.core = core;
  }
  static open(path) {
    if (typeof path !== "string")
      throw new TypeError("StorageArea.open: path must be a string");
    if (path.length === 0)
      throw new Error("StorageArea.open: path must not be an empty string");
    const isPrivateMemory = path === ":memory:";
    const registryKey = isPrivateMemory ? null : (() => {
      const m = fsPath();
      return m ? m.resolve(path) : path;
    })();
    if (registryKey !== null) {
      const existing = SQLITE_SHARED_HANDLES.get(registryKey);
      if (existing !== undefined) {
        existing.refCount += 1;
        return new StorageArea(StorageCore.forSqlite(existing, registryKey));
      }
    }
    let failure = null;
    let handle = null;
    let db = null;
    try {
      const Sqlite = sqliteCtor();
      if (!Sqlite)
        throw new Error("sqlite unavailable: host StorageBackend required");
      if (!isPrivateMemory) {
        try {
          (() => {
            const m = fsPath();
            if (m !== null)
              m.mkdirSync(m.dirname(path), { recursive: true });
          })();
        } catch {}
      }
      db = new Sqlite(path);
      try {
        db.exec("PRAGMA journal_mode = WAL");
      } catch {}
      try {
        db.exec("PRAGMA synchronous = NORMAL");
      } catch {}
      db.exec(SCHEMA_SQL);
      handle = {
        db,
        stmtGet: db.prepare("SELECT value FROM kv WHERE origin = ? AND key = ?"),
        stmtSet: db.prepare("INSERT INTO kv (origin, key, value) VALUES (?, ?, ?) " + "ON CONFLICT (origin, key) DO UPDATE SET value = excluded.value"),
        stmtDelete: db.prepare("DELETE FROM kv WHERE origin = ? AND key = ?"),
        stmtKeys: db.prepare("SELECT key FROM kv WHERE origin = ?"),
        stmtClear: db.prepare("DELETE FROM kv WHERE origin = ?"),
        stmtSize: db.prepare("SELECT COUNT(*) AS n FROM kv WHERE origin = ?"),
        refCount: 1
      };
      db = null;
    } catch (error) {
      failure = error;
      if (db !== null) {
        try {
          db.close();
        } catch {}
        db = null;
      }
      handle = null;
    }
    if (handle !== null) {
      const core = StorageCore.forSqlite(handle, registryKey);
      if (registryKey !== null)
        SQLITE_SHARED_HANDLES.set(registryKey, handle);
      return new StorageArea(core);
    }
    return new StorageArea(StorageCore.forMemory(failure));
  }
  get backend() {
    return this.core.backend;
  }
  fallbackReason() {
    return this.core.fallbackReason();
  }
  get(key) {
    StorageArea.assertKey(key);
    return this.core.get(ROOT_ORIGIN, key);
  }
  set(key, value) {
    StorageArea.assertKey(key);
    StorageArea.assertValue(value);
    this.core.set(ROOT_ORIGIN, key, value);
  }
  delete(key) {
    StorageArea.assertKey(key);
    return this.core.delete(ROOT_ORIGIN, key);
  }
  keys(prefix) {
    if (prefix !== undefined)
      StorageArea.assertPrefix(prefix);
    return this.core.keys(ROOT_ORIGIN, prefix);
  }
  clear() {
    this.core.clear(ROOT_ORIGIN);
  }
  size() {
    return this.core.size(ROOT_ORIGIN);
  }
  close() {
    this.core.close();
  }
  namespace(origin) {
    if (typeof origin !== "string") {
      throw new TypeError("StorageArea.namespace: origin must be a string");
    }
    this.core.assertOpen();
    return StorageNamespace.create(this.core, origin);
  }
  static assertKey(key) {
    if (typeof key !== "string")
      throw new TypeError("StorageArea: key must be a string");
  }
  static assertValue(value) {
    if (typeof value !== "string") {
      throw new TypeError("StorageArea: value must be a string (Web Storage model: values are strings only)");
    }
  }
  static assertPrefix(prefix) {
    if (typeof prefix !== "string")
      throw new TypeError("StorageArea: prefix must be a string or undefined");
  }
}

class StorageNamespace {
  core;
  origin;
  constructor(core, origin) {
    this.core = core;
    this.origin = origin;
  }
  static create(core, origin) {
    return new StorageNamespace(core, origin);
  }
  get backend() {
    return this.core.backend;
  }
  get(key) {
    StorageNamespace.assertKey(key);
    return this.core.get(this.origin, key);
  }
  set(key, value) {
    StorageNamespace.assertKey(key);
    StorageNamespace.assertValue(value);
    this.core.set(this.origin, key, value);
  }
  delete(key) {
    StorageNamespace.assertKey(key);
    return this.core.delete(this.origin, key);
  }
  keys(prefix) {
    if (prefix !== undefined)
      StorageNamespace.assertPrefix(prefix);
    return this.core.keys(this.origin, prefix);
  }
  clear() {
    this.core.clear(this.origin);
  }
  size() {
    return this.core.size(this.origin);
  }
  static assertKey(key) {
    if (typeof key !== "string")
      throw new TypeError("StorageNamespace: key must be a string");
  }
  static assertValue(value) {
    if (typeof value !== "string") {
      throw new TypeError("StorageNamespace: value must be a string (Web Storage model: values are strings only)");
    }
  }
  static assertPrefix(prefix) {
    if (typeof prefix !== "string")
      throw new TypeError("StorageNamespace: prefix must be a string or undefined");
  }
}
// src/script/lexer.ts
var KEYWORDS = new Set([
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "debugger",
  "default",
  "delete",
  "do",
  "else",
  "enum",
  "export",
  "extends",
  "false",
  "finally",
  "for",
  "function",
  "if",
  "import",
  "in",
  "instanceof",
  "new",
  "null",
  "return",
  "super",
  "switch",
  "this",
  "throw",
  "true",
  "try",
  "typeof",
  "var",
  "void",
  "while",
  "with",
  "yield"
]);
var PUNCTUATORS = [
  ">>>=",
  "...",
  "===",
  "!==",
  "**=",
  "<<=",
  ">>=",
  ">>>",
  "&&=",
  "||=",
  "??=",
  "&&",
  "||",
  "??",
  "?.",
  "++",
  "--",
  "+=",
  "-=",
  "*=",
  "/=",
  "%=",
  "&=",
  "|=",
  "^=",
  "<=",
  ">=",
  "==",
  "!=",
  "<<",
  ">>",
  "=>",
  "**",
  "{",
  "}",
  "(",
  ")",
  "[",
  "]",
  ";",
  ",",
  "<",
  ">",
  "+",
  "-",
  "*",
  "/",
  "%",
  "&",
  "|",
  "^",
  "!",
  "~",
  "?",
  ":",
  "=",
  "."
];
function isLineTerminator(cp) {
  return cp === 10 || cp === 13 || cp === 8232 || cp === 8233;
}
function isWhitespaceChar(cp) {
  return cp === 32 || cp === 9 || cp === 11 || cp === 12 || cp === 160 || cp === 65279 || cp >= 5760 && cp <= 5791 || cp >= 8192 && cp <= 8202 || cp === 8239 || cp === 8287 || cp === 12288;
}
function isIdStart(cp) {
  if (cp >= 65 && cp <= 90 || cp >= 97 && cp <= 122 || cp === 95 || cp === 36)
    return true;
  if (cp < 128)
    return false;
  if (cp === 6158)
    return false;
  return true;
}
function isIdContinue(cp) {
  if (isIdStart(cp))
    return true;
  if (cp >= 48 && cp <= 57)
    return true;
  if (cp === 8204 || cp === 8205)
    return true;
  if (cp >= 768 && cp <= 879)
    return true;
  if (cp >= 1155 && cp <= 1161)
    return true;
  if (cp >= 1425 && cp <= 1479)
    return true;
  if (cp >= 1552 && cp <= 1562)
    return true;
  if (cp >= 1611 && cp <= 1631)
    return true;
  if (cp >= 1750 && cp <= 1756)
    return true;
  if (cp >= 2304 && cp <= 2307)
    return true;
  if (cp >= 2362 && cp <= 2383)
    return true;
  if (cp >= 2406 && cp <= 2415)
    return true;
  if (cp >= 3633 && cp <= 3642)
    return true;
  if (cp >= 3655 && cp <= 3662)
    return true;
  if (cp >= 6832 && cp <= 6911)
    return true;
  if (cp >= 7616 && cp <= 7679)
    return true;
  if (cp >= 8400 && cp <= 8432)
    return true;
  if (cp >= 65056 && cp <= 65071)
    return true;
  return false;
}

class LexSyntaxError extends Error {
  line;
  col;
  constructor(message, line, col) {
    super(`SyntaxError: ${message} (line ${line}, column ${col})`);
    this.line = line;
    this.col = col;
    this.name = "SyntaxError";
  }
}

class Lexer {
  src;
  pos = 0;
  line = 1;
  col = 1;
  sawLineBreak = false;
  tplStack = [];
  constructor(source) {
    this.src = source;
  }
  tokenize() {
    const tokens = [];
    if (this.src.charCodeAt(0) === 35 && this.src.charCodeAt(1) === 33) {
      while (this.pos < this.src.length && !isLineTerminator(this.src.charCodeAt(this.pos)))
        this.advance();
    }
    for (;; ) {
      const tok2 = this.next();
      tokens.push(tok2);
      if (tok2.kind === "eof")
        break;
    }
    return tokens;
  }
  advance() {
    const cp = this.src.charCodeAt(this.pos);
    this.pos++;
    if (cp === 13) {
      if (this.pos < this.src.length && this.src.charCodeAt(this.pos) === 10)
        this.pos++;
      this.line++;
      this.col = 1;
      this.sawLineBreak = true;
    } else if (cp === 10 || cp === 8232 || cp === 8233) {
      this.line++;
      this.col = 1;
      this.sawLineBreak = true;
    } else {
      this.col++;
    }
  }
  peek() {
    return this.pos < this.src.length ? this.src.charCodeAt(this.pos) : -1;
  }
  peekAt(offset) {
    const i = this.pos + offset;
    return i < this.src.length ? this.src.charCodeAt(i) : -1;
  }
  skipTrivia() {
    for (;; ) {
      const cp = this.peek();
      if (isWhitespaceChar(cp)) {
        this.advance();
      } else if (isLineTerminator(cp)) {
        this.advance();
      } else if (cp === 47) {
        const next = this.peekAt(1);
        if (next === 47) {
          while (this.pos < this.src.length && !isLineTerminator(this.src.charCodeAt(this.pos)))
            this.advance();
        } else if (next === 42) {
          this.advance();
          this.advance();
          let closed = false;
          while (this.pos < this.src.length) {
            const c = this.src.charCodeAt(this.pos);
            if (c === 42 && this.peekAt(1) === 47) {
              this.advance();
              this.advance();
              closed = true;
              break;
            }
            this.advance();
          }
          if (!closed)
            throw new LexSyntaxError("unterminated multi-line comment", this.line, this.col);
        } else {
          return;
        }
      } else {
        return;
      }
    }
  }
  next() {
    this.skipTrivia();
    const line = this.line;
    const col = this.col;
    const nl = this.sawLineBreak;
    this.sawLineBreak = false;
    if (this.pos >= this.src.length) {
      return { kind: "eof", text: "", line, col, nl };
    }
    const cp = this.peek();
    if (cp === 96) {
      return this.lexTemplateChunk(line, col, nl);
    }
    if (cp === 125 && this.tplStack.length > 0 && this.tplStack[this.tplStack.length - 1] === 0) {
      return this.lexTemplateChunk(line, col, nl);
    }
    if (cp === 92 || isIdStart(cp)) {
      let text = "";
      for (;; ) {
        const c = this.peek();
        if (c === 92) {
          this.advance();
          if (this.peek() === 117) {
            const esc = this.readUnicodeEscape();
            text += String.fromCodePoint(esc);
          } else {
            throw new LexSyntaxError("invalid identifier escape", this.line, this.col);
          }
        } else if (c >= 0 && isIdContinue(c)) {
          text += this.src[this.pos];
          this.advance();
        } else {
          break;
        }
      }
      if (text.length === 0)
        throw new LexSyntaxError("invalid identifier", line, col);
      if (KEYWORDS.has(text)) {
        return { kind: "keyword", text, line, col, nl };
      }
      return { kind: "ident", text, line, col, nl };
    }
    if (cp >= 48 && cp <= 57 || cp === 46 && this.peekAt(1) >= 48 && this.peekAt(1) <= 57) {
      return this.lexNumber(line, col, nl);
    }
    if (cp === 34 || cp === 39) {
      return this.lexString(line, col, nl);
    }
    for (const p of PUNCTUATORS) {
      if (this.src.startsWith(p, this.pos)) {
        if (p === "?." && this.peekAt(2) >= 48 && this.peekAt(2) <= 57)
          continue;
        for (let i = 0;i < p.length; i++)
          this.advance();
        if (p === "{" && this.tplStack.length > 0)
          this.tplStack[this.tplStack.length - 1]++;
        if (p === "}" && this.tplStack.length > 0)
          this.tplStack[this.tplStack.length - 1]--;
        return { kind: "punct", text: p, line, col, nl };
      }
    }
    throw new LexSyntaxError(`unexpected character '${this.src[this.pos]}'`, line, col);
  }
  readUnicodeEscape() {
    this.advance();
    if (this.peek() === 123) {
      this.advance();
      let hex2 = "";
      while (this.peek() !== 125 && this.pos < this.src.length) {
        hex2 += this.src[this.pos];
        this.advance();
      }
      if (this.peek() !== 125)
        throw new LexSyntaxError("unterminated \\u{...}", this.line, this.col);
      this.advance();
      if (hex2.length === 0)
        throw new LexSyntaxError("empty \\u{...}", this.line, this.col);
      if (!/^[0-9a-fA-F]+$/.test(hex2))
        throw new LexSyntaxError(`invalid code point \\u{${hex2}}`, this.line, this.col);
      const v = parseInt(hex2, 16);
      if (v > 1114111)
        throw new LexSyntaxError(`code point out of range \\u{${hex2}}`, this.line, this.col);
      return v;
    }
    let hex = "";
    for (let i = 0;i < 4; i++) {
      if (this.pos >= this.src.length)
        throw new LexSyntaxError("unterminated \\uXXXX", this.line, this.col);
      hex += this.src[this.pos];
      this.advance();
    }
    if (!/^[0-9a-fA-F]{4}$/.test(hex))
      throw new LexSyntaxError(`invalid \\u escape ${hex}`, this.line, this.col);
    return parseInt(hex, 16);
  }
  lexTemplateChunk(line, col, nl) {
    let opening = true;
    if (this.peek() === 125) {
      this.advance();
      opening = false;
    } else {
      this.tplStack.push(0);
      this.advance();
    }
    let cooked = "";
    for (;; ) {
      if (this.pos >= this.src.length)
        throw new LexSyntaxError("unterminated template literal", line, col);
      const c = this.peek();
      if (c === 96) {
        this.advance();
        this.tplStack.pop();
        const type = opening ? "whole" : "tail";
        return { kind: "template", text: cooked, tpl: { type, cooked }, line, col, nl };
      }
      if (c === 36 && this.peekAt(1) === 123) {
        this.advance();
        this.advance();
        const type = opening ? "head" : "middle";
        return { kind: "template", text: cooked, tpl: { type, cooked }, line, col, nl };
      }
      if (c === 92) {
        cooked += this.readEscapeSequence();
        continue;
      }
      if (c === 13) {
        this.advance();
        if (this.peek() === 10)
          this.advance();
        cooked += `
`;
        continue;
      }
      if (isLineTerminator(c)) {
        this.advance();
        cooked += `
`;
        continue;
      }
      cooked += this.src[this.pos];
      this.advance();
    }
  }
  readEscapeSequence() {
    this.advance();
    const c = this.peek();
    switch (c) {
      case 110:
        this.advance();
        return `
`;
      case 114:
        this.advance();
        return "\r";
      case 116:
        this.advance();
        return "\t";
      case 98:
        this.advance();
        return "\b";
      case 102:
        this.advance();
        return "\f";
      case 118:
        this.advance();
        return "\v";
      case 48: {
        const n = this.peekAt(1);
        if (n >= 48 && n <= 57) {
          throw new LexSyntaxError("octal escape sequences are not supported", this.line, this.col);
        }
        this.advance();
        return "\x00";
      }
      case 120: {
        this.advance();
        let hex = "";
        for (let i = 0;i < 2; i++) {
          if (this.pos >= this.src.length)
            throw new LexSyntaxError("unterminated \\x escape", this.line, this.col);
          hex += this.src[this.pos];
          this.advance();
        }
        if (!/^[0-9a-fA-F]{2}$/.test(hex))
          throw new LexSyntaxError("invalid \\x escape", this.line, this.col);
        return String.fromCharCode(parseInt(hex, 16));
      }
      case 117: {
        return String.fromCodePoint(this.readUnicodeEscape());
      }
      case 13: {
        this.advance();
        if (this.peek() === 10)
          this.advance();
        return "";
      }
      case 10:
      case 8232:
      case 8233: {
        this.advance();
        return "";
      }
      case 39:
        this.advance();
        return "'";
      case 34:
        this.advance();
        return '"';
      case 96:
        this.advance();
        return "`";
      case 92:
        this.advance();
        return "\\";
      default: {
        if (c < 0)
          throw new LexSyntaxError("unterminated escape sequence", this.line, this.col);
        const ch = this.src[this.pos];
        this.advance();
        return ch;
      }
    }
  }
  lexString(line, col, nl) {
    const quote = this.src[this.pos];
    this.advance();
    let value = "";
    for (;; ) {
      if (this.pos >= this.src.length)
        throw new LexSyntaxError("unterminated string literal", line, col);
      const c = this.peek();
      if (c === quote.charCodeAt(0)) {
        this.advance();
        return { kind: "string", text: value, line, col, nl };
      }
      if (isLineTerminator(c))
        throw new LexSyntaxError("unterminated string literal (line break)", line, col);
      if (c === 92) {
        value += this.readEscapeSequence();
        continue;
      }
      value += this.src[this.pos];
      this.advance();
    }
  }
  readDigits(pred) {
    let digits = "";
    let lastWasDigit = false;
    for (;; ) {
      const c = this.peek();
      if (c === 95) {
        if (!lastWasDigit)
          break;
        this.advance();
        lastWasDigit = false;
        continue;
      }
      if (c >= 0 && pred(c)) {
        digits += this.src[this.pos];
        this.advance();
        lastWasDigit = true;
      } else {
        break;
      }
    }
    if (digits.length > 0 && this.peek() === 95)
      throw new LexSyntaxError("trailing numeric separator", this.line, this.col);
    return digits;
  }
  lexNumber(line, col, nl) {
    const isDec = (c) => c >= 48 && c <= 57;
    const isHex = (c) => isDec(c) || c >= 65 && c <= 70 || c >= 97 && c <= 102;
    const isBin = (c) => c === 48 || c === 49;
    const isOct = (c) => c >= 48 && c <= 55;
    if (this.peek() === 48) {
      const n2 = this.peekAt(1);
      if (n2 === 120 || n2 === 88 || n2 === 111 || n2 === 79 || n2 === 98 || n2 === 66) {
        const kind = n2 === 120 || n2 === 88 ? "hex" : n2 === 111 || n2 === 79 ? "oct" : "bin";
        this.advance();
        this.advance();
        const digits = this.readDigits(kind === "hex" ? isHex : kind === "oct" ? isOct : isBin);
        if (digits.length === 0)
          throw new LexSyntaxError(`invalid ${kind === "hex" ? "hexadecimal" : kind === "oct" ? "octal" : "binary"} literal`, line, col);
        const radixText = "0" + (kind === "hex" ? "x" : kind === "oct" ? "o" : "b") + digits;
        if (this.peek() === 110 || this.peek() === 78) {
          this.advance();
          const big = BigInt(radixText);
          return { kind: "bigint", text: radixText + "n", value: big, line, col, nl };
        }
        return { kind: "numeric", text: radixText, value: Number(BigInt(radixText)), line, col, nl };
      }
      let savePos = this.pos;
      let sawDigit = false;
      let allOctal = true;
      this.advance();
      while (this.peek() >= 48 && this.peek() <= 57) {
        sawDigit = true;
        if (this.peek() >= 56)
          allOctal = false;
        this.advance();
      }
      const nextCp = this.peek();
      const isContinued = nextCp === 46 || nextCp === 101 || nextCp === 69 || nextCp === 110 || nextCp === 78 || nextCp === 95;
      if (sawDigit && allOctal && !isContinued) {
        const digits = this.src.slice(savePos + 1, this.pos);
        const value2 = parseInt(digits, 8);
        return { kind: "numeric", text: "0" + digits, value: value2, legacyOctal: true, line, col, nl };
      }
      this.pos = savePos;
    }
    let intPart = this.readDigits(isDec);
    let fracPart = "";
    let expPart = "";
    if (this.peek() === 46) {
      this.advance();
      fracPart = this.readDigits(isDec);
      if (fracPart.length === 0 && intPart.length === 0) {
        throw new LexSyntaxError("invalid numeric literal", line, col);
      }
    }
    if (this.peek() === 101 || this.peek() === 69) {
      const save = this.pos;
      this.advance();
      let sign = "";
      if (this.peek() === 43 || this.peek() === 45) {
        sign = this.src[this.pos];
        this.advance();
      }
      const digits = this.readDigits(isDec);
      if (digits.length === 0) {
        this.pos = save;
      } else {
        expPart = "e" + sign + digits;
      }
    }
    if (intPart.length === 0 && fracPart.length === 0) {
      throw new LexSyntaxError("invalid numeric literal", line, col);
    }
    if ((this.peek() === 110 || this.peek() === 78) && fracPart.length === 0 && expPart.length === 0) {
      this.advance();
      const big = BigInt(intPart.replace(/_/g, ""));
      return { kind: "bigint", text: intPart + "n", value: big, line, col, nl };
    }
    const text = intPart + (fracPart.length > 0 ? "." + fracPart : "") + expPart;
    const clean = text.replace(/_/g, "");
    const value = parseFloat(clean);
    return { kind: "numeric", text, value, line, col, nl };
  }
}
function tokenize(source) {
  return new Lexer(source).tokenize();
}

// src/script/parser.ts
class ParseSyntaxError extends Error {
  line;
  col;
  constructor(message, line, col) {
    super(`SyntaxError: ${message} (line ${line}, column ${col})`);
    this.line = line;
    this.col = col;
    this.name = "SyntaxError";
  }
}
var STRICT_RESERVED = new Set([
  "implements",
  "interface",
  "package",
  "private",
  "protected",
  "public"
]);
var ASSIGN_OPS = new Set([
  "=",
  "+=",
  "-=",
  "*=",
  "/=",
  "%=",
  "**=",
  "<<=",
  ">>=",
  ">>>=",
  "&=",
  "^=",
  "|=",
  "&&=",
  "||=",
  "??="
]);
var BIN_PREC = {
  "??": 1,
  "||": 2,
  "&&": 3,
  "|": 4,
  "^": 5,
  "&": 6,
  "==": 7,
  "!=": 7,
  "===": 7,
  "!==": 7,
  "<": 8,
  ">": 8,
  "<=": 8,
  ">=": 8,
  instanceof: 8,
  in: 8,
  "<<": 9,
  ">>": 9,
  ">>>": 9,
  "+": 10,
  "-": 10,
  "*": 11,
  "/": 11,
  "%": 11,
  "**": 12
};
function parse(source) {
  return new Parser(tokenize(source)).parseProgram();
}
function tokenText(t) {
  if (t.kind === "eof")
    return "end of input";
  return t.text;
}
function reinterpretAsPattern(expr) {
  switch (expr.t) {
    case "Ident":
      return { t: "IdentPat", name: expr.name };
    case "ArrayLit": {
      const elems = [];
      for (const el of expr.elems) {
        if (el === null) {
          elems.push(null);
        } else if (el.t === "Spread") {
          const inner = reinterpretAsPattern(el.arg);
          if (inner === null)
            return null;
          elems.push({ t: "RestPat", target: inner });
        } else if (el.t === "Assign" && el.op === "=") {
          const inner = reinterpretAsPattern(el.left);
          if (inner === null)
            return null;
          elems.push({ t: "DefaultPat", target: inner, init: el.right });
        } else {
          const inner = reinterpretAsPattern(el);
          if (inner === null)
            return null;
          elems.push(inner);
        }
      }
      return { t: "ArrayPat", elems };
    }
    case "ObjLit": {
      const props = [];
      let restSeen = false;
      for (const p of expr.props) {
        if (restSeen)
          return null;
        if (p.t === "spread") {
          const inner = reinterpretAsPattern(p.arg);
          if (inner === null)
            return null;
          props.push({ key: null, computed: false, value: inner, rest: true });
          restSeen = true;
          continue;
        }
        if (p.t === "shorthand") {
          if (p.value === null)
            return null;
          if (p.value.t === "Assign" && p.value.op === "=") {
            const target = { t: "IdentPat", name: p.key.name };
            props.push({ key: p.key, computed: false, value: { t: "DefaultPat", target, init: p.value.right } });
          } else {
            props.push({ key: p.key, computed: false, value: { t: "IdentPat", name: p.key.name } });
          }
          continue;
        }
        if (p.t === "kv") {
          const inner = reinterpretAsPattern(p.value);
          if (inner === null)
            return null;
          props.push({ key: p.key, computed: p.computed, value: inner });
          continue;
        }
        return null;
      }
      return { t: "ObjectPat", props };
    }
    default:
      return null;
  }
}

class Parser {
  toks;
  pos = 0;
  allowIn = true;
  constructor(tokens) {
    this.toks = tokens;
  }
  peek(offset = 0) {
    const i = Math.min(this.pos + offset, this.toks.length - 1);
    return this.toks[i];
  }
  get cur() {
    return this.toks[this.pos];
  }
  next() {
    const t = this.toks[this.pos];
    if (t.kind !== "eof")
      this.pos++;
    return t;
  }
  atPunct(text, offset = 0) {
    const t = this.peek(offset);
    return t.kind === "punct" && t.text === text;
  }
  atKeyword(text, offset = 0) {
    const t = this.peek(offset);
    return t.kind === "keyword" && t.text === text;
  }
  atOf() {
    const t = this.cur;
    return t.kind === "ident" && t.text === "of";
  }
  eatPunct(text) {
    if (this.atPunct(text)) {
      this.next();
      return true;
    }
    return false;
  }
  eatKeyword(text) {
    if (this.atKeyword(text)) {
      this.next();
      return true;
    }
    return false;
  }
  expectPunct(text) {
    if (!this.atPunct(text)) {
      const t = this.cur;
      throw new ParseSyntaxError(`expected '${text}' but found '${tokenText(t)}'`, t.line, t.col);
    }
    return this.next();
  }
  expectKeyword(text) {
    if (!this.atKeyword(text)) {
      const t = this.cur;
      throw new ParseSyntaxError(`expected '${text}' but found '${tokenText(t)}'`, t.line, t.col);
    }
    return this.next();
  }
  expectIdent() {
    const t = this.cur;
    if (t.kind !== "ident") {
      throw new ParseSyntaxError(`expected identifier but found '${tokenText(t)}'`, t.line, t.col);
    }
    this.next();
    return t.text;
  }
  atIdentName(offset = 0) {
    const t = this.peek(offset);
    if (t.kind === "ident")
      return true;
    if (t.kind === "keyword") {
      return ["let", "yield", "await", "static", "of", "get", "set", "async", "target"].includes(t.text);
    }
    return false;
  }
  identName() {
    const t = this.cur;
    if (t.kind === "ident") {
      this.next();
      return t.text;
    }
    if (t.kind === "keyword" && ["let", "yield", "await", "static", "of", "get", "set", "async", "target"].includes(t.text)) {
      this.next();
      return t.text;
    }
    throw new ParseSyntaxError(`expected identifier but found '${tokenText(t)}'`, t.line, t.col);
  }
  parseProgram() {
    const body = [];
    let strict = false;
    for (;; ) {
      if (this.cur.kind !== "string")
        break;
      const after = this.peek(1);
      const isDirectiveEnd = after.kind === "punct" && after.text === ";" || after.kind === "punct" && after.text === "}" || after.kind === "eof" || after.nl;
      if (!isDirectiveEnd)
        break;
      const tok2 = this.next();
      if (tok2.text === "use strict")
        strict = true;
      this.eatPunct(";");
      body.push({ t: "ExprStmt", expr: { t: "Str", value: tok2.text }, line: tok2.line });
    }
    while (this.cur.kind !== "eof") {
      body.push(this.parseStatement(true));
    }
    return { t: "Program", body, strict };
  }
  parseStatement(topLevel) {
    const tok2 = this.cur;
    if (tok2.kind === "punct") {
      switch (tok2.text) {
        case "{":
          return this.parseBlock();
        case ";":
          this.next();
          return { t: "Empty" };
        case "(":
          return this.expressionStatement();
        default:
          break;
      }
    }
    if (tok2.kind === "keyword") {
      switch (tok2.text) {
        case "var":
          return this.parseVarDecl("var");
        case "const":
          return this.parseVarDecl("const");
        case "if":
          return this.parseIf();
        case "for":
          return this.parseFor();
        case "while":
          return this.parseWhile();
        case "do":
          return this.parseDoWhile();
        case "switch":
          return this.parseSwitch();
        case "return":
          return this.parseReturn(topLevel);
        case "throw":
          return this.parseThrow();
        case "try":
          return this.parseTry();
        case "function":
          return this.parseFunctionDecl();
        case "class":
          return this.parseClassDecl();
        case "debugger":
          this.next();
          this.consumeStatementEnd();
          return { t: "Debugger" };
        case "break": {
          this.next();
          let label = null;
          if (this.cur.kind === "ident" && !this.cur.nl)
            label = this.identName();
          this.consumeStatementEnd();
          return { t: "Break", label, line: tok2.line };
        }
        case "continue": {
          this.next();
          let label = null;
          if (this.cur.kind === "ident" && !this.cur.nl)
            label = this.identName();
          this.consumeStatementEnd();
          return { t: "Continue", label, line: tok2.line };
        }
        case "with":
          throw new ParseSyntaxError("'with' statement is not supported by BScript", tok2.line, tok2.col);
        case "export":
        case "import":
          throw new ParseSyntaxError("module syntax (import/export) is not supported by BScript", tok2.line, tok2.col);
        default:
          break;
      }
    }
    if (tok2.kind === "ident") {
      if (tok2.text === "let" && this.looksLikeLetDecl(1)) {
        return this.parseVarDecl("let");
      }
      if (this.peek(1).kind === "punct" && this.peek(1).text === ":" && !this.peek(1).nl) {
        const label = this.identName();
        this.next();
        const body = this.parseStatement(false);
        return { t: "Labeled", label, body, line: tok2.line };
      }
    }
    return this.expressionStatement();
  }
  looksLikeLetDecl(offset) {
    const t = this.peek(offset);
    if (t.nl)
      return false;
    if (t.kind === "punct" && (t.text === "[" || t.text === "{"))
      return true;
    return t.kind === "ident";
  }
  consumeStatementEnd() {
    if (this.eatPunct(";"))
      return;
    const t = this.cur;
    if (t.kind === "eof" || t.nl || t.kind === "punct" && t.text === "}")
      return;
    throw new ParseSyntaxError(`expected ';' but found '${tokenText(t)}'`, t.line, t.col);
  }
  expressionStatement() {
    const tok2 = this.cur;
    const expr = this.parseExpression();
    this.consumeStatementEnd();
    return { t: "ExprStmt", expr, line: tok2.line };
  }
  parseBlock() {
    const open = this.expectPunct("{");
    const body = [];
    while (!this.atPunct("}")) {
      if (this.cur.kind === "eof") {
        throw new ParseSyntaxError("expected '}' but found end of input", this.cur.line, this.cur.col);
      }
      body.push(this.parseStatement(false));
    }
    this.next();
    return { t: "Block", body, line: open.line };
  }
  parseVarDecl(kind) {
    const kw = this.next();
    const decls = [];
    for (;; ) {
      const id = this.parseBindingTarget(kw.line, kw.col);
      let init = null;
      if (this.eatPunct("=")) {
        init = this.parseAssignment();
      } else if (kind === "const") {
        throw new ParseSyntaxError(`${kind} declaration '${patternName(id)}' requires an initializer`, kw.line, kw.col);
      }
      decls.push({ id, init });
      if (!this.eatPunct(","))
        break;
    }
    this.consumeStatementEnd();
    return { t: "VarDecl", kind, decls, line: kw.line };
  }
  parseIf() {
    const kw = this.next();
    this.expectPunct("(");
    const test = this.parseExpression();
    this.expectPunct(")");
    const cons = this.parseStatement(false);
    let alt = null;
    if (this.eatKeyword("else")) {
      alt = this.parseStatement(false);
    }
    return { t: "If", test, cons, alt, line: kw.line };
  }
  parseWhile() {
    const kw = this.next();
    this.expectPunct("(");
    const test = this.parseExpression();
    this.expectPunct(")");
    const body = this.parseStatement(false);
    return { t: "While", test, body, line: kw.line };
  }
  parseDoWhile() {
    const kw = this.next();
    const body = this.parseStatement(false);
    this.expectKeyword("while");
    this.expectPunct("(");
    const test = this.parseExpression();
    this.expectPunct(")");
    this.eatPunct(";");
    return { t: "DoWhile", body, test, line: kw.line };
  }
  parseFor() {
    const kw = this.next();
    this.expectPunct("(");
    let init = null;
    let declKind = null;
    let declFirstId = null;
    let extraDecls = null;
    const isDeclHead = this.atKeyword("var") || this.atKeyword("const") || this.cur.kind === "ident" && this.cur.text === "let" && this.looksLikeLetDecl(1);
    if (this.atPunct(";")) {
      init = null;
    } else if (isDeclHead) {
      declKind = this.next().text;
      declFirstId = this.parseBindingTarget(kw.line, kw.col);
    } else {
      const saved = this.allowIn;
      this.allowIn = false;
      try {
        init = this.parseExpression();
      } finally {
        this.allowIn = saved;
      }
    }
    if (this.atOf()) {
      this.next();
      const right = this.parseAssignment();
      this.expectPunct(")");
      const target = declFirstId !== null ? declFirstId : this.toSimpleTarget(init, kw);
      const body2 = this.parseStatement(false);
      return { t: "ForOf", declKind, target, right, body: body2, line: kw.line };
    }
    if (this.atKeyword("in")) {
      this.next();
      const right = this.parseExpression();
      this.expectPunct(")");
      const target = declFirstId !== null ? declFirstId : this.toSimpleTarget(init, kw);
      const body2 = this.parseStatement(false);
      return { t: "ForIn", declKind, target, right, body: body2, line: kw.line };
    }
    if (declFirstId !== null) {
      let declInit = null;
      if (this.eatPunct("=")) {
        declInit = this.parseAssignment();
      } else if (declKind !== "var") {
        throw new ParseSyntaxError(`${declKind} declaration in for-loop requires an initializer`, kw.line, kw.col);
      }
      if (this.atPunct(",")) {
        extraDecls = [];
        while (this.eatPunct(",")) {
          const id = this.parseBindingTarget(kw.line, kw.col);
          let dInit = null;
          if (this.eatPunct("="))
            dInit = this.parseAssignment();
          else if (declKind !== "var") {
            throw new ParseSyntaxError(`${declKind} declaration in for-loop requires an initializer`, kw.line, kw.col);
          }
          extraDecls.push({ id, init: dInit });
        }
      }
      init = {
        t: "VarDecl",
        kind: declKind,
        decls: [{ id: declFirstId, init: declInit }, ...extraDecls ?? []],
        line: kw.line
      };
    }
    this.expectPunct(";");
    const test = this.atPunct(";") ? null : this.parseExpression();
    this.expectPunct(";");
    const update = this.atPunct(")") ? null : this.parseExpression();
    this.expectPunct(")");
    const body = this.parseStatement(false);
    return { t: "For", init, test, update, body, line: kw.line };
  }
  toSimpleTarget(init, kw) {
    if (init === null) {
      throw new ParseSyntaxError("missing loop binding", kw.line, kw.col);
    }
    if (init.t === "Ident" || init.t === "Member")
      return init;
    if (init.t === "Assign" && init.op === "=") {
      throw new ParseSyntaxError("for-in/of loop variable cannot have an initializer", kw.line, kw.col);
    }
    const pat = reinterpretAsPattern(init);
    if (pat === null) {
      throw new ParseSyntaxError("invalid for-in/of loop target", kw.line, kw.col);
    }
    return pat;
  }
  parseSwitch() {
    const kw = this.next();
    this.expectPunct("(");
    const disc = this.parseExpression();
    this.expectPunct(")");
    this.expectPunct("{");
    const cases = [];
    while (!this.atPunct("}")) {
      let test = null;
      if (this.eatKeyword("case")) {
        test = this.parseExpression();
      } else if (this.eatKeyword("default")) {
        test = null;
      } else {
        const t = this.cur;
        throw new ParseSyntaxError(`expected 'case' or 'default' but found '${tokenText(t)}'`, t.line, t.col);
      }
      this.expectPunct(":");
      const body = [];
      while (!this.atPunct("}") && !this.atKeyword("case") && !this.atKeyword("default")) {
        body.push(this.parseStatement(false));
      }
      cases.push({ test, body });
    }
    this.next();
    return { t: "Switch", disc, cases, line: kw.line };
  }
  parseReturn(topLevel) {
    const kw = this.next();
    if (topLevel) {
      throw new ParseSyntaxError("'return' outside of function", kw.line, kw.col);
    }
    let arg = null;
    if (!this.cur.nl && this.cur.kind !== "eof" && !this.atPunct("}") && !this.atPunct(";")) {
      arg = this.parseExpression();
    }
    this.consumeStatementEnd();
    return { t: "Return", arg, line: kw.line };
  }
  parseThrow() {
    const kw = this.next();
    if (this.cur.nl || this.cur.kind === "eof" || this.atPunct(";") || this.atPunct("}")) {
      throw new ParseSyntaxError("throw requires an expression on the same line (restricted production)", kw.line, kw.col);
    }
    const arg = this.parseExpression();
    this.consumeStatementEnd();
    return { t: "Throw", arg, line: kw.line };
  }
  parseTry() {
    const kw = this.next();
    const block = this.parseBlock();
    let handler = null;
    if (this.eatKeyword("catch")) {
      let param = null;
      if (this.eatPunct("(")) {
        param = this.parseBindingTarget(kw.line, kw.col);
        this.expectPunct(")");
      }
      const body = this.parseBlock();
      handler = { param, body };
    }
    let finalizer = null;
    if (this.eatKeyword("finally")) {
      finalizer = this.parseBlock();
    }
    if (handler === null && finalizer === null) {
      throw new ParseSyntaxError("try statement requires catch or finally", kw.line, kw.col);
    }
    return { t: "Try", block, handler, finalizer, line: kw.line };
  }
  parseFunctionDecl() {
    const kw = this.next();
    if (this.eatPunct("*")) {
      throw new ParseSyntaxError("generator functions are not supported by BScript", kw.line, kw.col);
    }
    const name = this.expectIdent();
    const fn = this.parseFunctionRest(name, kw.line, kw.col);
    return { t: "FuncDecl", name, fn, line: kw.line };
  }
  parseFunctionRest(name, line, col) {
    this.expectPunct("(");
    const params = this.parseParams(line, col);
    let strict = false;
    this.expectPunct("{");
    const stmts = [];
    while (this.cur.kind !== "eof" && !this.atPunct("}")) {
      if (stmts.length === 0 && this.cur.kind === "string") {
        const after = this.peek(1);
        if (after.kind === "punct" && (after.text === ";" || after.text === "}") || after.nl || after.kind === "eof") {
          const tok2 = this.next();
          if (tok2.text === "use strict")
            strict = true;
          this.eatPunct(";");
          continue;
        }
      }
      stmts.push(this.parseStatement(false));
    }
    this.expectPunct("}");
    if (strict) {
      const seen = new Set;
      let hasNonSimple = false;
      for (const p of params) {
        if (p.init !== null || p.rest || p.target.t !== "IdentPat")
          hasNonSimple = true;
        if (p.target.t !== "IdentPat" || hasNonSimple)
          continue;
        if (seen.has(p.target.name)) {
          throw new ParseSyntaxError(`duplicate parameter name '${p.target.name}' not allowed in strict mode`, line, col);
        }
        seen.add(p.target.name);
      }
    }
    return { params, body: { t: "Block", body: stmts, line }, exprBody: false, strict, arrow: false, name };
  }
  parseParams(line, col) {
    const params = [];
    while (!this.atPunct(")")) {
      if (this.atPunct("...")) {
        this.next();
        const target2 = this.parseBindingTarget(line, col);
        params.push({ target: target2, init: null, rest: true });
        break;
      }
      const target = this.parseBindingTarget(line, col);
      let init = null;
      if (this.eatPunct("=")) {
        init = this.parseAssignment();
      }
      params.push({ target, init, rest: false });
      if (!this.eatPunct(","))
        break;
    }
    this.expectPunct(")");
    return params;
  }
  parseMethodBody(params, line) {
    this.expectPunct("{");
    const stmts = [];
    while (this.cur.kind !== "eof" && !this.atPunct("}")) {
      if (stmts.length === 0 && this.cur.kind === "string") {
        const after = this.peek(1);
        if (after.kind === "punct" && (after.text === ";" || after.text === "}") || after.nl || after.kind === "eof") {
          const tok2 = this.next();
          this.eatPunct(";");
          continue;
        }
      }
      stmts.push(this.parseStatement(false));
    }
    this.expectPunct("}");
    return { t: "Block", body: stmts, line };
  }
  parseClassDecl() {
    const kw = this.next();
    const cls = this.parseClassRest(kw, true);
    if (cls.name === null) {
      throw new ParseSyntaxError("class declaration requires a name", kw.line, kw.col);
    }
    return { t: "ClassDecl", name: cls.name, cls };
  }
  parseClassRest(kw, isDecl) {
    let name = null;
    if (this.atIdentName()) {
      name = this.identName();
    } else if (isDecl) {
      throw new ParseSyntaxError("class declaration requires a name", kw.line, kw.col);
    }
    let superClass = null;
    if (this.eatKeyword("extends")) {
      superClass = this.parseLeftHandSide();
    }
    this.expectPunct("{");
    const body = [];
    while (!this.atPunct("}")) {
      this.eatPunct(";");
      if (this.atPunct("}"))
        break;
      let isStatic = false;
      if (this.atIdentName() && this.cur.text === "static" && !(this.peek(1).kind === "punct" && (this.peek(1).text === "(" || this.peek(1).text === "="))) {
        this.next();
        isStatic = true;
      }
      let kind = "method";
      if (this.atIdentName() && (this.cur.text === "get" || this.cur.text === "set")) {
        const after = this.peek(1);
        const followsPropertyName = after.kind === "ident" || after.kind === "string" || after.kind === "numeric" || after.kind === "punct" && after.text === "[" || after.kind === "keyword";
        if (followsPropertyName) {
          kind = this.next().text;
        }
      }
      if (this.atPunct("*")) {
        throw new ParseSyntaxError("generator methods are not supported by BScript", this.cur.line, this.cur.col);
      }
      const { key, computed } = this.parsePropertyKey();
      const isCtor = !computed && key.t === "ident" && key.name === "constructor" && !isStatic && kind === "method";
      if (!computed && key.t === "ident" && key.name === "constructor" && kind !== "method") {
        throw new ParseSyntaxError("class constructor cannot be an accessor", kw.line, kw.col);
      }
      if (this.atPunct("=")) {
        throw new ParseSyntaxError("class fields are not supported by BScript", this.cur.line, this.cur.col);
      }
      const params = this.parseParamsWithParens(kw);
      const bodyBlock = this.parseMethodBody(params, kw.line);
      const fn = { params, body: bodyBlock, exprBody: false, strict: true, arrow: false, name: null };
      body.push({ key, computed, kind: isCtor ? "ctor" : kind, isStatic, fn });
    }
    this.next();
    return { t: "Class", name, superClass, body };
  }
  parseParamsWithParens(_kw) {
    this.expectPunct("(");
    return this.parseParams(_kw.line, _kw.col);
  }
  parsePropertyKey() {
    if (this.eatPunct("[")) {
      const expr = this.parseAssignment();
      this.expectPunct("]");
      return { key: { t: "computed", expr }, computed: true };
    }
    const t = this.cur;
    if (t.kind === "string") {
      this.next();
      return { key: { t: "str", value: t.text }, computed: false };
    }
    if (t.kind === "numeric" || t.kind === "bigint") {
      this.next();
      return { key: { t: "num", value: Number(t.value) }, computed: false };
    }
    if (this.atIdentName()) {
      return { key: { t: "ident", name: this.identName() }, computed: false };
    }
    throw new ParseSyntaxError(`invalid property name '${tokenText(t)}'`, t.line, t.col);
  }
  parseBindingTarget(line, col) {
    const t = this.cur;
    if (t.kind === "ident") {
      if (STRICT_RESERVED.has(t.text)) {
        throw new ParseSyntaxError(`'${t.text}' is a reserved word in strict mode`, t.line, t.col);
      }
      this.next();
      return { t: "IdentPat", name: t.text };
    }
    if (t.kind === "punct" && t.text === "[") {
      return this.parseArrayPattern();
    }
    if (t.kind === "punct" && t.text === "{") {
      return this.parseObjectPattern();
    }
    throw new ParseSyntaxError(`invalid binding target '${tokenText(t)}'`, line, col);
  }
  parseArrayPattern() {
    const open = this.expectPunct("[");
    const elems = [];
    while (!this.atPunct("]")) {
      if (this.atPunct(",")) {
        this.next();
        elems.push(null);
        continue;
      }
      if (this.atPunct("...")) {
        this.next();
        const target = this.parseBindingTarget(open.line, open.col);
        elems.push({ t: "RestPat", target });
        break;
      }
      let elem = this.parseBindingTarget(open.line, open.col);
      if (this.eatPunct("=")) {
        const init = this.parseAssignment();
        elem = { t: "DefaultPat", target: elem, init };
      }
      elems.push(elem);
      if (!this.eatPunct(","))
        break;
    }
    this.expectPunct("]");
    return { t: "ArrayPat", elems };
  }
  parseObjectPattern() {
    const open = this.expectPunct("{");
    const props = [];
    while (!this.atPunct("}")) {
      if (this.atPunct("...")) {
        this.next();
        const target = this.parseBindingTarget(open.line, open.col);
        props.push({ key: null, computed: false, value: target, rest: true });
        break;
      }
      const { key, computed } = this.parsePropertyKey();
      let value;
      if (this.eatPunct(":")) {
        value = this.parseBindingTarget(open.line, open.col);
        if (this.eatPunct("=")) {
          const init = this.parseAssignment();
          value = { t: "DefaultPat", target: value, init };
        }
      } else {
        if (computed || key.t !== "ident") {
          throw new ParseSyntaxError("invalid shorthand destructuring property", open.line, open.col);
        }
        let target = { t: "IdentPat", name: key.name };
        if (this.eatPunct("=")) {
          const init = this.parseAssignment();
          target = { t: "DefaultPat", target, init };
        }
        value = target;
      }
      props.push({ key, computed, value });
      if (!this.eatPunct(","))
        break;
    }
    this.expectPunct("}");
    return { t: "ObjectPat", props };
  }
  parseExpression() {
    const first = this.parseAssignment();
    if (!this.atPunct(","))
      return first;
    const exprs = [first];
    while (this.eatPunct(",")) {
      exprs.push(this.parseAssignment());
    }
    return { t: "Seq", exprs };
  }
  parseAssignment() {
    const tok2 = this.cur;
    if (tok2.kind === "ident" && this.peek(1).kind === "punct" && this.peek(1).text === "=>") {
      const name = this.identName();
      this.next();
      return this.finishArrow([{ target: { t: "IdentPat", name }, init: null, rest: false }], tok2.line, tok2.col);
    }
    if (tok2.kind === "punct" && tok2.text === "(") {
      const save = this.pos;
      const arrow = this.tryParseParenForArrow();
      if (arrow !== null) {
        return arrow;
      }
      this.pos = save;
    }
    const startTok = tok2;
    const left = this.parseConditional();
    if (this.cur.kind === "punct" && ASSIGN_OPS.has(this.cur.text)) {
      const op = this.next().text;
      let assignLeft;
      if (left.t === "Ident" || left.t === "Member" || left.t === "SuperMember") {
        assignLeft = left;
      } else if (op === "=" && (left.t === "ArrayLit" || left.t === "ObjLit")) {
        const pat = reinterpretAsPattern(left);
        if (pat === null) {
          throw new ParseSyntaxError("invalid destructuring assignment target", startTok.line, startTok.col);
        }
        assignLeft = pat;
      } else {
        throw new ParseSyntaxError("invalid assignment target", startTok.line, startTok.col);
      }
      const right = this.parseAssignment();
      return { t: "Assign", op, left: assignLeft, right };
    }
    return left;
  }
  tryParseParenForArrow() {
    const open = this.cur;
    this.next();
    const params = [];
    let sawSpread = false;
    if (!this.atPunct(")")) {
      for (;; ) {
        if (this.atPunct("...")) {
          this.next();
          const targetTok = this.cur;
          let target2 = null;
          if (targetTok.kind === "ident") {
            target2 = { t: "IdentPat", name: targetTok.text };
            this.next();
          } else if (targetTok.kind === "punct" && (targetTok.text === "[" || targetTok.text === "{")) {
            target2 = this.parseBindingTarget(targetTok.line, targetTok.col);
          }
          if (target2 === null)
            return null;
          params.push({ target: target2, init: null, rest: true });
          sawSpread = true;
          break;
        }
        const save2 = this.pos;
        const tok2 = this.cur;
        let target = null;
        if (tok2.kind === "ident") {
          target = { t: "IdentPat", name: tok2.text };
          this.next();
        } else if (tok2.kind === "punct" && (tok2.text === "[" || tok2.text === "{")) {
          const expr = this.atPunct("[") ? this.parseArrayLiteral() : this.parseObjectLiteral();
          const pat = reinterpretAsPattern(expr);
          if (pat === null)
            return null;
          target = pat;
        } else {
          return null;
        }
        let init = null;
        if (this.eatPunct("=")) {
          try {
            init = this.parseAssignment();
          } catch {
            this.pos = save2;
            return null;
          }
        }
        params.push({ target, init, rest: false });
        if (!this.eatPunct(","))
          break;
        if (this.atPunct(")"))
          break;
      }
    }
    if (!this.atPunct(")"))
      return null;
    this.next();
    if (!this.atPunct("=>")) {
      if (sawSpread) {
        throw new ParseSyntaxError("spread element only valid in arrow parameters or call/array", open.line, open.col);
      }
      return null;
    }
    this.next();
    return this.finishArrow(params, open.line, open.col);
  }
  finishArrow(params, line, col) {
    let body;
    let exprBody = false;
    if (this.atPunct("{")) {
      body = this.parseBlock();
    } else {
      body = this.parseAssignment();
      exprBody = true;
    }
    return { t: "Func", name: null, params, body, exprBody, strict: false, arrow: true, kind: "expr" };
  }
  parseConditional() {
    const test = this.parseBinary(0);
    if (this.atPunct("?")) {
      this.next();
      const cons = this.parseAssignment();
      this.expectPunct(":");
      const alt = this.parseAssignment();
      return { t: "Cond", test, cons, alt };
    }
    return test;
  }
  parseBinary(minPrec) {
    let left = this.parseUnary();
    for (;; ) {
      const t = this.cur;
      let op = null;
      if (t.kind === "punct" && ["??", "||", "&&", "|", "^", "&", "==", "!=", "===", "!==", "<", ">", "<=", ">=", "<<", ">>", ">>>", "+", "-", "*", "/", "%", "**"].includes(t.text)) {
        op = t.text;
      } else if (t.kind === "keyword" && (t.text === "in" || t.text === "instanceof")) {
        if (t.text === "in" && !this.allowIn)
          break;
        op = t.text;
      }
      if (op === null)
        break;
      const prec = BIN_PREC[op];
      if (prec <= minPrec && !(op === "**" && prec === minPrec))
        break;
      this.next();
      const right = op === "**" ? this.parseBinary(prec - 1) : this.parseBinary(prec);
      if (op === "&&" || op === "||" || op === "??") {
        left = { t: "Logic", op, left, right };
      } else {
        left = { t: "Bin", op, left, right };
      }
    }
    return left;
  }
  parseUnary() {
    const t = this.cur;
    if (t.kind === "punct" && (t.text === "!" || t.text === "~" || t.text === "+" || t.text === "-")) {
      this.next();
      return { t: "Unary", op: t.text, arg: this.parseUnary() };
    }
    if (t.kind === "keyword" && (t.text === "typeof" || t.text === "void" || t.text === "delete")) {
      this.next();
      return { t: "Unary", op: t.text, arg: this.parseUnary() };
    }
    if (t.kind === "punct" && (t.text === "++" || t.text === "--")) {
      this.next();
      const arg = this.parseUnary();
      if (arg.t !== "Ident" && arg.t !== "Member" && arg.t !== "SuperMember") {
        throw new ParseSyntaxError(`invalid ${t.text} target`, t.line, t.col);
      }
      return { t: "Update", op: t.text, prefix: true, arg };
    }
    const expr = this.parseLeftHandSide();
    if (this.cur.kind === "punct" && (this.cur.text === "++" || this.cur.text === "--") && !this.cur.nl) {
      if (expr.t !== "Ident" && expr.t !== "Member" && expr.t !== "SuperMember") {
        throw new ParseSyntaxError(`invalid ${this.cur.text} target`, this.cur.line, this.cur.col);
      }
      const op = this.next().text;
      return { t: "Update", op, prefix: false, arg: expr };
    }
    return expr;
  }
  parseLeftHandSide() {
    let expr;
    if (this.atKeyword("new")) {
      expr = this.parseNew();
    } else {
      expr = this.parsePrimary();
    }
    return this.parseCallTail(expr);
  }
  parseNew() {
    const kw = this.next();
    if (this.atPunct(".")) {
      this.next();
      const prop = this.identName();
      if (prop === "target") {
        throw new ParseSyntaxError("new.target is not supported by BScript", kw.line, kw.col);
      }
      throw new ParseSyntaxError(`unsupported member 'new.${prop}'`, kw.line, kw.col);
    }
    const callee = this.parseMemberOnly();
    let args = [];
    if (this.atPunct("(")) {
      args = this.parseArguments();
    }
    return { t: "New", callee, args };
  }
  parseMemberOnly() {
    if (this.atKeyword("new")) {
      return this.parseNew();
    }
    let expr = this.parsePrimary();
    for (;; ) {
      if (this.atPunct(".")) {
        this.next();
        const nameTok = this.cur;
        if (nameTok.kind !== "ident" && !this.atIdentName() && nameTok.kind !== "keyword") {
          throw new ParseSyntaxError(`expected property name after '.'`, nameTok.line, nameTok.col);
        }
        this.next();
        expr = { t: "Member", obj: expr, prop: { t: "Ident", name: nameTok.text }, propName: nameTok.text, computed: false, optional: false };
      } else if (this.atPunct("[")) {
        this.next();
        const prop = this.parseExpression();
        this.expectPunct("]");
        expr = { t: "Member", obj: expr, prop, propName: null, computed: true, optional: false };
      } else {
        break;
      }
    }
    return expr;
  }
  parseCallTail(expr) {
    let result = expr;
    for (;; ) {
      if (this.atPunct(".")) {
        this.next();
        const nameTok = this.cur;
        if (nameTok.kind !== "ident" && !this.atIdentName() && nameTok.kind !== "keyword") {
          throw new ParseSyntaxError(`expected property name after '.'`, nameTok.line, nameTok.col);
        }
        this.next();
        result = { t: "Member", obj: result, prop: { t: "Ident", name: nameTok.text }, propName: nameTok.text, computed: false, optional: false };
      } else if (this.atPunct("?.")) {
        this.next();
        if (this.atPunct("(")) {
          const args = this.parseArguments();
          result = { t: "Call", callee: result, args, optional: true };
        } else if (this.atPunct("[")) {
          this.next();
          const prop = this.parseExpression();
          this.expectPunct("]");
          result = { t: "Member", obj: result, prop, propName: null, computed: true, optional: true };
        } else {
          const nameTok = this.cur;
          if (nameTok.kind !== "ident" && !this.atIdentName() && nameTok.kind !== "keyword") {
            throw new ParseSyntaxError(`expected property name after '?.`, nameTok.line, nameTok.col);
          }
          this.next();
          result = { t: "Member", obj: result, prop: { t: "Ident", name: nameTok.text }, propName: nameTok.text, computed: false, optional: true };
        }
      } else if (this.atPunct("[")) {
        this.next();
        const prop = this.parseExpression();
        this.expectPunct("]");
        result = { t: "Member", obj: result, prop, propName: null, computed: true, optional: false };
      } else if (this.atPunct("(")) {
        const args = this.parseArguments();
        result = { t: "Call", callee: result, args, optional: false };
      } else if (this.cur.kind === "template") {
        const tp = this.cur.tpl?.type;
        if (tp === "middle" || tp === "tail")
          break;
        throw new ParseSyntaxError("tagged template literals are not supported by BScript", this.cur.line, this.cur.col);
      } else {
        break;
      }
    }
    return result;
  }
  parseArguments() {
    this.expectPunct("(");
    const args = [];
    while (!this.atPunct(")")) {
      if (this.atPunct("...")) {
        this.next();
        args.push({ t: "Spread", arg: this.parseAssignment() });
      } else {
        args.push(this.parseAssignment());
      }
      if (!this.eatPunct(","))
        break;
    }
    this.expectPunct(")");
    return args;
  }
  parsePrimary() {
    const t = this.cur;
    switch (t.kind) {
      case "numeric":
        this.next();
        return { t: "Num", value: t.value, legacyOctal: t.legacyOctal };
      case "bigint":
        this.next();
        return { t: "BigIntLit", value: t.value };
      case "string":
        this.next();
        return { t: "Str", value: t.text };
      case "template":
        return this.parseTemplate();
      case "keyword": {
        switch (t.text) {
          case "this":
            this.next();
            return { t: "This" };
          case "true":
            this.next();
            return { t: "Bool", value: true };
          case "false":
            this.next();
            return { t: "Bool", value: false };
          case "null":
            this.next();
            return { t: "Null" };
          case "function": {
            this.next();
            if (this.eatPunct("*")) {
              throw new ParseSyntaxError("generator functions are not supported by BScript", t.line, t.col);
            }
            let name = null;
            if (this.atIdentName())
              name = this.identName();
            const fn = this.parseFunctionRest(name, t.line, t.col);
            return { t: "Func", name, params: fn.params, body: fn.body, exprBody: false, strict: fn.strict, arrow: false, kind: "expr" };
          }
          case "class": {
            this.next();
            return this.parseClassRest(t, false);
          }
          case "new":
            return this.parseNew();
          case "super": {
            this.next();
            if (this.atPunct("(")) {
              const args = this.parseArguments();
              return { t: "SuperCall", args };
            }
            if (this.atPunct(".")) {
              this.next();
              const nameTok = this.cur;
              if (nameTok.kind !== "ident" && !this.atIdentName()) {
                throw new ParseSyntaxError(`expected property name after 'super.'`, nameTok.line, nameTok.col);
              }
              this.next();
              return { t: "SuperMember", prop: { t: "Ident", name: nameTok.text }, propName: nameTok.text, computed: false };
            }
            if (this.atPunct("[")) {
              this.next();
              const prop = this.parseExpression();
              this.expectPunct("]");
              return { t: "SuperMember", prop, propName: null, computed: true };
            }
            throw new ParseSyntaxError("'super' must be followed by '.' or '['", t.line, t.col);
          }
          case "let":
            this.next();
            return { t: "Ident", name: "let" };
          case "yield":
            throw new ParseSyntaxError("yield is not supported by BScript (no generators)", t.line, t.col);
          case "await":
            throw new ParseSyntaxError("await is not supported by BScript (no async functions)", t.line, t.col);
          default:
            throw new ParseSyntaxError(`unexpected keyword '${t.text}'`, t.line, t.col);
        }
      }
      case "ident": {
        this.next();
        return { t: "Ident", name: t.text };
      }
      case "punct": {
        if (t.text === "(") {
          this.next();
          if (this.eatPunct(")")) {
            throw new ParseSyntaxError("empty parenthesized expression", t.line, t.col);
          }
          const inner = this.parseExpression();
          this.expectPunct(")");
          return inner;
        }
        if (t.text === "[") {
          return this.parseArrayLiteral();
        }
        if (t.text === "{") {
          return this.parseObjectLiteral();
        }
        if (t.text === "...") {
          throw new ParseSyntaxError("spread element outside call/array literal", t.line, t.col);
        }
        throw new ParseSyntaxError(`unexpected token '${t.text}'`, t.line, t.col);
      }
      case "eof":
        throw new ParseSyntaxError("unexpected end of input", t.line, t.col);
      default:
        throw new ParseSyntaxError(`unexpected token '${tokenText(t)}'`, t.line, t.col);
    }
  }
  parseTemplate() {
    const first = this.next();
    if (first.tpl.type === "whole") {
      return { t: "Template", quasis: [first.tpl.cooked], exprs: [] };
    }
    const quasis = [first.tpl.cooked];
    const exprs = [];
    for (;; ) {
      exprs.push(this.parseExpression());
      const cont = this.next();
      if (cont.kind !== "template") {
        throw new ParseSyntaxError(`expected template continuation but found '${tokenText(cont)}'`, cont.line, cont.col);
      }
      if (cont.tpl.type === "middle") {
        quasis.push(cont.tpl.cooked);
        continue;
      }
      if (cont.tpl.type === "tail") {
        quasis.push(cont.tpl.cooked);
        break;
      }
      throw new ParseSyntaxError("unexpected template head in expression position", cont.line, cont.col);
    }
    return { t: "Template", quasis, exprs };
  }
  parseArrayLiteral() {
    const open = this.expectPunct("[");
    const elems = [];
    while (!this.atPunct("]")) {
      if (this.atPunct(",")) {
        this.next();
        elems.push(null);
        continue;
      }
      if (this.atPunct("...")) {
        this.next();
        elems.push({ t: "Spread", arg: this.parseAssignment() });
      } else {
        elems.push(this.parseAssignment());
      }
      if (!this.eatPunct(","))
        break;
    }
    this.expectPunct("]");
    return { t: "ArrayLit", elems };
  }
  isAccessorAfter() {
    const after = this.peek(1);
    return after.kind === "ident" || after.kind === "string" || after.kind === "numeric" || after.kind === "punct" && after.text === "[" || after.kind === "keyword";
  }
  parseObjectLiteral() {
    const open = this.expectPunct("{");
    const props = [];
    while (!this.atPunct("}")) {
      if (this.atPunct("...")) {
        this.next();
        props.push({ t: "spread", arg: this.parseAssignment() });
        if (!this.eatPunct(","))
          break;
        continue;
      }
      let kind = "kv";
      if (this.atIdentName() && (this.cur.text === "get" || this.cur.text === "set") && this.isAccessorAfter()) {
        kind = this.next().text;
      }
      const { key, computed } = this.parsePropertyKey();
      if (kind === "get" || kind === "set") {
        this.expectPunct("(");
        const params = this.parseParams(open.line, open.col);
        const bodyBlock = this.parseMethodBody(params, open.line);
        const fn = { params, body: bodyBlock, exprBody: false, strict: false, arrow: false, name: null };
        props.push({ t: kind, key, computed, fn });
        if (!this.eatPunct(","))
          break;
        continue;
      }
      if (this.atPunct("(")) {
        this.next();
        const params = this.parseParams(open.line, open.col);
        const bodyBlock = this.parseMethodBody(params, open.line);
        const fn = { params, body: bodyBlock, exprBody: false, strict: false, arrow: false, name: null };
        props.push({ t: "method", key, computed, fn });
        if (!this.eatPunct(","))
          break;
        continue;
      }
      if (this.eatPunct(":")) {
        const value = this.parseAssignment();
        props.push({ t: "kv", key, computed, value });
      } else if (key.t === "ident") {
        let value = { t: "Ident", name: key.name };
        if (this.eatPunct("=")) {
          const def = this.parseAssignment();
          value = { t: "Assign", op: "=", left: { t: "Ident", name: key.name }, right: def };
        }
        props.push({ t: "shorthand", key, value });
      } else {
        const bad = this.cur;
        throw new ParseSyntaxError(`expected ':' in object literal`, bad.line, bad.col);
      }
      if (!this.eatPunct(","))
        break;
    }
    this.expectPunct("}");
    return { t: "ObjLit", props };
  }
}
function patternName(p) {
  if (p.t === "IdentPat")
    return p.name;
  return p.t === "ArrayPat" ? "[...]" : "{...}";
}

// src/script/interp.ts
var wellKnownSymbols = {
  iterator: Symbol("Symbol.iterator"),
  asyncIterator: Symbol("Symbol.asyncIterator"),
  toPrimitive: Symbol("Symbol.toPrimitive"),
  hasInstance: Symbol("Symbol.hasInstance"),
  species: Symbol("Symbol.species"),
  isConcatSpreadable: Symbol("Symbol.isConcatSpreadable"),
  toStringTag: Symbol("Symbol.toStringTag"),
  unscopables: Symbol("Symbol.unscopables"),
  match: Symbol("Symbol.match"),
  matchAll: Symbol("Symbol.matchAll"),
  replace: Symbol("Symbol.replace"),
  search: Symbol("Symbol.search"),
  split: Symbol("Symbol.split")
};
function sameValue(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    if (Number.isNaN(a) && Number.isNaN(b))
      return true;
    if (a === 0 && b === 0)
      return Object.is(a, b);
    return a === b;
  }
  return a === b;
}
function keyDescription(key) {
  return typeof key === "symbol" ? String(key) : `'${key}'`;
}
function dataProp(v) {
  return { kind: "data", value: v, writable: true, enumerable: true, configurable: true };
}
function dataPropNE(v) {
  return { kind: "data", value: v, writable: true, enumerable: false, configurable: true };
}
function roPropNE(v) {
  return { kind: "data", value: v, writable: false, enumerable: false, configurable: true };
}

class JSObject {
  properties = new Map;
  proto;
  kind;
  extensible = true;
  fn = null;
  internal = null;
  constructor(kind, proto) {
    this.kind = kind;
    this.proto = proto;
  }
}

class Env {
  bindings = new Map;
  parent;
  isFunctionEnv;
  constructor(parent, isFunctionEnv = false) {
    this.parent = parent;
    this.isFunctionEnv = isFunctionEnv;
  }
}
var UNRESOLVED = Symbol("BScript.unresolved");

class ThrowSignal {
  value;
  constructor(value) {
    this.value = value;
  }
}

class ReturnSignal {
  value;
  constructor(value) {
    this.value = value;
  }
}

class BreakSignal {
  label;
  constructor(label) {
    this.label = label;
  }
}

class ContinueSignal {
  label;
  constructor(label) {
    this.label = label;
  }
}
var WS_RE = /^[\s\u200b\u1680\u180e\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]+|[\s\u200b\u1680\u180e\u2000-\u200a\u202f\u205f\u3000]+$/g;
function esTrim(s) {
  return s.replace(WS_RE, "");
}
function stringToNumber(s) {
  const t = esTrim(s);
  if (t === "")
    return 0;
  let sign = 1;
  let body = t;
  if (body.startsWith("-")) {
    sign = -1;
    body = body.slice(1);
  } else if (body.startsWith("+")) {
    body = body.slice(1);
  }
  if (body === "Infinity")
    return sign * Infinity;
  if (/^0[xX][0-9a-fA-F]+$/.test(body))
    return parseInt(body, 16);
  if (/^0[oO][0-7]+$/.test(body))
    return parseInt(body, 8);
  if (/^0[bB][01]+$/.test(body))
    return parseInt(body, 2);
  if (/^(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(body)) {
    return sign * Number(body);
  }
  return NaN;
}
function numberToRadixString(n, radix) {
  if (Number.isNaN(n))
    return "NaN";
  if (n === 0)
    return "0";
  if (n < 0)
    return "-" + numberToRadixString(-n, radix);
  if (!Number.isFinite(n))
    return "Infinity";
  let int = Math.floor(n);
  let frac = n - int;
  const digits = "0123456789abcdefghijklmnopqrstuvwxyz";
  let out = "";
  if (int === 0)
    out = "0";
  while (int > 0) {
    out = digits[int % radix] + out;
    int = Math.floor(int / radix);
  }
  if (frac > 0) {
    out += ".";
    let count = 0;
    while (frac > 0 && count < 40) {
      frac *= radix;
      const d = Math.floor(frac);
      out += digits[d];
      frac -= d;
      count++;
    }
    if (frac > 0 && out.length > 0) {}
  }
  return out;
}
function numToStr(n) {
  if (Number.isNaN(n))
    return "NaN";
  if (n === 0)
    return "0";
  if (!Number.isFinite(n))
    return n > 0 ? "Infinity" : "-Infinity";
  return String(n);
}
function isCanonicalNumericIndex(s) {
  if (!/^\d+$/.test(s))
    return false;
  const v = Number(s);
  return Number.isInteger(v) && v < 4294967295 && String(v) === s;
}

class Interpreter {
  globalObj;
  globalEnv;
  objectProto;
  functionProto;
  arrayProto;
  stringProto;
  numberProto;
  booleanProto;
  errorProto;
  mapProto;
  setProto;
  dateProto;
  symbolProto;
  bigintProto;
  regexpProto = null;
  maxSteps;
  maxCallDepth;
  steps = 0;
  depth = 0;
  strict = false;
  errorCtors = new Map;
  symbolForRegistry = new Map;
  symbolKeyRegistry = new Map;
  constructor(opts = {}) {
    this.maxSteps = opts.maxSteps ?? 20000000;
    this.maxCallDepth = opts.maxCallDepth ?? 1200;
    this.globalObj = new JSObject("object", null);
    this.globalEnv = new Env(null, true);
    this.buildBuiltins();
    this.buildGlobalLibrary();
    this.installHostGlobals(opts.globals ?? {});
  }
  tick() {
    this.steps++;
    if (this.steps > this.maxSteps) {
      throw new ThrowSignal(this.createError("RangeError", `BScript step budget exceeded (limit ${this.maxSteps})`));
    }
  }
  createError(name, message) {
    const proto = this.errorCtors.get(name);
    const err = new JSObject("error", proto ? proto.properties.get("prototype").value : this.errorProto);
    if (message !== undefined && message !== null) {
      err.properties.set("message", { kind: "data", value: message, writable: true, enumerable: false, configurable: true });
    }
    return err;
  }
  throwError(name, message) {
    throw new ThrowSignal(this.createError(name, message));
  }
  evaluate(source) {
    this.steps = 0;
    let program;
    try {
      program = parse(source);
    } catch (e) {
      if (e instanceof LexSyntaxError || e instanceof ParseSyntaxError) {
        return { type: "throw", value: this.createError("SyntaxError", e.message) };
      }
      throw e;
    }
    return this.evaluateAst(program);
  }
  evaluateAst(program) {
    this.steps = 0;
    try {
      this.strict = program.strict;
      const frame = this.makeGlobalFrame(program.strict);
      this.hoistGlobal(program.body, frame.env);
      this.execStatementList(program.body, frame);
      return { type: "normal", value: undefined };
    } catch (e) {
      if (e instanceof ThrowSignal) {
        return { type: "throw", value: e.value };
      }
      if (e instanceof RangeError && /call stack|recursion/i.test(String(e.message))) {
        return { type: "throw", value: this.createError("RangeError", "Maximum call stack depth exceeded") };
      }
      throw e;
    }
  }
  makeGlobalFrame(strict) {
    return {
      env: this.globalEnv,
      thisValue: strict ? undefined : this.globalObj,
      fn: null,
      thisInitialized: true,
      isClassCtor: false,
      derived: false,
      superCalled: false,
      strict,
      homeObject: null,
      labels: [],
      ownLabels: [],
      newTarget: null,
      thisBox: null
    };
  }
  hoistGlobal(body, env) {
    const collected = { vars: new Set, funcs: new Map };
    this.collectVarScopes(body, collected, true);
    for (const name of collected.vars) {
      this.declareGlobalVar(name, env);
    }
    for (const [name, fn] of collected.funcs) {
      const fobj = this.createFunction(fn, env, name, { isMethod: false });
      this.declareGlobalVar(name, env);
      this.setGlobalVar(name, env, fobj);
    }
    this.declareLexicalBlock(body, env, "program");
  }
  declareGlobalVar(name, env) {
    if (!env.bindings.has(name)) {
      env.bindings.set(name, { value: undefined, mutable: true, initialized: true, globalObj: this.globalObj, globalName: name });
    }
    if (!this.globalObj.properties.has(name)) {
      this.globalObj.properties.set(name, { kind: "data", value: undefined, writable: true, enumerable: true, configurable: false });
    }
  }
  setGlobalVar(name, env, value) {
    const b = env.bindings.get(name);
    if (b)
      b.value = value;
    const p = this.globalObj.properties.get(name);
    if (p && p.kind === "data")
      p.value = value;
    else
      this.globalObj.properties.set(name, { kind: "data", value, writable: true, enumerable: true, configurable: false });
  }
  collectVarScopes(body, into, top) {
    for (const stmt of body) {
      switch (stmt.t) {
        case "VarDecl":
          if (stmt.kind === "var") {
            for (const d of stmt.decls)
              this.collectPatternNames(d.id, into.vars);
          }
          break;
        case "FuncDecl":
          if (top)
            into.funcs.set(stmt.name, stmt.fn);
          break;
        case "Block":
          this.collectVarScopes(stmt.body, into, false);
          break;
        case "If":
          this.collectVarScopes([stmt.cons], into, false);
          if (stmt.alt)
            this.collectVarScopes([stmt.alt], into, false);
          break;
        case "While":
        case "DoWhile":
          this.collectVarScopes([stmt.body], into, false);
          break;
        case "For":
          if (stmt.init && stmt.init.t === "VarDecl")
            this.collectVarScopes([stmt.init], into, false);
          this.collectVarScopes([stmt.body], into, false);
          break;
        case "ForIn":
        case "ForOf":
          if (stmt.declKind === "var" && stmt.target.t === "IdentPat")
            into.vars.add(stmt.target.name);
          else if (stmt.declKind === "var" && (stmt.target.t === "ArrayPat" || stmt.target.t === "ObjectPat")) {
            this.collectPatternNames(stmt.target, into.vars);
          }
          this.collectVarScopes([stmt.body], into, false);
          break;
        case "Switch":
          for (const c of stmt.cases)
            this.collectVarScopes(c.body, into, false);
          break;
        case "Try":
          this.collectVarScopes(stmt.block.body, into, false);
          if (stmt.handler)
            this.collectVarScopes(stmt.handler.body.body, into, false);
          if (stmt.finalizer)
            this.collectVarScopes(stmt.finalizer.body, into, false);
          break;
        case "Labeled":
          this.collectVarScopes([stmt.body], into, false);
          break;
        case "Program":
          this.collectVarScopes(stmt.body, into, false);
          break;
        default:
          break;
      }
    }
  }
  collectPatternNames(p, into) {
    switch (p.t) {
      case "IdentPat":
        into.add(p.name);
        break;
      case "ArrayPat":
        for (const el of p.elems) {
          if (!el)
            continue;
          if (el.t === "RestPat")
            this.collectPatternNames(el.target, into);
          else if (el.t === "DefaultPat")
            this.collectPatternNames(el.target, into);
          else
            this.collectPatternNames(el, into);
        }
        break;
      case "ObjectPat":
        for (const prop of p.props) {
          if (prop.rest)
            this.collectPatternNames(prop.value, into);
          else if (prop.value.t === "DefaultPat")
            this.collectPatternNames(prop.value.target, into);
          else
            this.collectPatternNames(prop.value, into);
        }
        break;
    }
  }
  declareLexicalBlock(body, env, _label) {
    const declared = new Set;
    const directVars = new Set;
    for (const stmt of body) {
      if (stmt.t === "VarDecl" && stmt.kind === "var") {
        for (const d of stmt.decls)
          this.collectPatternNames(d.id, directVars);
      } else if (stmt.t === "FuncDecl") {
        directVars.add(stmt.name);
      }
    }
    for (const stmt of body) {
      if (stmt.t === "VarDecl" && (stmt.kind === "let" || stmt.kind === "const")) {
        for (const d of stmt.decls) {
          for (const name of this.patternNames(d.id)) {
            if (declared.has(name) || directVars.has(name)) {
              this.throwError("SyntaxError", `Identifier '${name}' has already been declared`);
            }
            declared.add(name);
            if (env.bindings.has(name) && !env.bindings.get(name).globalObj) {
              this.throwError("SyntaxError", `Identifier '${name}' has already been declared`);
            }
            env.bindings.set(name, { value: undefined, mutable: stmt.kind === "let", initialized: false, globalObj: null, globalName: null });
          }
        }
      } else if (stmt.t === "FuncDecl") {
        if (declared.has(stmt.name) || env.bindings.has(stmt.name) && !env.bindings.get(stmt.name).globalObj) {
          this.throwError("SyntaxError", `Identifier '${stmt.name}' has already been declared`);
        }
        declared.add(stmt.name);
        const fobj = this.createFunction(stmt.fn, env, stmt.name, { isMethod: false });
        env.bindings.set(stmt.name, { value: fobj, mutable: true, initialized: true, globalObj: null, globalName: null });
      } else if (stmt.t === "ClassDecl") {
        if (declared.has(stmt.name)) {
          this.throwError("SyntaxError", `Identifier '${stmt.name}' has already been declared`);
        }
        declared.add(stmt.name);
        env.bindings.set(stmt.name, { value: undefined, mutable: false, initialized: false, globalObj: null, globalName: null });
      }
    }
  }
  patternNames(p) {
    const out = new Set;
    this.collectPatternNames(p, out);
    return [...out];
  }
  hoistFunctionBody(body, env) {
    const collected = { vars: new Set, funcs: new Map };
    this.collectVarScopes(body.body, collected, true);
    for (const name of collected.vars) {
      const existing = env.bindings.get(name);
      if (existing && !existing.initialized) {
        this.throwError("SyntaxError", `Identifier '${name}' has already been declared`);
      }
      if (!existing) {
        env.bindings.set(name, { value: undefined, mutable: true, initialized: true, globalObj: null, globalName: null });
      }
    }
    for (const [name, fn] of collected.funcs) {
      const fobj = this.createFunction(fn, env, name, { isMethod: false });
      const existing = env.bindings.get(name);
      if (existing && existing.globalObj) {
        existing.value = fobj;
      } else {
        env.bindings.set(name, { value: fobj, mutable: true, initialized: true, globalObj: null, globalName: null });
      }
    }
    this.declareLexicalBlock(body.body, env, "function-body");
  }
  resolveIdentifier(name, frame) {
    let env = frame.env;
    while (env !== null) {
      const b = env.bindings.get(name);
      if (b) {
        if (!b.initialized) {
          this.throwError("ReferenceError", `Cannot access '${name}' before initialization`);
        }
        if (b.globalObj && b.globalName) {
          return this.getProperty(b.globalObj, b.globalName);
        }
        return b.value;
      }
      env = env.parent;
    }
    if (this.globalObj.properties.has(name)) {
      return this.getProperty(this.globalObj, name);
    }
    this.throwError("ReferenceError", `${name} is not defined`);
  }
  tryResolve(name, frame) {
    let env = frame.env;
    while (env !== null) {
      const b = env.bindings.get(name);
      if (b) {
        if (!b.initialized) {
          this.throwError("ReferenceError", `Cannot access '${name}' before initialization`);
        }
        if (b.globalObj && b.globalName) {
          return this.getProperty(b.globalObj, b.globalName);
        }
        return b.value;
      }
      env = env.parent;
    }
    if (this.globalObj.properties.has(name)) {
      return this.getProperty(this.globalObj, name);
    }
    return UNRESOLVED;
  }
  assignIdentifier(name, value, frame) {
    let env = frame.env;
    while (env !== null) {
      const b = env.bindings.get(name);
      if (b) {
        if (!b.initialized) {
          this.throwError("ReferenceError", `Cannot access '${name}' before initialization`);
        }
        if (!b.mutable) {
          this.throwError("TypeError", `Assignment to constant variable '${name}'`);
        }
        if (b.globalObj && b.globalName) {
          this.setProperty(b.globalObj, b.globalName, value, b.globalObj, frame.strict);
          return;
        }
        b.value = value;
        return;
      }
      env = env.parent;
    }
    if (this.globalObj.properties.has(name)) {
      this.setProperty(this.globalObj, name, value, this.globalObj, frame.strict);
      return;
    }
    if (frame.strict) {
      this.throwError("ReferenceError", `${name} is not defined`);
    }
    this.globalObj.properties.set(name, { kind: "data", value, writable: true, enumerable: true, configurable: true });
  }
  deleteIdentifier(name, frame) {
    if (frame.strict) {
      this.throwError("SyntaxError", `Cannot delete unqualified property '${name}' in strict mode`);
    }
    if (this.globalObj.properties.has(name)) {
      const p = this.globalObj.properties.get(name);
      if (p.configurable) {
        this.globalObj.properties.delete(name);
        return true;
      }
      return false;
    }
    return false;
  }
  getProperty(target, key) {
    this.tick();
    if (target === null || target === undefined) {
      this.throwError("TypeError", `Cannot read properties of ${target === null ? "null" : "undefined"} (reading '${keyDescription(key)}')`);
    }
    if (typeof target !== "object") {
      return this.getPrimitiveProperty(target, key);
    }
    let obj = target;
    while (obj !== null) {
      const p = obj.properties.get(key);
      if (p) {
        if (p.kind === "data")
          return p.value;
        if (p.getter)
          return this.callFunction(p.getter, target, []);
        return;
      }
      obj = obj.proto;
    }
    return;
  }
  getPrimitiveProperty(target, key) {
    if (typeof target === "string") {
      if (key === "length")
        return target.length;
      if (typeof key === "string" && isCanonicalNumericIndex(key)) {
        const idx = Number(key);
        if (idx < target.length)
          return target[idx];
        return;
      }
      const found2 = this.protoLookup(this.stringProto, key);
      return found2 === null ? undefined : found2.value;
    }
    const proto = typeof target === "number" ? this.numberProto : typeof target === "boolean" ? this.booleanProto : typeof target === "bigint" ? this.bigintProto : this.symbolProto;
    const found = this.protoLookup(proto, key);
    return found === null ? undefined : found.value;
  }
  protoLookup(proto, key) {
    let obj = proto;
    while (obj !== null) {
      const p = obj.properties.get(key);
      if (p) {
        if (p.kind === "data")
          return { value: p.value };
        return { value: undefined };
      }
      obj = obj.proto;
    }
    return null;
  }
  setProperty(target, key, value, receiver, strict) {
    this.tick();
    if (target === null || target === undefined) {
      this.throwError("TypeError", `Cannot set properties of ${target === null ? "null" : "undefined"} (setting '${keyDescription(key)}')`);
    }
    if (typeof target !== "object") {
      if (strict) {
        this.throwError("TypeError", `Cannot create property '${keyDescription(key)}' on primitive '${this.esToString(target)}'`);
      }
      return;
    }
    const obj = target;
    if (this.objectSetExotic(obj, key, value, receiver, strict))
      return;
    let cur = obj;
    while (cur !== null) {
      const p = cur.properties.get(key);
      if (p) {
        if (p.kind === "accessor") {
          if (p.setter) {
            this.callFunction(p.setter, receiver, [value]);
            return;
          }
          if (strict)
            this.throwError("TypeError", `Cannot set property '${keyDescription(key)}' — no setter`);
          return;
        }
        if (!p.writable) {
          if (strict)
            this.throwError("TypeError", `Cannot assign to read only property '${keyDescription(key)}'`);
          return;
        }
        break;
      }
      cur = cur.proto;
    }
    const own = obj.properties.get(key);
    if (own && own.kind === "data") {
      own.value = value;
      return;
    }
    if (!obj.extensible) {
      if (strict)
        this.throwError("TypeError", `Cannot add property '${keyDescription(key)}' — object is not extensible`);
      return;
    }
    obj.properties.set(key, { kind: "data", value, writable: true, enumerable: true, configurable: true });
  }
  objectSetExotic(obj, key, value, receiver, strict) {
    if (obj.kind === "array" && typeof key === "string") {
      if (key === "length") {
        const newLen = this.toNumber(value);
        if (!Number.isInteger(newLen) || newLen < 0 || newLen > 4294967295) {
          this.throwError("RangeError", "Invalid array length");
        }
        const p = obj.properties.get("length");
        const oldLen = p && p.kind === "data" ? Number(p.value) : 0;
        if (newLen < oldLen) {
          for (const k of [...obj.properties.keys()]) {
            if (isCanonicalNumericIndex(k) && Number(k) >= newLen)
              obj.properties.delete(k);
          }
        }
        if (p && p.kind === "data")
          p.value = newLen;
        else
          obj.properties.set("length", { kind: "data", value: newLen, writable: true, enumerable: false, configurable: false });
        return true;
      }
      if (isCanonicalNumericIndex(key)) {
        const lenP = obj.properties.get("length");
        const len = lenP && lenP.kind === "data" ? Number(lenP.value) : 0;
        if (!obj.properties.has(key) && Number(key) >= len) {
          if (!obj.extensible) {
            this.throwError("TypeError", "Cannot add property to non-extensible array");
          }
          if (lenP && lenP.kind === "data")
            lenP.value = Number(key) + 1;
        }
        return false;
      }
    }
    return false;
  }
  deleteProperty(target, key, strict) {
    if (target === null || target === undefined) {
      this.throwError("TypeError", `Cannot convert ${target === null ? "null" : "undefined"} to object`);
    }
    if (typeof target !== "object")
      return true;
    const obj = target;
    const p = obj.properties.get(key);
    if (!p)
      return true;
    if (!p.configurable) {
      if (strict)
        this.throwError("TypeError", `Cannot delete property '${keyDescription(key)}'`);
      return false;
    }
    obj.properties.delete(key);
    return true;
  }
  hasProperty(target, key) {
    if (target === null || target === undefined) {
      this.throwError("TypeError", `Cannot use 'in' operator to search for '${keyDescription(key)}' in ${this.esToString(target)}`);
    }
    if (typeof target !== "object") {
      this.throwError("TypeError", `Cannot use 'in' operator to search for '${keyDescription(key)}' in ${this.esToString(target)}`);
    }
    let obj = target;
    while (obj !== null) {
      if (obj.properties.has(key))
        return true;
      obj = obj.proto;
    }
    return false;
  }
  ownEnumerableKeys(obj) {
    const keys = [];
    const ints = [];
    for (const k of obj.properties.keys()) {
      if (typeof k === "string" && isCanonicalNumericIndex(k))
        ints.push(k);
      else
        keys.push(k);
    }
    ints.sort((a, b) => Number(a) - Number(b));
    return [...ints, ...keys].filter((k) => {
      const p = obj.properties.get(k);
      return p.enumerable;
    });
  }
  ownKeysAll(obj) {
    const keys = [];
    const ints = [];
    for (const k of obj.properties.keys()) {
      if (typeof k === "string" && isCanonicalNumericIndex(k))
        ints.push(k);
      else
        keys.push(k);
    }
    ints.sort((a, b) => Number(a) - Number(b));
    return [...ints, ...keys];
  }
  defineOwnProperty(obj, key, desc) {
    this.tick();
    const existing = obj.properties.get(key);
    if (existing && !existing.configurable) {
      const incompatible = desc.configurable || existing.kind === "data" && desc.kind === "accessor" || existing.kind === "accessor" && desc.kind === "data" || existing.kind === "data" && desc.kind === "data" && !existing.writable && desc.writable || existing.kind === "data" && desc.kind === "data" && !existing.writable && !sameValue(existing.value, desc.value) || existing.kind === "accessor" && desc.kind === "accessor" && (existing.getter !== desc.getter && existing.getter !== null && desc.getter !== null || existing.setter !== desc.setter && existing.setter !== null && desc.setter !== null);
      if (incompatible) {
        this.throwError("TypeError", `Cannot redefine property '${keyDescription(key)}'`);
      }
    }
    if (!existing && !obj.extensible) {
      this.throwError("TypeError", `Cannot define property '${keyDescription(key)}' — object is not extensible`);
    }
    if (obj.kind === "array" && typeof key === "string" && key !== "length" && isCanonicalNumericIndex(key)) {
      const lenP = obj.properties.get("length");
      const len = lenP && lenP.kind === "data" ? Number(lenP.value) : 0;
      if (!existing && Number(key) >= len && lenP && lenP.kind === "data")
        lenP.value = Number(key) + 1;
    }
    obj.properties.set(key, desc);
  }
  esToString(v) {
    if (typeof v === "string")
      return v;
    if (v === undefined)
      return "undefined";
    if (v === null)
      return "null";
    if (typeof v === "number")
      return numToStr(v);
    if (typeof v === "boolean")
      return v ? "true" : "false";
    if (typeof v === "bigint")
      return v.toString();
    if (typeof v === "symbol")
      this.throwError("TypeError", "Cannot convert a Symbol value to a string");
    return this.esToString(this.toPrimitive(v, "string"));
  }
  toNumber(v) {
    if (typeof v === "number")
      return v;
    if (v === undefined)
      return NaN;
    if (v === null)
      return 0;
    if (typeof v === "boolean")
      return v ? 1 : 0;
    if (typeof v === "string")
      return stringToNumber(v);
    if (typeof v === "bigint")
      this.throwError("TypeError", "Cannot convert a BigInt to a number");
    if (typeof v === "symbol")
      this.throwError("TypeError", "Cannot convert a Symbol to a number");
    const prim = this.toPrimitive(v, "number");
    return this.toNumber(prim);
  }
  toBigInt(v) {
    if (typeof v === "bigint")
      return v;
    if (typeof v === "number") {
      if (!Number.isInteger(v))
        this.throwError("RangeError", `Cannot convert ${numToStr(v)} to a BigInt`);
      return BigInt(v);
    }
    if (typeof v === "string") {
      const t = esTrim(v);
      try {
        return BigInt(/^\s*-?\d+$/i.test(t) ? t : t);
      } catch {
        this.throwError("SyntaxError", `Cannot convert '${v}' to a BigInt`);
      }
    }
    if (typeof v === "boolean")
      return v ? 1n : 0n;
    const prim = this.toPrimitive(v, "number");
    return this.toBigInt(prim);
  }
  toPrimitive(v, hint) {
    if (v === null || typeof v !== "object")
      return v;
    const obj = v;
    const exotic = this.getProperty(v, wellKnownSymbols.toPrimitive);
    if (typeof exotic === "object" && exotic !== null && exotic.fn) {
      const result = this.callFunction(exotic, v, [hint === "default" ? "default" : hint]);
      if (result !== null && typeof result !== "object")
        return result;
      this.throwError("TypeError", "Cannot convert object to primitive value");
    }
    const methods = hint === "string" ? ["toString", "valueOf"] : obj.kind === "date" ? ["toString", "valueOf"] : ["valueOf", "toString"];
    for (const m of methods) {
      const fn = this.getProperty(v, m);
      if (typeof fn === "object" && fn !== null && fn.fn) {
        const result = this.callFunction(fn, v, []);
        if (result !== null && typeof result !== "object")
          return result;
      }
    }
    this.throwError("TypeError", "Cannot convert object to primitive value");
  }
  toObject(v) {
    if (v !== null && typeof v === "object")
      return v;
    if (typeof v === "string")
      return this.wrapString(v);
    if (typeof v === "number") {
      const o = new JSObject("number-object", this.numberProto);
      o.internal = v;
      return o;
    }
    if (typeof v === "boolean") {
      const o = new JSObject("boolean-object", this.booleanProto);
      o.internal = v;
      return o;
    }
    if (typeof v === "bigint") {
      const o = new JSObject("bigint-object", this.bigintProto);
      o.internal = v;
      return o;
    }
    if (typeof v === "symbol") {
      const o = new JSObject("symbol-object", this.symbolProto);
      o.internal = v;
      return o;
    }
    this.throwError("TypeError", `Cannot convert ${v === undefined ? "undefined" : "null"} to object`);
  }
  wrapString(s) {
    const o = new JSObject("string-object", this.stringProto);
    o.internal = s;
    o.properties.set("length", { kind: "data", value: s.length, writable: false, enumerable: false, configurable: true });
    for (let i = 0;i < s.length; i++) {
      o.properties.set(String(i), { kind: "data", value: s[i], writable: false, enumerable: true, configurable: true });
    }
    return o;
  }
  toPropertyKey(v) {
    if (typeof v === "symbol")
      return v;
    const prim = this.toPrimitive(v, "string");
    return this.esToString(prim);
  }
  toBoolean(v) {
    if (v === undefined || v === null)
      return false;
    if (typeof v === "boolean")
      return v;
    if (typeof v === "number")
      return v !== 0 && !Number.isNaN(v);
    if (typeof v === "string")
      return v.length > 0;
    if (typeof v === "bigint")
      return v !== 0n;
    return true;
  }
  toIntegerOrInfinity(v) {
    const n = this.toNumber(v);
    if (Number.isNaN(n) || n === 0)
      return 0;
    if (!Number.isFinite(n))
      return n;
    return Math.trunc(n);
  }
  toLength(v) {
    const n = this.toIntegerOrInfinity(v);
    if (n <= 0)
      return 0;
    return Math.min(n, 4294967295);
  }
  toInt32(v) {
    const n = this.toNumber(v);
    if (!Number.isFinite(n) || Number.isNaN(n))
      return 0;
    const truncated = Math.trunc(n);
    return truncated | 0;
  }
  toUint16(v) {
    const n = this.toNumber(v);
    if (!Number.isFinite(n) || Number.isNaN(n))
      return 0;
    const m = Math.trunc(n) % 65536;
    return m < 0 ? m + 65536 : m;
  }
  toUint32(v) {
    const n = this.toNumber(v);
    if (!Number.isFinite(n) || Number.isNaN(n))
      return 0;
    const truncated = Math.trunc(n);
    return truncated >>> 0;
  }
  strictEquals(a, b) {
    if (a === undefined && b === undefined)
      return true;
    if (a === null && b === null)
      return true;
    if (typeof a !== typeof b)
      return false;
    if (typeof a === "number" && typeof b === "number") {
      if (Number.isNaN(a) || Number.isNaN(b))
        return false;
      return a === b;
    }
    if (typeof a === "object" && typeof b === "object")
      return a === b;
    return a === b;
  }
  abstractEquals(a, b) {
    if (a === undefined && b === undefined)
      return true;
    if (a === null && b === null)
      return true;
    if (a === undefined && b === null)
      return true;
    if (a === null && b === undefined)
      return true;
    if (typeof a === "number" && typeof b === "string")
      return this.abstractEquals(a, this.toNumber(b));
    if (typeof a === "string" && typeof b === "number")
      return this.abstractEquals(this.toNumber(a), b);
    if (typeof a === "boolean")
      return this.abstractEquals(this.toNumber(a), b);
    if (typeof b === "boolean")
      return this.abstractEquals(a, this.toNumber(b));
    if ((typeof a === "number" || typeof a === "string" || typeof a === "bigint" || typeof a === "symbol") && (b !== null && typeof b === "object")) {
      const prim = this.toPrimitive(b, "number");
      return this.abstractEquals(a, prim);
    }
    if (a !== null && typeof a === "object" && (typeof b === "number" || typeof b === "string" || typeof b === "bigint" || typeof b === "symbol")) {
      const prim = this.toPrimitive(a, "number");
      return this.abstractEquals(prim, b);
    }
    if (typeof a === "bigint" && typeof b === "string") {
      const n = stringToNumber(b);
      if (Number.isNaN(n))
        return false;
      return this.abstractEquals(a, this.toBigInt(n));
    }
    if (typeof a === "string" && typeof b === "bigint") {
      return this.abstractEquals(b, a);
    }
    return a === b;
  }
  instanceOf(left, right) {
    if (right === null || typeof right !== "object" || !right.fn) {
      this.throwError("TypeError", "Right-hand side of instanceof is not callable");
    }
    const hasInstance = this.getProperty(right, wellKnownSymbols.hasInstance);
    if (typeof hasInstance === "object" && hasInstance !== null && hasInstance.fn) {
      return this.toBoolean(this.callFunction(hasInstance, right, [left]));
    }
    if (typeof left !== "object" || left === null)
      return false;
    const protoVal = this.getProperty(right, "prototype");
    if (protoVal === null || typeof protoVal !== "object") {
      this.throwError("TypeError", "Right-hand side of 'instanceof' has non-object prototype");
    }
    let obj = left;
    while (obj !== null) {
      if (obj === protoVal)
        return true;
      obj = obj.proto;
    }
    return false;
  }
  execStatementList(stmts, frame) {
    for (const stmt of stmts) {
      this.execStmt(stmt, frame);
    }
  }
  execStmt(stmt, frame) {
    this.tick();
    switch (stmt.t) {
      case "Program":
        this.execStatementList(stmt.body, frame);
        return;
      case "VarDecl":
        this.execVarDecl(stmt, frame);
        return;
      case "FuncDecl":
        return;
      case "ClassDecl": {
        const value = this.evalClass(stmt.cls, frame);
        this.initializeBinding(stmt.name, value, frame);
        return;
      }
      case "ExprStmt":
        this.evalExpr(stmt.expr, frame);
        return;
      case "Block": {
        const env = new Env(frame.env);
        this.declareLexicalBlock(stmt.body, env, "block");
        const inner = { ...frame, env };
        this.execStatementList(stmt.body, inner);
        return;
      }
      case "Empty":
      case "Debugger":
        return;
      case "If":
        if (this.toBoolean(this.evalExpr(stmt.test, frame))) {
          this.execStmt(stmt.cons, frame);
        } else if (stmt.alt) {
          this.execStmt(stmt.alt, frame);
        }
        return;
      case "While":
        this.execWhile(stmt, frame);
        return;
      case "DoWhile":
        this.execDoWhile(stmt, frame);
        return;
      case "For":
        this.execFor(stmt, frame);
        return;
      case "ForIn":
        this.execForIn(stmt, frame);
        return;
      case "ForOf":
        this.execForOf(stmt, frame);
        return;
      case "Switch":
        this.execSwitch(stmt, frame);
        return;
      case "Return": {
        const value = stmt.arg ? this.evalExpr(stmt.arg, frame) : undefined;
        throw new ReturnSignal(value);
      }
      case "Throw":
        throw new ThrowSignal(this.evalExpr(stmt.arg, frame));
      case "Try":
        this.execTry(stmt, frame);
        return;
      case "Break":
        throw new BreakSignal(stmt.label);
      case "Continue":
        throw new ContinueSignal(stmt.label);
      case "Labeled":
        this.execLabeled(stmt, frame);
        return;
      default:
        this.throwError("SyntaxError", `Unsupported statement kind: ${stmt.t}`);
    }
  }
  execVarDecl(stmt, frame) {
    for (const d of stmt.decls) {
      if (stmt.kind === "var" && d.init === null)
        continue;
      let value = undefined;
      if (d.init !== null) {
        value = this.evalExpr(d.init, frame);
      } else if (stmt.kind === "const") {
        this.throwError("SyntaxError", "Missing initializer in const declaration");
      }
      if (stmt.kind === "var") {
        this.bindVarPattern(d.id, value, frame.env);
      } else {
        this.bindDeclarationPattern(d.id, value, frame.env, stmt.kind);
      }
    }
  }
  bindVarPattern(p, value, env) {
    switch (p.t) {
      case "IdentPat": {
        const b = env.bindings.get(p.name);
        if (b && b.globalObj && b.globalName) {
          this.setProperty(b.globalObj, b.globalName, value, b.globalObj, false);
        } else if (b) {
          b.value = value;
          b.initialized = true;
        } else {
          env.bindings.set(p.name, { value, mutable: true, initialized: true, globalObj: null, globalName: null });
        }
        return;
      }
      case "ArrayPat":
      case "ObjectPat":
        this.destructure(p, value, {
          env,
          strict: this.strict,
          mode: "var"
        });
        return;
    }
  }
  bindDeclarationPattern(p, value, env, kind) {
    if (p.t === "IdentPat") {
      const existing = env.bindings.get(p.name);
      if (existing && !existing.globalObj) {
        existing.value = value;
        existing.initialized = true;
        existing.mutable = kind === "let";
        return;
      }
      env.bindings.set(p.name, { value, mutable: kind === "let", initialized: true, globalObj: null, globalName: null });
      return;
    }
    this.destructure(p, value, { env, strict: this.strict, mode: kind });
  }
  initializeBinding(name, value, frame) {
    let env = frame.env;
    while (env !== null) {
      const b = env.bindings.get(name);
      if (b) {
        if (b.initialized && !b.mutable) {
          this.throwError("TypeError", `Assignment to constant variable '${name}'`);
        }
        b.value = value;
        b.initialized = true;
        return;
      }
      env = env.parent;
    }
    this.throwError("ReferenceError", `${name} is not defined`);
  }
  execLabeled(stmt, frame) {
    const labels = [stmt.label, ...frame.labels];
    const isLoop = ["While", "DoWhile", "For", "ForIn", "ForOf"].includes(stmt.body.t);
    if (isLoop) {
      const inner = { ...frame, labels, ownLabels: [stmt.label, ...frame.ownLabels] };
      this.execStmt(stmt.body, inner);
      return;
    }
    try {
      const inner = { ...frame, labels };
      this.execStmt(stmt.body, inner);
    } catch (e) {
      if (e instanceof BreakSignal && e.label === stmt.label)
        return;
      if (e instanceof ContinueSignal && e.label === stmt.label)
        return;
      throw e;
    }
  }
  loopGuard(fn, frame) {
    try {
      fn();
    } catch (e) {
      if (e instanceof BreakSignal && (e.label === null || frame.ownLabels.includes(e.label)))
        return;
      throw e;
    }
  }
  execWhile(stmt, frame) {
    this.loopGuard(() => {
      while (this.toBoolean(this.evalExpr(stmt.test, frame))) {
        try {
          this.execStmt(stmt.body, { ...frame, ownLabels: [] });
        } catch (e) {
          if (e instanceof ContinueSignal && (e.label === null || frame.ownLabels.includes(e.label)))
            continue;
          throw e;
        }
      }
    }, frame);
  }
  execDoWhile(stmt, frame) {
    this.loopGuard(() => {
      for (;; ) {
        try {
          this.execStmt(stmt.body, { ...frame, ownLabels: [] });
        } catch (e) {
          if (!(e instanceof ContinueSignal && (e.label === null || frame.ownLabels.includes(e.label))))
            throw e;
        }
        if (!this.toBoolean(this.evalExpr(stmt.test, frame)))
          break;
      }
    }, frame);
  }
  execFor(stmt, frame) {
    let loopEnv = new Env(frame.env);
    if (stmt.init && stmt.init.t === "VarDecl") {
      if (stmt.init.kind !== "var") {
        this.declareLexicalBlock([stmt.init], loopEnv, "for-head");
      }
      this.execStmt(stmt.init, { ...frame, env: loopEnv });
    } else if (stmt.init) {
      this.evalExpr(stmt.init, frame);
    }
    const isLexical = stmt.init !== null && stmt.init.t === "VarDecl" && stmt.init.kind !== "var";
    const bodyFrame = { ...frame, env: loopEnv, ownLabels: [] };
    this.loopGuard(() => {
      for (;; ) {
        if (stmt.test !== null && !this.toBoolean(this.evalExpr(stmt.test, bodyFrame)))
          break;
        try {
          this.execStmt(stmt.body, bodyFrame);
        } catch (e) {
          if (!(e instanceof ContinueSignal && (e.label === null || frame.ownLabels.includes(e.label))))
            throw e;
        }
        if (isLexical) {
          const next = new Env(frame.env);
          for (const [name, b] of loopEnv.bindings) {
            next.bindings.set(name, { ...b });
          }
          loopEnv = next;
          bodyFrame.env = next;
        }
        if (stmt.update !== null)
          this.evalExpr(stmt.update, bodyFrame);
      }
    }, frame);
  }
  execForIn(stmt, frame) {
    const right = this.evalExpr(stmt.right, frame);
    if (right === null || right === undefined)
      return;
    const obj = this.toObject(right);
    const keys = this.forInKeys(obj);
    this.loopGuard(() => {
      for (const key of keys) {
        const iterEnv = stmt.declKind && stmt.declKind !== "var" ? new Env(frame.env) : frame.env;
        const bodyFrame = { ...frame, env: iterEnv, ownLabels: [] };
        this.bindLoopTarget(stmt.target, stmt.declKind, key, bodyFrame, iterEnv);
        try {
          this.execStmt(stmt.body, bodyFrame);
        } catch (e) {
          if (e instanceof ContinueSignal && (e.label === null || frame.ownLabels.includes(e.label)))
            continue;
          throw e;
        }
      }
    }, frame);
  }
  execForOf(stmt, frame) {
    const right = this.evalExpr(stmt.right, frame);
    const iterator = this.getIteratorLike(right);
    this.loopGuard(() => {
      for (;; ) {
        this.tick();
        const step = iterator.next();
        if (step.done)
          break;
        const iterEnv = stmt.declKind && stmt.declKind !== "var" ? new Env(frame.env) : frame.env;
        const bodyFrame = { ...frame, env: iterEnv, ownLabels: [] };
        this.bindLoopTarget(stmt.target, stmt.declKind, step.value, bodyFrame, iterEnv);
        try {
          this.execStmt(stmt.body, bodyFrame);
        } catch (e) {
          if (e instanceof ContinueSignal && (e.label === null || frame.ownLabels.includes(e.label)))
            continue;
          throw e;
        }
      }
    }, frame);
  }
  bindLoopTarget(target, declKind, value, frame, env) {
    if (declKind !== null) {
      const kind = declKind;
      if (target.t === "IdentPat") {
        if (kind === "var") {
          const b = env.bindings.get(target.name);
          if (b) {
            if (b.globalObj && b.globalName)
              this.setProperty(b.globalObj, b.globalName, value, b.globalObj, false);
            else
              b.value = value;
          } else {
            env.bindings.set(target.name, { value, mutable: true, initialized: true, globalObj: null, globalName: null });
          }
        } else {
          env.bindings.set(target.name, { value, mutable: kind === "let", initialized: true, globalObj: null, globalName: null });
        }
        return;
      }
      if (kind === "var") {
        this.bindVarPattern(target, value, env);
      } else {
        this.destructure(target, value, { env, strict: this.strict, mode: kind });
      }
      return;
    }
    if (target.t === "Ident") {
      this.assignIdentifier(target.name, value, frame);
      return;
    }
    if (target.t === "Member") {
      const container = this.evalExpr(target.obj, frame);
      const key = target.computed ? this.toPropertyKey(this.evalExpr(target.prop, frame)) : target.propName;
      this.setProperty(container, key, value, container, frame.strict);
      return;
    }
    this.destructure(target, value, { env: frame.env, strict: frame.strict, mode: "assign" });
  }
  forInKeys(obj) {
    const seen = new Set;
    const out = [];
    let cur = obj;
    while (cur !== null) {
      for (const key of this.ownEnumerableKeys(cur)) {
        if (typeof key === "string" && !seen.has(key)) {
          seen.add(key);
          out.push(key);
        }
      }
      cur = cur.proto;
    }
    return out;
  }
  execSwitch(stmt, frame) {
    const disc = this.evalExpr(stmt.disc, frame);
    const env = new Env(frame.env);
    const bodyStmts = [];
    for (const c of stmt.cases)
      bodyStmts.push(...c.body);
    this.declareLexicalBlock(bodyStmts, env, "switch");
    const inner = { ...frame, env };
    let start = -1;
    let defaultIdx = -1;
    for (let i = 0;i < stmt.cases.length; i++) {
      const c = stmt.cases[i];
      if (c.test === null) {
        defaultIdx = i;
        continue;
      }
      const v = this.evalExpr(c.test, inner);
      if (this.strictEquals(disc, v)) {
        start = i;
        break;
      }
    }
    if (start === -1 && defaultIdx !== -1)
      start = defaultIdx;
    if (start === -1)
      return;
    try {
      for (let i = start;i < stmt.cases.length; i++) {
        this.execStatementList(stmt.cases[i].body, inner);
      }
    } catch (e) {
      if (e instanceof BreakSignal && e.label === null)
        return;
      throw e;
    }
  }
  execTry(stmt, frame) {
    let abrupt = null;
    try {
      const benv = new Env(frame.env);
      this.declareLexicalBlock(stmt.block.body, benv, "try");
      this.execStatementList(stmt.block.body, { ...frame, env: benv });
    } catch (e) {
      abrupt = e;
    }
    if (abrupt instanceof ThrowSignal && stmt.handler !== null) {
      const thrown = abrupt.value;
      abrupt = null;
      try {
        const henv = new Env(frame.env);
        if (stmt.handler.param !== null) {
          this.bindCatchParam(stmt.handler.param, thrown, henv, frame);
        }
        this.execStatementList(stmt.handler.body.body, { ...frame, env: henv });
      } catch (e) {
        abrupt = e;
      }
    }
    if (stmt.finalizer !== null) {
      try {
        const fenv = new Env(frame.env);
        this.declareLexicalBlock(stmt.finalizer.body, fenv, "finally");
        this.execStatementList(stmt.finalizer.body, { ...frame, env: fenv });
      } catch (finE) {
        throw finE;
      }
    }
    if (abrupt !== null)
      throw abrupt;
  }
  bindCatchParam(param, value, env, frame) {
    if (param.t === "IdentPat") {
      env.bindings.set(param.name, { value, mutable: true, initialized: true, globalObj: null, globalName: null });
      return;
    }
    this.destructure(param, value, { env, frame, mode: "let" });
  }
  evalExpr(expr, frame) {
    this.tick();
    switch (expr.t) {
      case "Num":
        return expr.value;
      case "BigIntLit":
        return expr.value;
      case "Str":
        return expr.value;
      case "Bool":
        return expr.value;
      case "Null":
        return null;
      case "Ident":
        return this.resolveIdentifier(expr.name, frame);
      case "This": {
        if (frame.thisBox !== null) {
          if (!frame.thisBox.initialized) {
            this.throwError("ReferenceError", "Must call super constructor before accessing 'this'");
          }
          return frame.thisBox.value;
        }
        return frame.thisValue;
      }
      case "Template": {
        let out = expr.quasis[0] ?? "";
        for (let i = 0;i < expr.exprs.length; i++) {
          out += this.esToString(this.evalExpr(expr.exprs[i], frame));
          out += expr.quasis[i + 1] ?? "";
        }
        return out;
      }
      case "ArrayLit":
        return this.evalArrayLiteral(expr, frame);
      case "ObjLit":
        return this.evalObjectLiteral(expr, frame);
      case "Func":
        return this.createFunction(expr, frame.env, expr.name, {
          isMethod: false,
          lexicalThis: frame.thisBox !== null ? frame.thisBox.value : frame.thisValue
        });
      case "Class":
        return this.evalClass(expr, frame);
      case "Member":
      case "Call":
        return this.evalMemberCallChain(expr, frame);
      case "New": {
        const ctor = this.evalExpr(expr.callee, frame);
        const args = [];
        for (const a of expr.args) {
          if (a.t === "Spread") {
            const spreadVal = this.evalExpr(a.arg, frame);
            for (const item of this.getIteratorLike(spreadVal))
              args.push(item);
          } else {
            args.push(this.evalExpr(a, frame));
          }
        }
        return this.construct(ctor, args);
      }
      case "SuperMember":
        return this.evalSuperMember(expr, frame);
      case "SuperCall":
        return this.evalSuperCall(expr, frame);
      case "Unary":
        return this.evalUnary(expr, frame);
      case "Update":
        return this.evalUpdate(expr, frame);
      case "Bin": {
        if (expr.op === "in") {
          const key = this.evalExpr(expr.left, frame);
          const target = this.evalExpr(expr.right, frame);
          return this.hasProperty(target, this.toPropertyKey(key));
        }
        if (expr.op === "instanceof") {
          const l2 = this.evalExpr(expr.left, frame);
          const r2 = this.evalExpr(expr.right, frame);
          return this.instanceOf(l2, r2);
        }
        const l = this.evalExpr(expr.left, frame);
        const r = this.evalExpr(expr.right, frame);
        return this.binaryOp(expr.op, l, r);
      }
      case "Logic": {
        const l = this.evalExpr(expr.left, frame);
        if (expr.op === "&&" && !this.toBoolean(l))
          return l;
        if (expr.op === "||" && this.toBoolean(l))
          return l;
        if (expr.op === "??" && l !== null && l !== undefined)
          return l;
        return this.evalExpr(expr.right, frame);
      }
      case "Cond":
        return this.toBoolean(this.evalExpr(expr.test, frame)) ? this.evalExpr(expr.cons, frame) : this.evalExpr(expr.alt, frame);
      case "Assign":
        return this.evalAssign(expr, frame);
      case "Seq": {
        let last = undefined;
        for (const e of expr.exprs)
          last = this.evalExpr(e, frame);
        return last;
      }
      case "IdentPat":
      case "ArrayPat":
      case "ObjectPat":
        this.throwError("SyntaxError", "destructuring pattern used as an expression");
      default: {
        this.throwError("SyntaxError", `Unsupported expression kind: ${expr.t}`);
      }
    }
  }
  evalArrayLiteral(expr, frame) {
    const arr = this.createArray();
    let len = 0;
    for (const el of expr.elems) {
      if (el === null) {
        len++;
        continue;
      }
      if (el.t === "Spread") {
        const it = this.getIteratorLike(this.evalExpr(el.arg, frame));
        for (;; ) {
          this.tick();
          const step = it.next();
          if (step.done)
            break;
          arr.properties.set(String(len), dataProp(step.value));
          len++;
        }
      } else {
        arr.properties.set(String(len), dataProp(this.evalExpr(el, frame)));
        len++;
      }
    }
    arr.properties.set("length", this.lenProp(len));
    return arr;
  }
  evalObjectLiteral(expr, frame) {
    const obj = new JSObject("object", this.objectProto);
    const lexicalThis = frame.thisBox !== null ? frame.thisBox.value : frame.thisValue;
    for (const p of expr.props) {
      if (p.t === "spread") {
        const src = this.evalExpr(p.arg, frame);
        if (src !== null && src !== undefined) {
          const srcObj = this.toObject(src);
          for (const k of this.ownEnumerableKeys(srcObj)) {
            const v = this.getProperty(srcObj, k);
            this.defineOwnProperty(obj, k, dataProp(v));
          }
        }
        continue;
      }
      const key = p.computed ? this.toPropertyKey(this.evalExpr(p.key.expr, frame)) : this.staticPropKey(p.key);
      if (p.t === "kv") {
        obj.properties.set(key, dataProp(this.evalExpr(p.value, frame)));
      } else if (p.t === "shorthand") {
        obj.properties.set(key, dataProp(this.resolveIdentifier(p.key.name, frame)));
      } else if (p.t === "method") {
        const fn = this.createFunction(p.fn, frame.env, this.propKeyName(p.key), {
          isMethod: true,
          lexicalThis,
          homeObject: obj
        });
        obj.properties.set(key, dataProp(fn));
      } else if (p.t === "get" || p.t === "set") {
        const fn = this.createFunction(p.fn, frame.env, this.propKeyName(p.key), {
          isMethod: true,
          lexicalThis,
          homeObject: obj
        });
        const existing = obj.properties.get(key);
        let getter = existing && existing.kind === "accessor" ? existing.getter : null;
        let setter = existing && existing.kind === "accessor" ? existing.setter : null;
        if (p.t === "get")
          getter = fn;
        else
          setter = fn;
        obj.properties.set(key, { kind: "accessor", getter, setter, enumerable: true, configurable: true });
      }
    }
    return obj;
  }
  staticPropKey(key) {
    switch (key.t) {
      case "ident":
        return key.name;
      case "str":
        return key.value;
      case "num":
        return numToStr(key.value);
      case "computed":
        return "<computed>";
    }
  }
  propKeyName(key) {
    switch (key.t) {
      case "ident":
        return key.name;
      case "str":
        return key.value;
      case "num":
        return numToStr(key.value);
      case "computed":
        return "";
    }
  }
  evalMemberCallChain(expr, frame) {
    const chain = [];
    let cur = expr;
    while (cur.t === "Member" || cur.t === "Call") {
      chain.unshift(cur);
      cur = cur.t === "Member" ? cur.obj : cur.callee;
    }
    let value;
    let thisArg = undefined;
    if (cur.t === "SuperMember") {
      value = this.evalSuperMember(cur, frame);
      thisArg = frame.thisBox !== null ? frame.thisBox.value : frame.thisValue;
    } else {
      value = this.evalExpr(cur, frame);
    }
    for (const step of chain) {
      if (step.t === "Member") {
        if (step.optional && (value === null || value === undefined))
          return;
        const key = step.computed ? this.toPropertyKey(this.evalExpr(step.prop, frame)) : step.propName;
        thisArg = value;
        value = this.getProperty(value, key);
      } else {
        if (step.optional && (value === null || value === undefined))
          return;
        const args = this.evalArguments(step.args, frame);
        value = this.callFunction(value, thisArg, args);
        thisArg = undefined;
      }
    }
    return value;
  }
  evalArguments(args, frame) {
    const out = [];
    for (const a of args) {
      if (a.t === "Spread") {
        const it = this.getIteratorLike(this.evalExpr(a.arg, frame));
        for (;; ) {
          this.tick();
          const step = it.next();
          if (step.done)
            break;
          out.push(step.value);
        }
      } else {
        out.push(this.evalExpr(a, frame));
      }
    }
    return out;
  }
  evalSuperMember(expr, frame) {
    const home = frame.homeObject;
    if (home === null || home.proto === null) {
      this.throwError("SyntaxError", "'super' keyword used outside a class method");
    }
    const key = expr.computed ? this.toPropertyKey(this.evalExpr(expr.prop, frame)) : expr.propName;
    return this.getProperty(home.proto, key);
  }
  evalSuperCall(expr, frame) {
    const fn = frame.fn;
    if (fn === null || fn.fn === null || fn.fn.kind !== "class-ctor" || frame.thisBox === null) {
      this.throwError("TypeError", "super constructor call outside a class constructor");
    }
    if (frame.thisBox.superCalled) {
      this.throwError("ReferenceError", "super constructor may only be called once");
    }
    const args = this.evalArguments(expr.args, frame);
    const superCtor = fn.fn.superCtor;
    if (superCtor === null) {
      this.throwError("TypeError", "class has no superclass");
    }
    const sd = superCtor.fn;
    if (sd !== null && (sd.kind === "class-ctor" || sd.kind === "user")) {
      const ntProtoSrc = frame.newTarget !== null && frame.newTarget.properties.has("prototype") ? frame.newTarget.properties.get("prototype").value : superCtor.properties.has("prototype") ? superCtor.properties.get("prototype").value : this.objectProto;
      const thisObj = ntProtoSrc !== null && typeof ntProtoSrc === "object" ? new JSObject("object", ntProtoSrc) : new JSObject("object", this.objectProto);
      this.invokeUserFn(superCtor, sd, thisObj, args, true, thisObj, frame.newTarget);
      frame.thisBox.value = thisObj;
      frame.thisBox.initialized = true;
      frame.thisBox.superCalled = true;
      return;
    }
    this.throwError("TypeError", "super() to a builtin constructor is not supported by BScript");
  }
  evalUnary(expr, frame) {
    if (expr.op === "typeof" && expr.arg.t === "Ident") {
      const v2 = this.tryResolve(expr.arg.name, frame);
      if (v2 === UNRESOLVED)
        return "undefined";
      return this.typeOfValue(v2);
    }
    if (expr.op === "delete") {
      if (expr.arg.t === "Member") {
        const obj = this.evalExpr(expr.arg.obj, frame);
        const key = expr.arg.computed ? this.toPropertyKey(this.evalExpr(expr.arg.prop, frame)) : expr.arg.propName;
        return this.deleteProperty(obj, key, frame.strict);
      }
      if (expr.arg.t === "Ident") {
        return this.deleteIdentifier(expr.arg.name, frame);
      }
      this.evalExpr(expr.arg, frame);
      return true;
    }
    const v = this.evalExpr(expr.arg, frame);
    switch (expr.op) {
      case "!":
        return !this.toBoolean(v);
      case "~":
        return ~this.toInt32(v);
      case "+":
        return this.toNumber(v);
      case "-":
        return -this.toNumber(v);
      case "typeof":
        return this.typeOfValue(v);
      case "void":
        return;
    }
  }
  evalUpdate(expr, frame) {
    const step = expr.op === "++" ? 1 : -1;
    if (expr.arg.t === "Ident") {
      const old2 = this.toNumber(this.resolveIdentifier(expr.arg.name, frame));
      const next2 = old2 + step;
      this.assignIdentifier(expr.arg.name, next2, frame);
      return expr.prefix ? next2 : old2;
    }
    if (expr.arg.t === "SuperMember") {
      const home = frame.homeObject;
      if (home === null || home.proto === null) {
        this.throwError("SyntaxError", "'super' keyword used outside a class method");
      }
      const key2 = expr.arg.computed ? this.toPropertyKey(this.evalExpr(expr.arg.prop, frame)) : expr.arg.propName;
      const old2 = this.toNumber(this.getProperty(home.proto, key2));
      const next2 = old2 + step;
      this.setProperty(home.proto, key2, next2, frame.thisBox !== null ? frame.thisBox.value : frame.thisValue, frame.strict);
      return expr.prefix ? next2 : old2;
    }
    const obj = this.evalExpr(expr.arg.obj, frame);
    const key = expr.arg.computed ? this.toPropertyKey(this.evalExpr(expr.arg.prop, frame)) : expr.arg.propName;
    const old = this.toNumber(this.getProperty(obj, key));
    const next = old + step;
    this.setProperty(obj, key, next, obj, frame.strict);
    return expr.prefix ? next : old;
  }
  binaryOp(op, l, r) {
    switch (op) {
      case "+": {
        const lp = this.toPrimitive(l, "default");
        const rp = this.toPrimitive(r, "default");
        if (typeof lp === "string" || typeof rp === "string") {
          return this.esToString(lp) + this.esToString(rp);
        }
        if (typeof lp === "bigint" && typeof rp === "bigint")
          return lp + rp;
        if (typeof lp === "bigint" || typeof rp === "bigint") {
          this.throwError("TypeError", "Cannot mix BigInt and other types, use explicit conversions");
        }
        return this.toNumber(lp) + this.toNumber(rp);
      }
      case "-": {
        if (typeof l === "bigint" && typeof r === "bigint")
          return l - r;
        if (typeof l === "bigint" || typeof r === "bigint")
          this.throwError("TypeError", "Cannot mix BigInt and other types, use explicit conversions");
        return this.toNumber(l) - this.toNumber(r);
      }
      case "*": {
        if (typeof l === "bigint" && typeof r === "bigint")
          return l * r;
        if (typeof l === "bigint" || typeof r === "bigint")
          this.throwError("TypeError", "Cannot mix BigInt and other types, use explicit conversions");
        return this.toNumber(l) * this.toNumber(r);
      }
      case "/": {
        if (typeof l === "bigint" && typeof r === "bigint") {
          if (r === 0n)
            this.throwError("RangeError", "Division by zero");
          return l / r;
        }
        if (typeof l === "bigint" || typeof r === "bigint")
          this.throwError("TypeError", "Cannot mix BigInt and other types, use explicit conversions");
        return this.toNumber(l) / this.toNumber(r);
      }
      case "%": {
        if (typeof l === "bigint" && typeof r === "bigint") {
          if (r === 0n)
            this.throwError("RangeError", "Division by zero");
          return l % r;
        }
        if (typeof l === "bigint" || typeof r === "bigint")
          this.throwError("TypeError", "Cannot mix BigInt and other types, use explicit conversions");
        return this.toNumber(l) % this.toNumber(r);
      }
      case "**": {
        if (typeof l === "bigint" && typeof r === "bigint") {
          if (r < 0n)
            this.throwError("RangeError", "Exponent must be non-negative");
          return l ** r;
        }
        if (typeof l === "bigint" || typeof r === "bigint")
          this.throwError("TypeError", "Cannot mix BigInt and other types, use explicit conversions");
        return Math.pow(this.toNumber(l), this.toNumber(r));
      }
      case "<<": {
        if (typeof l === "bigint" && typeof r === "bigint")
          return l << r;
        if (typeof l === "bigint" || typeof r === "bigint")
          this.throwError("TypeError", "Cannot mix BigInt and other types, use explicit conversions");
        return this.toInt32(l) << (this.toUint32(r) & 31);
      }
      case ">>": {
        if (typeof l === "bigint" && typeof r === "bigint")
          return l >> r;
        if (typeof l === "bigint" || typeof r === "bigint")
          this.throwError("TypeError", "Cannot mix BigInt and other types, use explicit conversions");
        return this.toInt32(l) >> (this.toUint32(r) & 31);
      }
      case ">>>": {
        if (typeof l === "bigint" || typeof r === "bigint")
          this.throwError("TypeError", "BigInts have no unsigned right shift, use >> instead");
        return this.toUint32(l) >>> (this.toUint32(r) & 31);
      }
      case "&": {
        if (typeof l === "bigint" && typeof r === "bigint")
          return l & r;
        if (typeof l === "bigint" || typeof r === "bigint")
          this.throwError("TypeError", "Cannot mix BigInt and other types, use explicit conversions");
        return this.toInt32(l) & this.toInt32(r);
      }
      case "|": {
        if (typeof l === "bigint" && typeof r === "bigint")
          return l | r;
        if (typeof l === "bigint" || typeof r === "bigint")
          this.throwError("TypeError", "Cannot mix BigInt and other types, use explicit conversions");
        return this.toInt32(l) | this.toInt32(r);
      }
      case "^": {
        if (typeof l === "bigint" && typeof r === "bigint")
          return l ^ r;
        if (typeof l === "bigint" || typeof r === "bigint")
          this.throwError("TypeError", "Cannot mix BigInt and other types, use explicit conversions");
        return this.toInt32(l) ^ this.toInt32(r);
      }
      case "<":
      case ">":
      case "<=":
      case ">=":
        return this.abstractRelational(op, l, r);
      case "==":
        return this.abstractEquals(l, r);
      case "!=":
        return !this.abstractEquals(l, r);
      case "===":
        return this.strictEquals(l, r);
      case "!==":
        return !this.strictEquals(l, r);
    }
  }
  abstractRelational(op, l, r) {
    const lp = this.toPrimitive(l, "number");
    const rp = this.toPrimitive(r, "number");
    if (typeof lp === "string" && typeof rp === "string") {
      return op === "<" ? lp < rp : op === ">" ? lp > rp : op === "<=" ? lp <= rp : lp >= rp;
    }
    const ln = this.toNumber(lp);
    const rn = this.toNumber(rp);
    if (Number.isNaN(ln) || Number.isNaN(rn))
      return false;
    return op === "<" ? ln < rn : op === ">" ? ln > rn : op === "<=" ? ln <= rn : ln >= rn;
  }
  evalAssign(expr, frame) {
    if (expr.op === "=") {
      if (expr.left.t === "Ident") {
        const v2 = this.evalExpr(expr.right, frame);
        this.assignIdentifier(expr.left.name, v2, frame);
        return v2;
      }
      if (expr.left.t === "Member") {
        const obj = this.evalExpr(expr.left.obj, frame);
        const key = expr.left.computed ? this.toPropertyKey(this.evalExpr(expr.left.prop, frame)) : expr.left.propName;
        const v2 = this.evalExpr(expr.right, frame);
        this.setProperty(obj, key, v2, obj, frame.strict);
        return v2;
      }
      if (expr.left.t === "SuperMember") {
        const home = frame.homeObject;
        if (home === null || home.proto === null) {
          this.throwError("SyntaxError", "'super' keyword used outside a class method");
        }
        const key = expr.left.computed ? this.toPropertyKey(this.evalExpr(expr.left.prop, frame)) : expr.left.propName;
        const v2 = this.evalExpr(expr.right, frame);
        this.setProperty(home.proto, key, v2, frame.thisBox !== null ? frame.thisBox.value : frame.thisValue, frame.strict);
        return v2;
      }
      const v = this.evalExpr(expr.right, frame);
      this.destructure(expr.left, v, { env: frame.env, frame, mode: "assign" });
      return v;
    }
    const isLogical = expr.op === "&&=" || expr.op === "||=" || expr.op === "??=";
    if (expr.left.t === "Ident") {
      const name = expr.left.name;
      const cur = this.resolveIdentifier(name, frame);
      if (isLogical) {
        if (expr.op === "&&=" && !this.toBoolean(cur))
          return cur;
        if (expr.op === "||=" && this.toBoolean(cur))
          return cur;
        if (expr.op === "??=" && cur !== null && cur !== undefined)
          return cur;
      }
      const v = this.evalExpr(expr.right, frame);
      const result = isLogical ? v : this.binaryOp(this.compoundOp(expr.op), cur, v);
      this.assignIdentifier(name, result, frame);
      return result;
    }
    if (expr.left.t === "Member") {
      const obj = this.evalExpr(expr.left.obj, frame);
      const key = expr.left.computed ? this.toPropertyKey(this.evalExpr(expr.left.prop, frame)) : expr.left.propName;
      const cur = this.getProperty(obj, key);
      if (isLogical) {
        if (expr.op === "&&=" && !this.toBoolean(cur))
          return cur;
        if (expr.op === "||=" && this.toBoolean(cur))
          return cur;
        if (expr.op === "??=" && cur !== null && cur !== undefined)
          return cur;
      }
      const v = this.evalExpr(expr.right, frame);
      const result = isLogical ? v : this.binaryOp(this.compoundOp(expr.op), cur, v);
      this.setProperty(obj, key, result, obj, frame.strict);
      return result;
    }
    if (expr.left.t === "SuperMember") {
      const home = frame.homeObject;
      if (home === null || home.proto === null) {
        this.throwError("SyntaxError", "'super' keyword used outside a class method");
      }
      const key = expr.left.computed ? this.toPropertyKey(this.evalExpr(expr.left.prop, frame)) : expr.left.propName;
      const cur = this.getProperty(home.proto, key);
      if (isLogical) {
        if (expr.op === "&&=" && !this.toBoolean(cur))
          return cur;
        if (expr.op === "||=" && this.toBoolean(cur))
          return cur;
        if (expr.op === "??=" && cur !== null && cur !== undefined)
          return cur;
      }
      const v = this.evalExpr(expr.right, frame);
      const result = isLogical ? v : this.binaryOp(this.compoundOp(expr.op), cur, v);
      this.setProperty(home.proto, key, result, frame.thisBox !== null ? frame.thisBox.value : frame.thisValue, frame.strict);
      return result;
    }
    this.throwError("SyntaxError", "invalid compound assignment target");
  }
  compoundOp(op) {
    return op.slice(0, -1);
  }
  typeOfValue(v) {
    if (v === undefined)
      return "undefined";
    if (v === null)
      return "object";
    if (typeof v === "number")
      return "number";
    if (typeof v === "string")
      return "string";
    if (typeof v === "boolean")
      return "boolean";
    if (typeof v === "bigint")
      return "bigint";
    if (typeof v === "symbol")
      return "symbol";
    if (v.fn !== null)
      return "function";
    return "object";
  }
  createArray() {
    const arr = new JSObject("array", this.arrayProto);
    arr.properties.set("length", this.lenProp(0));
    return arr;
  }
  lenProp(v) {
    return { kind: "data", value: v, writable: true, enumerable: false, configurable: false };
  }
  callFunction(fn, thisArg, args) {
    this.tick();
    if (fn === null || fn === undefined || typeof fn !== "object") {
      this.throwError("TypeError", `${this.esToString(fn)} is not a function`);
    }
    const data = fn.fn;
    if (data === null) {
      this.throwError("TypeError", "value is not a function");
    }
    if (data.kind === "bound") {
      return this.callFunction(data.boundTarget, data.boundThis, [...data.boundArgs ?? [], ...args]);
    }
    if (data.kind === "builtin") {
      this.depth++;
      try {
        if (this.depth > this.maxCallDepth) {
          this.throwError("RangeError", "Maximum call stack depth exceeded");
        }
        return data.builtin(thisArg, args, this, null);
      } finally {
        this.depth--;
      }
    }
    this.depth++;
    try {
      if (this.depth > this.maxCallDepth) {
        this.throwError("RangeError", "Maximum call stack depth exceeded");
      }
      return this.invokeUserFn(fn, data, thisArg, args, false, undefined, null);
    } finally {
      this.depth--;
    }
  }
  invokeUserFn(fobj, data, thisArg, args, constructMode, constructThis, newTarget = null) {
    const env = new Env(data.env, true);
    const isDerivedCtor = constructMode && data.kind === "class-ctor" && data.derived;
    const box = { value: undefined, initialized: true, superCalled: false };
    let thisValue;
    if (data.arrow) {
      thisValue = data.lexicalThis;
    } else if (data.strict) {
      thisValue = thisArg;
    } else if (constructMode) {
      thisValue = undefined;
    } else {
      thisValue = thisArg === null || thisArg === undefined ? this.globalObj : typeof thisArg === "object" ? thisArg : this.toObject(thisArg);
    }
    if (constructMode && data.kind !== "class-ctor") {
      thisValue = constructThis;
    }
    box.value = thisValue;
    if (isDerivedCtor)
      box.initialized = false;
    const frame = {
      env,
      thisValue,
      fn: fobj,
      thisInitialized: true,
      isClassCtor: data.kind === "class-ctor",
      derived: data.derived,
      superCalled: false,
      strict: data.strict,
      homeObject: data.homeObject,
      labels: [],
      ownLabels: [],
      newTarget,
      thisBox: box
    };
    if (!data.arrow) {
      const argObj = new JSObject("arguments", this.objectProto);
      argObj.properties.set("length", { kind: "data", value: args.length, writable: true, enumerable: false, configurable: true });
      for (let i = 0;i < args.length; i++) {
        argObj.properties.set(String(i), { kind: "data", value: args[i], writable: true, enumerable: true, configurable: true });
      }
      if (!data.strict) {
        argObj.properties.set("callee", { kind: "data", value: fobj, writable: true, enumerable: false, configurable: true });
      }
      argObj.properties.set(wellKnownSymbols.iterator, dataPropNE(this.arrayProto.properties.get(wellKnownSymbols.iterator).value));
      env.bindings.set("arguments", { value: argObj, mutable: true, initialized: true, globalObj: null, globalName: null });
    }
    this.bindParams(data.params, args, env, frame);
    const hasBlockBody = !data.exprBody && data.body !== null;
    if (hasBlockBody) {
      this.hoistFunctionBody(data.body, env);
    }
    if (isDerivedCtor && !hasBlockBody && !data.exprBody) {
      const sup = data.superCtor;
      if (sup === null || sup.fn === null || sup.fn.kind !== "class-ctor" && sup.fn.kind !== "user") {
        this.throwError("TypeError", "implicit super call requires a class or function superclass");
      }
      this.invokeUserFn(sup, sup.fn, thisValue, args, true, thisValue, newTarget);
      box.value = thisValue;
      box.initialized = true;
      box.superCalled = true;
      return thisValue;
    }
    try {
      if (data.exprBody) {
        const v = this.evalExpr(data.body, frame);
        return v;
      }
      if (hasBlockBody) {
        this.execStatementList(data.body.body, frame);
      }
    } catch (e) {
      if (e instanceof ReturnSignal) {
        if (isDerivedCtor && e.value !== undefined && e.value !== null) {
          this.throwError("TypeError", "derived constructor may not return a value");
        }
        if (constructMode && data.kind === "class-ctor" && !data.derived && e.value !== null && typeof e.value === "object") {
          return e.value;
        }
        if (constructMode && data.kind !== "class-ctor" && e.value !== null && typeof e.value === "object") {
          return e.value;
        }
        return e.value;
      }
      if (e instanceof BreakSignal || e instanceof ContinueSignal) {
        this.throwError("SyntaxError", "Illegal break/continue statement");
      }
      throw e;
    }
    if (isDerivedCtor && !box.superCalled) {
      this.throwError("ReferenceError", "Must call super constructor in derived class before accessing 'this' or returning from derived constructor");
    }
    if (constructMode && data.kind === "class-ctor") {
      return box.value;
    }
    return;
  }
  construct(fn, args) {
    this.tick();
    if (fn === null || fn === undefined || typeof fn !== "object") {
      this.throwError("TypeError", `${this.esToString(fn)} is not a constructor`);
    }
    const fobj = fn;
    const data = fobj.fn;
    if (data === null) {
      this.throwError("TypeError", "value is not a constructor");
    }
    if (data.kind === "bound") {
      const boundArgs = [...data.boundArgs ?? [], ...args];
      return this.construct(data.boundTarget, boundArgs);
    }
    if (data.kind === "builtin") {
      if (data.builtinCtor !== undefined) {
        return this.constructBuiltin(data.builtinCtor, args, fobj);
      }
      this.throwError("TypeError", `${data.name} is not a constructor`);
    }
    if (data.arrow || data.kind === "user" && data.isMethod) {
      this.throwError("TypeError", `${data.name === "" ? "function" : data.name} is not a constructor`);
    }
    const protoVal = fobj.properties.has("prototype") ? fobj.properties.get("prototype").value : this.objectProto;
    const thisObj = protoVal !== null && typeof protoVal === "object" ? new JSObject("object", protoVal) : new JSObject("object", this.objectProto);
    this.depth++;
    try {
      if (this.depth > this.maxCallDepth) {
        this.throwError("RangeError", "Maximum call stack depth exceeded");
      }
      return this.invokeUserFn(fobj, data, thisObj, args, true, thisObj, fobj);
    } finally {
      this.depth--;
    }
  }
  bindParams(params, args, env, frame) {
    for (const p of params) {
      for (const name of this.patternNames(p.target)) {
        if (!env.bindings.has(name)) {
          env.bindings.set(name, { value: undefined, mutable: true, initialized: false, globalObj: null, globalName: null });
        }
      }
    }
    let i = 0;
    for (const p of params) {
      if (p.rest) {
        const rest = this.createArray();
        let len = 0;
        for (;i < args.length; i++) {
          rest.properties.set(String(len), dataProp(args[i]));
          len++;
        }
        rest.properties.set("length", this.lenProp(len));
        this.bindParamTarget(p.target, rest, env, frame);
        return;
      }
      let v = i < args.length ? args[i] : undefined;
      if (v === undefined && p.init !== null) {
        v = this.evalExpr(p.init, frame);
      }
      this.bindParamTarget(p.target, v, env, frame);
      i++;
    }
  }
  bindParamTarget(p, v, env, frame) {
    if (p.t === "IdentPat") {
      const b = env.bindings.get(p.name);
      if (b) {
        b.value = v;
        b.initialized = true;
        b.mutable = true;
      } else {
        env.bindings.set(p.name, { value: v, mutable: true, initialized: true, globalObj: null, globalName: null });
      }
      return;
    }
    this.destructure(p, v, { env, frame, mode: "param" });
  }
  createFunction(core, env, name, opts = {}) {
    const fobj = new JSObject("function", this.functionProto);
    let length = opts.length;
    if (length === undefined) {
      length = 0;
      for (const p of core.params) {
        if (p.init !== null || p.rest)
          break;
        length++;
      }
    }
    const fnName = name ?? "";
    fobj.fn = {
      kind: opts.kind ?? "user",
      name: fnName,
      length,
      strict: core.strict || this.strict,
      arrow: core.arrow,
      isMethod: opts.isMethod ?? false,
      params: opts.params ?? core.params,
      body: opts.body !== undefined ? opts.body : core.body,
      exprBody: core.exprBody,
      env,
      lexicalThis: opts.lexicalThis ?? undefined,
      homeObject: opts.homeObject ?? null,
      superCtor: opts.superCtor ?? null,
      derived: opts.derived ?? false
    };
    fobj.properties.set("name", roPropNE(fnName));
    fobj.properties.set("length", roPropNE(length));
    if (!core.arrow && (opts.kind ?? "user") === "user" && !(opts.isMethod ?? false)) {
      const protoObj = new JSObject("object", this.objectProto);
      protoObj.properties.set("constructor", dataPropNE(fobj));
      fobj.properties.set("prototype", { kind: "data", value: protoObj, writable: true, enumerable: false, configurable: false });
    }
    return fobj;
  }
  evalClass(node, frame) {
    let superCtor = null;
    if (node.superClass !== null) {
      const sv = this.evalExpr(node.superClass, frame);
      if (sv === null || typeof sv !== "object" || sv.fn === null) {
        this.throwError("TypeError", "Class extends value is not a constructor or null");
      }
      superCtor = sv;
    }
    const className = node.name ?? "";
    const classEnv = new Env(frame.env);
    let protoBase = this.objectProto;
    if (superCtor !== null) {
      const sp = this.getProperty(superCtor, "prototype");
      if (sp === null || typeof sp !== "object") {
        this.throwError("TypeError", "Class extends value does not have an object '.prototype'");
      }
      protoBase = sp;
    }
    const proto = new JSObject("object", protoBase);
    const ctor = new JSObject("function", superCtor !== null ? superCtor : this.functionProto);
    let ctorElem = null;
    for (const el of node.body) {
      if (el.kind === "ctor") {
        if (ctorElem !== null) {
          this.throwError("SyntaxError", "A class may only have one constructor");
        }
        ctorElem = el;
      }
    }
    let ctorLength = 0;
    if (ctorElem !== null) {
      for (const p of ctorElem.fn.params) {
        if (p.init !== null || p.rest)
          break;
        ctorLength++;
      }
    }
    ctor.fn = {
      kind: "class-ctor",
      name: className,
      length: ctorLength,
      strict: true,
      arrow: false,
      isMethod: false,
      params: ctorElem !== null ? ctorElem.fn.params : [],
      body: ctorElem !== null ? ctorElem.fn.body : null,
      exprBody: false,
      env: classEnv,
      lexicalThis: undefined,
      homeObject: null,
      superCtor,
      derived: superCtor !== null
    };
    ctor.properties.set("name", roPropNE(className));
    ctor.properties.set("length", roPropNE(ctorLength));
    ctor.properties.set("prototype", { kind: "data", value: proto, writable: true, enumerable: false, configurable: false });
    proto.properties.set("constructor", dataPropNE(ctor));
    classEnv.bindings.set(className, { value: ctor, mutable: true, initialized: true, globalObj: null, globalName: null });
    const lexicalThis = frame.thisBox !== null ? frame.thisBox.value : frame.thisValue;
    for (const el of node.body) {
      if (el.kind === "ctor")
        continue;
      const target = el.isStatic ? ctor : proto;
      const key = el.computed ? this.toPropertyKey(this.evalExpr(el.key.expr, frame)) : this.staticPropKey(el.key);
      if (el.kind === "method") {
        const fn = this.createFunction(el.fn, classEnv, this.propKeyName(el.key), {
          isMethod: true,
          lexicalThis,
          homeObject: target,
          superCtor
        });
        this.defineOwnProperty(target, key, dataPropNE(fn));
      } else {
        const fn = this.createFunction(el.fn, classEnv, this.propKeyName(el.key), {
          isMethod: true,
          lexicalThis,
          homeObject: target,
          superCtor
        });
        const existing = target.properties.get(key);
        let getter = existing && existing.kind === "accessor" ? existing.getter : null;
        let setter = existing && existing.kind === "accessor" ? existing.setter : null;
        if (el.kind === "get")
          getter = fn;
        else
          setter = fn;
        this.defineOwnProperty(target, key, { kind: "accessor", getter, setter, enumerable: false, configurable: true });
      }
    }
    return ctor;
  }
  destructure(p, value, ctx) {
    switch (p.t) {
      case "ArrayPat": {
        const it = this.getIteratorLike(value);
        const seen = [];
        for (const el of p.elems) {
          if (el === null) {
            it.next();
            continue;
          }
          if (el.t === "RestPat") {
            const rest = this.createArray();
            let len = 0;
            for (;; ) {
              this.tick();
              const step = it.next();
              if (step.done)
                break;
              rest.properties.set(String(len), dataProp(step.value));
              len++;
            }
            rest.properties.set("length", this.lenProp(len));
            this.destructure(el.target, rest, ctx);
            return;
          }
          let v;
          if (el.t === "DefaultPat") {
            const step = it.next();
            v = step.done ? undefined : step.value;
            if (v === undefined)
              v = this.evalExpr(el.init, ctx.frame);
          } else {
            const step = it.next();
            v = step.done ? undefined : step.value;
          }
          this.destructure(el.t === "DefaultPat" ? el.target : el, v, ctx);
        }
        return;
      }
      case "ObjectPat": {
        const obj = this.toObject(value);
        const used = new Set;
        for (const prop of p.props) {
          if (prop.rest) {
            const restObj = new JSObject("object", this.objectProto);
            for (const k of this.ownEnumerableKeys(obj)) {
              if (!used.has(k)) {
                this.defineOwnProperty(restObj, k, dataProp(this.getProperty(obj, k)));
              }
            }
            this.destructure(prop.value, restObj, ctx);
            return;
          }
          const key = prop.computed ? this.toPropertyKey(this.evalExpr(prop.key.expr, ctx.frame)) : prop.key !== null ? this.staticPropKey(prop.key) : "<null>";
          used.add(key);
          let v = this.getProperty(obj, key);
          if (v === undefined && prop.value.t === "DefaultPat") {
            v = this.evalExpr(prop.value.init, ctx.frame);
            this.destructure(prop.value.target, v, ctx);
          } else {
            this.destructure(prop.value, v, ctx);
          }
        }
        return;
      }
      case "IdentPat":
        this.bindPatternName(p.name, value, ctx);
        return;
    }
  }
  bindPatternName(name, value, ctx) {
    if (ctx.mode === "assign") {
      this.assignIdentifier(name, value, ctx.frame);
      return;
    }
    if (ctx.mode === "var") {
      const b2 = ctx.env.bindings.get(name);
      if (b2 && b2.globalObj && b2.globalName) {
        this.setProperty(b2.globalObj, b2.globalName, value, b2.globalObj, false);
      } else if (b2) {
        b2.value = value;
        b2.initialized = true;
      } else {
        ctx.env.bindings.set(name, { value, mutable: true, initialized: true, globalObj: null, globalName: null });
      }
      return;
    }
    const b = ctx.env.bindings.get(name);
    if (b && !b.globalObj) {
      b.value = value;
      b.initialized = true;
      if (ctx.mode !== "const")
        b.mutable = true;
    } else {
      ctx.env.bindings.set(name, { value, mutable: ctx.mode !== "const", initialized: true, globalObj: null, globalName: null });
    }
  }
  getIteratorLike(v) {
    if (v === null || v === undefined) {
      this.throwError("TypeError", `The iterator is not defined on ${this.esToString(v)} values`);
    }
    if (typeof v === "string") {
      return this.stringIteratorLike(v);
    }
    if (typeof v !== "object") {
      this.throwError("TypeError", `${this.esToString(v)} is not iterable`);
    }
    const obj = v;
    if (obj.kind === "string-object") {
      return this.stringIteratorLike(obj.internal);
    }
    if (obj.kind === "array") {
      return this.arrayIteratorLike(obj);
    }
    if (obj.kind === "map" && obj.internal !== null) {
      const hostEntries = obj.internal.map.entries();
      return {
        next: () => {
          const r = hostEntries.next();
          if (r.done)
            return { done: true, value: undefined };
          const pair = this.createArray();
          pair.properties.set("0", dataProp(r.value[0]));
          pair.properties.set("1", dataProp(r.value[1]));
          pair.properties.set("length", this.lenProp(2));
          return { done: false, value: pair };
        }
      };
    }
    if (obj.kind === "set" && obj.internal !== null) {
      const hostValues = obj.internal.set.values();
      return {
        next: () => {
          const r = hostValues.next();
          if (r.done)
            return { done: true, value: undefined };
          return { done: false, value: r.value };
        }
      };
    }
    const iterMethod = this.getProperty(obj, wellKnownSymbols.iterator);
    if (iterMethod === null || iterMethod === undefined || typeof iterMethod !== "object" || iterMethod.fn === null) {
      this.throwError("TypeError", "value is not iterable");
    }
    const iteratorObj = this.callFunction(iterMethod, obj, []);
    if (iteratorObj === null || iteratorObj === undefined || typeof iteratorObj !== "object") {
      this.throwError("TypeError", "The iterator is not an object");
    }
    const nextFn = this.getProperty(iteratorObj, "next");
    if (nextFn === null || nextFn === undefined || typeof nextFn !== "object" || nextFn.fn === null) {
      this.throwError("TypeError", "iterator.next is not a function");
    }
    return {
      next: () => {
        const result = this.callFunction(nextFn, iteratorObj, []);
        if (result === null || result === undefined || typeof result !== "object") {
          this.throwError("TypeError", "iterator.next() returned a non-object");
        }
        const doneVal = this.getProperty(result, "done");
        const done = this.toBoolean(doneVal);
        return { done, value: done ? undefined : this.getProperty(result, "value") };
      }
    };
  }
  arrayIteratorLike(arr) {
    let index = 0;
    return {
      next: () => {
        this.tick();
        const lenP = arr.properties.get("length");
        const len = lenP && lenP.kind === "data" ? Number(lenP.value) : 0;
        if (index >= len)
          return { done: true, value: undefined };
        const v = this.getProperty(arr, String(index));
        index++;
        return { done: false, value: v };
      }
    };
  }
  stringIteratorLike(s) {
    let i = 0;
    return {
      next: () => {
        this.tick();
        if (i >= s.length)
          return { done: true, value: undefined };
        const cp = s.codePointAt(i);
        i += cp > 65535 ? 2 : 1;
        return { done: false, value: String.fromCodePoint(cp) };
      }
    };
  }
  arrayLikeToArray(v) {
    const obj = this.toObject(v);
    const lenP = obj.properties.get("length");
    const len = this.toLength(lenP && lenP.kind === "data" ? lenP.value : 0);
    const out = [];
    for (let i = 0;i < len; i++) {
      out.push(this.getProperty(obj, String(i)));
    }
    return out;
  }
  mkBuiltin(name, length, impl, ctorName) {
    const f = new JSObject("function", this.functionProto);
    f.fn = {
      kind: "builtin",
      name,
      length,
      strict: true,
      arrow: false,
      isMethod: true,
      params: [],
      body: null,
      exprBody: false,
      env: null,
      lexicalThis: undefined,
      homeObject: null,
      superCtor: null,
      derived: false,
      builtin: impl,
      ...ctorName !== undefined ? { builtinCtor: ctorName } : {}
    };
    f.properties.set("name", roPropNE(name));
    f.properties.set("length", roPropNE(length));
    return f;
  }
  gset(target, key, v, opts) {
    target.properties.set(key, {
      kind: "data",
      value: v,
      writable: opts?.writable ?? true,
      enumerable: opts?.enumerable ?? false,
      configurable: opts?.configurable ?? true
    });
  }
  gfn(target, key, length, impl, ctorName) {
    const f = this.mkBuiltin(typeof key === "string" ? key : String(key), length, impl, ctorName);
    this.gset(target, key, f);
    return f;
  }
  hasOwnProp(obj, key) {
    return obj.properties.has(key);
  }
  arg(args, i) {
    return i < args.length ? args[i] : undefined;
  }
  lenOf(arr) {
    const p = arr.properties.get("length");
    return p && p.kind === "data" ? Number(p.value) : 0;
  }
  objectToStringTagOf(o) {
    if (o === undefined)
      return "Undefined";
    if (o === null)
      return "Null";
    const tag = this.getProperty(o, wellKnownSymbols.toStringTag);
    if (typeof tag === "string")
      return tag;
    if (typeof o === "symbol")
      return "Symbol";
    if (typeof o === "bigint")
      return "BigInt";
    if (typeof o !== "object")
      return "Object";
    const obj = o;
    if (obj.kind === "array")
      return "Array";
    if (obj.fn !== null)
      return "Function";
    if (obj.kind === "error")
      return "Error";
    if (obj.kind === "arguments")
      return "Arguments";
    if (obj.kind === "string-object")
      return "String";
    if (obj.kind === "number-object")
      return "Number";
    if (obj.kind === "boolean-object")
      return "Boolean";
    return "Object";
  }
  ordinaryInstanceOf(left, right) {
    if (right === null || typeof right !== "object" || right.fn === null) {
      this.throwError("TypeError", "Right-hand side of instanceof is not callable");
    }
    if (typeof left !== "object" || left === null)
      return false;
    const protoVal = this.getProperty(right, "prototype");
    if (protoVal === null || typeof protoVal !== "object") {
      this.throwError("TypeError", "Right-hand side of 'instanceof' has non-object prototype");
    }
    let obj = left;
    while (obj !== null) {
      if (obj === protoVal)
        return true;
      obj = obj.proto;
    }
    return false;
  }
  parseDescriptor(descObj) {
    const d = this.toObject(descObj);
    const hasGet = this.hasOwnProp(d, "get");
    const hasSet = this.hasOwnProp(d, "set");
    const enumerable = this.toBoolean(this.getProperty(d, "enumerable"));
    const configurable = this.toBoolean(this.getProperty(d, "configurable"));
    if (hasGet || hasSet) {
      const getter = this.getProperty(d, "get");
      const setter = this.getProperty(d, "set");
      const getterOk = getter === undefined || typeof getter === "object" && getter !== null && getter.fn !== null;
      const setterOk = setter === undefined || typeof setter === "object" && setter !== null && setter.fn !== null;
      if (!getterOk || !setterOk) {
        this.throwError("TypeError", "Getter and setter must be functions");
      }
      return {
        kind: "accessor",
        getter: getter === undefined ? null : getter,
        setter: setter === undefined ? null : setter,
        enumerable,
        configurable
      };
    }
    return {
      kind: "data",
      value: this.getProperty(d, "value"),
      writable: this.toBoolean(this.getProperty(d, "writable")),
      enumerable,
      configurable
    };
  }
  toESValue(v) {
    if (v === undefined || v === null || typeof v === "number" || typeof v === "string" || typeof v === "boolean" || typeof v === "bigint" || typeof v === "symbol") {
      return v;
    }
    if (v instanceof JSObject)
      return v;
    if (Array.isArray(v)) {
      const arr = this.createArray();
      let i = 0;
      for (const el of v) {
        arr.properties.set(String(i), dataProp(this.toESValue(el)));
        i++;
      }
      arr.properties.set("length", this.lenProp(i));
      return arr;
    }
    const obj = new JSObject("object", this.objectProto);
    for (const [k, val] of Object.entries(v)) {
      obj.properties.set(k, dataProp(this.toESValue(val)));
    }
    return obj;
  }
  buildBuiltins() {
    this.objectProto = new JSObject("object", null);
    this.functionProto = new JSObject("function", this.objectProto);
    this.functionProto.fn = {
      kind: "builtin",
      name: "",
      length: 0,
      strict: true,
      arrow: false,
      isMethod: true,
      params: [],
      body: null,
      exprBody: false,
      env: null,
      lexicalThis: undefined,
      homeObject: null,
      superCtor: null,
      derived: false,
      builtin: () => {
        return;
      }
    };
    this.arrayProto = new JSObject("array", this.objectProto);
    this.stringProto = new JSObject("object", this.objectProto);
    this.numberProto = new JSObject("object", this.objectProto);
    this.booleanProto = new JSObject("object", this.objectProto);
    this.symbolProto = new JSObject("object", this.objectProto);
    this.bigintProto = new JSObject("object", this.objectProto);
    this.errorProto = new JSObject("error", this.objectProto);
    this.mapProto = new JSObject("object", this.objectProto);
    this.setProto = new JSObject("object", this.objectProto);
    this.dateProto = new JSObject("object", this.objectProto);
    const interp = this;
    const mk = (name, length, impl, ctorName) => interp.mkBuiltin(name, length, impl, ctorName);
    const gfn = (target, key, length, impl, ctorName) => {
      interp.gset(target, key, mk(typeof key === "string" ? key : String(key), length, impl, ctorName));
    };
    const arg = (args, i) => interp.arg(args, i);
    gfn(this.objectProto, "hasOwnProperty", 1, (_t, args) => {
      const o = interp.toObject(_t);
      const key = interp.toPropertyKey(arg(args, 0));
      return interp.hasOwnProp(o, key);
    });
    gfn(this.objectProto, "isPrototypeOf", 1, (_t, args) => {
      const v = arg(args, 0);
      if (v === null || v === undefined || typeof v !== "object")
        return false;
      let cur = v.proto;
      const self = interp.toObject(_t);
      while (cur !== null) {
        if (cur === self)
          return true;
        cur = cur.proto;
      }
      return false;
    });
    gfn(this.objectProto, "propertyIsEnumerable", 1, (_t, args) => {
      const o = interp.toObject(_t);
      const key = interp.toPropertyKey(arg(args, 0));
      const p = o.properties.get(key);
      return p !== undefined && p.enumerable;
    });
    gfn(this.objectProto, "toString", 0, (_t) => {
      return "[object " + interp.objectToStringTagOf(_t) + "]";
    });
    gfn(this.objectProto, "toLocaleString", 0, (_t) => {
      const ts = interp.getProperty(interp.toObject(_t), "toString");
      return interp.callFunction(ts, _t, []);
    });
    gfn(this.objectProto, "valueOf", 0, (_t) => {
      if (_t !== null && typeof _t === "object" && _t.internal !== null && ["string-object", "number-object", "boolean-object", "bigint-object"].includes(_t.kind)) {
        return _t.internal;
      }
      return interp.toObject(_t);
    });
    gfn(this.objectProto, "__defineGetter__", 2, (_t, args) => {
      const o = interp.toObject(_t);
      const key = interp.toPropertyKey(arg(args, 0));
      const getter = arg(args, 1);
      if (getter === null || typeof getter !== "object" || getter.fn === null) {
        interp.throwError("TypeError", "Getter must be a function");
      }
      interp.defineOwnProperty(o, key, { kind: "accessor", getter, setter: null, enumerable: true, configurable: true });
      return;
    });
    gfn(this.objectProto, "__defineSetter__", 2, (_t, args) => {
      const o = interp.toObject(_t);
      const key = interp.toPropertyKey(arg(args, 0));
      const setter = arg(args, 1);
      if (setter === null || typeof setter !== "object" || setter.fn === null) {
        interp.throwError("TypeError", "Setter must be a function");
      }
      interp.defineOwnProperty(o, key, { kind: "accessor", getter: null, setter, enumerable: true, configurable: true });
      return;
    });
    gfn(this.objectProto, "__lookupGetter__", 1, (_t, args) => {
      const o = interp.toObject(_t);
      const key = interp.toPropertyKey(arg(args, 0));
      let cur = o;
      while (cur !== null) {
        const p = cur.properties.get(key);
        if (p)
          return p.kind === "accessor" ? p.getter ?? undefined : undefined;
        cur = cur.proto;
      }
      return;
    });
    gfn(this.objectProto, "__lookupSetter__", 1, (_t, args) => {
      const o = interp.toObject(_t);
      const key = interp.toPropertyKey(arg(args, 0));
      let cur = o;
      while (cur !== null) {
        const p = cur.properties.get(key);
        if (p)
          return p.kind === "accessor" ? p.setter ?? undefined : undefined;
        cur = cur.proto;
      }
      return;
    });
    {
      const getter = mk("get __proto__", 0, (_t) => {
        const o = interp.toObject(_t);
        return o.proto ?? null;
      });
      const setter = mk("set __proto__", 1, (_t, args) => {
        const o = interp.toObject(_t);
        const v = arg(args, 0);
        if (v === null) {
          o.proto = null;
          return;
        }
        if (typeof v !== "object")
          return;
        let cur = o;
        while (cur !== null) {
          if (cur === v)
            interp.throwError("TypeError", "Cyclic __proto__ value");
          cur = cur.proto;
        }
        o.proto = v;
        return;
      });
      this.objectProto.properties.set("__proto__", { kind: "accessor", getter, setter, enumerable: false, configurable: true });
    }
    gfn(this.functionProto, "call", 1, (_t, args) => {
      return interp.callFunction(_t, arg(args, 0), args.slice(1));
    });
    gfn(this.functionProto, "apply", 2, (_t, args) => {
      const argList = arg(args, 1);
      const vals = argList === null || argList === undefined ? [] : interp.arrayLikeToArray(argList);
      return interp.callFunction(_t, arg(args, 0), vals);
    });
    gfn(this.functionProto, "bind", 1, (_t, args) => {
      const target = _t;
      if (target === null || typeof target !== "object" || target.fn === null) {
        interp.throwError("TypeError", "Bind must be called on a function");
      }
      const bound = new JSObject("function", interp.functionProto);
      const tlen = target.fn?.length ?? 0;
      bound.fn = {
        kind: "bound",
        name: "bound " + (target.fn?.name ?? ""),
        length: Math.max(0, tlen - (args.length - 1)),
        strict: true,
        arrow: false,
        isMethod: true,
        params: [],
        body: null,
        exprBody: false,
        env: null,
        lexicalThis: undefined,
        homeObject: null,
        superCtor: null,
        derived: false,
        boundTarget: target,
        boundThis: arg(args, 0),
        boundArgs: args.slice(1)
      };
      interp.gset(bound, "name", bound.fn.name);
      interp.gset(bound, "length", bound.fn.length);
      return bound;
    });
    gfn(this.functionProto, "toString", 0, (_t) => {
      const name = _t !== null && typeof _t === "object" ? _t.fn?.name ?? "" : "";
      const kind = _t !== null && typeof _t === "object" ? _t.fn?.arrow ? "arrow" : "function" : "function";
      return `function ${name}() { [BScript ${kind} code] }`;
    });
    gfn(this.functionProto, wellKnownSymbols.hasInstance, 1, (_t, args) => {
      return interp.ordinaryInstanceOf(arg(args, 0), _t);
    });
    const arrayProto = this.arrayProto;
    gfn(arrayProto, "push", 1, (_t, args) => {
      const arr = interp.toObject(_t);
      let len = interp.lenOf(arr);
      for (const a of args) {
        arr.properties.set(String(len), dataProp(a));
        len++;
      }
      arr.properties.set("length", interp.lenProp(len));
      return len;
    });
    gfn(arrayProto, "pop", 0, (_t) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      if (len === 0)
        return;
      const key = String(len - 1);
      const p = arr.properties.get(key);
      arr.properties.delete(key);
      arr.properties.set("length", interp.lenProp(len - 1));
      return p && p.kind === "data" ? p.value : undefined;
    });
    gfn(arrayProto, "shift", 0, (_t) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      if (len === 0)
        return;
      const first = interp.getProperty(arr, "0");
      for (let i = 1;i < len; i++) {
        const v = interp.getProperty(arr, String(i));
        if (arr.properties.has(String(i)))
          arr.properties.set(String(i - 1), dataProp(v));
        else
          arr.properties.delete(String(i - 1));
      }
      arr.properties.delete(String(len - 1));
      arr.properties.set("length", interp.lenProp(len - 1));
      return first;
    });
    gfn(arrayProto, "unshift", 1, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const n = args.length;
      for (let i = len - 1;i >= 0; i--) {
        if (arr.properties.has(String(i)))
          arr.properties.set(String(i + n), dataProp(interp.getProperty(arr, String(i))));
        else
          arr.properties.delete(String(i + n));
      }
      for (let i = 0;i < n; i++)
        arr.properties.set(String(i), dataProp(args[i]));
      arr.properties.set("length", interp.lenProp(len + n));
      return len + n;
    });
    gfn(arrayProto, "slice", 2, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const start = args.length > 0 ? interp.relativeIndex(arg(args, 0), len) : 0;
      const end = args.length > 1 && arg(args, 1) !== undefined ? interp.relativeIndex(arg(args, 1), len) : len;
      const out = interp.createArray();
      let n = 0;
      for (let i = start;i < end && i < len; i++) {
        if (arr.properties.has(String(i)))
          out.properties.set(String(n), dataProp(interp.getProperty(arr, String(i))));
        n++;
      }
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gfn(arrayProto, "splice", 2, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const start = args.length > 0 ? interp.relativeIndex(arg(args, 0), len) : 0;
      const deleteCount = args.length > 1 ? Math.min(Math.max(interp.toIntegerOrInfinity(arg(args, 1)), 0), Math.max(len - start, 0)) : Math.max(len - start, 0);
      const items = args.slice(2);
      const removed = interp.createArray();
      for (let i = 0;i < deleteCount; i++) {
        if (arr.properties.has(String(start + i)))
          removed.properties.set(String(i), dataProp(interp.getProperty(arr, String(start + i))));
      }
      removed.properties.set("length", interp.lenProp(deleteCount));
      const delta = items.length - deleteCount;
      if (delta < 0) {
        for (let i = start + items.length;i < len + delta; i++) {
          if (arr.properties.has(String(i - delta)))
            arr.properties.set(String(i), dataProp(interp.getProperty(arr, String(i - delta))));
          else
            arr.properties.delete(String(i));
        }
        for (let i = len;i > len + delta; i--)
          arr.properties.delete(String(i - 1));
      } else if (delta > 0) {
        for (let i = len - 1;i >= start + deleteCount; i--) {
          if (arr.properties.has(String(i)))
            arr.properties.set(String(i + delta), dataProp(interp.getProperty(arr, String(i))));
          else
            arr.properties.delete(String(i + delta));
        }
      }
      for (let i = 0;i < items.length; i++)
        arr.properties.set(String(start + i), dataProp(items[i]));
      arr.properties.set("length", interp.lenProp(len + delta));
      return removed;
    });
    gfn(arrayProto, "concat", 1, (_t, args) => {
      const out = interp.createArray();
      let n = 0;
      const addValue = (v) => {
        if (v !== null && typeof v === "object" && v.kind === "array") {
          const spreadable = interp.getProperty(v, wellKnownSymbols.isConcatSpreadable);
          const doSpread = spreadable === undefined ? true : interp.toBoolean(spreadable);
          if (doSpread) {
            const src = v;
            const len = interp.lenOf(src);
            for (let i = 0;i < len; i++) {
              if (src.properties.has(String(i)))
                out.properties.set(String(n), dataProp(interp.getProperty(src, String(i))));
              n++;
            }
            return;
          }
        }
        out.properties.set(String(n), dataProp(v));
        n++;
      };
      addValue(_t);
      for (const a of args)
        addValue(a);
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gfn(arrayProto, "join", 1, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      let sep = ",";
      if (args.length > 0 && arg(args, 0) !== undefined && arg(args, 0) !== null)
        sep = interp.esToString(arg(args, 0));
      const parts = [];
      for (let i = 0;i < len; i++) {
        const v = interp.getProperty(arr, String(i));
        parts.push(v === undefined || v === null ? "" : interp.esToString(v));
      }
      return parts.join(sep);
    });
    gfn(arrayProto, "reverse", 0, (_t) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const keys = [];
      for (const k of arr.properties.keys()) {
        if (typeof k === "string" && isCanonicalNumericIndex(k) && Number(k) < len)
          keys.push(k);
      }
      const lo = 0;
      const hi = len - 1;
      for (let i = lo, j = hi;i < j; i++, j--) {
        const hasI = arr.properties.has(String(i));
        const hasJ = arr.properties.has(String(j));
        const vi = interp.getProperty(arr, String(i));
        const vj = interp.getProperty(arr, String(j));
        if (hasJ)
          arr.properties.set(String(i), dataProp(vj));
        else
          arr.properties.delete(String(i));
        if (hasI)
          arr.properties.set(String(j), dataProp(vi));
        else
          arr.properties.delete(String(j));
      }
      return arr;
    });
    gfn(arrayProto, "sort", 1, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const items = [];
      let undefCount = 0;
      for (let i = 0;i < len; i++) {
        if (!arr.properties.has(String(i)))
          continue;
        const v = interp.getProperty(arr, String(i));
        if (v === undefined)
          undefCount++;
        else
          items.push(v);
      }
      const cmp = arg(args, 0);
      if (cmp !== undefined && cmp !== null) {
        if (typeof cmp !== "object" || cmp.fn === null) {
          interp.throwError("TypeError", "The comparison function must be either a function or undefined");
        }
        const wrapped = (a, b) => {
          const r = interp.callFunction(cmp, undefined, [a, b]);
          return interp.toNumber(r) < 0 ? -1 : interp.toNumber(r) > 0 ? 1 : 0;
        };
        const indexed = items.map((v, i) => ({ v, i }));
        indexed.sort((a, b) => wrapped(a.v, b.v) || a.i - b.i);
        for (let i = 0;i < indexed.length; i++)
          items[i] = indexed[i].v;
      } else {
        const indexed = items.map((v, i) => ({ v, i }));
        indexed.sort((a, b) => {
          const as = interp.esToString(a.v);
          const bs = interp.esToString(b.v);
          return (as < bs ? -1 : as > bs ? 1 : 0) || a.i - b.i;
        });
        for (let i = 0;i < indexed.length; i++)
          items[i] = indexed[i].v;
      }
      for (let i = 0;i < len; i++)
        arr.properties.delete(String(i));
      let n = 0;
      for (const v of items) {
        arr.properties.set(String(n), dataProp(v));
        n++;
      }
      for (let i = 0;i < undefCount; i++) {
        arr.properties.set(String(n), dataProp(undefined));
        n++;
      }
      return arr;
    });
    gfn(arrayProto, "indexOf", 1, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const needle = arg(args, 0);
      for (let i = 0;i < len; i++) {
        if (arr.properties.has(String(i)) && interp.strictEquals(interp.getProperty(arr, String(i)), needle))
          return i;
      }
      return -1;
    });
    gfn(arrayProto, "lastIndexOf", 1, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const needle = arg(args, 0);
      for (let i = len - 1;i >= 0; i--) {
        if (arr.properties.has(String(i)) && interp.strictEquals(interp.getProperty(arr, String(i)), needle))
          return i;
      }
      return -1;
    });
    gfn(arrayProto, "includes", 1, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const needle = arg(args, 0);
      for (let i = 0;i < len; i++) {
        const v = arr.properties.has(String(i)) ? interp.getProperty(arr, String(i)) : undefined;
        if (interp.strictEquals(v, needle))
          return true;
        if (typeof v === "number" && typeof needle === "number" && Number.isNaN(v) && Number.isNaN(needle))
          return true;
      }
      return false;
    });
    const eachElement = (thisArg, args, cbIndex) => {
      const arr = interp.toObject(thisArg);
      const cb = arg(args, cbIndex);
      if (cb === null || typeof cb !== "object" || cb.fn === null) {
        interp.throwError("TypeError", `${interp.esToString(cb)} is not a function`);
      }
      return { cb, thisArg2: arg(args, cbIndex + 1), arr, len: interp.lenOf(arr) };
    };
    gfn(arrayProto, "forEach", 1, (_t, args) => {
      const { cb, thisArg2, arr, len } = eachElement(_t, args, 0);
      for (let i = 0;i < len; i++) {
        if (!arr.properties.has(String(i)))
          continue;
        interp.callFunction(cb, thisArg2, [interp.getProperty(arr, String(i)), i, arr]);
      }
      return;
    });
    gfn(arrayProto, "map", 1, (_t, args) => {
      const { cb, thisArg2, arr, len } = eachElement(_t, args, 0);
      const out = interp.createArray();
      for (let i = 0;i < len; i++) {
        if (!arr.properties.has(String(i)))
          continue;
        const v = interp.callFunction(cb, thisArg2, [interp.getProperty(arr, String(i)), i, arr]);
        out.properties.set(String(i), dataProp(v));
      }
      out.properties.set("length", interp.lenProp(len));
      return out;
    });
    gfn(arrayProto, "filter", 1, (_t, args) => {
      const { cb, thisArg2, arr, len } = eachElement(_t, args, 0);
      const out = interp.createArray();
      let n = 0;
      for (let i = 0;i < len; i++) {
        if (!arr.properties.has(String(i)))
          continue;
        const v = interp.getProperty(arr, String(i));
        if (interp.toBoolean(interp.callFunction(cb, thisArg2, [v, i, arr]))) {
          out.properties.set(String(n), dataProp(v));
          n++;
        }
      }
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gfn(arrayProto, "some", 1, (_t, args) => {
      const { cb, thisArg2, arr, len } = eachElement(_t, args, 0);
      for (let i = 0;i < len; i++) {
        if (!arr.properties.has(String(i)))
          continue;
        if (interp.toBoolean(interp.callFunction(cb, thisArg2, [interp.getProperty(arr, String(i)), i, arr])))
          return true;
      }
      return false;
    });
    gfn(arrayProto, "every", 1, (_t, args) => {
      const { cb, thisArg2, arr, len } = eachElement(_t, args, 0);
      for (let i = 0;i < len; i++) {
        if (!arr.properties.has(String(i)))
          continue;
        if (!interp.toBoolean(interp.callFunction(cb, thisArg2, [interp.getProperty(arr, String(i)), i, arr])))
          return false;
      }
      return true;
    });
    gfn(arrayProto, "find", 1, (_t, args) => {
      const { cb, thisArg2, arr, len } = eachElement(_t, args, 0);
      for (let i = 0;i < len; i++) {
        const v = interp.getProperty(arr, String(i));
        if (interp.toBoolean(interp.callFunction(cb, thisArg2, [v, i, arr])))
          return v;
      }
      return;
    });
    gfn(arrayProto, "findIndex", 1, (_t, args) => {
      const { cb, thisArg2, arr, len } = eachElement(_t, args, 0);
      for (let i = 0;i < len; i++) {
        const v = interp.getProperty(arr, String(i));
        if (interp.toBoolean(interp.callFunction(cb, thisArg2, [v, i, arr])))
          return i;
      }
      return -1;
    });
    gfn(arrayProto, "findLast", 1, (_t, args) => {
      const { cb, thisArg2, arr, len } = eachElement(_t, args, 0);
      for (let i = len - 1;i >= 0; i--) {
        const v = interp.getProperty(arr, String(i));
        if (interp.toBoolean(interp.callFunction(cb, thisArg2, [v, i, arr])))
          return v;
      }
      return;
    });
    gfn(arrayProto, "findLastIndex", 1, (_t, args) => {
      const { cb, thisArg2, arr, len } = eachElement(_t, args, 0);
      for (let i = len - 1;i >= 0; i--) {
        const v = interp.getProperty(arr, String(i));
        if (interp.toBoolean(interp.callFunction(cb, thisArg2, [v, i, arr])))
          return i;
      }
      return -1;
    });
    gfn(arrayProto, "reduce", 1, (_t, args) => {
      const { cb, arr, len } = eachElement(_t, args, 0);
      let acc;
      let start = 0;
      if (args.length > 1) {
        acc = arg(args, 1);
      } else {
        let found = false;
        for (;start < len; start++) {
          if (arr.properties.has(String(start))) {
            acc = interp.getProperty(arr, String(start));
            found = true;
            start++;
            break;
          }
        }
        if (!found)
          interp.throwError("TypeError", "Reduce of empty array with no initial value");
      }
      for (let i = start;i < len; i++) {
        if (!arr.properties.has(String(i)))
          continue;
        acc = interp.callFunction(cb, undefined, [acc, interp.getProperty(arr, String(i)), i, arr]);
      }
      return acc;
    });
    gfn(arrayProto, "reduceRight", 1, (_t, args) => {
      const { cb, arr, len } = eachElement(_t, args, 0);
      let acc;
      let start = len - 1;
      if (args.length > 1) {
        acc = arg(args, 1);
      } else {
        let found = false;
        for (;start >= 0; start--) {
          if (arr.properties.has(String(start))) {
            acc = interp.getProperty(arr, String(start));
            found = true;
            start--;
            break;
          }
        }
        if (!found)
          interp.throwError("TypeError", "Reduce of empty array with no initial value");
      }
      for (let i = start;i >= 0; i--) {
        if (!arr.properties.has(String(i)))
          continue;
        acc = interp.callFunction(cb, undefined, [acc, interp.getProperty(arr, String(i)), i, arr]);
      }
      return acc;
    });
    gfn(arrayProto, "fill", 1, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const v = arg(args, 0);
      const start = args.length > 1 ? interp.relativeIndex(arg(args, 1), len) : 0;
      const end = args.length > 2 && arg(args, 2) !== undefined ? interp.relativeIndex(arg(args, 2), len) : len;
      for (let i = Math.max(start, 0);i < Math.min(end, len); i++) {
        arr.properties.set(String(i), dataProp(v));
      }
      return arr;
    });
    gfn(arrayProto, "copyWithin", 2, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const to = Math.max(interp.relativeIndex(arg(args, 0), len), 0);
      const from = Math.max(interp.relativeIndex(args.length > 1 ? arg(args, 1) : undefined, len), 0);
      const end = args.length > 2 && arg(args, 2) !== undefined ? interp.relativeIndex(arg(args, 2), len) : len;
      const count = Math.min(end - from, len - to);
      const buf = [];
      for (let i = 0;i < count; i++) {
        buf.push(arr.properties.has(String(from + i)) ? interp.getProperty(arr, String(from + i)) : undefined);
      }
      for (let i = 0;i < count; i++) {
        if (buf[i] === undefined && !arr.properties.has(String(from + i)))
          arr.properties.delete(String(to + i));
        else
          arr.properties.set(String(to + i), dataProp(buf[i]));
      }
      return arr;
    });
    gfn(arrayProto, "flat", 1, (_t, args) => {
      const arr = interp.toObject(_t);
      const depth = args.length > 0 && arg(args, 0) === undefined ? 1 : interp.toIntegerOrInfinity(arg(args, 0));
      const flat = (src, d, out2) => {
        let n2 = interp.lenOf(out2);
        const len = interp.lenOf(src);
        for (let i = 0;i < len; i++) {
          if (!src.properties.has(String(i)))
            continue;
          const v = interp.getProperty(src, String(i));
          if (d > 0 && v !== null && typeof v === "object" && v.kind === "array") {
            n2 = flat(v, d - 1, out2);
          } else {
            out2.properties.set(String(n2), dataProp(v));
            n2++;
            out2.properties.set("length", interp.lenProp(n2));
          }
        }
        return n2;
      };
      const out = interp.createArray();
      const n = flat(arr, Math.max(0, depth), out);
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gfn(arrayProto, "flatMap", 1, (_t, args) => {
      const mapped = interp.callFunction(arrayProto.properties.get("map").value, _t, args);
      return interp.callFunction(arrayProto.properties.get("flat").value, mapped, [1]);
    });
    gfn(arrayProto, "at", 1, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const idx = interp.toIntegerOrInfinity(arg(args, 0));
      const i = idx >= 0 ? idx : len + idx;
      if (i < 0 || i >= len)
        return;
      return interp.getProperty(arr, String(i));
    });
    gfn(arrayProto, "toReversed", 0, (_t) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const out = interp.createArray();
      let n = 0;
      for (let i = len - 1;i >= 0; i--) {
        out.properties.set(String(n), dataProp(interp.getProperty(arr, String(i))));
        n++;
      }
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gfn(arrayProto, "toSorted", 1, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const copy = interp.createArray();
      for (let i = 0;i < len; i++) {
        if (arr.properties.has(String(i)))
          copy.properties.set(String(i), dataProp(interp.getProperty(arr, String(i))));
      }
      copy.properties.set("length", interp.lenProp(len));
      return interp.callFunction(arrayProto.properties.get("sort").value, copy, args);
    });
    gfn(arrayProto, "toSpliced", 2, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      const copy = interp.createArray();
      for (let i = 0;i < len; i++) {
        if (arr.properties.has(String(i)))
          copy.properties.set(String(i), dataProp(interp.getProperty(arr, String(i))));
      }
      copy.properties.set("length", interp.lenProp(len));
      return interp.callFunction(arrayProto.properties.get("splice").value, copy, args);
    });
    gfn(arrayProto, "with", 2, (_t, args) => {
      const arr = interp.toObject(_t);
      const len = interp.lenOf(arr);
      let idx = interp.toIntegerOrInfinity(arg(args, 0));
      if (idx < 0)
        idx = len + idx;
      if (idx < 0 || idx >= len)
        interp.throwError("RangeError", "Invalid index");
      const out = interp.createArray();
      for (let i = 0;i < len; i++) {
        if (arr.properties.has(String(i)))
          out.properties.set(String(i), dataProp(interp.getProperty(arr, String(i))));
      }
      out.properties.set(String(idx), dataProp(arg(args, 1)));
      out.properties.set("length", interp.lenProp(len));
      return out;
    });
    gfn(arrayProto, "keys", 0, (_t) => {
      const arr = interp.toObject(_t);
      return interp.makeBuiltinArrayIterator(arr, "keys");
    });
    gfn(arrayProto, "values", 0, (_t) => {
      const arr = interp.toObject(_t);
      return interp.makeBuiltinArrayIterator(arr, "values");
    });
    gfn(arrayProto, "entries", 0, (_t) => {
      const arr = interp.toObject(_t);
      return interp.makeBuiltinArrayIterator(arr, "entries");
    });
    gfn(arrayProto, "toString", 0, (_t) => {
      const join = interp.getProperty(arrayProto, "join");
      return interp.callFunction(join, _t, []);
    });
    gfn(arrayProto, wellKnownSymbols.iterator, 0, (_t) => {
      const arr = interp.toObject(_t);
      return interp.makeBuiltinArrayIterator(arr, "values");
    });
    gfn(arrayProto, wellKnownSymbols.unscopables, 0, () => {
      const obj = new JSObject("object", null);
      obj.proto = null;
      for (const k of ["at", "copyWithin", "entries", "fill", "find", "findIndex", "findLast", "findLastIndex", "flat", "flatMap", "includes", "keys", "toReversed", "toSorted", "toSpliced", "values"]) {
        obj.properties.set(k, { kind: "data", value: true, writable: true, enumerable: true, configurable: true });
      }
      return obj;
    });
    const stringProto = this.stringProto;
    const str = (t) => {
      if (typeof t === "string")
        return t;
      if (t !== null && typeof t === "object" && t.kind === "string-object")
        return t.internal;
      return interp.esToString(t);
    };
    gfn(stringProto, "charAt", 1, (_t, args) => {
      const s = str(_t);
      const i = interp.toIntegerOrInfinity(arg(args, 0));
      if (i < 0 || i >= s.length || Number.isNaN(i))
        return "";
      return s[i];
    });
    gfn(stringProto, "charCodeAt", 1, (_t, args) => {
      const s = str(_t);
      const i = interp.toIntegerOrInfinity(arg(args, 0));
      if (i < 0 || i >= s.length || Number.isNaN(i))
        return NaN;
      return s.charCodeAt(i);
    });
    gfn(stringProto, "codePointAt", 1, (_t, args) => {
      const s = str(_t);
      const i = interp.toIntegerOrInfinity(arg(args, 0));
      if (i < 0 || i >= s.length || Number.isNaN(i))
        return;
      return s.codePointAt(i);
    });
    gfn(stringProto, "at", 1, (_t, args) => {
      const s = str(_t);
      let i = interp.toIntegerOrInfinity(arg(args, 0));
      if (Number.isNaN(i))
        i = 0;
      const idx = i >= 0 ? i : s.length + i;
      if (idx < 0 || idx >= s.length)
        return;
      return s[idx];
    });
    gfn(stringProto, "concat", 1, (_t, args) => {
      let s = str(_t);
      for (const a of args)
        s += interp.esToString(a);
      return s;
    });
    gfn(stringProto, "includes", 1, (_t, args) => {
      const s = str(_t);
      let search = interp.esToString(arg(args, 0));
      let pos = interp.toIntegerOrInfinity(args.length > 1 ? arg(args, 1) : undefined);
      if (pos < 0)
        pos = 0;
      if (search === "")
        return true;
      return s.includes(search, Math.min(pos, s.length));
    });
    gfn(stringProto, "indexOf", 1, (_t, args) => {
      const s = str(_t);
      const search = interp.esToString(arg(args, 0));
      let pos = interp.toIntegerOrInfinity(args.length > 1 ? arg(args, 1) : undefined);
      if (Number.isNaN(pos))
        pos = 0;
      if (pos < 0)
        pos = 0;
      return s.indexOf(search, Math.min(pos, s.length));
    });
    gfn(stringProto, "lastIndexOf", 1, (_t, args) => {
      const s = str(_t);
      const search = interp.esToString(arg(args, 0));
      let numPos = args.length > 1 ? interp.toNumber(arg(args, 1)) : Number.NaN;
      const pos = Number.isNaN(numPos) ? s.length : Math.min(Math.max(interp.toIntegerOrInfinity(numPos), 0), s.length);
      return s.lastIndexOf(search, pos);
    });
    gfn(stringProto, "startsWith", 1, (_t, args) => {
      const s = str(_t);
      const search = interp.esToString(arg(args, 0));
      let pos = interp.toIntegerOrInfinity(args.length > 1 ? arg(args, 1) : undefined);
      if (Number.isNaN(pos))
        pos = 0;
      return s.startsWith(search, Math.min(Math.max(pos, 0), s.length));
    });
    gfn(stringProto, "endsWith", 1, (_t, args) => {
      const s = str(_t);
      const search = interp.esToString(arg(args, 0));
      let end = args.length > 1 && arg(args, 1) !== undefined ? interp.toIntegerOrInfinity(arg(args, 1)) : s.length;
      if (Number.isNaN(end))
        end = 0;
      return s.endsWith(search, Math.min(Math.max(end, 0), s.length));
    });
    gfn(stringProto, "slice", 2, (_t, args) => {
      const s = str(_t);
      const start = args.length > 0 ? interp.relativeIndexStr(arg(args, 0), s.length) : 0;
      const end = args.length > 1 && arg(args, 1) !== undefined ? interp.relativeIndexStr(arg(args, 1), s.length) : s.length;
      return s.slice(start, end);
    });
    gfn(stringProto, "substring", 2, (_t, args) => {
      const s = str(_t);
      const a = args.length > 0 && arg(args, 0) !== undefined ? interp.toIntegerOrInfinity(arg(args, 0)) : 0;
      const b = args.length > 1 && arg(args, 1) !== undefined ? interp.toIntegerOrInfinity(arg(args, 1)) : s.length;
      const start = Math.min(Math.max(Number.isNaN(a) ? 0 : a, 0), s.length);
      const end = Math.min(Math.max(Number.isNaN(b) ? 0 : b, 0), s.length);
      return s.substring(start, end);
    });
    gfn(stringProto, "substr", 2, (_t, args) => {
      const s = str(_t);
      let start = interp.toIntegerOrInfinity(arg(args, 0));
      if (start < 0)
        start = Math.max(s.length + start, 0);
      let length = args.length > 1 && arg(args, 1) !== undefined ? interp.toIntegerOrInfinity(arg(args, 1)) : s.length - start;
      if (length === undefined || length <= 0)
        return "";
      return s.substr(start, length);
    });
    gfn(stringProto, "toUpperCase", 0, (_t) => str(_t).toUpperCase());
    gfn(stringProto, "toLowerCase", 0, (_t) => str(_t).toLowerCase());
    gfn(stringProto, "toLocaleUpperCase", 0, (_t) => str(_t).toUpperCase());
    gfn(stringProto, "toLocaleLowerCase", 0, (_t) => str(_t).toLowerCase());
    gfn(stringProto, "trim", 0, (_t) => esTrim(str(_t)));
    gfn(stringProto, "trimStart", 0, (_t) => str(_t).replace(/^[\s\uFEFF\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]+/, ""));
    gfn(stringProto, "trimEnd", 0, (_t) => str(_t).replace(/[\s\uFEFF\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]+$/, ""));
    gfn(stringProto, "padStart", 2, (_t, args) => {
      const s = str(_t);
      const target = interp.toLength(arg(args, 0));
      const pad = args.length > 1 && arg(args, 1) !== undefined ? interp.esToString(arg(args, 1)) : " ";
      if (pad === "" || s.length >= target)
        return s;
      const fill = pad.repeat(Math.ceil((target - s.length) / pad.length)).slice(0, target - s.length);
      return fill + s;
    });
    gfn(stringProto, "padEnd", 2, (_t, args) => {
      const s = str(_t);
      const target = interp.toLength(arg(args, 0));
      const pad = args.length > 1 && arg(args, 1) !== undefined ? interp.esToString(arg(args, 1)) : " ";
      if (pad === "" || s.length >= target)
        return s;
      const fill = pad.repeat(Math.ceil((target - s.length) / pad.length)).slice(0, target - s.length);
      return s + fill;
    });
    gfn(stringProto, "repeat", 1, (_t, args) => {
      const s = str(_t);
      const n = interp.toIntegerOrInfinity(arg(args, 0));
      if (n < 0 || !Number.isFinite(n))
        interp.throwError("RangeError", "Invalid count value");
      return s.repeat(Math.max(0, n));
    });
    gfn(stringProto, "replace", 2, (_t, args) => {
      const s = str(_t);
      const search = interp.esToString(arg(args, 0));
      const rep = arg(args, 1);
      if (rep !== null && typeof rep === "object" && rep.fn !== null) {
        const idx2 = s.indexOf(search);
        if (idx2 === -1)
          return s;
        const m = search;
        const matched = interp.callFunction(rep, undefined, [m, idx2, s]);
        return s.slice(0, idx2) + interp.esToString(matched) + s.slice(idx2 + m.length);
      }
      const repStr = interp.esToString(rep);
      const idx = s.indexOf(search);
      if (idx === -1)
        return s;
      const replacement = interp.expandReplacement(repStr, s, idx, search, []);
      return s.slice(0, idx) + replacement + s.slice(idx + search.length);
    });
    gfn(stringProto, "replaceAll", 2, (_t, args) => {
      const s = str(_t);
      const search = interp.esToString(arg(args, 0));
      const rep = arg(args, 1);
      if (search === "") {
        if (rep !== null && typeof rep === "object" && rep.fn !== null) {
          let acc2 = "";
          for (let i = 0;i <= s.length; i++) {
            const m = interp.callFunction(rep, undefined, ["", i, s]);
            acc2 += interp.esToString(m);
            if (i < s.length)
              acc2 += s[i];
          }
          return acc2;
        }
        const repStr2 = interp.esToString(rep);
        let acc = "";
        for (let i = 0;i <= s.length; i++) {
          acc += interp.expandReplacement(repStr2, s, i, "", []);
          if (i < s.length)
            acc += s[i];
        }
        return acc;
      }
      if (rep !== null && typeof rep === "object" && rep.fn !== null) {
        let out2 = "";
        let idx2 = 0;
        for (;; ) {
          const at = s.indexOf(search, idx2);
          if (at === -1)
            break;
          const m = interp.callFunction(rep, undefined, [search, at, s]);
          out2 += s.slice(idx2, at) + interp.esToString(m);
          idx2 = at + search.length;
        }
        return out2 + s.slice(idx2);
      }
      const repStr = interp.esToString(rep);
      let out = "";
      let idx = 0;
      for (;; ) {
        const at = s.indexOf(search, idx);
        if (at === -1)
          break;
        out += s.slice(idx, at) + interp.expandReplacement(repStr, s, at, search, []);
        idx = at + search.length;
      }
      return out + s.slice(idx);
    });
    gfn(stringProto, "split", 2, (_t, args) => {
      const s = str(_t);
      const sepVal = arg(args, 0);
      const limitVal = arg(args, 1);
      const limit = limitVal === undefined ? Infinity : interp.toUint32(limitVal);
      const out = interp.createArray();
      let parts;
      if (sepVal === undefined) {
        parts = [s];
      } else {
        const sep = interp.esToString(sepVal);
        if (limit === 0) {
          parts = [];
        } else if (sep === "") {
          parts = s.split("");
        } else {
          parts = s.split(sep);
        }
        if (parts.length > limit)
          parts = parts.slice(0, limit);
      }
      let n = 0;
      for (const p of parts) {
        out.properties.set(String(n), dataProp(p));
        n++;
      }
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gfn(stringProto, "localeCompare", 1, (_t, args) => {
      const s = str(_t);
      const other = interp.esToString(arg(args, 0));
      return s < other ? -1 : s > other ? 1 : 0;
    });
    gfn(stringProto, "normalize", 1, (_t, args) => {
      const s = str(_t);
      const form = args.length > 0 && arg(args, 0) === undefined ? "NFC" : interp.esToString(arg(args, 0));
      if (!["NFC", "NFD", "NFKC", "NFKD"].includes(form))
        interp.throwError("RangeError", "The normalization form should be one of NFC, NFD, NFKC, NFKD");
      return s.normalize(form);
    });
    gfn(stringProto, "isWellFormed", 0, (_t) => {
      const s = str(_t);
      for (let i = 0;i < s.length; i++) {
        const c = s.charCodeAt(i);
        if (c >= 55296 && c <= 56319) {
          const n = i + 1 < s.length ? s.charCodeAt(i + 1) : 0;
          if (n < 56320 || n > 57343)
            return false;
          i++;
        } else if (c >= 56320 && c <= 57343) {
          return false;
        }
      }
      return true;
    });
    gfn(stringProto, "toWellFormed", 0, (_t) => {
      const s = str(_t);
      let out = "";
      for (let i = 0;i < s.length; i++) {
        const c = s.charCodeAt(i);
        if (c >= 55296 && c <= 56319) {
          const n = i + 1 < s.length ? s.charCodeAt(i + 1) : 0;
          if (n >= 56320 && n <= 57343) {
            out += s[i];
            i++;
            out += s[i];
          } else {
            out += "�";
          }
        } else if (c >= 56320 && c <= 57343) {
          out += "�";
        } else {
          out += s[i];
        }
      }
      return out;
    });
    gfn(stringProto, "toString", 0, (_t) => str(_t));
    gfn(stringProto, "valueOf", 0, (_t) => str(_t));
    gfn(stringProto, wellKnownSymbols.iterator, 0, (_t) => {
      const s = str(_t);
      return interp.makeBuiltinStringIterator(s);
    });
    const numberProto = this.numberProto;
    gfn(numberProto, "toString", 1, (_t, args) => {
      let v;
      if (typeof _t === "number")
        v = _t;
      else if (_t !== null && typeof _t === "object" && _t.kind === "number-object")
        v = _t.internal;
      else if (_t !== null && typeof _t === "object")
        v = interp.toNumber(_t);
      else
        v = interp.toNumber(_t);
      const radix = args.length > 0 && arg(args, 0) !== undefined ? interp.toIntegerOrInfinity(arg(args, 0)) : 10;
      if (radix < 2 || radix > 36)
        interp.throwError("RangeError", "toString() radix must be between 2 and 36");
      if (radix === 10)
        return numToStr(v);
      return numberToRadixString(v, radix);
    });
    gfn(numberProto, "toFixed", 1, (_t, args) => {
      const v = typeof _t === "number" ? _t : interp.toNumber(_t);
      const digits = args.length > 0 && arg(args, 0) !== undefined ? interp.toIntegerOrInfinity(arg(args, 0)) : 0;
      if (digits < 0 || digits > 100 || Number.isNaN(digits))
        interp.throwError("RangeError", "toFixed() digits argument must be between 0 and 100");
      if (Number.isNaN(v) || Math.abs(v) >= 1000000000000000000000)
        return numToStr(v);
      return v.toFixed(digits);
    });
    gfn(numberProto, "toPrecision", 1, (_t, args) => {
      const v = typeof _t === "number" ? _t : interp.toNumber(_t);
      if (args.length === 0 || arg(args, 0) === undefined)
        return numToStr(v);
      const p = interp.toIntegerOrInfinity(arg(args, 0));
      if (p < 1 || p > 100)
        interp.throwError("RangeError", "toPrecision() argument must be between 1 and 100");
      return v.toPrecision(p);
    });
    gfn(numberProto, "valueOf", 0, (_t) => {
      if (typeof _t === "number")
        return _t;
      if (_t !== null && typeof _t === "object" && _t.kind === "number-object")
        return _t.internal;
      return interp.toNumber(_t);
    });
    gfn(numberProto, "toLocaleString", 0, (_t) => {
      const v = typeof _t === "number" ? _t : interp.toNumber(_t);
      return numToStr(v);
    });
    const booleanProto = this.booleanProto;
    gfn(booleanProto, "toString", 0, (_t) => {
      const v = typeof _t === "boolean" ? _t : interp.toBoolean(_t);
      return v ? "true" : "false";
    });
    gfn(booleanProto, "valueOf", 0, (_t) => {
      if (typeof _t === "boolean")
        return _t;
      if (_t !== null && typeof _t === "object" && _t.kind === "boolean-object")
        return _t.internal;
      return interp.toBoolean(_t);
    });
    gfn(this.symbolProto, "toString", 0, (_t) => {
      if (typeof _t !== "symbol")
        interp.throwError("TypeError", "Symbol.prototype.toString requires that |this| be a Symbol");
      return String(_t);
    });
    gfn(this.symbolProto, "valueOf", 0, (_t) => {
      if (typeof _t !== "symbol")
        interp.throwError("TypeError", "Symbol.prototype.valueOf requires that |this| be a Symbol");
      return _t;
    });
    {
      const descGetter = mk("get description", 0, (_t) => {
        if (typeof _t !== "symbol")
          return;
        const d = _t.description;
        return d === undefined ? undefined : d;
      });
      this.symbolProto.properties.set("description", { kind: "accessor", getter: descGetter, setter: null, enumerable: false, configurable: true });
    }
    gfn(this.bigintProto, "toString", 1, (_t, args) => {
      if (typeof _t !== "bigint")
        interp.throwError("TypeError", "BigInt.prototype.toString requires that |this| be a BigInt");
      const radix = args.length > 0 && arg(args, 0) !== undefined ? interp.toIntegerOrInfinity(arg(args, 0)) : 10;
      if (radix < 2 || radix > 36)
        interp.throwError("RangeError", "toString() radix must be between 2 and 36");
      return _t.toString(radix);
    });
    gfn(this.bigintProto, "valueOf", 0, (_t) => {
      if (typeof _t !== "bigint")
        interp.throwError("TypeError", "BigInt.prototype.valueOf requires that |this| be a BigInt");
      return _t;
    });
    const mapProto = this.mapProto;
    mapProto.properties.set(wellKnownSymbols.toStringTag, roPropNE("Map"));
    const mapOf = (t) => {
      if (t === null || typeof t !== "object" || t.kind !== "map") {
        interp.throwError("TypeError", "Method Map.prototype called on incompatible receiver");
      }
      return t.internal.map;
    };
    gfn(mapProto, "get", 1, (_t, args) => {
      const m = mapOf(_t);
      const v = m.get(arg(args, 0));
      return v === undefined ? undefined : v;
    });
    gfn(mapProto, "set", 2, (_t, args) => {
      const m = mapOf(_t);
      m.set(arg(args, 0), arg(args, 1));
      return _t;
    });
    gfn(mapProto, "has", 1, (_t, args) => {
      return mapOf(_t).has(arg(args, 0));
    });
    gfn(mapProto, "delete", 1, (_t, args) => {
      return mapOf(_t).delete(arg(args, 0));
    });
    gfn(mapProto, "clear", 0, (_t) => {
      mapOf(_t).clear();
      return;
    });
    gfn(mapProto, "forEach", 1, (_t, args) => {
      const m = mapOf(_t);
      const cb = arg(args, 0);
      if (cb === null || typeof cb !== "object" || cb.fn === null) {
        interp.throwError("TypeError", `${interp.esToString(cb)} is not a function`);
      }
      const thisArg2 = arg(args, 1);
      for (const [k, v] of [...m.entries()]) {
        interp.callFunction(cb, thisArg2, [v, k, _t]);
      }
      return;
    });
    {
      const sizeGetter = mk("get size", 0, (_t) => mapOf(_t).size);
      mapProto.properties.set("size", { kind: "accessor", getter: sizeGetter, setter: null, enumerable: false, configurable: true });
    }
    gfn(mapProto, "keys", 0, (_t) => interp.makeBuiltinMapIterator(mapOf(_t), "keys"));
    gfn(mapProto, "values", 0, (_t) => interp.makeBuiltinMapIterator(mapOf(_t), "values"));
    gfn(mapProto, "entries", 0, (_t) => interp.makeBuiltinMapIterator(mapOf(_t), "entries"));
    gfn(mapProto, wellKnownSymbols.iterator, 0, (_t) => interp.makeBuiltinMapIterator(mapOf(_t), "entries"));
    const setProto = this.setProto;
    setProto.properties.set(wellKnownSymbols.toStringTag, roPropNE("Set"));
    const setOf = (t) => {
      if (t === null || typeof t !== "object" || t.kind !== "set") {
        interp.throwError("TypeError", "Method Set.prototype called on incompatible receiver");
      }
      return t.internal.set;
    };
    gfn(setProto, "add", 1, (_t, args) => {
      setOf(_t).add(arg(args, 0));
      return _t;
    });
    gfn(setProto, "has", 1, (_t, args) => {
      return setOf(_t).has(arg(args, 0));
    });
    gfn(setProto, "delete", 1, (_t, args) => {
      return setOf(_t).delete(arg(args, 0));
    });
    gfn(setProto, "clear", 0, (_t) => {
      setOf(_t).clear();
      return;
    });
    gfn(setProto, "forEach", 1, (_t, args) => {
      const s = setOf(_t);
      const cb = arg(args, 0);
      if (cb === null || typeof cb !== "object" || cb.fn === null) {
        interp.throwError("TypeError", `${interp.esToString(cb)} is not a function`);
      }
      const thisArg2 = arg(args, 1);
      for (const v of [...s]) {
        interp.callFunction(cb, thisArg2, [v, v, _t]);
      }
      return;
    });
    {
      const sizeGetter = mk("get size", 0, (_t) => setOf(_t).size);
      setProto.properties.set("size", { kind: "accessor", getter: sizeGetter, setter: null, enumerable: false, configurable: true });
    }
    gfn(setProto, "values", 0, (_t) => interp.makeBuiltinSetIterator(setOf(_t)));
    gfn(setProto, "keys", 0, (_t) => interp.makeBuiltinSetIterator(setOf(_t)));
    gfn(setProto, "entries", 0, (_t) => {
      const s = setOf(_t);
      return interp.makeBuiltinSetIterator(s, true);
    });
    gfn(setProto, wellKnownSymbols.iterator, 0, (_t) => interp.makeBuiltinSetIterator(setOf(_t)));
  }
  relativeIndexStr(v, len) {
    let i = this.toIntegerOrInfinity(v);
    if (Number.isNaN(i))
      i = 0;
    return i < 0 ? Math.max(len + i, 0) : Math.min(i, len);
  }
  expandReplacement(rep, source, position, matched, groups) {
    let out = "";
    for (let i = 0;i < rep.length; i++) {
      const c = rep[i];
      if (c !== "$" || i === rep.length - 1) {
        out += c;
        continue;
      }
      const n = rep[i + 1];
      if (n === "$") {
        out += "$";
        i++;
      } else if (n === "&") {
        out += matched;
        i++;
      } else if (n === "`") {
        out += source.slice(0, position);
        i++;
      } else if (n === "'") {
        out += source.slice(position + matched.length);
        i++;
      } else if (n >= "1" && n <= "9") {
        const gi = Number(n) - 1;
        out += gi < groups.length ? groups[gi] === undefined ? "" : this.esToString(groups[gi]) : "";
        i++;
      } else {
        out += c;
      }
    }
    return out;
  }
  makeBuiltinStringIterator(s) {
    const iter = new JSObject("iterator", this.objectProto);
    iter.internal = { s, index: 0 };
    iter.properties.set("next", roPropNE(this.mkBuiltin("next", 0, (t) => {
      const internal = t.internal;
      if (internal.index >= internal.s.length)
        return this.iteratorResult(undefined, true);
      const cp = internal.s.codePointAt(internal.index);
      internal.index += cp > 65535 ? 2 : 1;
      return this.iteratorResult(String.fromCodePoint(cp), false);
    })));
    iter.properties.set(wellKnownSymbols.toStringTag, roPropNE("String Iterator"));
    this.markIterable(iter);
    return iter;
  }
  makeBuiltinMapIterator(m, mode) {
    const iter = new JSObject("iterator", this.objectProto);
    iter.internal = { entries: [...m.entries()], index: 0, mode };
    iter.properties.set("next", roPropNE(this.mkBuiltin("next", 0, (t) => {
      const internal = t.internal;
      if (internal.index >= internal.entries.length)
        return this.iteratorResult(undefined, true);
      const [k, v] = internal.entries[internal.index++];
      if (internal.mode === "keys")
        return this.iteratorResult(k, false);
      if (internal.mode === "values")
        return this.iteratorResult(v, false);
      const pair = this.createArray();
      pair.properties.set("0", dataProp(k));
      pair.properties.set("1", dataProp(v));
      pair.properties.set("length", this.lenProp(2));
      return this.iteratorResult(pair, false);
    })));
    iter.properties.set(wellKnownSymbols.toStringTag, roPropNE("Map Iterator"));
    this.markIterable(iter);
    return iter;
  }
  makeBuiltinSetIterator(s, entriesMode = false) {
    const iter = new JSObject("iterator", this.objectProto);
    iter.internal = { values: [...s], index: 0, entriesMode };
    iter.properties.set("next", roPropNE(this.mkBuiltin("next", 0, (t) => {
      const internal = t.internal;
      if (internal.index >= internal.values.length)
        return this.iteratorResult(undefined, true);
      const v = internal.values[internal.index++];
      if (internal.entriesMode) {
        const pair = this.createArray();
        pair.properties.set("0", dataProp(v));
        pair.properties.set("1", dataProp(v));
        pair.properties.set("length", this.lenProp(2));
        return this.iteratorResult(pair, false);
      }
      return this.iteratorResult(v, false);
    })));
    iter.properties.set(wellKnownSymbols.toStringTag, roPropNE("Set Iterator"));
    this.markIterable(iter);
    return iter;
  }
  buildGlobalLibrary() {
    const interp = this;
    const g = this.globalObj;
    const mk = (name, length, impl, ctorName) => interp.mkBuiltin(name, length, impl, ctorName);
    const gset = (key, v, opts) => interp.gset(g, key, v, opts);
    const gfn = (targetOrKey, keyOrLength, lengthOrImpl, implOrCtorName, ctorName) => {
      if (typeof targetOrKey === "string") {
        gset(targetOrKey, mk(targetOrKey, keyOrLength, lengthOrImpl, implOrCtorName));
      } else {
        const key = keyOrLength;
        interp.gset(targetOrKey, key, mk(key, lengthOrImpl, implOrCtorName, ctorName));
      }
    };
    const arg = (args, i) => interp.arg(args, i);
    const ObjectCtor = mk("Object", 1, (_t, args) => {
      const v = arg(args, 0);
      if (v === null || v === undefined)
        return new JSObject("object", interp.objectProto);
      return interp.toObject(v);
    }, "Object");
    this.gset(ObjectCtor, "prototype", this.objectProto, { writable: false, enumerable: false, configurable: false });
    gfn(ObjectCtor, "keys", 1, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      const out = interp.createArray();
      let n = 0;
      for (const k of interp.ownEnumerableKeys(o)) {
        if (typeof k === "string")
          out.properties.set(String(n), dataProp(k)), n++;
      }
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gfn(ObjectCtor, "values", 1, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      const out = interp.createArray();
      let n = 0;
      for (const k of interp.ownEnumerableKeys(o)) {
        if (typeof k === "string")
          out.properties.set(String(n), dataProp(interp.getProperty(o, k))), n++;
      }
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gfn(ObjectCtor, "entries", 1, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      const out = interp.createArray();
      let n = 0;
      for (const k of interp.ownEnumerableKeys(o)) {
        if (typeof k === "string") {
          const pair = interp.createArray();
          pair.properties.set("0", dataProp(k));
          pair.properties.set("1", dataProp(interp.getProperty(o, k)));
          pair.properties.set("length", interp.lenProp(2));
          out.properties.set(String(n), dataProp(pair));
          n++;
        }
      }
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gfn(ObjectCtor, "assign", 2, (_t, args) => {
      const to = interp.toObject(arg(args, 0));
      if (to === null || to === undefined)
        interp.throwError("TypeError", "Cannot convert undefined or null to object");
      for (let i = 1;i < args.length; i++) {
        const src = args[i];
        if (src === null || src === undefined)
          continue;
        const srcObj = interp.toObject(src);
        for (const k of interp.ownEnumerableKeys(srcObj)) {
          if (typeof k !== "string")
            continue;
          const v = interp.getProperty(srcObj, k);
          interp.setProperty(to, k, v, to, false);
        }
      }
      return to;
    });
    gfn(ObjectCtor, "freeze", 1, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      o.extensible = false;
      for (const p of o.properties.values()) {
        if (p.kind === "data")
          p.writable = false;
        p.configurable = false;
      }
      return o;
    });
    gfn(ObjectCtor, "isFrozen", 1, (_t, args) => {
      const v = arg(args, 0);
      if (v === null || typeof v !== "object")
        return true;
      const o = v;
      if (o.extensible)
        return false;
      for (const p of o.properties.values()) {
        if (p.kind === "data" && p.writable)
          return false;
        if (p.configurable)
          return false;
      }
      return true;
    });
    gfn(ObjectCtor, "seal", 1, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      o.extensible = false;
      for (const p of o.properties.values())
        p.configurable = false;
      return o;
    });
    gfn(ObjectCtor, "isSealed", 1, (_t, args) => {
      const v = arg(args, 0);
      if (v === null || typeof v !== "object")
        return true;
      const o = v;
      if (o.extensible)
        return false;
      for (const p of o.properties.values())
        if (p.configurable)
          return false;
      return true;
    });
    gfn(ObjectCtor, "preventExtensions", 1, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      o.extensible = false;
      return o;
    });
    gfn(ObjectCtor, "isExtensible", 1, (_t, args) => {
      const v = arg(args, 0);
      if (v === null || typeof v !== "object")
        return false;
      return v.extensible;
    });
    gfn(ObjectCtor, "create", 2, (_t, args) => {
      const protoVal = arg(args, 0);
      if (protoVal !== null && (protoVal === null || typeof protoVal !== "object")) {
        interp.throwError("TypeError", "Object prototype may only be an Object or null");
      }
      const o = new JSObject("object", protoVal);
      const descs = arg(args, 1);
      if (descs !== undefined && descs !== null) {
        interp.callFunction(ObjectCtor.properties.get("defineProperties").value, ObjectCtor, [o, descs]);
      }
      return o;
    });
    gfn(ObjectCtor, "getPrototypeOf", 1, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      return o.proto ?? null;
    });
    gfn(ObjectCtor, "setPrototypeOf", 2, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      const protoVal = arg(args, 1);
      if (protoVal !== null && typeof protoVal !== "object")
        interp.throwError("TypeError", "Object prototype may only be an Object or null");
      o.proto = protoVal;
      return o;
    });
    gfn(ObjectCtor, "defineProperty", 3, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      const key = interp.toPropertyKey(arg(args, 1));
      const desc = interp.parseDescriptor(arg(args, 2));
      interp.defineOwnProperty(o, key, desc);
      return o;
    });
    gfn(ObjectCtor, "defineProperties", 2, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      const descs = interp.toObject(arg(args, 1));
      for (const k of interp.ownEnumerableKeys(descs)) {
        if (typeof k !== "string")
          continue;
        const desc = interp.parseDescriptor(interp.getProperty(descs, k));
        interp.defineOwnProperty(o, k, desc);
      }
      return o;
    });
    gfn(ObjectCtor, "getOwnPropertyNames", 1, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      const out = interp.createArray();
      let n = 0;
      for (const k of interp.ownKeysAll(o)) {
        if (typeof k === "string")
          out.properties.set(String(n), dataProp(k)), n++;
      }
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gfn(ObjectCtor, "getOwnPropertySymbols", 1, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      const out = interp.createArray();
      let n = 0;
      for (const k of interp.ownKeysAll(o)) {
        if (typeof k === "symbol")
          out.properties.set(String(n), dataProp(k)), n++;
      }
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gfn(ObjectCtor, "getOwnPropertyDescriptor", 2, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      const key = interp.toPropertyKey(arg(args, 1));
      const p = o.properties.get(key);
      if (p === undefined)
        return;
      return interp.descriptorToObject(p);
    });
    gfn(ObjectCtor, "getOwnPropertyDescriptors", 1, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      const out = new JSObject("object", interp.objectProto);
      for (const k of interp.ownKeysAll(o)) {
        const p = o.properties.get(k);
        out.properties.set(k, dataProp(interp.descriptorToObject(p)));
      }
      return out;
    });
    gfn(ObjectCtor, "is", 2, (_t, args) => {
      return sameValue(arg(args, 0), arg(args, 1));
    });
    gfn(ObjectCtor, "fromEntries", 1, (_t, args) => {
      const out = new JSObject("object", interp.objectProto);
      const it = interp.getIteratorLike(arg(args, 0));
      for (;; ) {
        interp.tick();
        const step = it.next();
        if (step.done)
          break;
        const entry = interp.toObject(step.value);
        const k = interp.getProperty(entry, "0");
        const v = interp.getProperty(entry, "1");
        interp.setProperty(out, interp.toPropertyKey(k), v, out, false);
      }
      return out;
    });
    gfn(ObjectCtor, "hasOwn", 2, (_t, args) => {
      const o = interp.toObject(arg(args, 0));
      return interp.hasOwnProp(o, interp.toPropertyKey(arg(args, 1)));
    });
    gset("Object", ObjectCtor);
    const FunctionCtor = mk("Function", 1, () => {
      interp.throwError("TypeError", "BScript does not support the Function constructor (no dynamic code generation)");
    });
    this.gset(FunctionCtor, "prototype", this.functionProto, { writable: false, enumerable: false, configurable: false });
    gset("Function", FunctionCtor);
    const ArrayCtor = mk("Array", 1, (_t, args) => {
      if (args.length === 1 && typeof args[0] === "number") {
        const n2 = args[0];
        if (!Number.isInteger(n2) || n2 < 0 || n2 > 4294967295)
          interp.throwError("RangeError", "Invalid array length");
        const arr2 = interp.createArray();
        arr2.properties.set("length", interp.lenProp(n2));
        return arr2;
      }
      const arr = interp.createArray();
      let n = 0;
      for (const a of args) {
        arr.properties.set(String(n), dataProp(a));
        n++;
      }
      arr.properties.set("length", interp.lenProp(n));
      return arr;
    }, "Array");
    this.gset(ArrayCtor, "prototype", this.arrayProto, { writable: false, enumerable: false, configurable: false });
    gfn(ArrayCtor, "isArray", 1, (_t, args) => {
      const v = arg(args, 0);
      return v !== null && typeof v === "object" && v.kind === "array";
    });
    gfn(ArrayCtor, "of", 0, (_t, args) => {
      const arr = interp.createArray();
      let n = 0;
      for (const a of args) {
        arr.properties.set(String(n), dataProp(a));
        n++;
      }
      arr.properties.set("length", interp.lenProp(n));
      return arr;
    });
    gfn(ArrayCtor, "from", 1, (_t, args) => {
      const out = interp.createArray();
      let n = 0;
      const src = arg(args, 0);
      const mapFn = arg(args, 1);
      const thisArg = arg(args, 2);
      let hasIter = false;
      if (src !== null && src !== undefined && typeof src === "object") {
        const iterMethod = interp.getProperty(src, wellKnownSymbols.iterator);
        hasIter = iterMethod !== null && iterMethod !== undefined && typeof iterMethod === "object" && iterMethod.fn !== null;
      }
      if (hasIter) {
        const it = interp.getIteratorLike(src);
        for (;; ) {
          interp.tick();
          const step = it.next();
          if (step.done)
            break;
          const v = step.value;
          const mapped = mapFn !== undefined && mapFn !== null ? interp.callFunction(mapFn, thisArg, [v, n]) : v;
          out.properties.set(String(n), dataProp(mapped));
          n++;
        }
      } else {
        const vals = interp.arrayLikeToArray(src);
        for (let i = 0;i < vals.length; i++) {
          const v = vals[i];
          const mapped = mapFn !== undefined && mapFn !== null ? interp.callFunction(mapFn, thisArg, [v, i]) : v;
          out.properties.set(String(i), dataProp(mapped));
          n++;
        }
      }
      out.properties.set("length", interp.lenProp(n));
      return out;
    });
    gset("Array", ArrayCtor);
    const StringCtor = mk("String", 1, (_t, args) => {
      if (args.length === 0)
        return "";
      const v = arg(args, 0);
      if (typeof v === "symbol")
        return Symbol.prototype.toString.call(v);
      return interp.esToString(v);
    }, "String");
    this.gset(StringCtor, "prototype", this.stringProto, { writable: false, enumerable: false, configurable: false });
    gfn(StringCtor, "fromCharCode", 1, (_t, args) => {
      let out = "";
      for (const a of args)
        out += String.fromCharCode(interp.toUint16(a));
      return out;
    });
    gfn(StringCtor, "fromCodePoint", 1, (_t, args) => {
      const cps = [];
      for (const a of args) {
        const cp = interp.toNumber(a);
        if (!Number.isInteger(cp) || cp < 0 || cp > 1114111)
          interp.throwError("RangeError", `Invalid code point ${numToStr(cp)}`);
        cps.push(cp);
      }
      return String.fromCodePoint(...cps);
    });
    gset("String", StringCtor);
    const NumberCtor = mk("Number", 1, (_t, args) => {
      return args.length === 0 ? 0 : interp.toNumber(arg(args, 0));
    }, "Number");
    this.gset(NumberCtor, "prototype", this.numberProto, { writable: false, enumerable: false, configurable: false });
    gset(NumberCtor, "EPSILON", roPropNE(Number.EPSILON), { writable: false, configurable: false });
    gset(NumberCtor, "MAX_SAFE_INTEGER", roPropNE(Number.MAX_SAFE_INTEGER), { writable: false, configurable: false });
    gset(NumberCtor, "MIN_SAFE_INTEGER", roPropNE(Number.MIN_SAFE_INTEGER), { writable: false, configurable: false });
    gset(NumberCtor, "MAX_VALUE", roPropNE(Number.MAX_VALUE), { writable: false, configurable: false });
    gset(NumberCtor, "MIN_VALUE", roPropNE(Number.MIN_VALUE), { writable: false, configurable: false });
    gset(NumberCtor, "NaN", roPropNE(NaN), { writable: false, configurable: false });
    gset(NumberCtor, "POSITIVE_INFINITY", roPropNE(Infinity), { writable: false, configurable: false });
    gset(NumberCtor, "NEGATIVE_INFINITY", roPropNE(-Infinity), { writable: false, configurable: false });
    gfn(NumberCtor, "isFinite", 1, (_t, args) => {
      const v = arg(args, 0);
      return typeof v === "number" && Number.isFinite(v);
    });
    gfn(NumberCtor, "isInteger", 1, (_t, args) => {
      const v = arg(args, 0);
      return typeof v === "number" && Number.isInteger(v);
    });
    gfn(NumberCtor, "isNaN", 1, (_t, args) => {
      const v = arg(args, 0);
      return typeof v === "number" && Number.isNaN(v);
    });
    gfn(NumberCtor, "isSafeInteger", 1, (_t, args) => {
      const v = arg(args, 0);
      return typeof v === "number" && Number.isInteger(v) && Math.abs(v) <= Number.MAX_SAFE_INTEGER;
    });
    gfn(NumberCtor, "parseFloat", 1, (_t, args) => interp.parseFloating(interp.esToString(arg(args, 0))));
    gfn(NumberCtor, "parseInt", 2, (_t, args) => interp.parseIntegral(interp.esToString(arg(args, 0)), arg(args, 1)));
    gset("Number", NumberCtor);
    const BooleanCtor = mk("Boolean", 1, (_t, args) => {
      return interp.toBoolean(arg(args, 0));
    }, "Boolean");
    this.gset(BooleanCtor, "prototype", this.booleanProto, { writable: false, enumerable: false, configurable: false });
    gset("Boolean", BooleanCtor);
    const SymbolCtor = mk("Symbol", 0, (_t, args) => {
      const desc = arg(args, 0);
      return desc === undefined ? Symbol() : Symbol(interp.esToString(desc));
    });
    this.gset(SymbolCtor, "prototype", this.symbolProto, { writable: false, enumerable: false, configurable: false });
    gfn(SymbolCtor, "for", 1, (_t, args) => {
      const key = interp.esToString(arg(args, 0));
      const existing = interp.symbolForRegistry.get(key);
      if (existing !== undefined)
        return existing;
      const sym = Symbol(key);
      interp.symbolForRegistry.set(key, sym);
      interp.symbolKeyRegistry.set(sym, key);
      return sym;
    });
    gfn(SymbolCtor, "keyFor", 1, (_t, args) => {
      const v = arg(args, 0);
      if (typeof v !== "symbol")
        interp.throwError("TypeError", "Symbol.keyFor requires a symbol");
      return interp.symbolKeyRegistry.get(v) ?? undefined;
    });
    for (const [key, sym] of Object.entries(wellKnownSymbols)) {
      gset(SymbolCtor, key, roPropNE(sym), { writable: false, configurable: false });
    }
    gset("Symbol", SymbolCtor);
    const BigIntCtor = mk("BigInt", 1, (_t, args) => interp.toBigInt(arg(args, 0)));
    this.gset(BigIntCtor, "prototype", this.bigintProto, { writable: false, enumerable: false, configurable: false });
    gfn(BigIntCtor, "asIntN", 2, (_t, args) => {
      const bits = interp.toBigInt(arg(args, 0));
      const v = interp.toBigInt(arg(args, 1));
      return BigInt.asIntN(Number(bits), v);
    });
    gfn(BigIntCtor, "asUintN", 2, (_t, args) => {
      const bits = interp.toBigInt(arg(args, 0));
      const v = interp.toBigInt(arg(args, 1));
      return BigInt.asUintN(Number(bits), v);
    });
    gset("BigInt", BigIntCtor);
    const MapCtor = mk("Map", 0, () => {
      interp.throwError("TypeError", "Constructor Map requires 'new'");
    }, "Map");
    this.gset(MapCtor, "prototype", this.mapProto, { writable: false, enumerable: false, configurable: false });
    gset("Map", MapCtor);
    const SetCtor = mk("Set", 0, () => {
      interp.throwError("TypeError", "Constructor Set requires 'new'");
    }, "Set");
    this.gset(SetCtor, "prototype", this.setProto, { writable: false, enumerable: false, configurable: false });
    gset("Set", SetCtor);
    const MathObj = new JSObject("math", this.objectProto);
    MathObj.properties.set(wellKnownSymbols.toStringTag, roPropNE("Math"));
    for (const [name, val] of Object.entries({
      E: Math.E,
      LN10: Math.LN10,
      LN2: Math.LN2,
      LOG10E: Math.LOG10E,
      LOG2E: Math.LOG2E,
      PI: Math.PI,
      SQRT1_2: Math.SQRT1_2,
      SQRT2: Math.SQRT2
    })) {
      interp.gset(MathObj, name, roPropNE(val), { writable: false, configurable: false });
    }
    const m1 = (name, host) => {
      interp.gfn(MathObj, name, 1, (_t, args) => host(interp.toNumber(arg(args, 0))));
    };
    const m2 = (name, host) => {
      interp.gfn(MathObj, name, 2, (_t, args) => host(interp.toNumber(arg(args, 0)), interp.toNumber(arg(args, 1))));
    };
    m1("abs", Math.abs);
    m1("acos", Math.acos);
    m1("acosh", Math.acosh);
    m1("asin", Math.asin);
    m1("asinh", Math.asinh);
    m1("atan", Math.atan);
    m1("atanh", Math.atanh);
    m1("cbrt", Math.cbrt);
    m1("ceil", Math.ceil);
    m1("clz32", Math.clz32);
    m1("cos", Math.cos);
    m1("cosh", Math.cosh);
    m1("exp", Math.exp);
    m1("expm1", Math.expm1);
    m1("floor", Math.floor);
    m1("fround", Math.fround);
    m1("log", Math.log);
    m1("log10", Math.log10);
    m1("log1p", Math.log1p);
    m1("log2", Math.log2);
    m1("round", Math.round);
    m1("sign", Math.sign);
    m1("sin", Math.sin);
    m1("sinh", Math.sinh);
    m1("sqrt", Math.sqrt);
    m1("tan", Math.tan);
    m1("tanh", Math.tanh);
    m1("trunc", Math.trunc);
    m2("atan2", Math.atan2);
    m2("imul", Math.imul);
    m2("pow", Math.pow);
    interp.gfn(MathObj, "max", 2, (_t, args) => {
      let best = -Infinity;
      for (const a of args) {
        const n = interp.toNumber(a);
        if (Number.isNaN(n))
          return NaN;
        if (n > best || n === 0 && best === 0 && Object.is(n, 0))
          best = n;
      }
      return best;
    });
    interp.gfn(MathObj, "min", 2, (_t, args) => {
      let best = Infinity;
      for (const a of args) {
        const n = interp.toNumber(a);
        if (Number.isNaN(n))
          return NaN;
        if (n < best || n === 0 && best === 0 && !Object.is(n, 0))
          best = n;
      }
      return best;
    });
    interp.gfn(MathObj, "random", 0, () => Math.random());
    interp.gfn(MathObj, "hypot", 2, (_t, args) => {
      let sum = 0;
      for (const a of args) {
        const n = interp.toNumber(a);
        if (Number.isNaN(n) || Math.abs(n) === Infinity)
          return Math.abs(n) === Infinity ? Infinity : NaN;
        sum += n * n;
      }
      return Math.sqrt(sum);
    });
    gset("Math", MathObj);
    const JsonObj = new JSObject("json", this.objectProto);
    JsonObj.properties.set(wellKnownSymbols.toStringTag, roPropNE("JSON"));
    interp.gfn(JsonObj, "parse", 2, (_t, args) => {
      const text = interp.esToString(arg(args, 0));
      const reviver = arg(args, 1);
      if (reviver !== undefined && reviver !== null && (typeof reviver !== "object" || reviver.fn === null)) {
        interp.throwError("TypeError", "JSON reviver must be a function");
      }
      return interp.jsonParse(text, reviver === undefined ? null : reviver);
    });
    interp.gfn(JsonObj, "stringify", 3, (_t, args) => {
      const replacer = arg(args, 1);
      const space = arg(args, 2);
      return interp.jsonStringify(arg(args, 0), replacer, space);
    });
    gset("JSON", JsonObj);
    const errorNames = ["Error", "TypeError", "RangeError", "SyntaxError", "ReferenceError", "EvalError", "URIError"];
    this.gset(this.errorProto, "name", roPropNE("Error"));
    this.gset(this.errorProto, "message", roPropNE(""));
    this.gfn(this.errorProto, "toString", 0, (_t) => {
      const o = interp.toObject(_t);
      const nameVal = interp.getProperty(o, "name");
      const name = nameVal === undefined ? "Error" : interp.esToString(nameVal);
      const msgVal = interp.getProperty(o, "message");
      const msg = msgVal === undefined ? "" : interp.esToString(msgVal);
      if (name === "")
        return msg;
      if (msg === "")
        return name;
      return name + ": " + msg;
    });
    for (const name of errorNames) {
      const proto = name === "Error" ? this.errorProto : new JSObject("error", this.errorProto);
      if (name !== "Error") {
        proto.properties.set("name", roPropNE(name));
        proto.properties.set("message", roPropNE(""));
      }
      const ctor = mk(name, 1, (_t, args) => interp.constructError(name, args, proto), name);
      interp.gset(ctor, "prototype", proto, { writable: false, enumerable: false, configurable: false });
      gset(name, ctor);
      interp.errorCtors.set(name, ctor);
    }
    {
      const proto = new JSObject("error", this.errorProto);
      proto.properties.set("name", roPropNE("AggregateError"));
      proto.properties.set("message", roPropNE(""));
      const ctor = mk("AggregateError", 2, (_t, args) => {
        const err = interp.constructError("AggregateError", [], proto);
        const errors = interp.createArray();
        let n = 0;
        const src = arg(args, 0);
        if (src !== null && src !== undefined) {
          const it = interp.getIteratorLike(src);
          for (;; ) {
            interp.tick();
            const step = it.next();
            if (step.done)
              break;
            errors.properties.set(String(n), dataProp(step.value));
            n++;
          }
        }
        errors.properties.set("length", interp.lenProp(n));
        interp.defineOwnProperty(err, "errors", { kind: "data", value: errors, writable: true, enumerable: false, configurable: true });
        const cause = args.length > 1 ? interp.getProperty(interp.toObject(arg(args, 1)), "cause") : undefined;
        if (args.length > 1 && interp.hasOwnProp(interp.toObject(arg(args, 1)), "cause")) {
          interp.defineOwnProperty(err, "cause", { kind: "data", value: cause, writable: true, enumerable: false, configurable: true });
        }
        return err;
      }, "AggregateError");
      interp.gset(ctor, "prototype", proto, { writable: false, enumerable: false, configurable: false });
      gset("AggregateError", ctor);
      interp.errorCtors.set("AggregateError", ctor);
    }
    gfn("parseInt", 2, (_t, args) => interp.parseIntegral(interp.esToString(arg(args, 0)), arg(args, 1)));
    gfn("parseFloat", 1, (_t, args) => interp.parseFloating(interp.esToString(arg(args, 0))));
    gfn("isNaN", 1, (_t, args) => Number.isNaN(interp.toNumber(arg(args, 0))));
    gfn("isFinite", 1, (_t, args) => Number.isFinite(interp.toNumber(arg(args, 0))));
    gset("globalThis", g, { writable: true, configurable: false });
    gset("undefined", undefined, { writable: false, configurable: false });
    gset("NaN", NaN, { writable: false, configurable: false });
    gset("Infinity", Infinity, { writable: false, configurable: false });
  }
  descriptorToObject(p) {
    const d = new JSObject("object", this.objectProto);
    if (p.kind === "data") {
      d.properties.set("value", dataProp(p.value));
      d.properties.set("writable", dataProp(p.writable));
    } else {
      d.properties.set("get", dataProp(p.getter ?? undefined));
      d.properties.set("set", dataProp(p.setter ?? undefined));
    }
    d.properties.set("enumerable", dataProp(p.enumerable));
    d.properties.set("configurable", dataProp(p.configurable));
    return d;
  }
  constructError(name, args, proto) {
    const err = new JSObject("error", proto);
    const message = args.length > 0 && args[0] !== undefined ? this.esToString(args[0]) : undefined;
    if (message !== undefined) {
      err.properties.set("message", { kind: "data", value: message, writable: true, enumerable: false, configurable: true });
    }
    if (args.length > 1 && args[1] !== null && typeof args[1] === "object" && this.hasOwnProp(args[1], "cause")) {
      err.properties.set("cause", { kind: "data", value: this.getProperty(args[1], "cause"), writable: true, enumerable: false, configurable: true });
    }
    return err;
  }
  constructBuiltin(name, args, ctorObj) {
    switch (name) {
      case "Object": {
        const v = this.arg(args, 0);
        if (v === null || v === undefined)
          return new JSObject("object", this.objectProto);
        return this.toObject(v);
      }
      case "Array": {
        const arr = this.createArray();
        if (args.length === 1 && typeof args[0] === "number") {
          const n2 = args[0];
          if (!Number.isInteger(n2) || n2 < 0 || n2 > 4294967295)
            this.throwError("RangeError", "Invalid array length");
          arr.properties.set("length", this.lenProp(n2));
          return arr;
        }
        let n = 0;
        for (const a of args) {
          arr.properties.set(String(n), dataProp(a));
          n++;
        }
        arr.properties.set("length", this.lenProp(n));
        return arr;
      }
      case "String": {
        const o = new JSObject("string-object", this.stringProto);
        o.internal = args.length === 0 ? "" : this.esToString(this.arg(args, 0));
        const s = o.internal;
        o.properties.set("length", { kind: "data", value: s.length, writable: false, enumerable: false, configurable: true });
        for (let i = 0;i < s.length; i++) {
          o.properties.set(String(i), { kind: "data", value: s[i], writable: false, enumerable: true, configurable: true });
        }
        return o;
      }
      case "Number": {
        const o = new JSObject("number-object", this.numberProto);
        o.internal = args.length === 0 ? 0 : this.toNumber(this.arg(args, 0));
        return o;
      }
      case "Boolean": {
        const o = new JSObject("boolean-object", this.booleanProto);
        o.internal = this.toBoolean(this.arg(args, 0));
        return o;
      }
      case "Map": {
        const o = new JSObject("map", this.mapProto);
        o.internal = { map: new Map };
        const src = this.arg(args, 0);
        if (src !== null && src !== undefined) {
          const it = this.getIteratorLike(src);
          for (;; ) {
            this.tick();
            const step = it.next();
            if (step.done)
              break;
            const entry = this.toObject(step.value);
            o.internal.map.set(this.getProperty(entry, "0"), this.getProperty(entry, "1"));
          }
        }
        return o;
      }
      case "Set": {
        const o = new JSObject("set", this.setProto);
        o.internal = { set: new Set };
        const src = this.arg(args, 0);
        if (src !== null && src !== undefined) {
          const it = this.getIteratorLike(src);
          for (;; ) {
            this.tick();
            const step = it.next();
            if (step.done)
              break;
            o.internal.set.add(step.value);
          }
        }
        return o;
      }
      case "Symbol":
        this.throwError("TypeError", "Symbol is not a constructor");
      case "BigInt":
        this.throwError("TypeError", "BigInt is not a constructor");
      case "Error":
      case "TypeError":
      case "RangeError":
      case "SyntaxError":
      case "ReferenceError":
      case "EvalError":
      case "URIError":
      case "AggregateError": {
        const protoVal = ctorObj.properties.get("prototype");
        const proto = protoVal && protoVal.kind === "data" && typeof protoVal.value === "object" ? protoVal.value : this.errorProto;
        return this.constructError(name, args, proto);
      }
      default:
        this.throwError("TypeError", `${name} is not a constructor`);
    }
  }
  jsonParse(text, reviver) {
    let pos = 0;
    const fail = (msg) => {
      this.throwError("SyntaxError", `${msg} in JSON at position ${pos}`);
    };
    const skipWs2 = () => {
      while (pos < text.length) {
        const c = text.charCodeAt(pos);
        if (c === 32 || c === 9 || c === 10 || c === 13)
          pos++;
        else
          break;
      }
    };
    const expectWord = (word) => {
      if (!text.startsWith(word, pos))
        fail("Unexpected token");
      pos += word.length;
    };
    const parseString = () => {
      pos++;
      let out = "";
      for (;; ) {
        if (pos >= text.length)
          fail("Unterminated string");
        const c = text[pos];
        if (c === '"') {
          pos++;
          return out;
        }
        if (c === "\\") {
          pos++;
          if (pos >= text.length)
            fail("Unterminated string escape");
          const e = text[pos];
          switch (e) {
            case '"':
              out += '"';
              pos++;
              break;
            case "\\":
              out += "\\";
              pos++;
              break;
            case "/":
              out += "/";
              pos++;
              break;
            case "b":
              out += "\b";
              pos++;
              break;
            case "f":
              out += "\f";
              pos++;
              break;
            case "n":
              out += `
`;
              pos++;
              break;
            case "r":
              out += "\r";
              pos++;
              break;
            case "t":
              out += "\t";
              pos++;
              break;
            case "u": {
              pos++;
              if (pos + 4 > text.length)
                fail("Invalid \\u escape");
              const hex = text.slice(pos, pos + 4);
              if (!/^[0-9a-fA-F]{4}$/.test(hex))
                fail("Invalid \\u escape");
              out += String.fromCharCode(parseInt(hex, 16));
              pos += 4;
              break;
            }
            default:
              fail("Invalid escape");
          }
          continue;
        }
        const code = c.charCodeAt(0);
        if (code < 32)
          fail("Unescaped control character");
        out += c;
        pos++;
      }
    };
    const parseNumber = () => {
      const start = pos;
      if (pos < text.length && text[pos] === "-")
        pos++;
      if (pos < text.length && text[pos] === "0") {
        pos++;
      } else if (pos < text.length && text[pos] >= "1" && text[pos] <= "9") {
        while (pos < text.length && text.charCodeAt(pos) >= 48 && text.charCodeAt(pos) <= 57)
          pos++;
      } else {
        fail("Unexpected token");
      }
      if (pos < text.length && text[pos] === ".") {
        pos++;
        if (!(pos < text.length && text.charCodeAt(pos) >= 48 && text.charCodeAt(pos) <= 57))
          fail("Unterminated fractional number");
        while (pos < text.length && text.charCodeAt(pos) >= 48 && text.charCodeAt(pos) <= 57)
          pos++;
      }
      if (pos < text.length && (text[pos] === "e" || text[pos] === "E")) {
        pos++;
        if (pos < text.length && (text[pos] === "+" || text[pos] === "-"))
          pos++;
        if (!(pos < text.length && text.charCodeAt(pos) >= 48 && text.charCodeAt(pos) <= 57))
          fail("Missing exponent digits");
        while (pos < text.length && text.charCodeAt(pos) >= 48 && text.charCodeAt(pos) <= 57)
          pos++;
      }
      return stringToNumber(text.slice(start, pos));
    };
    const parseValue = () => {
      skipWs2();
      if (pos >= text.length)
        fail("Unexpected end of JSON input");
      const c = text[pos];
      if (c === "{")
        return parseObject();
      if (c === "[")
        return parseArray();
      if (c === '"')
        return parseString();
      if (text.startsWith("true", pos)) {
        expectWord("true");
        return true;
      }
      if (text.startsWith("false", pos)) {
        expectWord("false");
        return false;
      }
      if (text.startsWith("null", pos)) {
        expectWord("null");
        return null;
      }
      return parseNumber();
    };
    const parseArray = () => {
      pos++;
      const arr = this.createArray();
      let n = 0;
      skipWs2();
      if (pos < text.length && text[pos] === "]") {
        pos++;
        arr.properties.set("length", this.lenProp(0));
        return arr;
      }
      for (;; ) {
        const v = parseValue();
        arr.properties.set(String(n), dataProp(v));
        n++;
        skipWs2();
        if (pos < text.length && text[pos] === ",") {
          pos++;
          continue;
        }
        if (pos < text.length && text[pos] === "]") {
          pos++;
          break;
        }
        fail("Expected comma or array bracket");
      }
      arr.properties.set("length", this.lenProp(n));
      return arr;
    };
    const parseObject = () => {
      pos++;
      const obj = new JSObject("object", this.objectProto);
      skipWs2();
      if (pos < text.length && text[pos] === "}") {
        pos++;
        return obj;
      }
      for (;; ) {
        skipWs2();
        if (pos >= text.length || text[pos] !== '"')
          fail("Expected property name");
        const key = parseString();
        skipWs2();
        if (pos >= text.length || text[pos] !== ":")
          fail("Expected ':' after property name");
        pos++;
        const v = parseValue();
        obj.properties.set(key, dataProp(v));
        skipWs2();
        if (pos < text.length && text[pos] === ",") {
          pos++;
          continue;
        }
        if (pos < text.length && text[pos] === "}") {
          pos++;
          break;
        }
        fail("Expected comma or object brace");
      }
      return obj;
    };
    const result = parseValue();
    skipWs2();
    if (pos !== text.length)
      fail("Unexpected non-whitespace character after JSON");
    if (reviver !== null) {
      const holder = new JSObject("object", this.objectProto);
      holder.properties.set("", dataProp(result));
      return this.jsonInternalize(holder, "", reviver);
    }
    return result;
  }
  jsonInternalize(holder, key, reviver) {
    let value = this.getProperty(holder, key);
    const toJSON = this.getProperty(value, "toJSON");
    if (toJSON !== null && toJSON !== undefined && typeof toJSON === "object" && toJSON.fn !== null) {
      value = this.callFunction(toJSON, value, [key]);
    }
    if (value !== null && typeof value === "object") {
      const obj = value;
      const isArr = obj.kind === "array";
      const keys = isArr ? Array.from({ length: this.lenOf(obj) }, (_, i) => String(i)) : this.ownEnumerableKeys(obj).filter((k) => typeof k === "string");
      for (const k of keys) {
        const nv = this.jsonInternalize(obj, k, reviver);
        if (nv === undefined) {
          if (obj.properties.has(k))
            obj.properties.delete(k);
        } else {
          this.setProperty(obj, k, nv, obj, false);
        }
      }
    }
    const result = this.callFunction(reviver, holder, [key, value]);
    return result;
  }
  jsonStringify(value, replacer, space) {
    let gap = "";
    if (typeof space === "number") {
      gap = " ".repeat(Math.min(Math.max(this.toIntegerOrInfinity(space), 0), 10));
    } else if (typeof space === "string") {
      gap = space.slice(0, 10);
    }
    const propList = (() => {
      if (replacer !== undefined && replacer !== null && typeof replacer === "object" && replacer.kind === "array") {
        const list = [];
        for (const k of this.ownEnumerableKeys(replacer)) {
          const v = this.getProperty(replacer, k);
          if (typeof v === "string")
            list.push(v);
          else if (typeof v === "number")
            list.push(numToStr(v));
        }
        return list;
      }
      return null;
    })();
    const replacerFn = replacer !== undefined && replacer !== null && typeof replacer === "object" && replacer.fn !== null ? replacer : null;
    const quote = (s) => {
      let out = '"';
      for (let i = 0;i < s.length; i++) {
        const c = s[i];
        const code = c.charCodeAt(0);
        if (c === '"') {
          out += "\\\"";
          continue;
        }
        if (c === "\\") {
          out += "\\\\";
          continue;
        }
        if (code === 8) {
          out += "\\b";
          continue;
        }
        if (code === 9) {
          out += "\\t";
          continue;
        }
        if (code === 10) {
          out += "\\n";
          continue;
        }
        if (code === 12) {
          out += "\\f";
          continue;
        }
        if (code === 13) {
          out += "\\r";
          continue;
        }
        if (code < 32) {
          out += "\\u" + code.toString(16).padStart(4, "0");
          continue;
        }
        if (code >= 55296 && code <= 56319) {
          const next = i + 1 < s.length ? s.charCodeAt(i + 1) : 0;
          if (next >= 56320 && next <= 57343) {
            out += c + s[i + 1];
            i++;
            continue;
          }
          out += "\\u" + code.toString(16).padStart(4, "0");
          continue;
        }
        if (code >= 56320 && code <= 57343) {
          out += "\\u" + code.toString(16).padStart(4, "0");
          continue;
        }
        out += c;
      }
      return out + '"';
    };
    const seen = [];
    const serialize = (key, holder, indent) => {
      let value2 = this.getProperty(holder, key);
      if (value2 !== null && typeof value2 === "object") {
        const toJSON = this.getProperty(value2, "toJSON");
        if (toJSON !== null && toJSON !== undefined && typeof toJSON === "object" && toJSON.fn !== null) {
          value2 = this.callFunction(toJSON, value2, [key]);
        }
      }
      if (replacerFn !== null) {
        value2 = this.callFunction(replacerFn, holder, [key, value2]);
      }
      if (typeof value2 === "bigint") {
        this.throwError("TypeError", "Do not know how to serialize a BigInt");
      }
      if (typeof value2 === "number") {
        return Number.isFinite(value2) ? numToStr(value2) : "null";
      }
      if (typeof value2 === "boolean")
        return value2 ? "true" : "false";
      if (typeof value2 === "string")
        return quote(value2);
      if (value2 === null)
        return "null";
      if (value2 === undefined || typeof value2 === "symbol")
        return;
      if (typeof value2 === "object" && value2.fn !== null)
        return;
      const obj = value2;
      if (seen.includes(obj)) {
        this.throwError("TypeError", "Converting circular structure to JSON");
      }
      seen.push(obj);
      let result;
      if (obj.kind === "array") {
        const len = this.lenOf(obj);
        if (len === 0) {
          result = "[]";
        } else {
          const step = gap === "" ? "" : `
` + indent + gap;
          const closing = gap === "" ? "" : `
` + indent;
          const parts = [];
          for (let i = 0;i < len; i++) {
            const sv = serialize(String(i), obj, indent + gap);
            parts.push(sv === undefined ? "null" : sv);
          }
          result = "[" + step + parts.join("," + (gap === "" ? "" : `
` + indent + gap)) + closing + "]";
        }
      } else {
        const keys = propList ?? this.ownEnumerableKeys(obj).filter((k) => typeof k === "string");
        const entries = [];
        for (const k of keys) {
          const sv = serialize(k, obj, indent + gap);
          if (sv === undefined)
            continue;
          const kv = gap === "" ? quote(k) + ":" + sv : quote(k) + ": " + sv;
          entries.push(kv);
        }
        if (entries.length === 0) {
          result = "{}";
        } else {
          const step = gap === "" ? "" : `
` + indent + gap;
          const closing = gap === "" ? "" : `
` + indent;
          result = "{" + step + entries.join("," + (gap === "" ? "" : `
` + indent + gap)) + closing + "}";
        }
      }
      seen.pop();
      return result;
    };
    const wrapper = new JSObject("object", this.objectProto);
    wrapper.properties.set("", dataProp(value));
    return serialize("", wrapper, "");
  }
  parseIntegral(s, radixVal) {
    const WS_RE_LOCAL = /^[\s\uFEFF\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]+|[\s\uFEFF\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]+$/g;
    let str = s.replace(WS_RE_LOCAL, "");
    let sign = 1;
    if (str.startsWith("-")) {
      sign = -1;
      str = str.slice(1);
    } else if (str.startsWith("+")) {
      str = str.slice(1);
    }
    let radix = radixVal === undefined ? 0 : this.toIntegerOrInfinity(radixVal);
    let stripHex = false;
    if (radix !== 0) {
      if (radix < 2 || radix > 36)
        return NaN;
      if (radix === 16 && (str.startsWith("0x") || str.startsWith("0X"))) {
        str = str.slice(2);
        stripHex = true;
      }
    } else {
      radix = 10;
      if (str.startsWith("0x") || str.startsWith("0X")) {
        str = str.slice(2);
        radix = 16;
        stripHex = true;
      }
    }
    if (stripHex && str.length === 0)
      return NaN;
    let digits = "";
    for (const ch of str) {
      const v = parseInt(ch, 36);
      if (Number.isNaN(v) || v >= radix)
        break;
      digits += ch;
    }
    if (digits.length === 0)
      return NaN;
    return sign * parseInt(digits, radix);
  }
  parseFloating(s) {
    const WS_RE_LOCAL = /^[\s\uFEFF\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]+|[\s\uFEFF\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]+$/g;
    let str = s.replace(WS_RE_LOCAL, "");
    if (!(str.startsWith("+") || str.startsWith("-") || (str[0] !== undefined && (str[0] >= "0" && str[0] <= "9") || str[0] === "."))) {
      return NaN;
    }
    if (str.startsWith("Infinity")) {
      return str.startsWith("-") ? -Infinity : Infinity;
    }
    let sign = "";
    if (str.startsWith("+")) {
      str = str.slice(1);
    } else if (str.startsWith("-")) {
      sign = "-";
      str = str.slice(1);
    }
    let end = 0;
    let sawDigit = false;
    let sawDot = false;
    let sawExp = false;
    let i = 0;
    if (i < str.length && str[i] === ".") {
      sawDot = true;
      i++;
    }
    while (i < str.length && str[i] >= "0" && str[i] <= "9") {
      sawDigit = true;
      i++;
    }
    if (i < str.length && str[i] === "." && !sawDot) {
      sawDot = true;
      i++;
      while (i < str.length && str[i] >= "0" && str[i] <= "9") {
        sawDigit = true;
        i++;
      }
    }
    end = i;
    if (sawDigit && i < str.length && (str[i] === "e" || str[i] === "E")) {
      let j = i + 1;
      if (j < str.length && (str[j] === "+" || str[j] === "-"))
        j++;
      let expDigits = false;
      while (j < str.length && str[j] >= "0" && str[j] <= "9") {
        expDigits = true;
        j++;
      }
      if (expDigits) {
        sawExp = true;
        end = j;
      }
    }
    if (!sawDigit)
      return NaN;
    const body = str.slice(0, end);
    return Number(sign + body);
  }
  installHostGlobals(globals) {
    for (const [name, v] of Object.entries(globals)) {
      if (typeof v === "function") {
        const hostFn = v;
        const f = this.mkBuiltin(name, hostFn.length, (_t, args) => {
          const out = hostFn(...args.map((a) => a instanceof JSObject ? this.esToObjectShallow(a) : a));
          return this.toESValue(out);
        });
        this.globalObj.properties.set(name, dataPropNE(f));
      } else {
        this.globalObj.properties.set(name, dataPropNE(this.toESValue(v)));
      }
    }
  }
  esToObjectShallow(o) {
    if (o.kind === "array") {
      const out2 = [];
      const len = this.lenOf(o);
      for (let i = 0;i < len; i++) {
        const v = this.getProperty(o, String(i));
        out2.push(v instanceof JSObject ? this.esToObjectShallow(v) : v);
      }
      return out2;
    }
    const out = {};
    for (const k of this.ownEnumerableKeys(o)) {
      if (typeof k !== "string")
        continue;
      const v = this.getProperty(o, k);
      out[k] = v instanceof JSObject ? this.esToObjectShallow(v) : v;
    }
    return out;
  }
  relativeIndex(v, len) {
    const i = this.toIntegerOrInfinity(v);
    return i < 0 ? Math.max(len + i, 0) : Math.min(i, len);
  }
  markIterable(iter) {
    const self = iter;
    iter.properties.set(wellKnownSymbols.iterator, roPropNE(this.mkBuiltin("[Symbol.iterator]", 0, () => self)));
  }
  makeBuiltinArrayIterator(target, mode) {
    const iter = new JSObject("iterator", this.objectProto);
    iter.internal = { array: target, index: 0, mode };
    iter.properties.set("next", roPropNE(this.mkBuiltin("next", 0, (t) => {
      const internal = t.internal;
      const len = this.lenOf(internal.array);
      if (internal.index >= len)
        return this.iteratorResult(undefined, true);
      const i = internal.index++;
      const v = this.getProperty(internal.array, String(i));
      if (internal.mode === "keys")
        return this.iteratorResult(i, false);
      if (internal.mode === "entries") {
        const pair = this.createArray();
        pair.properties.set("0", dataProp(i));
        pair.properties.set("1", dataProp(v));
        pair.properties.set("length", this.lenProp(2));
        return this.iteratorResult(pair, false);
      }
      return this.iteratorResult(v, false);
    })));
    iter.properties.set(wellKnownSymbols.toStringTag, roPropNE("Array Iterator"));
    this.markIterable(iter);
    return iter;
  }
  iteratorResult(value, done) {
    const result = new JSObject("object", this.objectProto);
    result.properties.set("value", dataProp(value));
    result.properties.set("done", dataProp(done));
    return result;
  }
}
// src/script/runtime.ts
function dp(value) {
  return { kind: "data", value, writable: true, enumerable: true, configurable: true };
}
function dpe(value) {
  return { kind: "data", value, writable: false, enumerable: true, configurable: true };
}
var JS_TYPE_TEXT = new Set(["", "text/javascript", "application/javascript", "text/ecmascript", "application/ecmascript"]);

class ScriptRuntime {
  doc;
  interp;
  opts;
  bridgeByNode = new Map;
  nodeByObj = new Map;
  eventObjByEvent = new Map;
  timers = new Map;
  nextTimerId = 1;
  documentObj;
  constructor(doc, opts = {}) {
    this.doc = doc;
    this.opts = opts;
    this.interp = new Interpreter({
      maxSteps: opts.maxSteps,
      globals: {}
    });
    this.documentObj = this.buildDocument();
    this.bridgeByNode.set(doc, { obj: this.documentObj, node: doc });
    this.nodeByObj.set(this.documentObj, doc);
    this.interp.globalObj.properties.set("window", dpe(this.interp.globalObj));
    this.interp.globalObj.properties.set("document", dpe(this.documentObj));
    this.buildGlobalAliases();
  }
  formatValue(v, depth = 0) {
    if (typeof v === "string")
      return v;
    if (v === null)
      return "null";
    if (v === undefined)
      return "undefined";
    if (typeof v === "number" || typeof v === "boolean" || typeof v === "bigint")
      return String(v);
    if (typeof v === "symbol")
      return String(v);
    if (depth > 3)
      return "…";
    const o = v;
    if (o.kind === "array") {
      const len = arrayLength(o);
      const parts2 = [];
      for (let i = 0;i < len && i < 32; i++) {
        parts2.push(this.formatValue(this.interp.getProperty(o, String(i)), depth + 1));
      }
      return `[${parts2.join(", ")}${len > 32 ? ", …" : ""}]`;
    }
    if (o.fn !== null)
      return `ƒ ${fnName(o)}`;
    if (o.kind === "error") {
      const msg = this.interp.getProperty(o, "message");
      return `${errorName(o)}: ${typeof msg === "string" ? msg : ""}`;
    }
    const keys = this.interp.ownEnumerableKeys(o).filter((k) => typeof k === "string");
    const parts = [];
    for (const k of keys.slice(0, 24)) {
      parts.push(`${k}: ${this.formatValue(this.interp.getProperty(o, k), depth + 1)}`);
    }
    return `{${parts.join(", ")}${keys.length > 24 ? ", …" : ""}}`;
  }
  buildConsole() {
    const consoleObj = new JSObject("object", this.interp.objectProto);
    const hostConsole = this.opts.console ?? {};
    const mk = (key) => {
      const hostFn = hostConsole[key] ?? (() => {});
      const fn = this.interp.mkBuiltin(key, 0, (_t, args) => {
        const text = args.map((a) => this.formatValue(a)).join(" ");
        hostFn(text);
        return;
      });
      consoleObj.properties.set(key, dp(fn));
    };
    mk("log");
    mk("warn");
    mk("error");
    return consoleObj;
  }
  buildGlobalAliases() {
    this.interp.globalObj.properties.set("console", dpe(this.buildConsole()));
    const loop = this.opts.eventLoop;
    if (loop !== undefined) {
      const setT = this.interp.mkBuiltin("setTimeout", 2, (_t, args) => {
        const fn = args[0];
        const ms = typeof args[1] === "number" ? args[1] : 0;
        if (fn === null || typeof fn !== "object" || fn.fn === null)
          return 0;
        const id = this.nextTimerId++;
        const handle = loop.setTimeout(() => {
          try {
            this.interp.callFunction(fn, undefined, []);
          } catch (err) {
            this.reportListenerError(err);
          }
        }, ms);
        this.timers.set(id, { handle });
        return id;
      });
      this.interp.globalObj.properties.set("setTimeout", dp(setT));
      const clearT = this.interp.mkBuiltin("clearTimeout", 1, (_t, args) => {
        const id = typeof args[0] === "number" ? args[0] : NaN;
        const rec = this.timers.get(id);
        if (rec !== undefined) {
          loop.clearTimeout(rec.handle);
          this.timers.delete(id);
        }
        return;
      });
      this.interp.globalObj.properties.set("clearTimeout", dp(clearT));
    }
  }
  reportListenerError(err) {
    const message = bscriptErrorText(this.interp, err);
    this.opts.onScriptError?.({ kind: "runtime", message, index: -1 });
  }
  mkBuiltinOn(name, length, impl) {
    return this.interp.mkBuiltin(name, length, (_t, args, _interp, _ctx) => impl(args));
  }
  accessorOf(owner, key, get, set) {
    const getter = this.interp.mkBuiltin(`get ${key}`, 0, () => get());
    const setter = this.interp.mkBuiltin(`set ${key}`, 1, (_t, args) => {
      set(args[0]);
      return;
    });
    owner.properties.set(key, { kind: "accessor", getter, setter, enumerable: true, configurable: true });
  }
  readonlyAccessor(owner, key, get) {
    const getter = this.interp.mkBuiltin(`get ${key}`, 0, () => get());
    owner.properties.set(key, { kind: "accessor", getter, setter: null, enumerable: true, configurable: true });
  }
  buildNodeObj(node) {
    const existing = this.bridgeByNode.get(node);
    if (existing !== undefined)
      return existing.obj;
    const obj = new JSObject(node.kind === 1 /* Element */ ? "object" : "object", this.interp.objectProto);
    this.bridgeByNode.set(node, { obj, node });
    this.nodeByObj.set(obj, node);
    const isEl = node.kind === 1 /* Element */;
    const isDoc = node.kind === 0 /* Document */;
    const isText = node.kind === 2 /* Text */;
    if (isEl) {
      obj.properties.set("tagName", dpe(node.ns === "" ? node.name.toUpperCase() : node.name));
      obj.properties.set("nodeName", dpe(node.ns === "" ? node.name.toUpperCase() : node.name));
      obj.properties.set("nodeType", dpe(1));
    } else if (isDoc) {
      obj.properties.set("nodeName", dpe("#document"));
      obj.properties.set("nodeType", dpe(9));
    } else if (isText) {
      obj.properties.set("nodeName", dpe("#text"));
      obj.properties.set("nodeType", dpe(3));
    } else {
      obj.properties.set("nodeName", dpe("#comment"));
      obj.properties.set("nodeType", dpe(8));
    }
    if (!isDoc) {
      this.accessorOf(obj, "textContent", () => textContentOf(node), (v) => {
        if (isText)
          node.data = typeof v === "string" ? v : v === null || v === undefined ? "" : String(v);
        else
          setTextContent(node, esToStr(this.interp, v));
      });
    }
    if (isText) {
      this.accessorOf(obj, "nodeValue", () => node.data, (v) => {
        node.data = esToStr(this.interp, v);
      });
    }
    if (isEl) {
      this.accessorOf(obj, "innerHTML", () => innerHtmlOf(node), (v) => setInnerHtml(node, esToStr(this.interp, v)));
      const attrMethod = (name, length, impl) => {
        obj.properties.set(name, dp(this.mkBuiltinOn(name, length, impl)));
      };
      attrMethod("getAttribute", 1, (args) => {
        const a = getAttribute(node, esToStr(this.interp, args[0]));
        return a === null ? null : a;
      });
      attrMethod("setAttribute", 2, (args) => {
        setAttribute(node, esToStr(this.interp, args[0]), esToStr(this.interp, args[1]));
        return;
      });
      attrMethod("removeAttribute", 1, (args) => {
        removeAttribute(node, esToStr(this.interp, args[0]));
        return;
      });
      attrMethod("hasAttribute", 1, (args) => hasAttribute(node, esToStr(this.interp, args[0])));
      this.accessorOf(obj, "id", () => getAttribute(node, "id"), (v) => setAttribute(node, "id", esToStr(this.interp, v)));
      obj.properties.set("classList", dp(this.buildClassList(node)));
      attrMethod("appendChild", 1, (args) => {
        const child = this.unwrapNode(args[0]);
        if (child === null)
          throw new Error("appendChild: argument is not a node");
        if (child === node)
          throw new Error("appendChild: cannot append a node to itself");
        if (isAncestorOf(node, child))
          throw new Error("appendChild: would create a cycle");
        removeChild(child);
        appendChild(node, child);
        return args[0];
      });
      attrMethod("insertBefore", 2, (args) => {
        const child = this.unwrapNode(args[0]);
        if (child === null)
          throw new Error("insertBefore: argument is not a node");
        const ref = args[1] === null || args[1] === undefined ? null : this.unwrapNode(args[1]);
        if (ref !== null && ref.parent !== node)
          throw new Error("insertBefore: reference node is not a child");
        removeChild(child);
        insertBefore(node, child, ref);
        return args[0];
      });
      attrMethod("removeChild", 1, (args) => {
        const child = this.unwrapNode(args[0]);
        if (child === null || child.parent !== node)
          throw new Error("removeChild: node is not a child of this node");
        removeChild(child);
        return args[0];
      });
      attrMethod("replaceChild", 2, (args) => {
        const newChild = this.unwrapNode(args[0]);
        const oldChild = this.unwrapNode(args[1]);
        if (newChild === null || oldChild === null || oldChild.parent !== node) {
          throw new Error("replaceChild: bad arguments");
        }
        if (isAncestorOf(node, newChild))
          throw new Error("replaceChild: would create a cycle");
        removeChild(newChild);
        insertBefore(node, newChild, oldChild);
        removeChild(oldChild);
        return args[1];
      });
      this.readonlyAccessor(obj, "children", () => this.wrapArray(elementChildren(node).map((c) => this.wrapNode(c))));
      attrMethod("addEventListener", 2, (args) => {
        this.bridgingAddListener(node, args);
        return;
      });
      attrMethod("removeEventListener", 2, (args) => {
        const type = esToStr(this.interp, args[0]);
        const fn = args[1];
        const rec = this.eventListenerByFn.get(fn);
        if (rec !== undefined && rec.fn === fn) {
          removeEventListener(node, type, rec.hostListener, rec.capture);
          this.eventListenerByFn.delete(fn);
        }
        return;
      });
      attrMethod("dispatchEvent", 1, (args) => {
        const type = esToStr(this.interp, args[0]);
        const ev = triggerEvent(node, type);
        return ev.defaultPrevented === false;
      });
    }
    this.readonlyAccessor(obj, "parentNode", () => node.parent !== null ? this.wrapNode(node.parent) : null);
    this.readonlyAccessor(obj, "parentElement", () => {
      const pe = parentElementOf(node);
      return pe !== null ? this.wrapNode(pe) : null;
    });
    this.readonlyAccessor(obj, "firstChild", () => node.children.length > 0 ? this.wrapNode(node.children[0]) : null);
    this.readonlyAccessor(obj, "lastChild", () => node.children.length > 0 ? this.wrapNode(node.children[node.children.length - 1]) : null);
    this.readonlyAccessor(obj, "nextSibling", () => {
      const p = node.parent;
      if (p === null)
        return null;
      const i = p.children.indexOf(node);
      return i >= 0 && i + 1 < p.children.length ? this.wrapNode(p.children[i + 1]) : null;
    });
    this.readonlyAccessor(obj, "previousSibling", () => {
      const p = node.parent;
      if (p === null)
        return null;
      const i = p.children.indexOf(node);
      return i > 0 ? this.wrapNode(p.children[i - 1]) : null;
    });
    return obj;
  }
  eventListenerByFn = new Map;
  bridgingAddListener(node, args) {
    const type = esToStr(this.interp, args[0]);
    const fn = args[1];
    if (fn === null || typeof fn !== "object" || fn.fn === null)
      return;
    const fnObj = fn;
    const captureArg = args[2];
    const capture = typeof captureArg === "boolean" ? captureArg : captureArg !== null && typeof captureArg === "object" ? this.interp.toBoolean(this.interp.getProperty(captureArg, "capture")) : false;
    let rec = this.eventListenerByFn.get(fnObj);
    if (rec === undefined) {
      const hostListener = (ev) => {
        const evObj = this.ensureEventObj(ev);
        evObj.properties.set("target", dp(ev.target !== null ? this.wrapNode(ev.target) : null));
        evObj.properties.set("currentTarget", dp(ev.currentTarget !== null ? this.wrapNode(ev.currentTarget) : null));
        evObj.properties.set("eventPhase", dpe(ev.eventPhase));
        try {
          this.interp.callFunction(fnObj, undefined, [evObj]);
        } catch (err) {
          this.reportListenerError(err);
        }
      };
      rec = { fn: fnObj, hostListener, capture };
      this.eventListenerByFn.set(fnObj, rec);
    }
    addEventListener(node, type, rec.hostListener, capture);
  }
  ensureEventObj(ev) {
    let obj = this.eventObjByEvent.get(ev);
    if (obj !== undefined)
      return obj;
    obj = new JSObject("object", this.interp.objectProto);
    obj.properties.set("type", dpe(ev.type));
    obj.properties.set("bubbles", dpe(ev.bubbles));
    obj.properties.set("cancelable", dpe(ev.cancelable));
    obj.properties.set("target", dp(null));
    obj.properties.set("currentTarget", dp(null));
    obj.properties.set("defaultPrevented", dp(ev.defaultPrevented));
    const pd = this.interp.mkBuiltin("preventDefault", 0, () => {
      ev.preventDefault();
      obj.properties.set("defaultPrevented", dp(ev.defaultPrevented));
      return;
    });
    const sp = this.interp.mkBuiltin("stopPropagation", 0, () => {
      ev.stopPropagation();
      return;
    });
    obj.properties.set("preventDefault", dp(pd));
    obj.properties.set("stopPropagation", dp(sp));
    this.eventObjByEvent.set(ev, obj);
    return obj;
  }
  wrapNode(node) {
    return this.buildNodeObj(node);
  }
  unwrapNode(v) {
    if (v === null || typeof v !== "object")
      return null;
    const node = this.nodeByObj.get(v);
    return node === undefined ? null : node;
  }
  wrapArray(items) {
    const arr = new JSObject("array", this.interp.arrayProto);
    for (let i = 0;i < items.length; i++)
      arr.properties.set(String(i), dp(items[i]));
    arr.properties.set("length", dpe(items.length));
    return arr;
  }
  buildClassList(node) {
    const obj = new JSObject("object", this.interp.objectProto);
    const mk = (name, length, impl) => {
      obj.properties.set(name, dp(this.mkBuiltinOn(name, length, impl)));
    };
    mk("contains", 1, (args) => classList.contains(node, esToStr(this.interp, args[0])));
    mk("add", 1, (args) => {
      for (const a of args)
        classList.add(node, esToStr(this.interp, a));
      return;
    });
    mk("remove", 1, (args) => {
      for (const a of args)
        classList.remove(node, esToStr(this.interp, a));
      return;
    });
    mk("toggle", 1, (args) => {
      if (args.length >= 2 && typeof args[1] === "boolean")
        return classList.toggle(node, esToStr(this.interp, args[0]), args[1]);
      return classList.toggle(node, esToStr(this.interp, args[0]));
    });
    mk("replace", 2, (args) => classList.replace(node, esToStr(this.interp, args[0]), esToStr(this.interp, args[1])));
    this.readonlyAccessor(obj, "length", () => classList.tokens(node).length);
    mk("toString", 0, () => classList.tokens(node).join(" "));
    return obj;
  }
  buildDocument() {
    const obj = new JSObject("object", this.interp.objectProto);
    const doc = this.doc;
    const mk = (name, length, impl) => {
      obj.properties.set(name, dp(this.mkBuiltinOn(name, length, impl)));
    };
    this.readonlyAccessor(obj, "documentElement", () => {
      const de = documentElementOf(doc);
      return de !== null ? this.wrapNode(de) : null;
    });
    this.readonlyAccessor(obj, "body", () => {
      const b = bodyOf(doc);
      return b !== null ? this.wrapNode(b) : null;
    });
    this.readonlyAccessor(obj, "head", () => {
      const h = headOf(doc);
      return h !== null ? this.wrapNode(h) : null;
    });
    this.accessorOf(obj, "title", () => titleOf(doc), (v) => setTitle(doc, esToStr(this.interp, v)));
    mk("getElementById", 1, (args) => {
      const el = getElementById(doc, esToStr(this.interp, args[0]));
      return el !== null ? this.wrapNode(el) : null;
    });
    mk("getElementsByTagName", 1, (args) => {
      const els = getElementsByTagName(doc, esToStr(this.interp, args[0]));
      return this.wrapArray(els.map((e) => this.wrapNode(e)));
    });
    mk("getElementsByClassName", 1, (args) => {
      const els = getElementsByClassName(doc, esToStr(this.interp, args[0]));
      return this.wrapArray(els.map((e) => this.wrapNode(e)));
    });
    mk("querySelector", 1, (args) => {
      const el = querySelector(doc, esToStr(this.interp, args[0]));
      return el !== null ? this.wrapNode(el) : null;
    });
    mk("querySelectorAll", 1, (args) => {
      const els = querySelectorAll(doc, esToStr(this.interp, args[0]));
      return this.wrapArray(els.map((e) => this.wrapNode(e)));
    });
    mk("createElement", 1, (args) => {
      const tag = esToStr(this.interp, args[0]).toLowerCase();
      if (!/^[a-z][a-z0-9-]*$/i.test(tag))
        throw new Error(`createElement: invalid tag name '${tag}'`);
      return this.wrapNode(createElement(tag));
    });
    mk("createTextNode", 1, (args) => this.wrapNode(createText(esToStr(this.interp, args[0]))));
    mk("addEventListener", 2, (args) => {
      this.bridgingAddListener(doc, args);
      return;
    });
    mk("removeEventListener", 2, (args) => {
      const type = esToStr(this.interp, args[0]);
      const fn = args[1];
      const rec = this.eventListenerByFn.get(fn);
      if (rec !== undefined && rec.fn === fn) {
        removeEventListener(doc, type, rec.hostListener, rec.capture);
        this.eventListenerByFn.delete(fn);
      }
      return;
    });
    mk("dispatchEvent", 1, (args) => {
      const type = esToStr(this.interp, args[0]);
      const ev = triggerEvent(doc, type);
      return ev.defaultPrevented === false;
    });
    return obj;
  }
  collectScriptElements() {
    const out = [];
    const walk = (n) => {
      for (const c of n.children) {
        if (c.kind === 1 /* Element */ && c.name === "script" && c.ns === "")
          out.push(c);
        walk(c);
      }
    };
    walk(this.doc);
    return out;
  }
  isExecutableScript(script) {
    let text = "";
    for (const c of script.children)
      if (c.kind === 2 /* Text */)
        text += c.data;
    if (text.trim() === "")
      return false;
    const type = getAttribute(script, "type");
    return type === null || JS_TYPE_TEXT.has(type.trim().toLowerCase());
  }
  run() {
    const result = { executed: 0, skipped: 0, errors: [] };
    for (const script of this.collectScriptElements()) {
      if (!this.isExecutableScript(script)) {
        result.skipped += 1;
        continue;
      }
      let text = "";
      for (const c of script.children)
        if (c.kind === 2 /* Text */)
          text += c.data;
      const completion = this.interp.evaluate(text);
      if (completion.type === "throw") {
        const err = {
          kind: completionErrorKind(this.interp, completion.value),
          message: bscriptErrorText(this.interp, completion.value),
          index: result.executed
        };
        result.errors.push(err);
        this.opts.onScriptError?.(err);
      }
      result.executed += 1;
    }
    return result;
  }
  evaluate(source) {
    return this.interp.evaluate(source);
  }
  fireEvent(node, type, opts = {}) {
    return triggerEvent(node, type, opts);
  }
  hasScriptListenerFor(node, type) {
    return hasListenerChainFor(node, type);
  }
}
function arrayLength(arr) {
  const p = arr.properties.get("length");
  return p && p.kind === "data" ? Number(p.value) : 0;
}
function fnName(f) {
  const p = f.properties.get("name");
  return p && p.kind === "data" && typeof p.value === "string" ? p.value : "";
}
function errorName(e) {
  const p = e.properties.get("name");
  return p && p.kind === "data" && typeof p.value === "string" ? p.value : "Error";
}
function esToStr(interp, v) {
  if (typeof v === "string")
    return v;
  if (v === null || v === undefined)
    return "";
  if (typeof v === "number" || typeof v === "boolean" || typeof v === "bigint")
    return String(v);
  if (typeof v === "symbol")
    return String(v);
  const s = interp.getProperty(v, "toString");
  if (s !== null && typeof s === "object" && s.fn !== null) {
    const r = interp.callFunction(s, v, []);
    if (typeof r === "string")
      return r;
  }
  return String(v);
}
function isAncestorOf(ancestor, node) {
  let p = node;
  while (p !== null) {
    if (p === ancestor)
      return true;
    p = p.parent;
  }
  return false;
}
function completionErrorKind(interp, value) {
  if (value !== null && typeof value === "object") {
    const name = interp.getProperty(value, "name");
    if (name === "SyntaxError")
      return "syntax";
  }
  return "runtime";
}
function bscriptErrorText(interp, err) {
  if (err instanceof Error)
    return err.message;
  if (err !== null && typeof err === "object") {
    const ctor = err.constructor;
    if (ctor !== undefined && ctor.name === "ThrowSignal") {
      return bscriptErrorText(interp, err.value);
    }
    const o = err;
    const msg = interp.getProperty(o, "message");
    const name = interp.getProperty(o, "name");
    const m = typeof msg === "string" ? msg : "";
    const n = typeof name === "string" && name !== "" ? name : "Error";
    return m !== "" ? `${n}: ${m}` : n;
  }
  if (typeof err === "string")
    return err;
  return String(err);
}
// src/intl/hijri.ts
var HIJRI_MONTH_NAMES = [
  "Muharram",
  "Safar",
  "Rabi al-Awwal",
  "Rabi al-Thani",
  "Jumada al-Ula",
  "Jumada al-Akhirah",
  "Rajab",
  "Shaban",
  "Ramadan",
  "Shawwal",
  "Dhu al-Qidah",
  "Dhu al-Hijjah"
];
var HIJRI_MONTH_NAMES_AR = [
  "محرم",
  "صفر",
  "ربيع الأول",
  "ربيع الآخر",
  "جمادى الأولى",
  "جمادى الآخرة",
  "رجب",
  "شعبان",
  "رمضان",
  "شوال",
  "ذو القعدة",
  "ذو الحجة"
];
var WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
function gregorianToJdn(y, m, d) {
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) {
    throw new RangeError("gregorianToJdn: y, m, d must be integers");
  }
  if (m < 1 || m > 12) {
    throw new RangeError(`gregorianToJdn: month ${m} outside 1-12`);
  }
  if (d < 1 || d > 31) {
    throw new RangeError(`gregorianToJdn: day ${d} outside 1-31`);
  }
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
}
function jdnToGregorian(jdn) {
  if (!Number.isInteger(jdn)) {
    throw new RangeError("jdnToGregorian: jdn must be an integer");
  }
  const days = jdn - 1721426;
  let y = Math.floor(days / 365.2425) + 1;
  while (gregorianToJdn(y, 1, 1) > jdn) {
    y -= 1;
  }
  while (gregorianToJdn(y + 1, 1, 1) <= jdn) {
    y += 1;
  }
  let m = 1;
  while (m < 12 && gregorianToJdn(y, m + 1, 1) <= jdn) {
    m += 1;
  }
  const d = jdn - gregorianToJdn(y, m, 1) + 1;
  return { y, m, d };
}
function weekdayIndexFromJdn(jdn) {
  return ((jdn + 1) % 7 + 7) % 7;
}
var UMM_AL_QURA_START_JDN = 2423999;
var UMM_AL_QURA_FIRST_YEAR = 1343;
var UMM_AL_QURA_LAST_YEAR = 1500;
var UQ_MONTH_LENGTHS = [
  [30, 29, 30, 30, 29, 30, 30, 30, 28, 30, 30, 30],
  [29, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 31, 29, 30, 28, 30, 30, 29, 30],
  [29, 29, 30, 30, 29, 30, 30, 29, 29, 30, 30, 29],
  [29, 29, 30, 30, 29, 30, 30, 29, 30, 30, 29, 29],
  [30, 29, 30, 29, 30, 29, 30, 30, 29, 29, 31, 28],
  [30, 29, 30, 29, 30, 29, 30, 30, 30, 28, 31, 30],
  [29, 30, 29, 30, 29, 29, 30, 29, 30, 30, 29, 30],
  [30, 29, 30, 29, 30, 29, 29, 29, 30, 30, 29, 30],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 30, 29, 30, 29, 30, 30, 29, 29, 30],
  [29, 30, 29, 30, 29, 30, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 30, 29, 30],
  [29, 29, 30, 29, 30, 29, 30, 30, 29, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [30, 30, 29, 30, 29, 29, 30, 29, 29, 30, 30, 29],
  [30, 30, 30, 29, 30, 29, 29, 30, 29, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [30, 29, 30, 29, 30, 29, 30, 28, 30, 30, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [30, 29, 30, 29, 30, 29, 30, 30, 29, 30, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 29, 30, 29, 30, 29, 30, 30, 30],
  [29, 30, 29, 30, 29, 30, 29, 29, 30, 29, 30, 30],
  [29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30],
  [30, 29, 30, 29, 30, 29, 30, 30, 29, 29, 30, 30],
  [30, 29, 30, 29, 30, 29, 30, 29, 29, 30, 30, 29],
  [29, 30, 29, 29, 30, 30, 30, 29, 30, 29, 30, 29],
  [30, 29, 29, 30, 29, 30, 29, 30, 30, 29, 30, 30],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  [29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 30, 29, 30, 29, 29, 30, 29, 30, 29],
  [30, 29, 30, 30, 29, 30, 30, 29, 29, 30, 29, 30],
  [29, 30, 29, 30, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 30, 29, 29, 30, 29, 30, 30, 30, 29],
  [30, 30, 29, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [29, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [29, 30, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [30, 29, 30, 29, 30, 29, 30, 30, 29, 30, 29, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [29, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [30, 29, 30, 29, 29, 29, 30, 29, 30, 29, 30, 30],
  [30, 29, 30, 29, 30, 29, 30, 29, 29, 30, 30, 29],
  [30, 29, 30, 30, 29, 30, 29, 29, 30, 29, 30, 29],
  [30, 29, 30, 30, 30, 29, 30, 29, 29, 30, 29, 30],
  [29, 30, 29, 30, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 30, 29, 30, 29, 30],
  [29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30, 29],
  [30, 30, 29, 30, 29, 29, 30, 29, 30, 29, 30, 30],
  [29, 30, 29, 30, 29, 30, 29, 29, 30, 29, 30, 29],
  [30, 30, 30, 29, 30, 29, 30, 29, 29, 30, 29, 30],
  [29, 30, 30, 30, 29, 30, 29, 30, 29, 29, 30, 29],
  [29, 30, 30, 29, 30, 30, 30, 29, 30, 29, 29, 30],
  [29, 29, 30, 30, 29, 30, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 30, 29, 30],
  [29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30],
  [30, 29, 30, 29, 30, 29, 30, 29, 29, 30, 29, 30],
  [30, 29, 30, 30, 29, 30, 29, 30, 29, 29, 30, 29],
  [30, 29, 30, 30, 30, 29, 30, 29, 30, 29, 29, 30],
  [29, 30, 29, 30, 30, 29, 30, 30, 29, 30, 29, 29],
  [30, 29, 29, 30, 30, 29, 30, 30, 30, 29, 30, 29],
  [29, 30, 29, 29, 30, 30, 29, 30, 30, 29, 30, 30],
  [29, 29, 30, 29, 29, 30, 29, 30, 30, 30, 29, 30],
  [29, 30, 29, 30, 29, 29, 30, 29, 30, 30, 29, 30],
  [30, 29, 30, 29, 30, 29, 30, 29, 29, 30, 29, 30],
  [30, 29, 30, 29, 30, 30, 29, 30, 29, 30, 29, 29],
  [30, 29, 30, 29, 30, 30, 30, 29, 30, 29, 30, 29],
  [29, 30, 29, 30, 29, 30, 30, 29, 30, 30, 29, 30],
  [29, 30, 29, 29, 30, 29, 30, 30, 30, 30, 29, 30],
  [29, 29, 30, 29, 29, 29, 30, 30, 30, 30, 29, 30],
  [30, 29, 29, 30, 29, 29, 29, 30, 30, 30, 29, 30],
  [30, 29, 30, 29, 30, 29, 29, 30, 29, 30, 29, 30],
  [30, 29, 30, 30, 29, 30, 29, 29, 30, 29, 30, 29],
  [30, 29, 30, 30, 29, 30, 29, 30, 30, 29, 30, 29],
  [29, 30, 29, 30, 29, 30, 30, 29, 30, 30, 29, 30],
  [29, 29, 30, 29, 30, 29, 30, 30, 29, 30, 30, 29],
  [30, 29, 29, 30, 29, 29, 30, 30, 30, 29, 30, 30],
  [29, 30, 29, 29, 30, 29, 29, 30, 30, 29, 30, 30],
  [29, 30, 30, 29, 29, 30, 29, 30, 29, 30, 29, 30],
  [29, 30, 30, 29, 30, 29, 30, 29, 30, 29, 29, 30],
  [29, 30, 30, 30, 29, 30, 29, 30, 29, 30, 29, 29],
  [30, 29, 30, 30, 29, 30, 30, 29, 30, 29, 30, 29],
  [29, 30, 29, 30, 29, 30, 30, 29, 30, 30, 29, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 30, 29, 30],
  [29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30],
  [30, 29, 30, 30, 29, 29, 30, 29, 30, 29, 29, 30],
  [30, 29, 30, 30, 30, 29, 29, 30, 29, 29, 30, 29],
  [30, 29, 30, 30, 30, 29, 30, 29, 30, 29, 29, 30],
  [29, 30, 29, 30, 30, 30, 29, 30, 29, 30, 29, 29],
  [30, 29, 30, 29, 30, 30, 29, 30, 30, 29, 30, 29],
  [29, 30, 29, 30, 29, 30, 29, 30, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [29, 30, 29, 30, 30, 29, 29, 30, 29, 30, 29, 30],
  [29, 30, 30, 30, 29, 30, 29, 29, 30, 29, 29, 30],
  [29, 30, 30, 30, 29, 30, 30, 29, 29, 30, 29, 29],
  [30, 29, 30, 30, 30, 29, 30, 29, 30, 29, 30, 29],
  [29, 30, 29, 30, 30, 29, 30, 30, 29, 30, 29, 30],
  [29, 29, 30, 29, 30, 29, 30, 30, 29, 30, 30, 29],
  [30, 29, 30, 29, 29, 30, 29, 30, 29, 30, 30, 29],
  [30, 30, 29, 30, 29, 29, 30, 29, 30, 29, 30, 29],
  [30, 30, 30, 29, 30, 29, 29, 30, 29, 30, 29, 30],
  [29, 30, 30, 30, 29, 29, 30, 29, 30, 29, 30, 29],
  [29, 30, 30, 30, 29, 30, 29, 30, 29, 30, 29, 30],
  [29, 29, 30, 30, 29, 30, 29, 30, 30, 29, 30, 29],
  [30, 29, 29, 30, 29, 30, 29, 30, 30, 30, 29, 30],
  [29, 30, 29, 29, 30, 29, 29, 30, 30, 29, 30, 30],
  [30, 29, 30, 29, 29, 30, 29, 29, 30, 30, 29, 30],
  [30, 30, 29, 30, 29, 29, 30, 29, 29, 30, 30, 29],
  [30, 30, 29, 30, 29, 30, 29, 30, 29, 29, 30, 30],
  [29, 30, 29, 30, 30, 29, 30, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 29, 30, 29, 30, 30, 29, 30],
  [29, 30, 29, 29, 30, 29, 30, 30, 29, 30, 30, 29],
  [30, 29, 30, 29, 29, 30, 29, 30, 29, 30, 30, 30],
  [29, 30, 29, 30, 29, 29, 30, 29, 29, 30, 30, 30],
  [30, 29, 30, 29, 30, 29, 29, 30, 29, 30, 29, 30],
  [30, 29, 30, 30, 29, 30, 29, 29, 30, 29, 30, 29],
  [30, 29, 30, 30, 29, 30, 29, 30, 29, 30, 29, 30],
  [29, 29, 30, 30, 29, 30, 30, 29, 30, 30, 29, 29],
  [30, 29, 29, 30, 30, 29, 30, 29, 30, 30, 30, 29],
  [29, 30, 29, 29, 30, 29, 30, 30, 29, 30, 30, 29],
  [30, 29, 30, 29, 30, 29, 29, 30, 29, 30, 30, 29],
  [30, 29, 30, 30, 29, 30, 29, 29, 30, 29, 30, 29],
  [30, 30, 29, 30, 30, 29, 30, 29, 29, 30, 29, 30],
  [29, 30, 29, 30, 30, 30, 29, 30, 29, 29, 30, 29],
  [29, 30, 29, 30, 30, 30, 29, 30, 30, 29, 29, 30],
  [29, 29, 30, 29, 30, 30, 29, 30, 30, 30, 29, 29],
  [30, 29, 29, 30, 29, 30, 30, 29, 30, 30, 29, 30],
  [29, 30, 29, 29, 30, 29, 30, 29, 30, 30, 29, 30],
  [29, 30, 30, 29, 29, 30, 29, 30, 29, 30, 29, 30],
  [29, 30, 30, 29, 30, 30, 29, 30, 29, 29, 30, 29],
  [30, 29, 30, 30, 29, 30, 30, 29, 30, 29, 29, 30],
  [29, 29, 30, 30, 29, 30, 30, 30, 29, 30, 29, 29],
  [30, 29, 29, 30, 30, 29, 30, 30, 29, 30, 30, 29],
  [29, 30, 29, 29, 30, 30, 29, 30, 29, 30, 30, 30],
  [29, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30],
  [29, 30, 29, 30, 29, 30, 29, 29, 30, 29, 30, 30],
  [29, 30, 30, 29, 30, 29, 30, 29, 29, 30, 29, 30],
  [29, 30, 30, 30, 29, 30, 29, 30, 29, 29, 30, 29],
  [30, 29, 30, 30, 29, 30, 30, 29, 30, 29, 29, 30],
  [29, 30, 29, 30, 29, 30, 30, 29, 30, 29, 30, 30],
  [29, 29, 30, 29, 30, 29, 30, 29, 30, 30, 29, 30],
  [30, 29, 29, 30, 29, 30, 29, 29, 30, 30, 29, 30],
  [30, 30, 29, 29, 30, 29, 29, 30, 29, 30, 29, 30],
  [30, 30, 29, 30, 29, 30, 29, 29, 30, 29, 30, 29],
  [30, 30, 30, 29, 30, 29, 30, 29, 29, 30, 29, 30],
  [29, 30, 30, 29, 30, 30, 29, 29, 30, 29, 30, 29],
  [30, 29, 30, 29, 30, 30, 29, 30, 29, 30, 29, 30],
  [29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 30, 29],
  [30, 30, 29, 29, 30, 29, 29, 30, 29, 30, 30, 30]
];
var UQ_MONTH_START_OFFSETS = (() => {
  const offsets = new Array(UQ_MONTH_LENGTHS.length * 12);
  let acc = 0;
  for (let yi = 0;yi < UQ_MONTH_LENGTHS.length; yi++) {
    const row = UQ_MONTH_LENGTHS[yi];
    if (row.length !== 12) {
      throw new Error(`Umm al-Qura table row ${yi} must have 12 entries`);
    }
    for (let mi = 0;mi < 12; mi++) {
      const len = row[mi];
      if (!Number.isInteger(len) || len < 28 || len > 31) {
        throw new Error(`Umm al-Qura table entry ${yi}/${mi + 1} invalid: ${len}`);
      }
      offsets[yi * 12 + mi] = acc;
      acc += len;
    }
  }
  return offsets;
})();
var UMM_AL_QURA_TOTAL_DAYS = 55991;
function uqMonthIndex(hy, hm) {
  return (hy - UMM_AL_QURA_FIRST_YEAR) * 12 + (hm - 1);
}
function isUmmAlQuraSupported(hy) {
  return hy >= UMM_AL_QURA_FIRST_YEAR && hy <= UMM_AL_QURA_LAST_YEAR;
}
function ummAlQuraGregorianRange() {
  return {
    start: jdnToGregorian(UMM_AL_QURA_START_JDN),
    end: jdnToGregorian(UMM_AL_QURA_START_JDN + UMM_AL_QURA_TOTAL_DAYS - 1)
  };
}
function uqToHijri(jdn) {
  const offset = jdn - UMM_AL_QURA_START_JDN;
  if (offset < 0 || offset >= UMM_AL_QURA_TOTAL_DAYS) {
    return null;
  }
  let lo = 0;
  let hi = UQ_MONTH_START_OFFSETS.length - 1;
  while (lo < hi) {
    const mid = lo + hi + 1 >> 1;
    if (UQ_MONTH_START_OFFSETS[mid] <= offset) {
      lo = mid;
    } else {
      hi = mid - 1;
    }
  }
  const index = lo;
  return {
    hy: UMM_AL_QURA_FIRST_YEAR + Math.floor(index / 12),
    hm: index % 12 + 1,
    hd: offset - UQ_MONTH_START_OFFSETS[index] + 1
  };
}
function uqFromHijri(hy, hm, hd) {
  if (!isUmmAlQuraSupported(hy)) {
    return null;
  }
  if (hm < 1 || hm > 12) {
    return null;
  }
  const index = uqMonthIndex(hy, hm);
  const startOffset = UQ_MONTH_START_OFFSETS[index];
  const length = (index + 1 < UQ_MONTH_START_OFFSETS.length ? UQ_MONTH_START_OFFSETS[index + 1] : UMM_AL_QURA_TOTAL_DAYS) - startOffset;
  if (hd < 1 || hd > length) {
    return null;
  }
  return UMM_AL_QURA_START_JDN + startOffset + hd - 1;
}
function uqMonthLength(hy, hm) {
  if (!isUmmAlQuraSupported(hy) || hm < 1 || hm > 12) {
    return null;
  }
  return UQ_MONTH_LENGTHS[hy - UMM_AL_QURA_FIRST_YEAR][hm - 1];
}
var TABULAR_EPOCH_JDN = 1948440;
function isTabularLeapYear(hy) {
  const r = ((14 + 11 * hy) % 30 + 30) % 30;
  return r < 11 ? 1 : 0;
}
function tabularHijriMonthLength(hy, hm) {
  if (hm === 12) {
    return isTabularLeapYear(hy) === 1 ? 30 : 29;
  }
  return hm % 2 === 1 ? 30 : 29;
}
function tabularDaysBeforeYear(hy) {
  return 354 * (hy - 1) + Math.floor((3 + 11 * hy) / 30);
}
function tabularFromHijri(hy, hm, hd) {
  return TABULAR_EPOCH_JDN + tabularDaysBeforeYear(hy) + 29 * (hm - 1) + Math.floor(hm / 2) + hd - 1;
}
function tabularToHijri(jdn) {
  const days = jdn - TABULAR_EPOCH_JDN;
  let hy = Math.floor((30 * days + 10646) / 10631);
  if (hy < 1) {
    hy = 1;
  }
  while (tabularFromHijri(hy, 1, 1) > jdn) {
    hy -= 1;
  }
  while (tabularFromHijri(hy + 1, 1, 1) <= jdn) {
    hy += 1;
  }
  let hd = jdn - tabularFromHijri(hy, 1, 1) + 1;
  let hm = 1;
  while (hd > tabularHijriMonthLength(hy, hm)) {
    hd -= tabularHijriMonthLength(hy, hm);
    hm += 1;
  }
  return { hy, hm, hd };
}
function validateGregorian(date) {
  if (!Number.isInteger(date.y) || !Number.isInteger(date.m) || !Number.isInteger(date.d)) {
    throw new RangeError("toHijri: date fields y, m, d must be integers");
  }
  if (date.y < 1 || date.y > 9999) {
    throw new RangeError(`toHijri: year ${date.y} outside 1-9999 (proleptic Gregorian)`);
  }
}
function decorate(h, jdn, source) {
  return {
    hy: h.hy,
    hm: h.hm,
    hd: h.hd,
    monthName: HIJRI_MONTH_NAMES[h.hm - 1],
    monthNameAr: HIJRI_MONTH_NAMES_AR[h.hm - 1],
    dayOfWeek: WEEKDAY_NAMES[weekdayIndexFromJdn(jdn)],
    dayOfWeekIndex: weekdayIndexFromJdn(jdn),
    source
  };
}
function toHijri(date) {
  validateGregorian(date);
  const jdn = gregorianToJdn(date.y, date.m, date.d);
  const uq = uqToHijri(jdn);
  if (uq !== null) {
    return decorate(uq, jdn, "umm-al-qura");
  }
  return decorate(tabularToHijri(jdn), jdn, "tabular-arithmetical");
}
function fromHijri(hy, hm, hd) {
  if (!Number.isInteger(hy) || !Number.isInteger(hm) || !Number.isInteger(hd)) {
    throw new RangeError("fromHijri: hy, hm, hd must be integers");
  }
  if (hy < 1 || hy > 9999) {
    throw new RangeError(`fromHijri: Hijri year ${hy} outside 1-9999`);
  }
  if (hm < 1 || hm > 12) {
    throw new RangeError(`fromHijri: Hijri month ${hm} outside 1-12`);
  }
  const jdn = isUmmAlQuraSupported(hy) ? uqFromHijri(hy, hm, hd) : hd >= 1 && hd <= tabularHijriMonthLength(hy, hm) ? tabularFromHijri(hy, hm, hd) : null;
  if (jdn === null) {
    throw new RangeError(`fromHijri: day ${hd} invalid for ${HIJRI_MONTH_NAMES[hm - 1]} ${hy} AH`);
  }
  return jdnToGregorian(jdn);
}
function hijriMonthLength(hy, hm) {
  if (!Number.isInteger(hy) || !Number.isInteger(hm)) {
    throw new RangeError("hijriMonthLength: hy, hm must be integers");
  }
  if (hm < 1 || hm > 12) {
    throw new RangeError(`hijriMonthLength: month ${hm} outside 1-12`);
  }
  const uq = uqMonthLength(hy, hm);
  if (uq !== null) {
    return uq;
  }
  return tabularHijriMonthLength(hy, hm);
}
// src/intl/salah.ts
var SALAH_METHODS = {
  MWL: { fajrAngle: 18, ishaAngle: 17, ishaIntervalMinutes: null, ishaIntervalMinutesRamadan: null, maghribAngle: null },
  ISNA: { fajrAngle: 15, ishaAngle: 15, ishaIntervalMinutes: null, ishaIntervalMinutesRamadan: null, maghribAngle: null },
  Egypt: { fajrAngle: 19.5, ishaAngle: 17.5, ishaIntervalMinutes: null, ishaIntervalMinutesRamadan: null, maghribAngle: null },
  Makkah: { fajrAngle: 18.5, ishaAngle: null, ishaIntervalMinutes: 90, ishaIntervalMinutesRamadan: 120, maghribAngle: null },
  Karachi: { fajrAngle: 18, ishaAngle: 18, ishaIntervalMinutes: null, ishaIntervalMinutesRamadan: null, maghribAngle: null },
  Dubai: { fajrAngle: 18.2, ishaAngle: 18.2, ishaIntervalMinutes: null, ishaIntervalMinutesRamadan: null, maghribAngle: null },
  Kuwait: { fajrAngle: 18, ishaAngle: 17.5, ishaIntervalMinutes: null, ishaIntervalMinutesRamadan: null, maghribAngle: null },
  Qatar: { fajrAngle: 18, ishaAngle: null, ishaIntervalMinutes: 90, ishaIntervalMinutesRamadan: null, maghribAngle: null },
  Singapore: { fajrAngle: 20, ishaAngle: 18, ishaIntervalMinutes: null, ishaIntervalMinutesRamadan: null, maghribAngle: null },
  Turkey: { fajrAngle: 18, ishaAngle: 17, ishaIntervalMinutes: null, ishaIntervalMinutesRamadan: null, maghribAngle: null },
  Tehran: { fajrAngle: 17.7, ishaAngle: 14, ishaIntervalMinutes: null, ishaIntervalMinutesRamadan: null, maghribAngle: 4.5 }
};
var DEG = Math.PI / 180;
function sinDeg(x) {
  return Math.sin(x * DEG);
}
function cosDeg(x) {
  return Math.cos(x * DEG);
}
function tanDeg(x) {
  return Math.tan(x * DEG);
}
function fixHour(h) {
  return h - 24 * Math.floor(h / 24);
}
function sunPosition(jd) {
  const D = jd - 2451545;
  const g = (357.529 + 0.98560028 * D) % 360;
  const q = (280.459 + 0.98564736 * D) % 360;
  const L = (q + 1.915 * sinDeg(g) + 0.02 * sinDeg(2 * g)) % 360;
  const e = 23.439 - 0.00000036 * D;
  const ra = Math.atan2(cosDeg(e) * sinDeg(L), cosDeg(L)) / DEG / 15;
  const equationHours = q / 15 - fixHour(ra);
  const declination = Math.asin(sinDeg(e) * sinDeg(L)) / DEG;
  return { declination, equationHours };
}
function requireFinite(name, value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new RangeError(`computeSalahTimes: ${name} must be a finite number, got ${String(value)}`);
  }
}
function validateInput(input) {
  requireFinite("lat", input.lat);
  requireFinite("lon", input.lon);
  requireFinite("timezoneMinutes", input.timezoneMinutes);
  if (input.lat < -90 || input.lat > 90) {
    throw new RangeError(`computeSalahTimes: lat ${input.lat} outside [-90, 90]`);
  }
  if (input.lon < -180 || input.lon > 180) {
    throw new RangeError(`computeSalahTimes: lon ${input.lon} outside [-180, 180]`);
  }
  if (!Number.isInteger(input.date.y) || !Number.isInteger(input.date.m) || !Number.isInteger(input.date.d)) {
    throw new RangeError("computeSalahTimes: date fields y, m, d must be integers");
  }
  if (input.date.m < 1 || input.date.m > 12 || input.date.d < 1 || input.date.d > 31) {
    throw new RangeError(`computeSalahTimes: invalid date ${JSON.stringify(input.date)}`);
  }
  const asrFactor = input.asrFactor === undefined ? 1 : input.asrFactor;
  requireFinite("asrFactor", asrFactor);
  if (asrFactor <= 0) {
    throw new RangeError(`computeSalahTimes: asrFactor must be positive, got ${asrFactor}`);
  }
  const highLatRule = input.highLatRule === undefined ? "night-middle" : input.highLatRule;
  if (highLatRule !== "none" && highLatRule !== "angle-based" && highLatRule !== "night-middle" && highLatRule !== "one-seventh") {
    throw new RangeError(`computeSalahTimes: unknown highLatRule ${String(highLatRule)}`);
  }
  const elevationM = input.elevationM === undefined ? 0 : input.elevationM;
  requireFinite("elevationM", elevationM);
  if (elevationM < 0) {
    throw new RangeError(`computeSalahTimes: elevationM must be >= 0, got ${elevationM}`);
  }
  if (!(input.method in SALAH_METHODS)) {
    throw new RangeError(`computeSalahTimes: unknown method ${String(input.method)}`);
  }
  return { asrFactor, highLatRule, elevationM };
}
function computeSalahTimes(input) {
  const { asrFactor, highLatRule, elevationM } = validateInput(input);
  const cfg = SALAH_METHODS[input.method];
  const lat = input.lat;
  const lon = input.lon;
  const tzHours = input.timezoneMinutes / 60;
  const lonHours = lon / 15;
  const jdAnchor = gregorianToJdn(input.date.y, input.date.m, input.date.d) - 0.5 - lon / (15 * 24);
  function sunAt(estimateHours) {
    return sunPosition(jdAnchor + estimateHours / 24);
  }
  function hourAngle(altitudeDeg, estimateHours) {
    const { declination } = sunAt(estimateHours);
    const cosH = (sinDeg(altitudeDeg) - sinDeg(lat) * sinDeg(declination)) / (cosDeg(lat) * cosDeg(declination));
    if (cosH < -1 || cosH > 1) {
      return NaN;
    }
    return Math.acos(cosH) / DEG / 15;
  }
  function eventTime(altitudeDeg, estimateHours, rising) {
    const { equationHours } = sunAt(estimateHours);
    const noon = 12 - equationHours;
    const H = hourAngle(altitudeDeg, estimateHours);
    if (Number.isNaN(H)) {
      return NaN;
    }
    return rising ? noon - H : noon + H;
  }
  function asrAltitude(estimateHours) {
    const { declination } = sunAt(estimateHours);
    return Math.atan(1 / (asrFactor + tanDeg(Math.abs(lat - declination)))) / DEG;
  }
  const horizonAltitude = -0.833 - 0.0347 * Math.sqrt(Math.max(0, elevationM));
  const maghribAltitude = cfg.maghribAngle === null ? horizonAltitude : -cfg.maghribAngle;
  let fajrH = 5;
  let sunriseH = 6;
  let dhuhrH = 12;
  let asrH = 13;
  let maghribH = 18;
  let ishaH = 18;
  for (let iteration = 0;iteration < 3; iteration++) {
    fajrH = eventTime(-cfg.fajrAngle, fajrH, true);
    sunriseH = eventTime(horizonAltitude, sunriseH, true);
    dhuhrH = 12 - sunAt(dhuhrH).equationHours;
    asrH = eventTime(asrAltitude(asrH), asrH, false);
    maghribH = eventTime(maghribAltitude, maghribH, false);
    if (cfg.ishaAngle !== null) {
      ishaH = eventTime(-cfg.ishaAngle, ishaH, false);
    } else {
      ishaH = maghribH + (input.ramadan === true ? cfg.ishaIntervalMinutesRamadan : cfg.ishaIntervalMinutes) / 60;
    }
  }
  const flags = {
    fajrHighLatAdjusted: false,
    ishaHighLatAdjusted: false,
    fajrUndefined: Number.isNaN(fajrH),
    ishaUndefined: Number.isNaN(ishaH),
    sunriseUndefined: Number.isNaN(sunriseH),
    maghribUndefined: Number.isNaN(maghribH),
    polarDay: false,
    polarNight: false
  };
  const nightHours = fixHour(sunriseH - maghribH);
  if (highLatRule !== "none") {
    const portionFactor = highLatRule === "night-middle" ? 0.5 : highLatRule === "one-seventh" ? 1 / 7 : NaN;
    const fajrPortion = highLatRule === "angle-based" ? cfg.fajrAngle / 60 * nightHours : portionFactor * nightHours;
    if (Number.isNaN(fajrH) || fajrH < sunriseH - fajrPortion) {
      fajrH = sunriseH - fajrPortion;
      flags.fajrHighLatAdjusted = true;
    }
    if (cfg.ishaAngle !== null) {
      const ishaPortion = highLatRule === "angle-based" ? cfg.ishaAngle / 60 * nightHours : portionFactor * nightHours;
      if (Number.isNaN(ishaH) || ishaH > maghribH + ishaPortion) {
        ishaH = maghribH + ishaPortion;
        flags.ishaHighLatAdjusted = true;
      }
    }
  }
  const { declination: declNoon } = sunAt(12);
  const lowerTransitAltitude = Math.abs(lat + declNoon) - 90;
  const upperTransitAltitude = 90 - Math.abs(lat - declNoon);
  flags.polarDay = lowerTransitAltitude > horizonAltitude;
  flags.polarNight = upperTransitAltitude < horizonAltitude;
  function toMinutes(hours) {
    if (Number.isNaN(hours)) {
      return NaN;
    }
    return Math.round(fixHour(hours + tzHours - lonHours) * 60);
  }
  return {
    fajr: toMinutes(fajrH),
    sunrise: toMinutes(sunriseH),
    dhuhr: toMinutes(dhuhrH),
    asr: toMinutes(asrH),
    maghrib: toMinutes(maghribH),
    isha: toMinutes(ishaH),
    flags
  };
}
function computeWithIqamah(input, iqamah) {
  const base = computeSalahTimes(input);
  for (const value of [
    iqamah.fajrMinAfter,
    iqamah.sunriseMinAfter,
    iqamah.dhuhrMinAfter,
    iqamah.asrMinAfter,
    iqamah.maghribMinAfter,
    iqamah.ishaMinAfter
  ]) {
    if (value !== undefined) {
      requireFinite("iqamah offset", value);
    }
  }
  const shift = (t, after) => Number.isNaN(t) ? NaN : t + (after === undefined ? 0 : after);
  const iqamahTimes = {
    fajr: shift(base.fajr, iqamah.fajrMinAfter),
    sunrise: shift(base.sunrise, iqamah.sunriseMinAfter),
    dhuhr: shift(base.dhuhr, iqamah.dhuhrMinAfter),
    asr: shift(base.asr, iqamah.asrMinAfter),
    maghrib: shift(base.maghrib, iqamah.maghribMinAfter),
    isha: shift(base.isha, iqamah.ishaMinAfter),
    flags: { ...base.flags }
  };
  return { base, iqamah: iqamahTimes };
}
// src/intl/qibla.ts
var KAABA = { lat: 21.4225, lon: 39.8262 };
var DEG2 = Math.PI / 180;
function normalize360(deg) {
  return (deg % 360 + 360) % 360;
}
function qiblaBearing(lat, lon) {
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
    throw new RangeError(`qiblaBearing: lat ${String(lat)} outside [-90, 90]`);
  }
  if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
    throw new RangeError(`qiblaBearing: lon ${String(lon)} outside [-180, 180]`);
  }
  const phi1 = lat * DEG2;
  const phi2 = KAABA.lat * DEG2;
  const dLon = (KAABA.lon - lon) * DEG2;
  const y = Math.sin(dLon);
  const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(dLon);
  const bearing = Math.atan2(y, x) / DEG2;
  return normalize360(bearing);
}
function qiblaBearingMagnetic(lat, lon, declinationDeg) {
  if (!Number.isFinite(declinationDeg)) {
    throw new RangeError(`qiblaBearingMagnetic: declinationDeg must be finite, got ${String(declinationDeg)}`);
  }
  return normalize360(qiblaBearing(lat, lon) - declinationDeg);
}
// src/host/env.ts
var REPLACEMENT = 65533;
function decodeUtf8Pure(bytes) {
  let out = "";
  let i = 0;
  const n = bytes.length;
  if (n >= 3 && bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191) {
    i = 3;
  }
  while (i < n) {
    const b0 = bytes[i];
    if (b0 < 128) {
      out += String.fromCharCode(b0);
      i += 1;
      continue;
    }
    let need = 0;
    let cp = 0;
    if (b0 >= 194 && b0 <= 223) {
      need = 1;
      cp = b0 & 31;
    } else if (b0 >= 224 && b0 <= 239) {
      need = 2;
      cp = b0 & 15;
    } else if (b0 >= 240 && b0 <= 244) {
      need = 3;
      cp = b0 & 7;
    } else {
      out += String.fromCharCode(REPLACEMENT);
      i += 1;
      continue;
    }
    let valid = true;
    let consumed = i;
    for (let k = 1;k <= need; k++) {
      const b = bytes[i + k];
      if (b === undefined || (b & 192) !== 128) {
        valid = false;
        break;
      }
      cp = cp << 6 | b & 63;
      consumed = i + k;
    }
    if (!valid) {
      out += String.fromCharCode(REPLACEMENT);
      i += 1;
      continue;
    }
    i = consumed + 1;
    if (need === 2 && cp < 2048)
      cp = REPLACEMENT;
    if (need === 3 && cp < 65536)
      cp = REPLACEMENT;
    if (cp >= 55296 && cp <= 57343)
      cp = REPLACEMENT;
    if (cp > 1114111)
      cp = REPLACEMENT;
    if (cp < 65536) {
      out += String.fromCharCode(cp);
    } else {
      const v = cp - 65536;
      out += String.fromCharCode(55296 + (v >> 10), 56320 + (v & 1023));
    }
  }
  return out;
}
function encodeUtf8Pure(input) {
  const out = [];
  let i = 0;
  const n = input.length;
  while (i < n) {
    const unit = input.charCodeAt(i);
    if (unit < 128) {
      out.push(unit);
      i += 1;
      continue;
    }
    if (unit < 2048) {
      out.push(192 | unit >> 6, 128 | unit & 63);
      i += 1;
      continue;
    }
    if (unit >= 55296 && unit <= 56319) {
      const next = i + 1 < n ? input.charCodeAt(i + 1) : 0;
      if (next >= 56320 && next <= 57343) {
        const cp = 65536 + (unit - 55296 << 10) + (next - 56320);
        out.push(240 | cp >> 18, 128 | cp >> 12 & 63, 128 | cp >> 6 & 63, 128 | cp & 63);
        i += 2;
        continue;
      }
      out.push(239, 191, 189);
      i += 1;
      continue;
    }
    if (unit >= 56320 && unit <= 57343) {
      out.push(239, 191, 189);
      i += 1;
      continue;
    }
    out.push(224 | unit >> 12, 128 | unit >> 6 & 63, 128 | unit & 63);
    i += 1;
  }
  return new Uint8Array(out);
}
function utf8Encode(input) {
  const g = globalThis;
  if (typeof g.TextEncoder === "function") {
    return new g.TextEncoder().encode(input);
  }
  return encodeUtf8Pure(input);
}
function utf8Decode(bytes) {
  const g = globalThis;
  if (typeof g.TextDecoder === "function") {
    return new g.TextDecoder("utf-8", { fatal: false }).decode(bytes);
  }
  return decodeUtf8Pure(bytes);
}

class PureAbortSignal {
  aborted = false;
  reason = undefined;
  onabort = null;
  listeners = [];
  addEventListener(type, listener, options) {
    if (type !== "abort")
      return;
    this.listeners.push({ fn: listener, once: options?.once === true });
  }
  removeEventListener(type, listener) {
    if (type !== "abort")
      return;
    const next = [];
    for (const entry of this.listeners) {
      if (entry.fn === listener)
        continue;
      next.push(entry);
    }
    this.listeners = next;
  }
  throwIfAborted() {
    if (this.aborted)
      throw this.reason === undefined ? new Error("aborted") : this.reason;
  }
  fireAbort() {
    for (const entry of this.listeners) {
      entry.fn();
    }
    this.listeners = [];
    if (this.onabort)
      this.onabort({ type: "abort" });
  }
}

class PureAbortController {
  signal = new PureAbortSignal;
  abort(reason) {
    if (this.signal.aborted)
      return;
    this.signal.aborted = true;
    this.signal.reason = reason === undefined ? new Error("abort") : reason;
    this.signal.fireAbort();
  }
}
function newAbortController() {
  const g = globalThis;
  if (typeof g.AbortController === "function") {
    return new g.AbortController;
  }
  return new PureAbortController;
}

// src/net/url.ts
class UrlParseError extends Error {
  code;
  constructor(code, message) {
    super(message);
    this.name = "UrlParseError";
    this.code = code;
  }
}
var SPECIAL_SCHEMES = {
  ftp: 21,
  file: null,
  http: 80,
  https: 443,
  ws: 80,
  wss: 443
};
function isSpecialScheme(scheme) {
  return Object.prototype.hasOwnProperty.call(SPECIAL_SCHEMES, scheme);
}
function defaultPortFor(scheme) {
  return isSpecialScheme(scheme) ? SPECIAL_SCHEMES[scheme] : null;
}
function isAsciiAlpha(cp) {
  return cp >= 65 && cp <= 90 || cp >= 97 && cp <= 122;
}
function isAsciiAlphanumeric(cp) {
  return cp >= 48 && cp <= 57 || cp >= 65 && cp <= 90 || cp >= 97 && cp <= 122;
}
function isAsciiHexDigit(cp) {
  return cp >= 48 && cp <= 57 || cp >= 65 && cp <= 70 || cp >= 97 && cp <= 102;
}
function asciiHexValue(cp) {
  if (cp >= 48 && cp <= 57)
    return cp - 48;
  if (cp >= 65 && cp <= 70)
    return cp - 65 + 10;
  return cp - 97 + 10;
}
var FORBIDDEN_HOST_CODE_POINTS = new Set([
  0,
  9,
  10,
  13,
  32,
  35,
  47,
  58,
  60,
  62,
  63,
  64,
  91,
  92,
  93,
  94,
  124
]);
function isForbiddenDomainCodePoint(cp) {
  return FORBIDDEN_HOST_CODE_POINTS.has(cp) || cp >= 0 && cp <= 31 || cp === 127 || cp === 37;
}
function inC0ControlSet(cp) {
  return cp <= 31 || cp > 126;
}
function inFragmentSet(cp) {
  return inC0ControlSet(cp) || cp === 32 || cp === 34 || cp === 60 || cp === 62 || cp === 96;
}
function inQuerySet(cp) {
  return inC0ControlSet(cp) || cp === 32 || cp === 34 || cp === 35 || cp === 60 || cp === 62;
}
function inSpecialQuerySet(cp) {
  return inQuerySet(cp) || cp === 39;
}
function inPathSet(cp) {
  return inQuerySet(cp) || cp === 63 || cp === 94 || cp === 96 || cp === 123 || cp === 125;
}
function inUserinfoSet(cp) {
  return inPathSet(cp) || cp === 47 || cp === 58 || cp === 59 || cp === 61 || cp === 64 || cp === 91 || cp === 92 || cp === 93 || cp === 124;
}
function utf8PercentEncodeCodePoint(codePointStr, inSet) {
  const cp = codePointStr.codePointAt(0);
  if (!inSet(cp))
    return codePointStr;
  const bytes = utf8Encode(codePointStr);
  let out = "";
  for (const b of bytes)
    out += "%" + b.toString(16).toUpperCase().padStart(2, "0");
  return out;
}
function percentEncodeString(input, inSet) {
  let out = "";
  for (const ch of input)
    out += utf8PercentEncodeCodePoint(ch, inSet);
  return out;
}
function percentDecodeToBytes(input) {
  const bytes = [];
  const raw = utf8Encode(input);
  for (let i = 0;i < raw.length; i++) {
    if (raw[i] === 37 && i + 2 <= raw.length - 1) {
      const h1 = raw[i + 1];
      const h2 = raw[i + 2];
      const hi = hexByteValue(h1);
      const lo = hexByteValue(h2);
      if (hi !== null && lo !== null) {
        bytes.push(hi * 16 + lo);
        i += 2;
        continue;
      }
    }
    bytes.push(raw[i]);
  }
  return Uint8Array.from(bytes);
}
function hexByteValue(b) {
  if (b >= 48 && b <= 57)
    return b - 48;
  if (b >= 65 && b <= 70)
    return b - 65 + 10;
  if (b >= 97 && b <= 102)
    return b - 97 + 10;
  return null;
}
function isNormalizedWindowsDriveLetter(s) {
  return s.length === 2 && isAsciiAlpha(s.charCodeAt(0)) && s.charCodeAt(1) === 58;
}
function isWindowsDriveLetter(s) {
  return s.length === 2 && isAsciiAlpha(s.charCodeAt(0)) && (s.charCodeAt(1) === 58 || s.charCodeAt(1) === 124);
}
function startsWithWindowsDriveLetter(cps, from) {
  const rest = cps.length - from;
  if (rest < 2)
    return false;
  if (!isAsciiAlpha(cps[from].charCodeAt(0)))
    return false;
  const second = cps[from + 1];
  if (second !== ":" && second !== "|")
    return false;
  if (rest === 2)
    return true;
  const third = cps[from + 2];
  return third === "/" || third === "\\" || third === "?" || third === "#";
}
function parseIpv4Number(input) {
  if (input === "")
    return null;
  let rest = input;
  let radix = 10;
  let validationError = false;
  if (rest.length >= 2 && (rest.startsWith("0X") || rest.startsWith("0x"))) {
    validationError = true;
    rest = rest.slice(2);
    radix = 16;
  } else if (rest.length >= 2 && rest.charCodeAt(0) === 48) {
    validationError = true;
    rest = rest.slice(1);
    radix = 8;
  }
  if (rest === "")
    return [0, true];
  const digitRe = radix === 16 ? /^[0-9a-fA-F]+$/ : radix === 8 ? /^[0-7]+$/ : /^[0-9]+$/;
  if (!digitRe.test(rest))
    return null;
  return [parseInt(rest, radix), validationError];
}
function endsInNumber(input) {
  const parts = input.split(".");
  if (parts[parts.length - 1] === "")
    parts.pop();
  const last = parts[parts.length - 1];
  if (last !== undefined && last !== "" && /^[0-9]+$/.test(last))
    return true;
  return parseIpv4Number(last ?? "") !== null;
}
function parseIpv4(input) {
  let parts = input.split(".");
  if (parts[parts.length - 1] === "") {
    if (parts.length > 1)
      parts = parts.slice(0, -1);
  }
  if (parts.length < 4) {}
  if (parts.length > 4)
    return null;
  const numbers = [];
  for (const part of parts) {
    const result = parseIpv4Number(part);
    if (result === null)
      return null;
    numbers.push(result[0]);
  }
  for (let i = 0;i < numbers.length - 1; i++) {
    if (numbers[i] > 255)
      return null;
  }
  if (numbers[numbers.length - 1] >= Math.pow(256, 5 - numbers.length))
    return null;
  let ipv4 = numbers[numbers.length - 1];
  for (let i = 0;i < numbers.length - 1; i++) {
    ipv4 += numbers[i] * Math.pow(256, 3 - i);
  }
  return ipv4;
}
function serializeIpv4(address) {
  let n = address;
  const pieces = [];
  for (let i = 0;i < 4; i++) {
    pieces.unshift(n % 256);
    n = Math.floor(n / 256);
  }
  return pieces.join(".");
}
function parseIpv6(input) {
  const cps = Array.from(input);
  const len = cps.length;
  const address = [0, 0, 0, 0, 0, 0, 0, 0];
  let pieceIndex = 0;
  let compress = null;
  let p = 0;
  const ch = () => p < len ? cps[p] : null;
  const hexVal = (s) => asciiHexValue(s.charCodeAt(0));
  if (ch() === ":") {
    if (!(cps[p + 1] === ":"))
      return null;
    p += 2;
    pieceIndex += 1;
    compress = pieceIndex;
  }
  while (ch() !== null) {
    if (pieceIndex === 8)
      return null;
    if (ch() === ":") {
      if (compress !== null)
        return null;
      p += 1;
      pieceIndex += 1;
      compress = pieceIndex;
      continue;
    }
    let value = 0;
    let length = 0;
    while (length < 4 && ch() !== null && isAsciiHexDigit(ch().charCodeAt(0))) {
      value = value * 16 + hexVal(ch());
      p += 1;
      length += 1;
    }
    if (ch() === ".") {
      if (length === 0)
        return null;
      p -= length;
      if (pieceIndex > 6)
        return null;
      let numbersSeen = 0;
      while (ch() !== null) {
        let ipv4Piece = null;
        if (numbersSeen > 0) {
          if (ch() === "." && numbersSeen < 4) {
            p += 1;
          } else {
            return null;
          }
        }
        const d = ch();
        if (d === null || d.charCodeAt(0) < 48 || d.charCodeAt(0) > 57) {
          return null;
        }
        while (ch() !== null && ch().charCodeAt(0) >= 48 && ch().charCodeAt(0) <= 57) {
          const number = ch().charCodeAt(0) - 48;
          if (ipv4Piece === null)
            ipv4Piece = number;
          else if (ipv4Piece === 0)
            return null;
          else
            ipv4Piece = ipv4Piece * 10 + number;
          if (ipv4Piece > 255)
            return null;
          p += 1;
        }
        address[pieceIndex] = address[pieceIndex] * 256 + ipv4Piece;
        numbersSeen += 1;
        if (numbersSeen === 2 || numbersSeen === 4)
          pieceIndex += 1;
      }
      if (numbersSeen !== 4)
        return null;
      break;
    } else if (ch() === ":") {
      p += 1;
      if (ch() === null)
        return null;
    } else if (ch() !== null) {
      return null;
    }
    address[pieceIndex] = value;
    pieceIndex += 1;
  }
  if (compress !== null) {
    const swaps0 = pieceIndex - compress;
    let swaps = swaps0;
    pieceIndex = 7;
    while (pieceIndex !== 0 && swaps > 0) {
      const tmp = address[pieceIndex];
      address[pieceIndex] = address[compress + swaps - 1];
      address[compress + swaps - 1] = tmp;
      pieceIndex -= 1;
      swaps -= 1;
    }
  } else if (pieceIndex !== 8) {
    return null;
  }
  return address;
}
function findIpv6CompressedPieceIndex(address) {
  let longestIndex = null;
  let longestSize = 1;
  let foundIndex = null;
  let foundSize = 0;
  for (let pieceIndex = 0;pieceIndex < 8; pieceIndex++) {
    if (address[pieceIndex] !== 0) {
      if (foundSize > longestSize) {
        longestIndex = foundIndex;
        longestSize = foundSize;
      }
      foundIndex = null;
      foundSize = 0;
    } else {
      if (foundIndex === null)
        foundIndex = pieceIndex;
      foundSize += 1;
    }
  }
  if (foundSize > longestSize)
    return foundIndex;
  return longestIndex;
}
function serializeIpv6(address) {
  const compress = findIpv6CompressedPieceIndex(address);
  let output = "";
  let ignore0 = false;
  for (let pieceIndex = 0;pieceIndex < 8; pieceIndex++) {
    if (ignore0 && address[pieceIndex] === 0)
      continue;
    if (ignore0)
      ignore0 = false;
    if (compress === pieceIndex) {
      output += pieceIndex === 0 ? "::" : ":";
      ignore0 = true;
      continue;
    }
    output += address[pieceIndex].toString(16);
    if (pieceIndex !== 7)
      output += ":";
  }
  return "[" + output + "]";
}
function parseHost(input, isOpaque) {
  if (input.startsWith("[")) {
    if (!input.endsWith("]"))
      return null;
    const pieces = parseIpv6(input.slice(1, -1));
    if (pieces === null)
      return null;
    return serializeIpv6(pieces);
  }
  if (isOpaque) {
    for (const ch of input) {
      if (FORBIDDEN_HOST_CODE_POINTS.has(ch.codePointAt(0)))
        return null;
    }
    return percentEncodeString(input, inC0ControlSet);
  }
  const bytes = percentDecodeToBytes(input);
  const domain = utf8Decode(bytes);
  let asciiOnly = true;
  for (const ch of domain) {
    if (ch.codePointAt(0) > 127) {
      asciiOnly = false;
      break;
    }
  }
  if (!asciiOnly) {
    throw new UrlParseError("IDNA_UNIMPLEMENTED", "domain-to-ASCII (IDNA/UTS-46) is deferred; non-ASCII host rejected: " + JSON.stringify(domain));
  }
  const asciiDomain = domain.toLowerCase();
  if (asciiDomain === "")
    return null;
  for (const ch of asciiDomain) {
    if (isForbiddenDomainCodePoint(ch.codePointAt(0)))
      return null;
  }
  if (endsInNumber(asciiDomain)) {
    const ipv4 = parseIpv4(asciiDomain);
    if (ipv4 === null)
      return null;
    return serializeIpv4(ipv4);
  }
  return asciiDomain;
}
function isSingleDotSegment(buffer) {
  const lower = buffer.toLowerCase();
  return lower === "." || lower === "%2e";
}
function isDoubleDotSegment(buffer) {
  const lower = buffer.toLowerCase();
  return lower === ".." || lower === ".%2e" || lower === "%2e." || lower === "%2e%2e";
}
function shortenPath(url) {
  if (url.scheme === "file" && url.path.length === 1 && isNormalizedWindowsDriveLetter(url.path[0])) {
    return;
  }
  if (url.path.length > 0)
    url.path.pop();
}
function newUrlRecord() {
  return {
    scheme: "",
    username: "",
    password: "",
    host: null,
    port: null,
    path: [],
    opaquePath: false,
    query: null,
    fragment: null
  };
}
function parseUrl(input, base) {
  let cleaned = input.replace(/[\t\n\r]/g, "");
  {
    const cps0 = Array.from(cleaned);
    let start = 0;
    let end = cps0.length;
    const isC0OrSpace = (s) => s.codePointAt(0) <= 32;
    while (start < end && isC0OrSpace(cps0[start]))
      start += 1;
    while (end > start && isC0OrSpace(cps0[end - 1]))
      end -= 1;
    cleaned = cps0.slice(start, end).join("");
  }
  const baseRecord = base !== undefined ? parseUrl(base) : null;
  if (base !== undefined && baseRecord === null)
    return null;
  const url = newUrlRecord();
  const cps = Array.from(cleaned);
  const len = cps.length;
  let pointer = 0;
  let state = "schemeStart";
  let buffer = "";
  let atSignSeen = false;
  let insideBrackets = false;
  let passwordTokenSeen = false;
  const isSpecial = () => isSpecialScheme(url.scheme);
  const remainingStartsWith = (s) => {
    if (pointer + 1 + s.length > len)
      return false;
    for (let i = 0;i < s.length; i++) {
      if (cps[pointer + 1 + i] !== s[i])
        return false;
    }
    return true;
  };
  const c = () => pointer >= 0 && pointer < len ? cps[pointer] : null;
  for (;; ) {
    const ch = c();
    switch (state) {
      case "schemeStart": {
        if (ch !== null && isAsciiAlpha(ch.charCodeAt(0))) {
          buffer += ch.toLowerCase();
          state = "scheme";
        } else {
          state = "noScheme";
          pointer -= 1;
          if (pointer < -1)
            pointer = -1;
        }
        break;
      }
      case "scheme": {
        if (ch !== null && (isAsciiAlphanumeric(ch.charCodeAt(0)) || ch === "+" || ch === "-" || ch === ".")) {
          buffer += ch.toLowerCase();
        } else if (ch === ":") {
          url.scheme = buffer;
          buffer = "";
          if (url.scheme === "file") {
            state = "file";
          } else if (isSpecial() && baseRecord !== null && baseRecord.scheme === url.scheme) {
            state = "specialRelativeOrAuthority";
          } else if (isSpecial()) {
            state = "specialAuthoritySlashes";
          } else if (remainingStartsWith("/")) {
            state = "pathOrAuthority";
            pointer += 1;
          } else {
            url.path = [""];
            url.opaquePath = true;
            state = "opaquePath";
          }
        } else {
          buffer = "";
          state = "noScheme";
          pointer = -1;
        }
        break;
      }
      case "noScheme": {
        if (baseRecord === null || baseRecord.opaquePath && ch !== "#") {
          return null;
        }
        if (baseRecord.opaquePath && ch === "#") {
          url.scheme = baseRecord.scheme;
          url.path = [...baseRecord.path];
          url.opaquePath = baseRecord.opaquePath;
          url.query = baseRecord.query;
          url.fragment = "";
          state = "fragment";
        } else if (baseRecord.scheme !== "file") {
          state = "relative";
          pointer -= 1;
        } else {
          state = "file";
          pointer -= 1;
        }
        break;
      }
      case "specialRelativeOrAuthority": {
        if (ch === "/" && remainingStartsWith("/")) {
          state = "specialAuthorityIgnoreSlashes";
          pointer += 1;
        } else {
          state = "relative";
          pointer -= 1;
        }
        break;
      }
      case "pathOrAuthority": {
        if (ch === "/") {
          state = "authority";
        } else {
          state = "path";
          pointer -= 1;
        }
        break;
      }
      case "relative": {
        url.scheme = baseRecord.scheme;
        if (ch === "/") {
          state = "relativeSlash";
        } else if (isSpecial() && ch === "\\") {
          state = "relativeSlash";
        } else {
          url.username = baseRecord.username;
          url.password = baseRecord.password;
          url.host = baseRecord.host;
          url.port = baseRecord.port;
          url.path = [...baseRecord.path];
          url.opaquePath = baseRecord.opaquePath;
          url.query = baseRecord.query;
          if (ch === "?") {
            url.query = "";
            state = "query";
          } else if (ch === "#") {
            url.fragment = "";
            state = "fragment";
          } else if (ch !== null) {
            url.query = null;
            shortenPath(url);
            state = "path";
            pointer -= 1;
          }
        }
        break;
      }
      case "relativeSlash": {
        if (isSpecial() && (ch === "/" || ch === "\\")) {
          state = "specialAuthorityIgnoreSlashes";
        } else if (ch === "/") {
          state = "authority";
        } else {
          url.username = baseRecord.username;
          url.password = baseRecord.password;
          url.host = baseRecord.host;
          url.port = baseRecord.port;
          state = "path";
          pointer -= 1;
        }
        break;
      }
      case "specialAuthoritySlashes": {
        if (ch === "/" && remainingStartsWith("/")) {
          state = "specialAuthorityIgnoreSlashes";
          pointer += 1;
        } else {
          state = "specialAuthorityIgnoreSlashes";
          pointer -= 1;
        }
        break;
      }
      case "specialAuthorityIgnoreSlashes": {
        if (ch !== "/" && ch !== "\\") {
          state = "authority";
          pointer -= 1;
        }
        break;
      }
      case "authority": {
        if (ch === "@") {
          if (atSignSeen)
            buffer = "%40" + buffer;
          atSignSeen = true;
          for (const codePoint of buffer) {
            if (codePoint === ":" && !passwordTokenSeen) {
              passwordTokenSeen = true;
              continue;
            }
            const encoded = utf8PercentEncodeCodePoint(codePoint, inUserinfoSet);
            if (passwordTokenSeen)
              url.password += encoded;
            else
              url.username += encoded;
          }
          buffer = "";
        } else if (ch === null || ch === "/" || ch === "?" || ch === "#" || isSpecial() && ch === "\\") {
          if (atSignSeen && buffer === "")
            return null;
          pointer -= Array.from(buffer).length + 1;
          buffer = "";
          state = "host";
        } else {
          buffer += ch;
        }
        break;
      }
      case "host": {
        if (ch === ":" && !insideBrackets) {
          if (buffer === "")
            return null;
          const host = parseHost(buffer, !isSpecial());
          if (host === null)
            return null;
          url.host = host;
          buffer = "";
          state = "port";
        } else if (ch === null || ch === "/" || ch === "?" || ch === "#" || isSpecial() && ch === "\\") {
          pointer -= 1;
          if (isSpecial() && buffer === "")
            return null;
          const host = parseHost(buffer, !isSpecial());
          if (host === null)
            return null;
          url.host = host;
          buffer = "";
          state = "pathStart";
        } else {
          if (ch === "[")
            insideBrackets = true;
          if (ch === "]")
            insideBrackets = false;
          buffer += ch;
        }
        break;
      }
      case "port": {
        if (ch !== null && ch.charCodeAt(0) >= 48 && ch.charCodeAt(0) <= 57) {
          buffer += ch;
        } else if (ch === null || ch === "/" || ch === "?" || ch === "#" || isSpecial() && ch === "\\") {
          if (buffer !== "") {
            const port = parseInt(buffer, 10);
            if (!Number.isInteger(port) || port < 0 || port > 65535) {
              return null;
            }
            url.port = port === defaultPortFor(url.scheme) ? null : port;
            buffer = "";
          }
          state = "pathStart";
          pointer -= 1;
        } else {
          return null;
        }
        break;
      }
      case "file": {
        url.scheme = "file";
        url.host = "";
        if (ch === "/" || ch === "\\") {
          state = "fileSlash";
        } else if (baseRecord !== null && baseRecord.scheme === "file") {
          url.host = baseRecord.host;
          url.path = [...baseRecord.path];
          url.query = baseRecord.query;
          if (ch === "?") {
            url.query = "";
            state = "query";
          } else if (ch === "#") {
            url.fragment = "";
            state = "fragment";
          } else if (ch !== null) {
            url.query = null;
            if (!startsWithWindowsDriveLetter(cps, pointer)) {
              shortenPath(url);
            } else {
              url.path = [];
            }
            state = "path";
            pointer -= 1;
          }
        } else {
          state = "path";
          pointer -= 1;
        }
        break;
      }
      case "fileSlash": {
        if (ch === "/" || ch === "\\") {
          state = "fileHost";
        } else {
          if (baseRecord !== null && baseRecord.scheme === "file") {
            url.host = baseRecord.host;
            if (!startsWithWindowsDriveLetter(cps, pointer) && baseRecord.path.length > 0 && isNormalizedWindowsDriveLetter(baseRecord.path[0])) {
              url.path.push(baseRecord.path[0]);
            }
          }
          state = "path";
          pointer -= 1;
        }
        break;
      }
      case "fileHost": {
        if (ch === null || ch === "/" || ch === "\\" || ch === "?" || ch === "#") {
          pointer -= 1;
          if (buffer !== "" && isWindowsDriveLetter(buffer)) {
            state = "path";
            break;
          }
          if (buffer === "") {
            url.host = "";
            state = "pathStart";
          } else {
            let host = parseHost(buffer, false);
            if (host === null)
              return null;
            if (host === "localhost")
              host = "";
            url.host = host;
            buffer = "";
            state = "pathStart";
          }
        } else {
          buffer += ch;
        }
        break;
      }
      case "pathStart": {
        if (isSpecial()) {
          state = "path";
          if (ch !== "/" && ch !== "\\")
            pointer -= 1;
        } else if (ch === "?") {
          url.query = "";
          state = "query";
        } else if (ch === "#") {
          url.fragment = "";
          state = "fragment";
        } else if (ch !== null) {
          state = "path";
          if (ch !== "/")
            pointer -= 1;
        }
        break;
      }
      case "path": {
        if (ch === null || ch === "/" || isSpecial() && ch === "\\" || ch === "?" || ch === "#") {
          if (isDoubleDotSegment(buffer)) {
            shortenPath(url);
            if (!(ch === "/" || isSpecial() && ch === "\\")) {
              url.path.push("");
            }
          } else if (isSingleDotSegment(buffer)) {
            if (!(ch === "/" || isSpecial() && ch === "\\")) {
              url.path.push("");
            }
          } else {
            if (url.scheme === "file" && url.path.length === 0 && isWindowsDriveLetter(buffer)) {
              buffer = buffer[0] + ":";
            }
            url.path.push(buffer);
          }
          buffer = "";
          if (ch === "?") {
            url.query = "";
            state = "query";
          } else if (ch === "#") {
            url.fragment = "";
            state = "fragment";
          }
        } else {
          buffer += utf8PercentEncodeCodePoint(ch, inPathSet);
        }
        break;
      }
      case "opaquePath": {
        if (ch === "?") {
          url.query = "";
          state = "query";
        } else if (ch === "#") {
          url.fragment = "";
          state = "fragment";
        } else if (ch === " ") {
          if (remainingStartsWith("?") || remainingStartsWith("#")) {
            url.path[0] += "%20";
          } else {
            url.path[0] += " ";
          }
        } else if (ch !== null) {
          url.path[0] += utf8PercentEncodeCodePoint(ch, inC0ControlSet);
        }
        break;
      }
      case "query": {
        if (ch === null || ch === "#") {
          const inSet = isSpecial() ? inSpecialQuerySet : inQuerySet;
          url.query = (url.query ?? "") + percentEncodeString(buffer, inSet);
          buffer = "";
          if (ch === "#") {
            url.fragment = "";
            state = "fragment";
          }
        } else {
          buffer += ch;
        }
        break;
      }
      case "fragment": {
        if (ch !== null) {
          url.fragment = (url.fragment ?? "") + utf8PercentEncodeCodePoint(ch, inFragmentSet);
        }
        break;
      }
    }
    if (pointer >= len)
      break;
    pointer += 1;
  }
  return {
    scheme: url.scheme,
    username: url.username,
    password: url.password,
    host: url.host,
    port: url.port,
    path: url.path,
    opaquePath: url.opaquePath,
    query: url.query,
    fragment: url.fragment
  };
}
function serializeUrl(parsed) {
  let output = parsed.scheme + ":";
  if (parsed.host !== null) {
    output += "//";
    const includesCredentials = parsed.username !== "" || parsed.password !== "";
    if (includesCredentials) {
      output += parsed.username;
      if (parsed.password !== "")
        output += ":" + parsed.password;
      output += "@";
    }
    output += parsed.host;
    if (parsed.port !== null)
      output += ":" + String(parsed.port);
  }
  if (parsed.host === null && !parsed.opaquePath && parsed.path.length > 1 && parsed.path[0] === "") {
    output += "/.";
  }
  if (parsed.opaquePath) {
    output += parsed.path[0];
  } else {
    for (const segment of parsed.path)
      output += "/" + segment;
  }
  if (parsed.query !== null)
    output += "?" + parsed.query;
  if (parsed.fragment !== null)
    output += "#" + parsed.fragment;
  return output;
}
// src/net/decompress.ts
var ZlibModule = undefined;
function zlib() {
  if (ZlibModule === undefined) {
    try {
      const req = require;
      const Z = String.fromCharCode(122, 108, 105, 98);
      ZlibModule = req ? req("node:" + Z) : null;
    } catch {
      ZlibModule = null;
    }
  }
  return ZlibModule;
}

class DecompressError extends Error {
  code;
  encoding;
  constructor(code, message, encoding = null) {
    super(message);
    this.name = "DecompressError";
    this.code = code;
    this.encoding = encoding;
  }
}
var brotliSupported = (() => {
  const z = zlib();
  return z !== null && typeof z.brotliDecompressSync === "function";
})();
function advertisedAcceptEncoding() {
  return brotliSupported ? "gzip, deflate, br" : "gzip, deflate";
}
function parseContentEncodings(header) {
  const out = [];
  for (const raw of header.split(",")) {
    const token = raw.trim().toLowerCase();
    if (token === "" || token === "identity")
      continue;
    out.push(token === "x-gzip" ? "gzip" : token);
  }
  return out;
}
function isOutputCapError(err) {
  return err?.code === "ERR_BUFFER_TOO_LARGE";
}
function decodeOne(body, codec, maxBytes) {
  const z = zlib();
  if (z === null) {
    throw new DecompressError("UNKNOWN_CODEC", `Content-Encoding "${codec}" requires the zlib builtin, unavailable in this runtime`, codec);
  }
  const cap = { maxOutputLength: maxBytes };
  switch (codec) {
    case "gzip": {
      try {
        return z.gunzipSync(body, cap);
      } catch (err) {
        if (isOutputCapError(err)) {
          throw new DecompressError("TOO_LARGE", `gzip-decoded body exceeds ${maxBytes} bytes`, codec);
        }
        throw new DecompressError("DECODE_FAILED", `invalid gzip stream: ${err.message}`, codec);
      }
    }
    case "deflate": {
      let zlibError;
      try {
        return z.inflateSync(body, cap);
      } catch (err) {
        if (isOutputCapError(err)) {
          throw new DecompressError("TOO_LARGE", `deflate-decoded body exceeds ${maxBytes} bytes`, codec);
        }
        zlibError = err.message;
      }
      try {
        return z.inflateRawSync(body, cap);
      } catch (err) {
        if (isOutputCapError(err)) {
          throw new DecompressError("TOO_LARGE", `deflate-decoded body exceeds ${maxBytes} bytes`, codec);
        }
        throw new DecompressError("DECODE_FAILED", `invalid deflate stream (zlib: ${zlibError}; raw: ${err.message})`, codec);
      }
    }
    case "br": {
      if (!brotliSupported) {
        throw new DecompressError("UNKNOWN_CODEC", 'brotli ("br") is not available in this runtime', codec);
      }
      try {
        return z.brotliDecompressSync(body, cap);
      } catch (err) {
        if (isOutputCapError(err)) {
          throw new DecompressError("TOO_LARGE", `brotli-decoded body exceeds ${maxBytes} bytes`, codec);
        }
        throw new DecompressError("DECODE_FAILED", `invalid brotli stream: ${err.message}`, codec);
      }
    }
    default:
      throw new DecompressError("UNKNOWN_CODEC", `unsupported Content-Encoding "${codec}" (honest UNIMPLEMENTED: this engine decodes gzip, deflate (zlib + raw fallback)${brotliSupported ? ", br" : ""}; zstd and others are deferred)`, codec);
  }
}
function decompressContentEncoding(body, header, maxBytes) {
  if (!Number.isInteger(maxBytes) || maxBytes < 1) {
    throw new Error(`decompressContentEncoding: maxBytes must be a positive integer, got ${maxBytes}`);
  }
  const codecs = parseContentEncodings(header);
  let current = body;
  const applied = [];
  for (let i = codecs.length - 1;i >= 0; i--) {
    const codec = codecs[i];
    current = decodeOne(current, codec, maxBytes);
    applied.push(codec);
  }
  return { body: current, codecsApplied: applied };
}

// src/net/cookie.ts
class CookieParseError extends Error {
  code;
  constructor(code, message) {
    super(message);
    this.name = "CookieParseError";
    this.code = code;
  }
}
var COOKIE_STORAGE_KEY = "net.cookies";
var COOKIE_SNAPSHOT_VERSION = 1;
var MAX_DELTA_SECONDS = 2147483647;
var DEFAULT_MAX_COOKIES_PER_DOMAIN = 50;
var DEFAULT_MAX_COOKIES_TOTAL = 3000;
var DEFAULT_MAX_COOKIE_BYTES = 4096;
var DEFAULT_MAX_BYTES_PER_DOMAIN = 512 * 1024;
var DEFAULT_MAX_BYTES_TOTAL = 4 * 1024 * 1024;
function isTokenChar(code) {
  return code >= 48 && code <= 57 || code >= 65 && code <= 90 || code >= 97 && code <= 122 || code === 33 || code === 35 || code === 36 || code === 37 || code === 38 || code === 39 || code === 42 || code === 43 || code === 45 || code === 46 || code === 94 || code === 95 || code === 96 || code === 124 || code === 126;
}
function isCookieOctet(code) {
  return code === 33 || code >= 35 && code <= 43 || code >= 45 && code <= 58 || code >= 60 && code <= 91 || code >= 93 && code <= 126;
}
function allCharsMatch(str, predicate) {
  for (let i = 0;i < str.length; i++) {
    if (!predicate(str.charCodeAt(i)))
      return false;
  }
  return true;
}
function isValidCookieName(name) {
  return name.length > 0 && allCharsMatch(name, isTokenChar);
}
function isValidCookieValue(value) {
  if (value.length >= 2 && value.charCodeAt(0) === 34 && value.charCodeAt(value.length - 1) === 34) {
    return allCharsMatch(value.slice(1, -1), isCookieOctet);
  }
  return allCharsMatch(value, isCookieOctet);
}
var COOKIE_MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
function parseCookieDate(input) {
  const tokens = [];
  let current = "";
  for (let i = 0;i < input.length; i++) {
    const code = input.charCodeAt(i);
    const isDelimiter = code === 9 || code >= 32 && code <= 47 || code >= 59 && code <= 64 || code >= 91 && code <= 96 || code >= 123 && code <= 126;
    if (isDelimiter) {
      if (current !== "") {
        tokens.push(current);
        current = "";
      }
    } else {
      current += input.charAt(i);
    }
  }
  if (current !== "")
    tokens.push(current);
  let time = null;
  let day = null;
  let month = null;
  let year = null;
  for (const token of tokens) {
    if (time === null) {
      const m = /^(\d{1,2}):(\d{1,2}):(\d{1,2})(?:[^0-9].*)?$/.exec(token);
      if (m !== null) {
        time = { h: parseInt(m[1], 10), m: parseInt(m[2], 10), s: parseInt(m[3], 10) };
        continue;
      }
    }
    if (day === null) {
      const m = /^(\d{1,2})(?:[^0-9].*)?$/.exec(token);
      if (m !== null) {
        day = parseInt(m[1], 10);
        continue;
      }
    }
    if (month === null) {
      const lower = token.toLowerCase();
      for (let mi = 0;mi < COOKIE_MONTHS.length; mi++) {
        if (lower.startsWith(COOKIE_MONTHS[mi])) {
          month = mi;
          break;
        }
      }
      if (month !== null)
        continue;
    }
    if (year === null) {
      const m = /^(\d{2,4})(?:[^0-9].*)?$/.exec(token);
      if (m !== null) {
        year = parseInt(m[1], 10);
        continue;
      }
    }
  }
  if (time === null || day === null || month === null || year === null)
    return null;
  if (day < 1 || day > 31)
    return null;
  let resolvedYear = year;
  if (resolvedYear >= 70 && resolvedYear <= 99)
    resolvedYear += 1900;
  else if (resolvedYear >= 0 && resolvedYear <= 69)
    resolvedYear += 2000;
  if (resolvedYear < 1601)
    return null;
  if (time.h > 23 || time.m > 59 || time.s > 59)
    return null;
  return Date.UTC(resolvedYear, month, day, time.h, time.m, time.s);
}
var IPV4_DOTTED_RE = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;
function isIpHost(host) {
  return host.startsWith("[") || IPV4_DOTTED_RE.test(host);
}
function domainMatch(host, domain) {
  if (host === domain)
    return true;
  if (domain.length === 0 || host.length === 0)
    return false;
  if (isIpHost(host) || isIpHost(domain))
    return false;
  if (!host.endsWith(domain))
    return false;
  return host.charCodeAt(host.length - domain.length - 1) === 46;
}
function uriPathOf(url) {
  return "/" + url.path.join("/");
}
function defaultPath(url) {
  const uriPath = uriPathOf(url);
  if (uriPath === "" || uriPath.charCodeAt(0) !== 47)
    return "/";
  let slashes = 0;
  for (let i = 0;i < uriPath.length; i++) {
    if (uriPath.charCodeAt(i) === 47)
      slashes++;
  }
  if (slashes <= 1)
    return "/";
  return uriPath.slice(0, uriPath.lastIndexOf("/"));
}
function pathMatch(requestPath, cookiePath) {
  if (requestPath === cookiePath)
    return true;
  if (cookiePath.length === 0)
    return false;
  if (!requestPath.startsWith(cookiePath))
    return false;
  if (cookiePath.charCodeAt(cookiePath.length - 1) === 47)
    return true;
  return requestPath.charCodeAt(cookiePath.length) === 47;
}
function isSecureRequestOrigin(scheme, host) {
  if (scheme === "https")
    return true;
  if (scheme !== "http")
    return false;
  if (host === "localhost" || host.endsWith(".localhost") || host === "[::1]")
    return true;
  return /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host);
}
function hex4(code) {
  return "U+" + code.toString(16).toUpperCase().padStart(4, "0");
}
function parseSetCookie(headerValue, requestUrl, nowMs) {
  if (typeof headerValue !== "string") {
    throw new CookieParseError("INVALID_ARGUMENT", "parseSetCookie: headerValue must be a string");
  }
  if (requestUrl === null || typeof requestUrl !== "object" || Array.isArray(requestUrl)) {
    throw new CookieParseError("INVALID_ARGUMENT", "parseSetCookie: requestUrl must be a ParsedUrl");
  }
  if (requestUrl.opaquePath || requestUrl.host === null)
    return null;
  const scheme = requestUrl.scheme;
  if (scheme !== "http" && scheme !== "https")
    return null;
  const host = requestUrl.host.toLowerCase();
  for (let i = 0;i < headerValue.length; i++) {
    const code = headerValue.charCodeAt(i);
    if (code <= 8 || code >= 10 && code <= 31 || code === 127) {
      throw new CookieParseError("CONTROL_CHAR", "parseSetCookie: control character " + hex4(code) + " at offset " + i + " in set-cookie-string (RFC 6265 §5.2 step 1)");
    }
  }
  const semi = headerValue.indexOf(";");
  const nameValue = semi === -1 ? headerValue : headerValue.slice(0, semi);
  const attributeString = semi === -1 ? "" : headerValue.slice(semi + 1);
  const eq = nameValue.indexOf("=");
  if (eq === -1)
    return null;
  const name = nameValue.slice(0, eq).trim();
  const value = nameValue.slice(eq + 1).trim();
  if (name === "")
    return null;
  if (!isValidCookieName(name) || !isValidCookieValue(value))
    return null;
  let expires = null;
  let maxAgeSeconds = null;
  let domainAttr = null;
  let pathAttr = null;
  let secure = false;
  let httpOnly = false;
  let sameSiteAttr = null;
  if (attributeString !== "") {
    for (const rawAv of attributeString.split(";")) {
      const avEq = rawAv.indexOf("=");
      const avName = (avEq === -1 ? rawAv : rawAv.slice(0, avEq)).trim().toLowerCase();
      const avValue = avEq === -1 ? "" : rawAv.slice(avEq + 1).trim();
      switch (avName) {
        case "expires": {
          const parsed = parseCookieDate(avValue);
          if (parsed !== null)
            expires = parsed;
          break;
        }
        case "max-age": {
          if (avValue === "")
            break;
          const first = avValue.charCodeAt(0);
          const isNegative = first === 45;
          if (!isNegative && (first < 48 || first > 57))
            break;
          const digits = isNegative ? avValue.slice(1) : avValue;
          if (!/^[0-9]+$/.test(digits))
            break;
          maxAgeSeconds = parseInt(avValue, 10);
          break;
        }
        case "domain": {
          if (avValue === "")
            break;
          let domainCandidate = avValue;
          if (domainCandidate.charCodeAt(0) === 46)
            domainCandidate = domainCandidate.slice(1);
          domainCandidate = domainCandidate.toLowerCase();
          if (domainCandidate === "")
            break;
          domainAttr = domainCandidate;
          break;
        }
        case "path": {
          if (avValue !== "" && avValue.charCodeAt(0) === 47)
            pathAttr = avValue;
          break;
        }
        case "secure": {
          secure = true;
          break;
        }
        case "httponly": {
          httpOnly = true;
          break;
        }
        case "samesite": {
          const candidate = avValue.toLowerCase();
          if (candidate === "lax" || candidate === "strict" || candidate === "none") {
            sameSiteAttr = candidate;
          }
          break;
        }
        default:
          break;
      }
    }
  }
  const creationTime = nowMs ?? Date.now();
  let expiry = null;
  if (maxAgeSeconds !== null) {
    if (maxAgeSeconds <= 0) {
      expiry = 0;
    } else {
      expiry = creationTime + Math.min(maxAgeSeconds, MAX_DELTA_SECONDS) * 1000;
    }
  } else if (expires !== null) {
    expiry = expires;
  }
  let domain;
  let hostOnly;
  if (domainAttr !== null) {
    if (!domainMatch(host, domainAttr))
      return null;
    if (domainAttr.indexOf(".") === -1 && domainAttr !== host)
      return null;
    domain = domainAttr;
    hostOnly = false;
  } else {
    domain = host;
    hostOnly = true;
  }
  const path = pathAttr !== null ? pathAttr : defaultPath(requestUrl);
  if (secure && !isSecureRequestOrigin(scheme, host))
    return null;
  if (sameSiteAttr === "none" && !secure)
    return null;
  return {
    name,
    value,
    domain,
    hostOnly,
    path,
    creationTime,
    expiry,
    secure,
    httpOnly,
    sameSite: sameSiteAttr ?? "lax"
  };
}
function cookieKey(domain, path, name) {
  return domain + "\x00" + path + "\x00" + name;
}
function compareRecords(a, b) {
  if (a.domain !== b.domain)
    return a.domain < b.domain ? -1 : 1;
  if (a.path !== b.path)
    return a.path < b.path ? -1 : 1;
  if (a.name !== b.name)
    return a.name < b.name ? -1 : 1;
  return 0;
}
function recordOf(c) {
  return {
    name: c.name,
    value: c.value,
    domain: c.domain,
    hostOnly: c.hostOnly,
    path: c.path,
    creationTime: c.creationTime,
    sequence: c.sequence,
    expiry: c.expiry,
    secure: c.secure,
    httpOnly: c.httpOnly,
    sameSite: c.sameSite
  };
}
function describeFailure2(failure) {
  if (failure instanceof Error)
    return failure.name + ": " + failure.message;
  return String(failure);
}
function assertValidCookie(cookie) {
  if (cookie === null || typeof cookie !== "object" || Array.isArray(cookie)) {
    throw new CookieParseError("INVALID_ARGUMENT", "CookieJar.setCookie: cookie must be a Cookie object");
  }
  if (typeof cookie.name !== "string" || !isValidCookieName(cookie.name)) {
    throw new CookieParseError("INVALID_ARGUMENT", "CookieJar.setCookie: cookie.name must be a non-empty RFC 6265 §4.1.1 token");
  }
  if (typeof cookie.value !== "string" || !isValidCookieValue(cookie.value)) {
    throw new CookieParseError("INVALID_ARGUMENT", "CookieJar.setCookie: cookie.value must satisfy the RFC 6265 §4.1.1 cookie-octet grammar");
  }
  if (typeof cookie.domain !== "string" || cookie.domain === "") {
    throw new CookieParseError("INVALID_ARGUMENT", "CookieJar.setCookie: cookie.domain must be a non-empty string");
  }
  if (typeof cookie.hostOnly !== "boolean") {
    throw new CookieParseError("INVALID_ARGUMENT", "CookieJar.setCookie: cookie.hostOnly must be a boolean");
  }
  if (typeof cookie.path !== "string" || cookie.path.charCodeAt(0) !== 47) {
    throw new CookieParseError("INVALID_ARGUMENT", 'CookieJar.setCookie: cookie.path must be a "/"-initial string (RFC 6265 §4.1.1 cookie-path)');
  }
  if (cookie.creationTime !== undefined && (typeof cookie.creationTime !== "number" || !Number.isFinite(cookie.creationTime))) {
    throw new CookieParseError("INVALID_ARGUMENT", "CookieJar.setCookie: cookie.creationTime must be a finite number when present");
  }
  if (cookie.sequence !== undefined && (typeof cookie.sequence !== "number" || !Number.isInteger(cookie.sequence) || cookie.sequence < 0)) {
    throw new CookieParseError("INVALID_ARGUMENT", "CookieJar.setCookie: cookie.sequence must be a non-negative integer when present");
  }
  if (cookie.expiry !== null && (typeof cookie.expiry !== "number" || !Number.isFinite(cookie.expiry))) {
    throw new CookieParseError("INVALID_ARGUMENT", "CookieJar.setCookie: cookie.expiry must be null or a finite number");
  }
  if (typeof cookie.secure !== "boolean") {
    throw new CookieParseError("INVALID_ARGUMENT", "CookieJar.setCookie: cookie.secure must be a boolean");
  }
  if (typeof cookie.httpOnly !== "boolean") {
    throw new CookieParseError("INVALID_ARGUMENT", "CookieJar.setCookie: cookie.httpOnly must be a boolean");
  }
  if (cookie.sameSite !== "lax" && cookie.sameSite !== "strict" && cookie.sameSite !== "none") {
    throw new CookieParseError("INVALID_ARGUMENT", 'CookieJar.setCookie: cookie.sameSite must be "lax", "strict", or "none"');
  }
}

class CookieJar {
  clock;
  maxCookiesPerDomain;
  maxCookiesTotal;
  maxCookieBytes;
  maxBytesPerDomain;
  maxBytesTotal;
  storage;
  storageKey;
  eagerPersist;
  cookies = new Map;
  domainBytes = new Map;
  domainCounts = new Map;
  totalBytes = 0;
  nextSequence = 0;
  dirty = false;
  evictions = 0;
  expiredPurged = 0;
  rejected = 0;
  lastStorageErrorText = null;
  constructor(options = {}) {
    this.clock = options.clock ?? Date.now;
    this.maxCookiesPerDomain = options.maxCookiesPerDomain ?? DEFAULT_MAX_COOKIES_PER_DOMAIN;
    this.maxCookiesTotal = options.maxCookiesTotal ?? DEFAULT_MAX_COOKIES_TOTAL;
    this.maxCookieBytes = options.maxCookieBytes ?? DEFAULT_MAX_COOKIE_BYTES;
    this.maxBytesPerDomain = options.maxBytesPerDomain ?? DEFAULT_MAX_BYTES_PER_DOMAIN;
    this.maxBytesTotal = options.maxBytesTotal ?? DEFAULT_MAX_BYTES_TOTAL;
    this.eagerPersist = (options.persistMode ?? "eager") !== "manual";
    this.storage = options.storage ?? null;
    this.storageKey = options.storageKey ?? COOKIE_STORAGE_KEY;
    if (!Number.isInteger(this.maxCookiesPerDomain) || this.maxCookiesPerDomain < 1) {
      throw new Error("CookieJar: maxCookiesPerDomain must be a positive integer");
    }
    if (!Number.isInteger(this.maxCookiesTotal) || this.maxCookiesTotal < 1) {
      throw new Error("CookieJar: maxCookiesTotal must be a positive integer");
    }
    if (!Number.isInteger(this.maxCookieBytes) || this.maxCookieBytes < 1) {
      throw new Error("CookieJar: maxCookieBytes must be a positive integer");
    }
    if (!Number.isInteger(this.maxBytesPerDomain) || this.maxBytesPerDomain < 1) {
      throw new Error("CookieJar: maxBytesPerDomain must be a positive integer");
    }
    if (!Number.isInteger(this.maxBytesTotal) || this.maxBytesTotal < 1) {
      throw new Error("CookieJar: maxBytesTotal must be a positive integer");
    }
    if (typeof this.storageKey !== "string" || this.storageKey === "") {
      throw new Error("CookieJar: storageKey must be a non-empty string");
    }
    if (this.storage !== null) {
      try {
        const stored = this.storage.get(this.storageKey);
        if (typeof stored === "string")
          this.hydrate(stored);
      } catch (error) {
        if (error instanceof CookieParseError)
          throw error;
        this.lastStorageErrorText = describeFailure2(error);
      }
    }
  }
  setCookie(cookie) {
    assertValidCookie(cookie);
    const now = this.clock();
    let domain = cookie.domain;
    if (domain.charCodeAt(0) === 46)
      domain = domain.slice(1);
    domain = domain.toLowerCase();
    const key = cookieKey(domain, cookie.path, cookie.name);
    const sequence = cookie.sequence ?? this.nextSequence;
    if (cookie.expiry !== null && cookie.expiry <= now) {
      const existing = this.cookies.get(key);
      if (existing !== undefined) {
        this.detach(existing);
        this.markDirty();
        return "removed";
      }
      this.rejected += 1;
      return "rejected-expired";
    }
    if (cookie.name.length + cookie.value.length > this.maxCookieBytes) {
      this.rejected += 1;
      return "rejected-size";
    }
    const replacing = this.cookies.get(key);
    if (replacing !== undefined)
      this.detach(replacing);
    const stored = {
      name: cookie.name,
      value: cookie.value,
      domain,
      hostOnly: cookie.hostOnly,
      path: cookie.path,
      creationTime: replacing !== undefined ? replacing.creationTime : cookie.creationTime ?? now,
      sequence,
      expiry: cookie.expiry,
      secure: cookie.secure,
      httpOnly: cookie.httpOnly,
      sameSite: cookie.sameSite
    };
    if (sequence >= this.nextSequence)
      this.nextSequence = sequence + 1;
    this.attach(stored);
    while ((this.domainCounts.get(domain) ?? 0) > this.maxCookiesPerDomain || (this.domainBytes.get(domain) ?? 0) > this.maxBytesPerDomain) {
      const victim = this.oldestInDomain(domain);
      if (victim === null)
        break;
      this.detach(victim);
      this.evictions += 1;
    }
    while (this.cookies.size > this.maxCookiesTotal || this.totalBytes > this.maxBytesTotal) {
      const victim = this.oldestGlobal();
      if (victim === null)
        break;
      this.detach(victim);
      this.evictions += 1;
    }
    if (!this.cookies.has(key)) {
      this.rejected += 1;
      this.markDirty();
      return "rejected-cap";
    }
    this.markDirty();
    return replacing !== undefined ? "replaced" : "stored";
  }
  getCookieHeader(url, opts = {}) {
    const matches = this.cookiesFor(url, opts);
    if (matches.length === 0)
      return "";
    return matches.map((c) => c.name + "=" + c.value).join("; ");
  }
  cookiesFor(url, opts = {}) {
    if (url === null || typeof url !== "object" || Array.isArray(url))
      return [];
    if (url.opaquePath || url.host === null)
      return [];
    const scheme = url.scheme;
    if (scheme !== "http" && scheme !== "https" && scheme !== "ws" && scheme !== "wss")
      return [];
    const host = url.host.toLowerCase();
    const requestPath = uriPathOf(url);
    this.purgeExpired();
    const secure = opts.secure !== undefined ? opts.secure : scheme === "https" || scheme === "wss";
    const scriptAccess = opts.access === "script" || opts.isApiNotHttpOnlyAccessible === true;
    const context = opts.sameSite ?? "same-site";
    const matches = [];
    for (const c of this.cookies.values()) {
      if (c.hostOnly ? c.domain !== host : !domainMatch(host, c.domain))
        continue;
      if (!pathMatch(requestPath, c.path))
        continue;
      if (c.secure && !secure)
        continue;
      if (c.httpOnly && scriptAccess)
        continue;
      if (!samesiteAllows(c.sameSite, context))
        continue;
      matches.push(c);
    }
    matches.sort((a, b) => {
      if (a.path.length !== b.path.length)
        return b.path.length - a.path.length;
      if (a.creationTime !== b.creationTime)
        return a.creationTime - b.creationTime;
      return a.sequence - b.sequence;
    });
    return matches;
  }
  purgeExpired() {
    const now = this.clock();
    let purged = 0;
    for (const c of Array.from(this.cookies.values())) {
      if (c.expiry !== null && c.expiry <= now) {
        this.detach(c);
        purged += 1;
      }
    }
    if (purged > 0) {
      this.expiredPurged += purged;
      this.markDirty();
    }
    return purged;
  }
  clearSessionCookies() {
    let removed = 0;
    for (const c of Array.from(this.cookies.values())) {
      if (c.expiry === null) {
        this.detach(c);
        removed += 1;
      }
    }
    if (removed > 0)
      this.markDirty();
    return removed;
  }
  clear() {
    this.cookies.clear();
    this.domainBytes.clear();
    this.domainCounts.clear();
    this.totalBytes = 0;
    this.nextSequence = 0;
    this.evictions = 0;
    this.expiredPurged = 0;
    this.rejected = 0;
    this.markDirty();
  }
  stats() {
    return {
      cookieCount: this.cookies.size,
      domainCount: this.domainCounts.size,
      totalBytes: this.totalBytes,
      evictions: this.evictions,
      expiredPurged: this.expiredPurged,
      rejected: this.rejected
    };
  }
  serialize(opts = {}) {
    const records = [];
    for (const c of this.cookies.values()) {
      if (opts.persistentOnly === true && c.expiry === null)
        continue;
      records.push(recordOf(c));
    }
    records.sort(compareRecords);
    return JSON.stringify({ version: COOKIE_SNAPSHOT_VERSION, cookies: records });
  }
  hydrate(snapshotJson) {
    if (typeof snapshotJson !== "string") {
      throw new CookieParseError("INVALID_ARGUMENT", "CookieJar.hydrate: snapshot must be a string");
    }
    let parsed;
    try {
      parsed = JSON.parse(snapshotJson);
    } catch {
      throw new CookieParseError("MALFORMED_JSON", "CookieJar.hydrate: snapshot is not valid JSON");
    }
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new CookieParseError("MALFORMED_JSON", "CookieJar.hydrate: snapshot must be a JSON object");
    }
    const obj = parsed;
    if (obj.version !== COOKIE_SNAPSHOT_VERSION) {
      throw new CookieParseError("UNSUPPORTED_VERSION", "CookieJar.hydrate: snapshot version " + String(obj.version) + " not supported (expected " + String(COOKIE_SNAPSHOT_VERSION) + ")");
    }
    if (!Array.isArray(obj.cookies)) {
      throw new CookieParseError("INVALID_RECORD", 'CookieJar.hydrate: snapshot "cookies" member must be an array');
    }
    const restored = [];
    for (let i = 0;i < obj.cookies.length; i++) {
      restored.push(recordToStoredCookie(obj.cookies[i], i));
    }
    this.cookies.clear();
    this.domainBytes.clear();
    this.domainCounts.clear();
    this.totalBytes = 0;
    let maxSequence = -1;
    for (const c of restored) {
      if (c.sequence > maxSequence)
        maxSequence = c.sequence;
      this.attach(c);
    }
    this.nextSequence = maxSequence + 1;
    this.purgeExpired();
    this.markDirty();
    return this.cookies.size;
  }
  flush() {
    if (this.storage === null)
      return this.lastStorageErrorText === null;
    if (this.dirty)
      this.persistNow();
    return this.lastStorageErrorText === null;
  }
  get lastStorageError() {
    return this.lastStorageErrorText;
  }
  attach(c) {
    this.cookies.set(cookieKey(c.domain, c.path, c.name), c);
    const bytes = c.name.length + c.value.length;
    this.totalBytes += bytes;
    this.domainBytes.set(c.domain, (this.domainBytes.get(c.domain) ?? 0) + bytes);
    this.domainCounts.set(c.domain, (this.domainCounts.get(c.domain) ?? 0) + 1);
  }
  detach(c) {
    this.cookies.delete(cookieKey(c.domain, c.path, c.name));
    const bytes = c.name.length + c.value.length;
    this.totalBytes -= bytes;
    const domainBytesLeft = (this.domainBytes.get(c.domain) ?? 0) - bytes;
    if (domainBytesLeft <= 0)
      this.domainBytes.delete(c.domain);
    else
      this.domainBytes.set(c.domain, domainBytesLeft);
    const domainCountLeft = (this.domainCounts.get(c.domain) ?? 0) - 1;
    if (domainCountLeft <= 0)
      this.domainCounts.delete(c.domain);
    else
      this.domainCounts.set(c.domain, domainCountLeft);
  }
  oldestInDomain(domain) {
    let oldest = null;
    for (const c of this.cookies.values()) {
      if (c.domain !== domain)
        continue;
      if (oldest === null || c.creationTime < oldest.creationTime || c.creationTime === oldest.creationTime && c.sequence < oldest.sequence) {
        oldest = c;
      }
    }
    return oldest;
  }
  oldestGlobal() {
    let oldest = null;
    for (const c of this.cookies.values()) {
      if (oldest === null || c.creationTime < oldest.creationTime || c.creationTime === oldest.creationTime && c.sequence < oldest.sequence) {
        oldest = c;
      }
    }
    return oldest;
  }
  markDirty() {
    this.dirty = true;
    if (this.eagerPersist && this.storage !== null)
      this.persistNow();
  }
  persistNow() {
    if (this.storage === null)
      return;
    try {
      const records = [];
      for (const c of this.cookies.values()) {
        if (c.expiry !== null)
          records.push(recordOf(c));
      }
      records.sort(compareRecords);
      if (records.length === 0)
        this.storage.delete(this.storageKey);
      else
        this.storage.set(this.storageKey, JSON.stringify({ version: COOKIE_SNAPSHOT_VERSION, cookies: records }));
      this.dirty = false;
      this.lastStorageErrorText = null;
    } catch (error) {
      this.lastStorageErrorText = describeFailure2(error);
    }
  }
}
function samesiteAllows(sameSite, context) {
  if (context === "same-site")
    return true;
  if (context === "cross-site-safe")
    return sameSite !== "strict";
  return sameSite === "none";
}
function recordToStoredCookie(record, index) {
  const invalid = (field) => new CookieParseError("INVALID_RECORD", "CookieJar.hydrate: record " + index + ' has an invalid "' + field + '" field');
  if (record === null || typeof record !== "object" || Array.isArray(record)) {
    throw new CookieParseError("INVALID_RECORD", "CookieJar.hydrate: record " + index + " is not an object");
  }
  const r = record;
  const name = r.name;
  if (typeof name !== "string" || !isValidCookieName(name))
    throw invalid("name");
  const value = r.value;
  if (typeof value !== "string" || !isValidCookieValue(value))
    throw invalid("value");
  const rawDomain = r.domain;
  if (typeof rawDomain !== "string" || rawDomain === "")
    throw invalid("domain");
  let domain = rawDomain;
  if (domain.charCodeAt(0) === 46)
    domain = domain.slice(1);
  domain = domain.toLowerCase();
  if (domain === "")
    throw invalid("domain");
  const hostOnly = r.hostOnly;
  if (typeof hostOnly !== "boolean")
    throw invalid("hostOnly");
  const path = r.path;
  if (typeof path !== "string" || path.charCodeAt(0) !== 47)
    throw invalid("path");
  const creationTime = r.creationTime;
  if (typeof creationTime !== "number" || !Number.isFinite(creationTime))
    throw invalid("creationTime");
  const sequence = r.sequence;
  if (typeof sequence !== "number" || !Number.isInteger(sequence) || sequence < 0)
    throw invalid("sequence");
  const expiry = r.expiry;
  if (expiry !== null && (typeof expiry !== "number" || !Number.isFinite(expiry)))
    throw invalid("expiry");
  const secure = r.secure;
  if (typeof secure !== "boolean")
    throw invalid("secure");
  const httpOnly = r.httpOnly;
  if (typeof httpOnly !== "boolean")
    throw invalid("httpOnly");
  const sameSite = r.sameSite;
  if (sameSite !== "lax" && sameSite !== "strict" && sameSite !== "none")
    throw invalid("sameSite");
  return {
    name,
    value,
    domain,
    hostOnly,
    path,
    creationTime,
    sequence,
    expiry,
    secure,
    httpOnly,
    sameSite
  };
}

// src/net/http.ts
class HttpError extends Error {
  code;
  url;
  constructor(code, message, url = null) {
    super(message);
    this.name = "HttpError";
    this.code = code;
    this.url = url;
  }
}
var DEFAULT_TIMEOUT_MS = 30000;
var DEFAULT_MAX_REDIRECTS = 20;
var DEFAULT_MAX_BODY_BYTES = 20 * 1024 * 1024;
var DEFAULT_USER_AGENT = "Mozilla/5.0 (X11; Linux x86_64) BirrBrowser/0.1.0 BirrEngine";
function effectiveOriginPort(scheme, port) {
  if (port !== null)
    return port;
  return isSpecialScheme(scheme) ? defaultPortFor(scheme) : null;
}
function sameOrigin(a, b) {
  if (a.scheme !== b.scheme)
    return false;
  if (a.host !== b.host)
    return false;
  return effectiveOriginPort(a.scheme, a.port) === effectiveOriginPort(b.scheme, b.port);
}
async function fetchSingleHop(request, opts) {
  const controller = newAbortController();
  const external = opts.signal;
  const onExternalAbort = () => controller.abort();
  if (external) {
    if (external.aborted)
      controller.abort();
    else
      external.addEventListener("abort", onExternalAbort, { once: true });
  }
  const timer = setTimeout(() => controller.abort(), opts.timeoutMs);
  let response;
  try {
    response = await fetch(request.url, {
      method: request.method,
      headers: request.headers,
      body: request.method === "POST" ? request.body : undefined,
      redirect: "manual",
      signal: controller.signal
    });
  } catch (err) {
    clearTimeout(timer);
    if (external)
      external.removeEventListener("abort", onExternalAbort);
    const e = err;
    if (e.name === "AbortError") {
      if (external && external.aborted)
        throw new HttpError("ABORTED", "fetch aborted by caller signal", request.url);
      throw new HttpError("TIMEOUT", `no response within ${opts.timeoutMs}ms`, request.url);
    }
    throw new HttpError("NETWORK", `network error: ${e.message}`, request.url);
  }
  const headers = {};
  response.headers.forEach((value, key) => {
    headers[key.toLowerCase()] = value;
  });
  const setCookies = (() => {
    const h = response.headers;
    if (typeof h.getSetCookie === "function")
      return h.getSetCookie();
    const raw = response.headers.get("set-cookie");
    return raw === null ? [] : [raw];
  })();
  let decoded;
  try {
    const wireBody = await readBodyWithLimit(response, request.method, opts.maxBodyBytes, request.url, external);
    decoded = decodeHopBody(wireBody, headers, request.method, opts.decodeWire, opts.maxBodyBytes, request.url);
  } finally {
    clearTimeout(timer);
    if (external)
      external.removeEventListener("abort", onExternalAbort);
  }
  return {
    status: response.status,
    statusText: response.statusText ?? "",
    headers,
    setCookies,
    body: decoded.body,
    contentEncoding: decoded.contentEncoding,
    decompressed: decoded.decompressed,
    responseUrl: response.url !== "" ? response.url : request.url
  };
}
async function readBodyWithLimit(response, method, maxBodyBytes, url, external) {
  if (method === "HEAD")
    return new Uint8Array(0);
  const contentLengthHeader = response.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const declared = Number(contentLengthHeader);
    if (Number.isInteger(declared) && declared > maxBodyBytes) {
      await response.body?.cancel().catch(() => {});
      throw new HttpError("BODY_TOO_LARGE", `content-length ${declared} exceeds limit ${maxBodyBytes}`, url);
    }
  }
  if (!response.body)
    return new Uint8Array(0);
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  for (;; ) {
    let read;
    try {
      read = await reader.read();
    } catch (err) {
      const e = err;
      if (e.name === "AbortError") {
        if (external && external.aborted)
          throw new HttpError("ABORTED", "body read aborted by caller signal", url);
        throw new HttpError("TIMEOUT", "body read aborted (per-hop timeout)", url);
      }
      throw new HttpError("NETWORK", `body read failed: ${e.message}`, url);
    }
    if (read.done)
      break;
    const chunk = read.value;
    total += chunk.length;
    if (total > maxBodyBytes) {
      await reader.cancel().catch(() => {});
      throw new HttpError("BODY_TOO_LARGE", `body exceeds limit ${maxBodyBytes} bytes`, url);
    }
    chunks.push(chunk);
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}
var RUNTIME_AUTO_DECODED = new Set(["gzip", "deflate", "br", "zstd"]);
function hasHeaderKey(headers, name) {
  const lower = name.toLowerCase();
  return Object.keys(headers).some((k) => k.toLowerCase() === lower);
}
function hopBodyIsWireBytes(body, codecs, contentLengthHeader) {
  if (codecs.length !== 1)
    return true;
  const codec = codecs[0];
  if (codec === "gzip") {
    return body.length >= 2 && body[0] === 31 && body[1] === 139;
  }
  if (!RUNTIME_AUTO_DECODED.has(codec))
    return true;
  const declared = contentLengthHeader !== undefined ? Number(contentLengthHeader) : Number.NaN;
  if (Number.isInteger(declared) && declared >= 0) {
    return body.length === declared;
  }
  return false;
}
function decodeHopBody(body, headers, method, decodeWire, maxBodyBytes, url) {
  const rawHeader = headers["content-encoding"];
  const header = rawHeader !== undefined && rawHeader.trim() !== "" ? rawHeader.trim().toLowerCase() : null;
  if (header === null || method === "HEAD" || body.length === 0) {
    return { body, contentEncoding: header, decompressed: false };
  }
  const codecs = parseContentEncodings(header);
  if (codecs.length === 0) {
    return { body, contentEncoding: header, decompressed: false };
  }
  if (!hopBodyIsWireBytes(body, codecs, headers["content-length"])) {
    return { body, contentEncoding: header, decompressed: true };
  }
  if (!decodeWire) {
    return { body, contentEncoding: header, decompressed: false };
  }
  try {
    const outcome = decompressContentEncoding(body, header, maxBodyBytes);
    return { body: outcome.body, contentEncoding: header, decompressed: outcome.codecsApplied.length > 0 };
  } catch (err) {
    if (err instanceof DecompressError) {
      if (err.code === "TOO_LARGE") {
        throw new HttpError("BODY_TOO_LARGE", `decompressed body exceeds limit ${maxBodyBytes} bytes (${err.message})`, url);
      }
      throw new HttpError("DECODE_FAILED", `content-decoding failed: ${err.message}`, url);
    }
    throw err;
  }
}
async function fetchDocument(url, opts = {}) {
  const method = opts.method ?? "GET";
  if (method !== "GET" && method !== "HEAD" && method !== "POST") {
    throw new HttpError("INVALID_METHOD", `method ${JSON.stringify(method)} not allowed (GET/HEAD/POST only)`);
  }
  const timeoutMs = opts.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxRedirects = opts.maxRedirects ?? DEFAULT_MAX_REDIRECTS;
  const maxBodyBytes = opts.maxBodyBytes ?? DEFAULT_MAX_BODY_BYTES;
  let parsed;
  try {
    parsed = parseUrl(url);
  } catch (err) {
    if (err instanceof UrlParseError) {
      throw new HttpError("INVALID_URL", `invalid URL: ${err.message}`);
    }
    throw err;
  }
  if (parsed === null) {
    throw new HttpError("INVALID_URL", `invalid URL: ${JSON.stringify(url)}`);
  }
  if (parsed.scheme !== "http" && parsed.scheme !== "https") {
    throw new HttpError("UNSUPPORTED_SCHEME", `scheme "${parsed.scheme}" is not fetchable at this layer (honest UNIMPLEMENTED: only http/https; ftp and others deferred)`);
  }
  let currentUrl = serializeUrl(parsed);
  let currentMethod = method;
  let requestBody = opts.body;
  let headers = { ...opts.headers ?? {} };
  if (opts.disableCompression === true) {
    headers["accept-encoding"] = "identity";
  } else if (!hasHeaderKey(headers, "accept-encoding")) {
    headers["accept-encoding"] = advertisedAcceptEncoding();
  }
  if (!hasHeaderKey(headers, "user-agent")) {
    headers["user-agent"] = opts.userAgent ?? DEFAULT_USER_AGENT;
  }
  const decodeWire = opts.disableCompression !== true;
  let redirectCount = 0;
  for (;; ) {
    if (opts.cookieJar !== undefined && !hasHeaderKey(headers, "cookie")) {
      const hopUrlForCookies = parseUrl(currentUrl);
      if (hopUrlForCookies !== null) {
        const cookieHeader = opts.cookieJar.getCookieHeader(hopUrlForCookies, {
          secure: hopUrlForCookies.scheme === "https",
          sameSite: opts.cookieContext ?? "cross-site-safe"
        });
        if (cookieHeader !== "")
          headers["cookie"] = cookieHeader;
      }
    }
    const hop = await fetchSingleHop({ url: currentUrl, method: currentMethod, headers, body: requestBody }, { timeoutMs, maxBodyBytes, decodeWire, signal: opts.signal });
    if (opts.cookieJar !== undefined) {
      const hopUrlForCookies = parseUrl(currentUrl);
      if (hopUrlForCookies !== null) {
        const now = opts.cookieNowMs ?? Date.now();
        for (const raw of hop.setCookies) {
          const cookie = parseSetCookie(raw, hopUrlForCookies, now);
          if (cookie !== null)
            opts.cookieJar.setCookie(cookie);
        }
      }
    }
    const isRedirectStatus = hop.status === 301 || hop.status === 302 || hop.status === 303 || hop.status === 307 || hop.status === 308;
    if (!isRedirectStatus || opts.maxRedirects === 0) {
      return {
        status: hop.status,
        statusText: hop.statusText,
        headers: hop.headers,
        body: hop.body,
        finalUrl: currentUrl,
        redirected: redirectCount > 0,
        redirectCount,
        contentEncoding: hop.contentEncoding,
        decompressed: hop.decompressed
      };
    }
    const locationHeader = hop.headers["location"];
    if (locationHeader === undefined) {
      return {
        status: hop.status,
        statusText: hop.statusText,
        headers: hop.headers,
        body: hop.body,
        finalUrl: currentUrl,
        redirected: redirectCount > 0,
        redirectCount,
        contentEncoding: hop.contentEncoding,
        decompressed: hop.decompressed
      };
    }
    let nextParsed;
    try {
      nextParsed = parseUrl(locationHeader, currentUrl);
    } catch (err) {
      if (err instanceof UrlParseError) {
        nextParsed = null;
      } else {
        throw err;
      }
    }
    if (nextParsed === null) {
      return {
        status: hop.status,
        statusText: hop.statusText,
        headers: hop.headers,
        body: hop.body,
        finalUrl: currentUrl,
        redirected: redirectCount > 0,
        redirectCount,
        contentEncoding: hop.contentEncoding,
        decompressed: hop.decompressed
      };
    }
    redirectCount += 1;
    if (redirectCount > maxRedirects) {
      throw new HttpError("TOO_MANY_REDIRECTS", `more than ${maxRedirects} redirects`, currentUrl);
    }
    let nextMethod = currentMethod;
    let nextBody = requestBody;
    if (hop.status === 303) {
      if (currentMethod !== "HEAD") {
        nextMethod = "GET";
        nextBody = undefined;
      }
    } else if (hop.status === 301 || hop.status === 302) {
      if (currentMethod === "POST") {
        nextMethod = "GET";
        nextBody = undefined;
      }
    }
    const prevParsed = parsed;
    if (!sameOrigin(prevParsed, nextParsed)) {
      const stripped = [];
      if (headers["authorization"] !== undefined) {
        delete headers["authorization"];
        stripped.push("authorization");
      }
      if (headers["cookie"] !== undefined) {
        delete headers["cookie"];
        stripped.push("cookie");
      }
    }
    parsed = nextParsed;
    currentUrl = serializeUrl(parsed);
    currentMethod = nextMethod;
    requestBody = currentMethod === "POST" ? nextBody : undefined;
    headers = { ...headers };
  }
}
function isHttpWhitespaceByte(b) {
  return b === 9 || b === 10 || b === 13 || b === 32;
}
function isHttpTokenCodePoint(cp) {
  return cp >= 48 && cp <= 57 || cp >= 65 && cp <= 90 || cp >= 97 && cp <= 122 || cp === 33 || cp === 35 || cp === 36 || cp === 37 || cp === 38 || cp === 39 || cp === 42 || cp === 43 || cp === 45 || cp === 46 || cp === 94 || cp === 95 || cp === 96 || cp === 124 || cp === 126;
}
function isHttpQuotedStringTokenCodePoint(cp) {
  return cp === 9 || cp >= 32 && cp <= 126 || cp >= 128 && cp <= 255;
}
function stripTrailingHttpWhitespace(s) {
  let end = s.length;
  while (end > 0 && isHttpWhitespaceByte(s.charCodeAt(end - 1)))
    end -= 1;
  return s.slice(0, end);
}
function allHttpToken(s) {
  for (const ch of s) {
    if (!isHttpTokenCodePoint(ch.codePointAt(0)))
      return false;
  }
  return true;
}
function allQuotedStringToken(s) {
  for (const ch of s) {
    if (!isHttpQuotedStringTokenCodePoint(ch.codePointAt(0)))
      return false;
  }
  return true;
}
function collectHttpQuotedString(input, position) {
  let i = position;
  if (input[i] !== '"')
    return null;
  i += 1;
  let value = "";
  for (;; ) {
    while (i < input.length && input[i] !== '"' && input[i] !== "\\") {
      value += input[i];
      i += 1;
    }
    if (i >= input.length)
      return null;
    if (input[i] === '"') {
      i += 1;
      return { value, end: i };
    }
    i += 1;
    if (i >= input.length)
      return null;
    value += input[i];
    i += 1;
  }
}
function parseMimeType(input) {
  let s = input;
  let start = 0;
  let end = s.length;
  while (start < end && isHttpWhitespaceByte(s.charCodeAt(start)))
    start += 1;
  while (end > start && isHttpWhitespaceByte(s.charCodeAt(end - 1)))
    end -= 1;
  s = s.slice(start, end);
  let i = 0;
  while (i < s.length && s[i] !== "/")
    i += 1;
  const type = s.slice(0, i);
  if (type === "" || !allHttpToken(type))
    return null;
  if (i >= s.length)
    return null;
  i += 1;
  let j = i;
  while (j < s.length && s[j] !== ";")
    j += 1;
  const subtype = stripTrailingHttpWhitespace(s.slice(i, j));
  if (subtype === "" || !allHttpToken(subtype))
    return null;
  const parameters = [];
  let p = j;
  while (p < s.length) {
    p += 1;
    while (p < s.length && isHttpWhitespaceByte(s.charCodeAt(p)))
      p += 1;
    let k = p;
    while (k < s.length && s[k] !== ";" && s[k] !== "=")
      k += 1;
    const parameterName = s.slice(p, k).toLowerCase();
    p = k;
    if (p < s.length) {
      if (s[p] === ";")
        continue;
      p += 1;
    } else {
      break;
    }
    let parameterValue = null;
    if (p < s.length && s[p] === '"') {
      const quoted = collectHttpQuotedString(s, p);
      if (quoted === null) {
        parameterValue = null;
        p = s.length;
      } else {
        parameterValue = quoted.value;
        p = quoted.end;
      }
      while (p < s.length && s[p] !== ";")
        p += 1;
    } else {
      const v = p;
      while (p < s.length && s[p] !== ";")
        p += 1;
      parameterValue = stripTrailingHttpWhitespace(s.slice(v, p));
      if (parameterValue === "")
        continue;
    }
    if (parameterName !== "" && allHttpToken(parameterName) && parameterValue !== null && allQuotedStringToken(parameterValue) && !parameters.some(([n]) => n === parameterName)) {
      parameters.push([parameterName, parameterValue]);
    }
  }
  const parametersSerialized = parameters.map(([k, v]) => {
    const needsQuotes = v.length === 0 || /[^!#$%&'*+\-.^_`|~0-9A-Za-z]/.test(v);
    const value = needsQuotes ? '"' + v.replace(/\\/g, "\\\\").replace(/"/g, "\\\"") + '"' : v;
    return `;${k}=${value}`;
  }).join("");
  return { type: type.toLowerCase(), subtype: subtype.toLowerCase(), parametersSerialized };
}
function essenceOf(m) {
  return `${m.type}/${m.subtype}`;
}
var WHITESPACE_BYTES = new Set([9, 10, 12, 13, 32]);
function matchesPattern(input, row) {
  let s = 0;
  if (row.ignoreWhitespace) {
    while (s < input.length && WHITESPACE_BYTES.has(input[s]))
      s += 1;
  }
  const patLen = row.pattern.length;
  if (input.length - s < patLen)
    return false;
  for (let p = 0;p < patLen; p++) {
    const data = input[s + p];
    if (row.tagTerminator && p === patLen - 1) {
      if (data !== 32 && data !== 62)
        return false;
      continue;
    }
    if ((data & row.mask[p]) !== row.pattern[p])
      return false;
  }
  return true;
}
function htmlPattern(text, tagTerminator) {
  const pattern = [];
  const mask = [];
  for (const ch of text) {
    const cp = ch.charCodeAt(0);
    pattern.push(cp);
    mask.push(cp >= 65 && cp <= 90 ? 223 : 255);
  }
  pattern.push(32);
  mask.push(255);
  return { pattern, mask, ignoreWhitespace: true, tagTerminator, type: "text/html" };
}
var SCRIPTABLE_PATTERNS = [
  htmlPattern("<!DOCTYPE HTML", true),
  htmlPattern("<HTML", true),
  htmlPattern("<HEAD", true),
  htmlPattern("<SCRIPT", true),
  htmlPattern("<IFRAME", true),
  htmlPattern("<H1", true),
  htmlPattern("<DIV", true),
  htmlPattern("<FONT", true),
  htmlPattern("<TABLE", true),
  htmlPattern("<A", true),
  htmlPattern("<STYLE", true),
  htmlPattern("<TITLE", true),
  htmlPattern("<B", true),
  htmlPattern("<BODY", true),
  htmlPattern("<BR", true),
  htmlPattern("<P", true),
  {
    pattern: [60, 33, 45, 45, 32],
    mask: [255, 255, 255, 255, 255],
    ignoreWhitespace: true,
    tagTerminator: true,
    type: "text/html"
  },
  {
    pattern: [60, 63, 120, 109, 108],
    mask: [255, 255, 255, 255, 255],
    ignoreWhitespace: true,
    tagTerminator: false,
    type: "text/xml"
  },
  {
    pattern: [37, 80, 68, 70, 45],
    mask: [255, 255, 255, 255, 255],
    ignoreWhitespace: false,
    tagTerminator: false,
    type: "application/pdf"
  }
];
var UNKNOWN_SECOND_TABLE = [
  {
    pattern: [37, 33, 80, 83, 45, 65, 100, 111, 98, 101, 45],
    mask: Array(11).fill(255),
    ignoreWhitespace: false,
    tagTerminator: false,
    type: "application/postscript"
  },
  {
    pattern: [254, 255, 0, 0],
    mask: [255, 255, 0, 0],
    ignoreWhitespace: false,
    tagTerminator: false,
    type: "text/plain"
  },
  {
    pattern: [255, 254, 0, 0],
    mask: [255, 255, 0, 0],
    ignoreWhitespace: false,
    tagTerminator: false,
    type: "text/plain"
  },
  {
    pattern: [239, 187, 191, 0],
    mask: [255, 255, 255, 0],
    ignoreWhitespace: false,
    tagTerminator: false,
    type: "text/plain"
  }
];
var IMAGE_PATTERNS = [
  { pattern: [0, 0, 1, 0], mask: [255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "image/x-icon" },
  { pattern: [0, 0, 2, 0], mask: [255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "image/x-icon" },
  { pattern: [66, 77], mask: [255, 255], ignoreWhitespace: false, tagTerminator: false, type: "image/bmp" },
  { pattern: [71, 73, 70, 56, 55, 97], mask: [255, 255, 255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "image/gif" },
  { pattern: [71, 73, 70, 56, 57, 97], mask: [255, 255, 255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "image/gif" },
  { pattern: [82, 73, 70, 70, 0, 0, 0, 0, 87, 69, 66, 80, 86, 80], mask: [255, 255, 255, 255, 0, 0, 0, 0, 255, 255, 255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "image/webp" },
  { pattern: [137, 80, 78, 71, 13, 10, 26, 10], mask: [255, 255, 255, 255, 255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "image/png" },
  { pattern: [255, 216, 255], mask: [255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "image/jpeg" }
];
var AV_PATTERNS = [
  { pattern: [70, 79, 82, 77, 0, 0, 0, 0, 65, 73, 70, 70], mask: [255, 255, 255, 255, 0, 0, 0, 0, 255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "audio/aiff" },
  { pattern: [73, 68, 51], mask: [255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "audio/mpeg" },
  { pattern: [79, 103, 103, 83, 0], mask: [255, 255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "application/ogg" },
  { pattern: [77, 84, 104, 100, 0, 0, 0, 6], mask: [255, 255, 255, 255, 255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "audio/midi" },
  { pattern: [82, 73, 70, 70, 0, 0, 0, 0, 65, 86, 73, 32], mask: [255, 255, 255, 255, 0, 0, 0, 0, 255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "video/avi" },
  { pattern: [82, 73, 70, 70, 0, 0, 0, 0, 87, 65, 86, 69], mask: [255, 255, 255, 255, 0, 0, 0, 0, 255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "audio/wave" }
];
var ARCHIVE_PATTERNS = [
  { pattern: [31, 139, 8], mask: [255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "application/x-gzip" },
  { pattern: [80, 75, 3, 4], mask: [255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "application/zip" },
  { pattern: [82, 97, 114, 33, 26, 7, 0], mask: [255, 255, 255, 255, 255, 255, 255], ignoreWhitespace: false, tagTerminator: false, type: "application/x-rar-compressed" }
];
function firstMatch(input, patterns) {
  for (const row of patterns) {
    if (matchesPattern(input, row))
      return row.type;
  }
  return null;
}
var MP4_BRANDS = [
  [97, 118, 99, 49],
  [100, 97, 115, 104],
  [105, 115, 111, 50],
  [105, 115, 111, 109],
  [109, 52, 118, 32],
  [109, 112, 52, 49],
  [109, 112, 52, 50],
  [109, 112, 55, 49],
  [109, 115, 100, 104],
  [109, 115, 105, 120],
  [110, 100, 115, 99],
  [110, 100, 115, 109],
  [110, 100, 115, 112],
  [110, 100, 115, 115],
  [110, 100, 120, 99],
  [110, 100, 120, 109],
  [110, 100, 120, 112],
  [110, 100, 120, 115]
];
function isMp4BrandAt(input, i) {
  if (i + 3 >= input.length)
    return false;
  for (const brand of MP4_BRANDS) {
    if (input[i] === brand[0] && input[i + 1] === brand[1] && input[i + 2] === brand[2] && input[i + 3] === brand[3]) {
      return true;
    }
  }
  return false;
}
function matchesMp4(input) {
  if (input.length < 12)
    return false;
  const boxSize = input[0] * 16777216 + input[1] * 65536 + input[2] * 256 + input[3];
  if (input.length < boxSize || boxSize % 4 !== 0)
    return false;
  if (!(input[4] === 102 && input[5] === 116 && input[6] === 121 && input[7] === 112))
    return false;
  if (isMp4BrandAt(input, 8))
    return true;
  let bytesRead = 16;
  while (bytesRead < boxSize) {
    if (bytesRead + 3 >= input.length)
      return false;
    if (isMp4BrandAt(input, bytesRead))
      return true;
    bytesRead += 4;
  }
  return false;
}
function matchesWebm(input) {
  const len = input.length;
  if (len < 4)
    return false;
  if (!(input[0] === 26 && input[1] === 69 && input[2] === 223 && input[3] === 163))
    return false;
  const parseVint = (index) => {
    if (index >= len)
      return null;
    let mask = 128;
    let numberSize = 1;
    while (numberSize < 8) {
      if ((input[index] & mask) !== 0)
        break;
      mask >>= 1;
      numberSize += 1;
    }
    if (index + numberSize > len)
      return null;
    let parsed = input[index] & ~mask;
    for (let k = 1;k < numberSize; k++) {
      parsed = parsed * 256 + input[index + k];
    }
    return { size: numberSize, value: parsed };
  };
  let iter = 4;
  while (iter < len && iter < 38) {
    if (input[iter] !== 66) {
      iter += 1;
      continue;
    }
    if (iter + 1 >= len || input[iter + 1] !== 130) {
      iter += 1;
      continue;
    }
    iter += 2;
    const vint = parseVint(iter);
    if (vint === null)
      break;
    iter += vint.size;
    if (iter + 4 <= len && input[iter] === 119 && input[iter + 1] === 101 && input[iter + 2] === 98 && input[iter + 3] === 109) {
      return true;
    }
    iter += 1;
  }
  return false;
}
function isBinaryDataByte(b) {
  return b >= 0 && b <= 8 || b === 11 || b >= 14 && b <= 26 || b >= 28 && b <= 31;
}
function textOrBinary(header) {
  if (header.length >= 2 && header[0] === 254 && header[1] === 255)
    return "text/plain";
  if (header.length >= 2 && header[0] === 255 && header[1] === 254)
    return "text/plain";
  if (header.length >= 3 && header[0] === 239 && header[1] === 187 && header[2] === 191)
    return "text/plain";
  for (const b of header) {
    if (isBinaryDataByte(b))
      return "application/octet-stream";
  }
  return "text/plain";
}
function maybeJson(header, fallback) {
  if (header.length === 0 || header.length > 4096)
    return fallback;
  let start = 0;
  if (header[0] === 239 && header[1] === 187 && header[2] === 191)
    start = 3;
  while (start < header.length && WHITESPACE_BYTES.has(header[start]))
    start += 1;
  if (start >= header.length)
    return fallback;
  const first = header[start];
  if (first !== 123 && first !== 91)
    return fallback;
  let text;
  try {
    text = utf8Decode(header.subarray(start));
  } catch {
    return fallback;
  }
  try {
    const parsed = JSON.parse(text);
    if (typeof parsed === "object" && parsed !== null)
      return "application/json";
  } catch {}
  return fallback;
}
function lastHeaderValue(headers, name) {
  const key = Object.keys(headers).find((k) => k.toLowerCase() === name);
  if (key === undefined)
    return;
  const value = headers[key];
  if (Array.isArray(value))
    return value.length > 0 ? value[value.length - 1] : undefined;
  return value;
}
var SUPPORTED_IMAGE_TYPES = new Set(IMAGE_PATTERNS.map((p) => p.type));
var SUPPORTED_AV_TYPES = new Set([
  ...AV_PATTERNS.map((p) => p.type),
  "video/mp4",
  "video/webm",
  "audio/mpeg"
]);
var APACHE_BUG_VALUES = new Set([
  "text/plain",
  "text/plain; charset=ISO-8859-1",
  "text/plain; charset=iso-8859-1",
  "text/plain; charset=UTF-8"
]);
function isXmlMimeType(m) {
  return essenceOf(m) === "text/xml" || essenceOf(m) === "application/xml" || m.subtype.endsWith("+xml");
}
function isHtmlMimeType(m) {
  return essenceOf(m) === "text/html";
}
var RESOURCE_HEADER_MAX_BYTES = 1445;
function sniffMime(headers, firstBytes) {
  const header = firstBytes.length > RESOURCE_HEADER_MAX_BYTES ? firstBytes.subarray(0, RESOURCE_HEADER_MAX_BYTES) : firstBytes;
  const contentTypeRaw = lastHeaderValue(headers, "content-type");
  const supplied = contentTypeRaw !== undefined ? parseMimeType(contentTypeRaw) : null;
  const noSniff = (lastHeaderValue(headers, "x-content-type-options") ?? "").trim().toLowerCase() === "nosniff";
  const checkForApacheBug = supplied !== null && contentTypeRaw !== undefined && APACHE_BUG_VALUES.has(contentTypeRaw.trim());
  if (supplied !== null && (isXmlMimeType(supplied) || isHtmlMimeType(supplied))) {
    return serializeSupplied(supplied);
  }
  if (supplied === null) {
    const result = identifyUnknown(header, !noSniff);
    return maybeJson(header, result);
  }
  const essence = essenceOf(supplied);
  if (essence === "unknown/unknown" || essence === "application/unknown" || essence === "*/*") {
    const result = identifyUnknown(header, !noSniff);
    return maybeJson(header, result);
  }
  if (noSniff)
    return serializeSupplied(supplied);
  if (checkForApacheBug)
    return textOrBinary(header);
  if (SUPPORTED_IMAGE_TYPES.has(essence)) {
    const matched = firstMatch(header, IMAGE_PATTERNS);
    if (matched !== null)
      return matched;
    return serializeSupplied(supplied);
  }
  if (SUPPORTED_AV_TYPES.has(essence)) {
    const matched = firstMatch(header, AV_PATTERNS) ?? (matchesMp4(header) ? "video/mp4" : null) ?? (matchesWebm(header) ? "video/webm" : null);
    if (matched !== null)
      return matched;
    return serializeSupplied(supplied);
  }
  return serializeSupplied(supplied);
}
function serializeSupplied(m) {
  return essenceOf(m) + m.parametersSerialized;
}
function identifyUnknown(header, sniffScriptable) {
  if (sniffScriptable) {
    const matched = firstMatch(header, SCRIPTABLE_PATTERNS);
    if (matched !== null)
      return matched;
  }
  const second = firstMatch(header, UNKNOWN_SECOND_TABLE);
  if (second !== null)
    return second;
  const image = firstMatch(header, IMAGE_PATTERNS);
  if (image !== null)
    return image;
  const av = firstMatch(header, AV_PATTERNS) ?? (matchesMp4(header) ? "video/mp4" : null) ?? (matchesWebm(header) ? "video/webm" : null);
  if (av !== null)
    return av;
  const archive = firstMatch(header, ARCHIVE_PATTERNS);
  if (archive !== null)
    return archive;
  for (const b of header) {
    if (isBinaryDataByte(b))
      return "application/octet-stream";
  }
  return "text/plain";
}
// src/net/cache.ts
var DEFAULT_MAX_ENTRIES = 256;
var DEFAULT_MAX_BYTES = 64 * 1024 * 1024;
function parseCacheControl(value) {
  const out = {
    noStore: false,
    noCache: false,
    mustRevalidate: false,
    maxAgeSeconds: null
  };
  for (const rawDirective of value.split(",")) {
    const directive = rawDirective.trim();
    if (directive === "")
      continue;
    const eq = directive.indexOf("=");
    const name = (eq === -1 ? directive : directive.slice(0, eq)).trim().toLowerCase();
    const rawValue = eq === -1 ? null : directive.slice(eq + 1).trim();
    const unquoted = rawValue !== null && rawValue.length >= 2 && rawValue.startsWith('"') && rawValue.endsWith('"') ? rawValue.slice(1, -1) : rawValue;
    switch (name) {
      case "no-store":
        out.noStore = true;
        break;
      case "no-cache":
        out.noCache = true;
        break;
      case "must-revalidate":
        out.mustRevalidate = true;
        break;
      case "max-age": {
        if (unquoted === null)
          break;
        if (!/^[0-9]+$/.test(unquoted))
          break;
        out.maxAgeSeconds = parseInt(unquoted, 10);
        break;
      }
      default:
        break;
    }
  }
  return out;
}

class DocumentCache {
  maxEntries;
  maxBytes;
  clock;
  map = new Map;
  cachedBytes = 0;
  hits = 0;
  misses = 0;
  evictions = 0;
  expirations = 0;
  constructor(options = {}) {
    this.maxEntries = options.maxEntries ?? DEFAULT_MAX_ENTRIES;
    this.maxBytes = options.maxBytes ?? DEFAULT_MAX_BYTES;
    this.clock = options.clock ?? Date.now;
    if (!Number.isInteger(this.maxEntries) || this.maxEntries < 1) {
      throw new Error("DocumentCache: maxEntries must be a positive integer");
    }
    if (!Number.isInteger(this.maxBytes) || this.maxBytes < 1) {
      throw new Error("DocumentCache: maxBytes must be a positive integer");
    }
  }
  put(key, value, options = {}) {
    const cc = parseCacheControl(options.cacheControl ?? "");
    if (cc.noStore)
      return false;
    let freshnessMs;
    if (cc.noCache) {
      freshnessMs = 0;
    } else if (options.maxAgeSeconds !== undefined) {
      freshnessMs = Math.max(0, options.maxAgeSeconds) * 1000;
    } else if (cc.maxAgeSeconds !== null) {
      freshnessMs = Math.max(0, cc.maxAgeSeconds) * 1000;
    } else {
      freshnessMs = 0;
    }
    const bodyBytes = value.body.byteLength;
    if (bodyBytes > this.maxBytes) {
      this.evictions += 1;
      return false;
    }
    const existing = this.map.get(key);
    if (existing !== undefined) {
      this.cachedBytes -= existing.body.byteLength;
      this.map.delete(key);
    }
    const entry = {
      key,
      status: value.status,
      headers: { ...value.headers },
      body: value.body,
      storedAt: this.clock(),
      freshnessLifetimeMs: freshnessMs,
      mustRevalidate: cc.mustRevalidate
    };
    this.map.set(key, entry);
    this.cachedBytes += bodyBytes;
    while (this.map.size > this.maxEntries || this.cachedBytes > this.maxBytes) {
      const oldestKey = this.map.keys().next().value;
      if (oldestKey === undefined)
        break;
      const evicted = this.map.get(oldestKey);
      this.map.delete(oldestKey);
      if (evicted !== undefined)
        this.cachedBytes -= evicted.body.byteLength;
      this.evictions += 1;
    }
    return true;
  }
  get(key) {
    const entry = this.map.get(key);
    if (entry === undefined) {
      this.misses += 1;
      return null;
    }
    if (!this.isFresh(entry)) {
      this.map.delete(key);
      this.cachedBytes -= entry.body.byteLength;
      this.expirations += 1;
      this.misses += 1;
      return null;
    }
    this.hits += 1;
    this.map.delete(key);
    this.map.set(key, entry);
    return entry;
  }
  has(key) {
    const entry = this.map.get(key);
    return entry !== undefined && this.isFresh(entry);
  }
  peek(key) {
    return this.map.get(key) ?? null;
  }
  clear() {
    this.map.clear();
    this.cachedBytes = 0;
    this.hits = 0;
    this.misses = 0;
    this.evictions = 0;
    this.expirations = 0;
  }
  stats() {
    return {
      entries: this.map.size,
      bytes: this.cachedBytes,
      hits: this.hits,
      misses: this.misses,
      evictions: this.evictions,
      expirations: this.expirations
    };
  }
  isFresh(entry) {
    if (entry.freshnessLifetimeMs <= 0)
      return false;
    return this.clock() - entry.storedAt < entry.freshnessLifetimeMs;
  }
}

// src/native.ts
var ENGINE_NAME = "BirrBrowserEngine";
var ENGINE_VERSION = "0.1.0";

return module.exports; })();
if (typeof globalThis !== 'undefined') { globalThis.BirrEngine = BirrEngine; }
