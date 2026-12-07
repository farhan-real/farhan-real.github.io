// Pre-bundled mosaic tile definitions (mirrors svg/tile-01.svg .. tile-62.svg to avoid 62 network fetches on load)
export const BG_TILES = [
  {
    "family": "square",
    "svg": "<rect class=\"tile-stroke\" x=\"14\" y=\"14\" width=\"36\" height=\"36\" rx=\"10\" stroke-width=\"1.4\"/><path class=\"tile-accent\" d=\"M4 28 A24 24 0 0 0 28 4\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "pill",
    "svg": "<rect class=\"tile-stroke\" x=\"12\" y=\"21\" width=\"40\" height=\"22\" rx=\"11\" stroke-width=\"1.4\"/><line class=\"tile-accent\" x1=\"32\" y1=\"10\" x2=\"32\" y2=\"54\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "triangle",
    "svg": "<polygon class=\"tile-stroke\" points=\"32,12 52,48 12,48\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle class=\"tile-accent\" cx=\"32\" cy=\"36\" r=\"6\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "diamond",
    "svg": "<rect class=\"tile-stroke\" x=\"21\" y=\"21\" width=\"22\" height=\"22\" rx=\"4\" transform=\"rotate(45 32 32)\" stroke-width=\"1.4\"/><path class=\"tile-accent\" d=\"M8 30 A22 22 0 0 0 30 8\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "line",
    "svg": "<line class=\"tile-stroke\" x1=\"12\" y1=\"52\" x2=\"52\" y2=\"12\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle class=\"tile-accent\" cx=\"41\" cy=\"41\" r=\"10\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "square",
    "svg": "<line class=\"tile-accent\" x1=\"10\" y1=\"32\" x2=\"54\" y2=\"32\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><rect class=\"tile-stroke\" x=\"21\" y=\"21\" width=\"22\" height=\"22\" rx=\"6\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "arc",
    "svg": "<path class=\"tile-stroke\" d=\"M14 42 A18 18 0 0 1 50 42\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><line class=\"tile-accent\" x1=\"10\" y1=\"42\" x2=\"54\" y2=\"42\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "pill",
    "svg": "<rect class=\"tile-stroke\" x=\"14\" y=\"24\" width=\"36\" height=\"16\" rx=\"8\" stroke-width=\"1.4\"/><line class=\"tile-accent\" x1=\"14\" y1=\"50\" x2=\"50\" y2=\"14\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "diamond",
    "svg": "<rect class=\"tile-stroke\" x=\"18\" y=\"18\" width=\"28\" height=\"28\" rx=\"6\" transform=\"rotate(45 32 32)\" stroke-width=\"1.4\"/><circle class=\"tile-accent\" cx=\"32\" cy=\"32\" r=\"5.5\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "circle",
    "svg": "<path class=\"tile-accent\" d=\"M14 14 V50 H50\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle class=\"tile-stroke\" cx=\"38\" cy=\"26\" r=\"12\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "triangle",
    "svg": "<polygon class=\"tile-stroke\" points=\"32,12 50,42 14,42\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line class=\"tile-accent\" x1=\"16\" y1=\"51\" x2=\"48\" y2=\"51\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "pill",
    "svg": "<rect class=\"tile-stroke\" x=\"14\" y=\"14\" width=\"14\" height=\"36\" rx=\"7\" stroke-width=\"1.4\"/><rect class=\"tile-accent\" x=\"34\" y=\"24\" width=\"16\" height=\"16\" rx=\"4\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "arc",
    "svg": "<path class=\"tile-accent\" d=\"M12 52 A40 40 0 0 1 52 12\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><rect class=\"tile-stroke\" x=\"34\" y=\"34\" width=\"16\" height=\"16\" rx=\"4\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "chevron",
    "svg": "<circle class=\"tile-stroke\" cx=\"32\" cy=\"38\" r=\"12\" stroke-width=\"1.4\"/><polyline class=\"tile-accent\" points=\"18,24 32,12 46,24\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  },
  {
    "family": "overlap-ct",
    "svg": "<circle class=\"tile-stroke\" cx=\"27\" cy=\"27\" r=\"14\" stroke-width=\"1.4\"/><polygon class=\"tile-accent\" points=\"39,20 54,49 24,49\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>"
  },
  {
    "family": "overlap-sc",
    "svg": "<rect class=\"tile-stroke\" x=\"12\" y=\"14\" width=\"28\" height=\"28\" rx=\"7\" stroke-width=\"1.4\"/><circle class=\"tile-accent\" cx=\"38\" cy=\"38\" r=\"13\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "overlap-pt",
    "svg": "<polygon class=\"tile-stroke\" points=\"28,12 46,44 10,44\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect class=\"tile-accent\" x=\"22\" y=\"34\" width=\"32\" height=\"14\" rx=\"7\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "diamond",
    "svg": "<rect class=\"tile-stroke\" x=\"19\" y=\"19\" width=\"26\" height=\"26\" rx=\"5\" transform=\"rotate(45 32 32)\" stroke-width=\"1.4\"/><rect class=\"tile-accent\" x=\"10\" y=\"25\" width=\"44\" height=\"14\" rx=\"7\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "overlap-sp",
    "svg": "<rect class=\"tile-stroke\" x=\"14\" y=\"18\" width=\"28\" height=\"28\" rx=\"6\" stroke-width=\"1.4\"/><rect class=\"tile-accent\" x=\"32\" y=\"12\" width=\"16\" height=\"40\" rx=\"8\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "triangle",
    "svg": "<polygon class=\"tile-stroke\" points=\"32,12 52,50 12,50\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line class=\"tile-accent\" x1=\"10\" y1=\"42\" x2=\"52\" y2=\"18\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "square",
    "svg": "<rect class=\"tile-stroke\" x=\"12\" y=\"12\" width=\"40\" height=\"40\" rx=\"9\" stroke-width=\"1.4\"/><polygon class=\"tile-accent\" points=\"32,21 43,41 21,41\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>"
  },
  {
    "family": "circle",
    "svg": "<circle class=\"tile-stroke\" cx=\"32\" cy=\"29\" r=\"14\" stroke-width=\"1.4\"/><line class=\"tile-accent\" x1=\"12\" y1=\"48\" x2=\"52\" y2=\"48\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "arc",
    "svg": "<path class=\"tile-accent\" d=\"M8 44 A36 36 0 0 1 44 8\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><polygon class=\"tile-stroke\" points=\"38,24 52,50 24,50\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>"
  },
  {
    "family": "overlap-sc",
    "svg": "<polygon class=\"tile-stroke\" points=\"14,14 48,48 14,48\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect class=\"tile-accent\" x=\"30\" y=\"22\" width=\"20\" height=\"20\" rx=\"4\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "square",
    "svg": "<rect class=\"tile-stroke\" x=\"14\" y=\"14\" width=\"36\" height=\"36\" rx=\"8\" stroke-width=\"1.4\"/><circle class=\"tile-accent\" cx=\"32\" cy=\"32\" r=\"7\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "line",
    "svg": "<line class=\"tile-stroke\" x1=\"12\" y1=\"50\" x2=\"36\" y2=\"26\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><rect class=\"tile-accent\" x=\"34\" y=\"14\" width=\"16\" height=\"16\" rx=\"4\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "arc",
    "svg": "<path class=\"tile-stroke\" d=\"M14 38 A18 18 0 0 1 50 38\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><rect class=\"tile-accent\" x=\"16\" y=\"34\" width=\"32\" height=\"14\" rx=\"7\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "circle",
    "svg": "<circle class=\"tile-stroke\" cx=\"32\" cy=\"32\" r=\"17\" stroke-width=\"1.4\"/><line class=\"tile-accent\" x1=\"32\" y1=\"11\" x2=\"32\" y2=\"53\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "circle",
    "svg": "<circle class=\"tile-stroke\" cx=\"32\" cy=\"32\" r=\"18\" stroke-width=\"1.4\"/><rect class=\"tile-accent\" x=\"25\" y=\"25\" width=\"14\" height=\"14\" rx=\"3\" transform=\"rotate(45 32 32)\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "pill",
    "svg": "<path class=\"tile-accent\" d=\"M14 48 V16 H46\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect class=\"tile-stroke\" x=\"24\" y=\"30\" width=\"28\" height=\"14\" rx=\"7\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "diamond",
    "svg": "<rect class=\"tile-stroke\" x=\"20\" y=\"16\" width=\"24\" height=\"24\" rx=\"4\" transform=\"rotate(45 32 28)\" stroke-width=\"1.4\"/><line class=\"tile-accent\" x1=\"14\" y1=\"51\" x2=\"50\" y2=\"51\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "line",
    "svg": "<line class=\"tile-stroke\" x1=\"14\" y1=\"50\" x2=\"38\" y2=\"26\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle class=\"tile-accent\" cx=\"44\" cy=\"20\" r=\"8\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "chevron",
    "svg": "<polyline class=\"tile-stroke\" points=\"16,36 32,18 48,36\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line class=\"tile-accent\" x1=\"18\" y1=\"46\" x2=\"46\" y2=\"46\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "arc",
    "svg": "<path class=\"tile-stroke\" d=\"M12 48 A36 36 0 0 1 48 12\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><rect class=\"tile-accent\" x=\"28\" y=\"34\" width=\"22\" height=\"12\" rx=\"6\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "triangle",
    "svg": "<path class=\"tile-stroke\" d=\"M14 38 V14 H38\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon class=\"tile-accent\" points=\"40,28 52,50 28,50\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>"
  },
  {
    "family": "line",
    "svg": "<polyline class=\"tile-stroke\" points=\"14,48 32,48 32,18 50,18\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle class=\"tile-accent\" cx=\"18\" cy=\"20\" r=\"6\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "triangle",
    "svg": "<line class=\"tile-accent\" x1=\"16\" y1=\"14\" x2=\"48\" y2=\"14\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><polygon class=\"tile-stroke\" points=\"16,22 48,22 32,50\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>"
  },
  {
    "family": "pill",
    "svg": "<rect class=\"tile-stroke\" x=\"24\" y=\"14\" width=\"16\" height=\"36\" rx=\"8\" stroke-width=\"1.4\"/><circle class=\"tile-accent\" cx=\"32\" cy=\"24\" r=\"11\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "circle",
    "svg": "<circle class=\"tile-stroke\" cx=\"32\" cy=\"24\" r=\"12\" stroke-width=\"1.4\"/><path class=\"tile-accent\" d=\"M12 46 Q22 38 32 46 T52 46\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "square",
    "svg": "<rect class=\"tile-stroke\" x=\"16\" y=\"12\" width=\"32\" height=\"30\" rx=\"7\" stroke-width=\"1.4\"/><line class=\"tile-accent\" x1=\"14\" y1=\"51\" x2=\"50\" y2=\"51\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "chevron",
    "svg": "<line class=\"tile-accent\" x1=\"16\" y1=\"14\" x2=\"16\" y2=\"50\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><polyline class=\"tile-stroke\" points=\"28,16 48,32 28,48\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  },
  {
    "family": "triangle",
    "svg": "<polygon class=\"tile-stroke\" points=\"14,18 46,50 14,50\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle class=\"tile-accent\" cx=\"42\" cy=\"22\" r=\"8\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "arc",
    "svg": "<path class=\"tile-stroke\" d=\"M12 30 Q22 14 32 30 T52 30\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><line class=\"tile-accent\" x1=\"14\" y1=\"44\" x2=\"50\" y2=\"44\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "bracket",
    "svg": "<path class=\"tile-stroke\" d=\"M28 16 H20 A8 8 0 0 0 12 24 V40 A8 8 0 0 0 20 48 H28\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><line class=\"tile-accent\" x1=\"44\" y1=\"16\" x2=\"44\" y2=\"48\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "diamond",
    "svg": "<rect class=\"tile-stroke\" x=\"15\" y=\"15\" width=\"20\" height=\"20\" rx=\"4\" transform=\"rotate(45 25 25)\" stroke-width=\"1.4\"/><polygon class=\"tile-accent\" points=\"42,32 52,50 32,50\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>"
  },
  {
    "family": "pill",
    "svg": "<rect class=\"tile-stroke\" x=\"23\" y=\"20\" width=\"18\" height=\"32\" rx=\"9\" stroke-width=\"1.4\"/><line class=\"tile-accent\" x1=\"16\" y1=\"12\" x2=\"48\" y2=\"12\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "pill",
    "svg": "<rect class=\"tile-stroke\" x=\"12\" y=\"18\" width=\"32\" height=\"14\" rx=\"7\" stroke-width=\"1.4\"/><circle class=\"tile-accent\" cx=\"44\" cy=\"44\" r=\"7\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "chevron",
    "svg": "<polyline class=\"tile-stroke\" points=\"16,18 32,32 16,46\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle class=\"tile-accent\" cx=\"44\" cy=\"32\" r=\"8\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "line",
    "svg": "<line class=\"tile-stroke\" x1=\"20\" y1=\"12\" x2=\"20\" y2=\"52\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><rect class=\"tile-accent\" x=\"32\" y=\"18\" width=\"14\" height=\"28\" rx=\"7\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "diamond",
    "svg": "<rect class=\"tile-stroke\" x=\"19\" y=\"19\" width=\"26\" height=\"26\" rx=\"5\" transform=\"rotate(45 32 32)\" stroke-width=\"1.4\"/><line class=\"tile-accent\" x1=\"32\" y1=\"10\" x2=\"32\" y2=\"54\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "circle",
    "svg": "<circle class=\"tile-stroke\" cx=\"32\" cy=\"25\" r=\"13\" stroke-width=\"1.4\"/><rect class=\"tile-accent\" x=\"14\" y=\"38\" width=\"36\" height=\"12\" rx=\"6\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "triangle",
    "svg": "<circle class=\"tile-accent\" cx=\"32\" cy=\"20\" r=\"8\" stroke-width=\"1.4\"/><polygon class=\"tile-stroke\" points=\"32,28 48,52 16,52\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>"
  },
  {
    "family": "square",
    "svg": "<circle class=\"tile-accent\" cx=\"32\" cy=\"19\" r=\"9\" stroke-width=\"1.4\"/><rect class=\"tile-stroke\" x=\"18\" y=\"28\" width=\"28\" height=\"24\" rx=\"5\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "pill",
    "svg": "<rect class=\"tile-stroke\" x=\"10\" y=\"25\" width=\"26\" height=\"14\" rx=\"7\" stroke-width=\"1.4\"/><circle class=\"tile-accent\" cx=\"45\" cy=\"32\" r=\"9\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "square",
    "svg": "<polygon class=\"tile-accent\" points=\"32,12 46,30 18,30\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect class=\"tile-stroke\" x=\"18\" y=\"30\" width=\"28\" height=\"22\" rx=\"4\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "diamond",
    "svg": "<polygon class=\"tile-stroke\" points=\"32,14 46,28 32,42 18,28\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line class=\"tile-accent\" x1=\"12\" y1=\"42\" x2=\"52\" y2=\"42\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>"
  },
  {
    "family": "triangle",
    "svg": "<line class=\"tile-accent\" x1=\"32\" y1=\"10\" x2=\"32\" y2=\"28\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><polygon class=\"tile-stroke\" points=\"32,28 48,52 16,52\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>"
  },
  {
    "family": "pill",
    "svg": "<path class=\"tile-accent\" d=\"M14 14 V46 H50\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect class=\"tile-stroke\" x=\"20\" y=\"32\" width=\"26\" height=\"14\" rx=\"7\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "arc",
    "svg": "<path class=\"tile-stroke\" d=\"M14 50 A36 36 0 0 1 50 14\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle class=\"tile-accent\" cx=\"18\" cy=\"18\" r=\"9\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "chevron",
    "svg": "<line class=\"tile-accent\" x1=\"32\" y1=\"12\" x2=\"32\" y2=\"30\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><polyline class=\"tile-stroke\" points=\"16,46 32,30 48,46\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  },
  {
    "family": "diamond",
    "svg": "<polygon class=\"tile-stroke\" points=\"25,16 37,28 25,40 13,28\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle class=\"tile-accent\" cx=\"45\" cy=\"28\" r=\"8\" stroke-width=\"1.4\"/>"
  },
  {
    "family": "arc",
    "svg": "<path class=\"tile-accent\" d=\"M18 32 A14 14 0 0 1 46 32\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><rect class=\"tile-stroke\" x=\"18\" y=\"32\" width=\"28\" height=\"20\" rx=\"4\" stroke-width=\"1.4\"/>"
  }
];
