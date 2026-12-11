System.register("chunks:///_virtual/textMeshPro", [], function () {
  return {
    execute: function () {}
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/textMeshPro', 'chunks:///_virtual/textMeshPro'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});