/* Zama QR — chhota QR encoder (byte mode, error correction M, versions 1-9).
   Koi bahar ki library nahi. Har bit QR spec ke hisaab se. */
(function (root) {
  'use strict';
  var EXP = new Uint8Array(512), LOG = new Uint8Array(256);
  (function () {
    var x = 1;
    for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
  })();
  function mul(a, b) { return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]]; }

  // EC level M: [totalCodewords, ecPerBlock, blocks] (data = total - ec*blocks)
  var M = {
    1: [26, 10, 1], 2: [44, 16, 1], 3: [70, 26, 1], 4: [100, 18, 2], 5: [134, 24, 2],
    6: [172, 16, 4], 7: [196, 18, 4], 8: [242, 22, 4], 9: [292, 22, 5]
  };
  // blocks split: group1 count/size, group2 count/size  (only where they differ)
  var SPLIT = {
    1: [1, 16, 0, 0], 2: [1, 28, 0, 0], 3: [1, 44, 0, 0], 4: [2, 32, 0, 0], 5: [2, 43, 0, 0],
    6: [4, 27, 0, 0], 7: [4, 31, 0, 0], 8: [2, 38, 2, 39], 9: [3, 36, 2, 37]
  };
  var ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46] };

  function utf8(s) {
    var out = [], i, c;
    for (i = 0; i < s.length; i++) {
      c = s.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) { out.push(0xc0 | (c >> 6), 0x80 | (c & 63)); }
      else if (c >= 0xd800 && c < 0xdc00) {
        var c2 = s.charCodeAt(++i);
        var cp = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
        out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
      } else { out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
    }
    return out;
  }

  function rsGenPoly(n) {
    var p = [1], i, j, next;
    for (i = 0; i < n; i++) {
      next = new Array(p.length + 1).fill(0);
      for (j = 0; j < p.length; j++) {
        next[j] ^= mul(p[j], 1);
        next[j + 1] ^= mul(p[j], EXP[i]);
      }
      p = next;
    }
    return p; // length n+1, leading 1
  }
  function rsEcc(data, n) {
    var gen = rsGenPoly(n), res = new Array(n).fill(0), i, j, factor;
    for (i = 0; i < data.length; i++) {
      factor = data[i] ^ res[0];
      res.shift(); res.push(0);
      if (factor !== 0) for (j = 0; j < n; j++) res[j] ^= mul(gen[j + 1], factor);
    }
    return res;
  }

  function bitsPush(buf, val, len) { for (var i = len - 1; i >= 0; i--) buf.push((val >> i) & 1); }

  function buildData(bytes, version) {
    var spec = M[version], dataCw = spec[0] - spec[1] * spec[2];
    var buf = [];
    bitsPush(buf, 4, 4);                 // byte mode
    bitsPush(buf, bytes.length, 8);      // count (v1-9 = 8 bits)
    for (var i = 0; i < bytes.length; i++) bitsPush(buf, bytes[i], 8);
    var cap = dataCw * 8;
    var term = Math.min(4, cap - buf.length);
    bitsPush(buf, 0, term);
    while (buf.length % 8 !== 0) buf.push(0);
    var cw = [];
    for (var k = 0; k < buf.length; k += 8) {
      var b = 0; for (var j = 0; j < 8; j++) b = (b << 1) | buf[k + j];
      cw.push(b);
    }
    var pad = [0xEC, 0x11], p = 0;
    while (cw.length < dataCw) cw.push(pad[p++ % 2]);
    return cw;
  }

  function interleave(dataCw, version) {
    var sp = SPLIT[version], ecLen = M[version][1];
    var g1 = sp[0], s1 = sp[1], g2 = sp[2], s2 = sp[3];
    var blocks = [], pos = 0, i, j;
    for (i = 0; i < g1; i++) { blocks.push(dataCw.slice(pos, pos + s1)); pos += s1; }
    for (i = 0; i < g2; i++) { blocks.push(dataCw.slice(pos, pos + s2)); pos += s2; }
    var eccs = blocks.map(function (b) { return rsEcc(b, ecLen); });
    var out = [], maxLen = Math.max.apply(null, blocks.map(function (b) { return b.length; }));
    for (i = 0; i < maxLen; i++) for (j = 0; j < blocks.length; j++) if (i < blocks[j].length) out.push(blocks[j][i]);
    for (i = 0; i < ecLen; i++) for (j = 0; j < eccs.length; j++) out.push(eccs[j][i]);
    return out;
  }

  function bch15(data) { // format info
    var d = data << 10;
    for (var i = 4; i >= 0; i--) if ((d >> (10 + i)) & 1) d ^= 0x537 << i;
    return ((data << 10) | d) ^ 0x5412;
  }
  function bch18(version) { // version info
    var d = version << 12;
    for (var i = 5; i >= 0; i--) if ((d >> (12 + i)) & 1) d ^= 0x1f25 << i;
    return (version << 12) | d;
  }

  function matrix(version, codewords, maskId) {
    var size = 17 + 4 * version, r, c, i, j;
    var m = [], fn = [];
    for (r = 0; r < size; r++) { m.push(new Array(size).fill(0)); fn.push(new Array(size).fill(false)); }
    function set(rr, cc, v) { if (rr >= 0 && rr < size && cc >= 0 && cc < size) { m[rr][cc] = v; fn[rr][cc] = true; } }

    // finders + separators
    [[0, 0], [size - 7, 0], [0, size - 7]].forEach(function (p) {
      for (r = -1; r <= 7; r++) for (c = -1; c <= 7; c++) {
        var rr = p[0] + r, cc = p[1] + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        var inRing = (r >= 0 && r <= 6 && (c === 0 || c === 6)) || (c >= 0 && c <= 6 && (r === 0 || r === 6));
        var inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        set(rr, cc, (inRing || inCore) ? 1 : 0);
      }
    });
    // timing
    for (i = 8; i < size - 8; i++) { set(6, i, i % 2 === 0 ? 1 : 0); set(i, 6, i % 2 === 0 ? 1 : 0); }
    // alignment
    var al = ALIGN[version];
    for (i = 0; i < al.length; i++) for (j = 0; j < al.length; j++) {
      var ar = al[i], ac = al[j];
      if ((ar <= 8 && ac <= 8) || (ar <= 8 && ac >= size - 9) || (ar >= size - 9 && ac <= 8)) continue;
      for (r = -2; r <= 2; r++) for (c = -2; c <= 2; c++)
        set(ar + r, ac + c, (Math.max(Math.abs(r), Math.abs(c)) !== 1) ? 1 : 0);
    }
    // reserve format areas
    for (i = 0; i <= 8; i++) { if (!fn[8][i]) set(8, i, 0); if (!fn[i][8]) set(i, 8, 0); }
    for (i = 0; i < 8; i++) { if (!fn[8][size - 1 - i]) set(8, size - 1 - i, 0); if (!fn[size - 1 - i][8]) set(size - 1 - i, 8, 0); }
    set(size - 8, 8, 1); // dark module
    // version info (v7+)
    if (version >= 7) {
      var vb = bch18(version);
      for (i = 0; i < 18; i++) {
        var bit = (vb >> i) & 1;
        set(Math.floor(i / 3), size - 11 + (i % 3), bit);
        set(size - 11 + (i % 3), Math.floor(i / 3), bit);
      }
    }
    // data
    var idx = 0, total = codewords.length * 8, up = true;
    for (c = size - 1; c > 0; c -= 2) {
      if (c === 6) c--;
      for (var t = 0; t < size; t++) {
        r = up ? size - 1 - t : t;
        for (var k = 0; k < 2; k++) {
          var cc2 = c - k;
          if (fn[r][cc2]) continue;
          var bitv = 0;
          if (idx < total) bitv = (codewords[idx >> 3] >> (7 - (idx & 7))) & 1;
          idx++;
          m[r][cc2] = bitv;
        }
      }
      up = !up;
    }
    // mask
    function maskFn(rr, cc) {
      switch (maskId) {
        case 0: return (rr + cc) % 2 === 0;
        case 1: return rr % 2 === 0;
        case 2: return cc % 3 === 0;
        case 3: return (rr + cc) % 3 === 0;
        case 4: return (Math.floor(rr / 2) + Math.floor(cc / 3)) % 2 === 0;
        case 5: return ((rr * cc) % 2) + ((rr * cc) % 3) === 0;
        case 6: return (((rr * cc) % 2) + ((rr * cc) % 3)) % 2 === 0;
        default: return (((rr + cc) % 2) + ((rr * cc) % 3)) % 2 === 0;
      }
    }
    for (r = 0; r < size; r++) for (c = 0; c < size; c++) if (!fn[r][c] && maskFn(r, c)) m[r][c] ^= 1;
    // format info (EC level M = 00)
    var fmt = bch15((0 << 3) | maskId);
    for (i = 0; i <= 5; i++) m[i][8] = (fmt >> i) & 1;
    m[7][8] = (fmt >> 6) & 1;
    m[8][8] = (fmt >> 7) & 1;
    m[8][7] = (fmt >> 8) & 1;
    for (i = 9; i < 15; i++) m[8][14 - i] = (fmt >> i) & 1;
    for (i = 0; i < 8; i++) m[8][size - 1 - i] = (fmt >> i) & 1;
    for (i = 8; i < 15; i++) m[size - 15 + i][8] = (fmt >> i) & 1;
    m[size - 8][8] = 1;
    return m;
  }

  function penalty(m) {
    var size = m.length, score = 0, r, c, i, run, dark = 0;
    function lineScore(get) {
      var s = 0;
      for (var a = 0; a < size; a++) {
        var runLen = 1, prev = get(a, 0);
        for (var b = 1; b < size; b++) {
          var v = get(a, b);
          if (v === prev) runLen++; else { if (runLen >= 5) s += 3 + (runLen - 5); runLen = 1; prev = v; }
        }
        if (runLen >= 5) s += 3 + (runLen - 5);
      }
      return s;
    }
    score += lineScore(function (a, b) { return m[a][b]; });
    score += lineScore(function (a, b) { return m[b][a]; });
    for (r = 0; r < size - 1; r++) for (c = 0; c < size - 1; c++) {
      var v0 = m[r][c];
      if (v0 === m[r][c + 1] && v0 === m[r + 1][c] && v0 === m[r + 1][c + 1]) score += 3;
    }
    var pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    function findPat(get) {
      var s = 0;
      for (var a = 0; a < size; a++) for (var b = 0; b <= size - 11; b++) {
        var ok1 = true, ok2 = true;
        for (var k = 0; k < 11; k++) {
          var v = get(a, b + k);
          if (v !== pat1[k]) ok1 = false;
          if (v !== pat2[k]) ok2 = false;
        }
        if (ok1) s += 40; if (ok2) s += 40;
      }
      return s;
    }
    score += findPat(function (a, b) { return m[a][b]; });
    score += findPat(function (a, b) { return m[b][a]; });
    for (r = 0; r < size; r++) for (c = 0; c < size; c++) if (m[r][c]) dark++;
    var ratio = dark * 100 / (size * size);
    score += Math.floor(Math.abs(ratio - 50) / 5) * 10;
    return score;
  }

  function encode(text) {
    var bytes = utf8(text), version = 0, v;
    for (v = 1; v <= 9; v++) {
      var dataCw = M[v][0] - M[v][1] * M[v][2];
      if (4 + 8 + bytes.length * 8 <= dataCw * 8) { version = v; break; }
    }
    if (!version) throw new Error('text bahut lamba hai');
    var data = buildData(bytes, version);
    var cw = interleave(data, version);
    var best = null, bestScore = Infinity, bestMask = 0;
    for (var mask = 0; mask < 8; mask++) {
      var mm = matrix(version, cw, mask), sc = penalty(mm);
      if (sc < bestScore) { bestScore = sc; best = mm; bestMask = mask; }
    }
    return { size: best.length, modules: best, version: version, mask: bestMask };
  }

  root.ZQR = { encode: encode };
})(typeof window !== 'undefined' ? window : globalThis);
