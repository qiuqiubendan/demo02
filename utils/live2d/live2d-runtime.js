var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// dist-bundle/entry.ts
var entry_exports = {};
__export(entry_exports, {
  LAppDelegate: () => LAppDelegate,
  LAppLive2DManager: () => LAppLive2DManager
});
module.exports = __toCommonJS(entry_exports);

// miniprogram/pages/src1/Core/live2dcubismcore.js
var Live2DCubismCore;
(function(Live2DCubismCore2) {
  var _csm = (
    /** @class */
    (function() {
      function _csm2() {
      }
      _csm2.getVersion = function() {
        return _em.ccall("csmGetVersion", "number", [], []);
      };
      _csm2.getLatestMocVersion = function() {
        return _em.ccall("csmGetLatestMocVersion", "number", [], []);
      };
      _csm2.getMocVersion = function(moc, mocSize) {
        return _em.ccall("csmGetMocVersion", "number", ["number", "number"], [moc, mocSize]);
      };
      _csm2.getSizeofModel = function(moc) {
        return _em.ccall("csmGetSizeofModel", "number", ["number"], [moc]);
      };
      _csm2.reviveMocInPlace = function(memory, mocSize) {
        return _em.ccall("csmReviveMocInPlace", "number", ["number", "number"], [memory, mocSize]);
      };
      _csm2.initializeModelInPlace = function(moc, memory, modelSize) {
        return _em.ccall("csmInitializeModelInPlace", "number", ["number", "number", "number"], [moc, memory, modelSize]);
      };
      _csm2.getParameterCount = function(model) {
        return _em.ccall("csmGetParameterCount", "number", ["number"], [model]);
      };
      _csm2.getParameterIds = function(model) {
        return _em.ccall("csmGetParameterIds", "number", ["number"], [model]);
      };
      _csm2.getParameterMinimumValues = function(model) {
        return _em.ccall("csmGetParameterMinimumValues", "number", ["number"], [model]);
      };
      _csm2.getParameterTypes = function(model) {
        return _em.ccall("csmGetParameterTypes", "number", ["number"], [model]);
      };
      _csm2.getParameterMaximumValues = function(model) {
        return _em.ccall("csmGetParameterMaximumValues", "number", ["number"], [model]);
      };
      _csm2.getParameterDefaultValues = function(model) {
        return _em.ccall("csmGetParameterDefaultValues", "number", ["number"], [model]);
      };
      _csm2.getParameterValues = function(model) {
        return _em.ccall("csmGetParameterValues", "number", ["number"], [model]);
      };
      _csm2.getParameterKeyCounts = function(model) {
        return _em.ccall("csmGetParameterKeyCounts", "number", ["number"], [model]);
      };
      _csm2.getParameterKeyValues = function(model) {
        return _em.ccall("csmGetParameterKeyValues", "number", ["number"], [model]);
      };
      _csm2.getPartCount = function(model) {
        return _em.ccall("csmGetPartCount", "number", ["number"], [model]);
      };
      _csm2.getPartIds = function(model) {
        return _em.ccall("csmGetPartIds", "number", ["number"], [model]);
      };
      _csm2.getPartOpacities = function(model) {
        return _em.ccall("csmGetPartOpacities", "number", ["number"], [model]);
      };
      _csm2.getPartParentPartIndices = function(model) {
        return _em.ccall("csmGetPartParentPartIndices", "number", ["number"], [model]);
      };
      _csm2.getDrawableCount = function(model) {
        return _em.ccall("csmGetDrawableCount", "number", ["number"], [model]);
      };
      _csm2.getDrawableIds = function(model) {
        return _em.ccall("csmGetDrawableIds", "number", ["number"], [model]);
      };
      _csm2.getDrawableConstantFlags = function(model) {
        return _em.ccall("csmGetDrawableConstantFlags", "number", ["number"], [model]);
      };
      _csm2.getDrawableDynamicFlags = function(model) {
        return _em.ccall("csmGetDrawableDynamicFlags", "number", ["number"], [model]);
      };
      _csm2.getDrawableTextureIndices = function(model) {
        return _em.ccall("csmGetDrawableTextureIndices", "number", ["number"], [model]);
      };
      _csm2.getDrawableDrawOrders = function(model) {
        return _em.ccall("csmGetDrawableDrawOrders", "number", ["number"], [model]);
      };
      _csm2.getDrawableRenderOrders = function(model) {
        return _em.ccall("csmGetDrawableRenderOrders", "number", ["number"], [model]);
      };
      _csm2.getDrawableOpacities = function(model) {
        return _em.ccall("csmGetDrawableOpacities", "number", ["number"], [model]);
      };
      _csm2.getDrawableMaskCounts = function(model) {
        return _em.ccall("csmGetDrawableMaskCounts", "number", ["number"], [model]);
      };
      _csm2.getDrawableMasks = function(model) {
        return _em.ccall("csmGetDrawableMasks", "number", ["number"], [model]);
      };
      _csm2.getDrawableVertexCounts = function(model) {
        return _em.ccall("csmGetDrawableVertexCounts", "number", ["number"], [model]);
      };
      _csm2.getDrawableVertexPositions = function(model) {
        return _em.ccall("csmGetDrawableVertexPositions", "number", ["number"], [model]);
      };
      _csm2.getDrawableVertexUvs = function(model) {
        return _em.ccall("csmGetDrawableVertexUvs", "number", ["number"], [model]);
      };
      _csm2.getDrawableIndexCounts = function(model) {
        return _em.ccall("csmGetDrawableIndexCounts", "number", ["number"], [model]);
      };
      _csm2.getDrawableIndices = function(model) {
        return _em.ccall("csmGetDrawableIndices", "number", ["number"], [model]);
      };
      _csm2.getDrawableMultiplyColors = function(model) {
        return _em.ccall("csmGetDrawableMultiplyColors", "number", ["number"], [model]);
      };
      _csm2.getDrawableScreenColors = function(model) {
        return _em.ccall("csmGetDrawableScreenColors", "number", ["number"], [model]);
      };
      _csm2.getDrawableParentPartIndices = function(model) {
        return _em.ccall("csmGetDrawableParentPartIndices", "number", ["number"], [model]);
      };
      _csm2.mallocMoc = function(mocSize) {
        return _em.ccall("csmMallocMoc", "number", ["number"], [mocSize]);
      };
      _csm2.mallocModelAndInitialize = function(moc) {
        return _em.ccall("csmMallocModelAndInitialize", "number", ["number"], [moc]);
      };
      _csm2.malloc = function(size) {
        return _em.ccall("csmMalloc", "number", ["number"], [size]);
      };
      _csm2.setLogFunction = function(handler) {
        _em.ccall("csmSetLogFunction", null, ["number"], [handler]);
      };
      _csm2.updateModel = function(model) {
        _em.ccall("csmUpdateModel", null, ["number"], [model]);
      };
      _csm2.readCanvasInfo = function(model, outSizeInPixels, outOriginInPixels, outPixelsPerUnit) {
        _em.ccall("csmReadCanvasInfo", null, ["number", "number", "number", "number"], [model, outSizeInPixels, outOriginInPixels, outPixelsPerUnit]);
      };
      _csm2.resetDrawableDynamicFlags = function(model) {
        _em.ccall("csmResetDrawableDynamicFlags", null, ["number"], [model]);
      };
      _csm2.free = function(memory) {
        _em.ccall("csmFree", null, ["number"], [memory]);
      };
      return _csm2;
    })()
  );
  Live2DCubismCore2.AlignofMoc = 64;
  Live2DCubismCore2.AlignofModel = 16;
  Live2DCubismCore2.MocVersion_Unknown = 0;
  Live2DCubismCore2.MocVersion_30 = 1;
  Live2DCubismCore2.MocVersion_33 = 2;
  Live2DCubismCore2.MocVersion_40 = 3;
  Live2DCubismCore2.MocVersion_42 = 4;
  Live2DCubismCore2.ParameterType_Normal = 0;
  Live2DCubismCore2.ParameterType_BlendShape = 1;
  ;
  var Version = (
    /** @class */
    (function() {
      function Version2() {
      }
      Version2.csmGetVersion = function() {
        return _csm.getVersion();
      };
      Version2.csmGetLatestMocVersion = function() {
        return _csm.getLatestMocVersion();
      };
      Version2.csmGetMocVersion = function(moc, mocBytes) {
        return _csm.getMocVersion(moc._ptr, mocBytes.byteLength);
      };
      return Version2;
    })()
  );
  Live2DCubismCore2.Version = Version;
  var Logging = (
    /** @class */
    (function() {
      function Logging2() {
      }
      Logging2.csmSetLogFunction = function(handler) {
        Logging2.logFunction = handler;
        var pointer = _em.addFunction(Logging2.wrapLogFunction, "vi");
        _csm.setLogFunction(pointer);
      };
      Logging2.csmGetLogFunction = function() {
        return Logging2.logFunction;
      };
      Logging2.wrapLogFunction = function(messagePtr) {
        var messageStr = _em.UTF8ToString(messagePtr);
        Logging2.logFunction(messageStr);
      };
      return Logging2;
    })()
  );
  Live2DCubismCore2.Logging = Logging;
  var Moc2 = (
    /** @class */
    (function() {
      function Moc3(mocBytes) {
        var memory = _csm.mallocMoc(mocBytes.byteLength);
        if (!memory) {
          return;
        }
        var destination = new Uint8Array(_em.HEAPU8.buffer, memory, mocBytes.byteLength);
        destination.set(new Uint8Array(mocBytes));
        this._ptr = _csm.reviveMocInPlace(memory, mocBytes.byteLength);
        if (!this._ptr) {
          _csm.free(memory);
        }
      }
      Moc3.fromArrayBuffer = function(buffer) {
        if (!buffer) {
          return null;
        }
        var moc = new Moc3(buffer);
        return moc._ptr ? moc : null;
      };
      Moc3.prototype._release = function() {
        _csm.free(this._ptr);
        this._ptr = 0;
      };
      return Moc3;
    })()
  );
  Live2DCubismCore2.Moc = Moc2;
  var Model = (
    /** @class */
    (function() {
      function Model2(moc) {
        this._ptr = _csm.mallocModelAndInitialize(moc._ptr);
        if (!this._ptr) {
          return;
        }
        this.parameters = new Parameters(this._ptr);
        this.parts = new Parts(this._ptr);
        this.drawables = new Drawables(this._ptr);
        this.canvasinfo = new CanvasInfo(this._ptr);
      }
      Model2.fromMoc = function(moc) {
        var model = new Model2(moc);
        return model._ptr ? model : null;
      };
      Model2.prototype.update = function() {
        _csm.updateModel(this._ptr);
      };
      Model2.prototype.release = function() {
        _csm.free(this._ptr);
        this._ptr = 0;
      };
      return Model2;
    })()
  );
  Live2DCubismCore2.Model = Model;
  var CanvasInfo = (
    /** @class */
    /* @__PURE__ */ (function() {
      function CanvasInfo2(modelPtr) {
        if (!modelPtr) {
          return;
        }
        var _canvasSize_data = new Float32Array(2);
        var _canvasSize_nDataBytes = _canvasSize_data.length * _canvasSize_data.BYTES_PER_ELEMENT;
        var _canvasSize_dataPtr = _csm.malloc(_canvasSize_nDataBytes);
        var _canvasSize_dataHeap = new Uint8Array(_em.HEAPU8.buffer, _canvasSize_dataPtr, _canvasSize_nDataBytes);
        _canvasSize_dataHeap.set(new Uint8Array(_canvasSize_data.buffer));
        var _canvasOrigin_data = new Float32Array(2);
        var _canvasOrigin_nDataBytes = _canvasOrigin_data.length * _canvasOrigin_data.BYTES_PER_ELEMENT;
        var _canvasOrigin_dataPtr = _csm.malloc(_canvasOrigin_nDataBytes);
        var _canvasOrigin_dataHeap = new Uint8Array(_em.HEAPU8.buffer, _canvasOrigin_dataPtr, _canvasOrigin_nDataBytes);
        _canvasOrigin_dataHeap.set(new Uint8Array(_canvasOrigin_data.buffer));
        var _canvasPPU_data = new Float32Array(1);
        var _canvasPPU_nDataBytes = _canvasPPU_data.length * _canvasPPU_data.BYTES_PER_ELEMENT;
        var _canvasPPU_dataPtr = _csm.malloc(_canvasPPU_nDataBytes);
        var _canvasPPU_dataHeap = new Uint8Array(_em.HEAPU8.buffer, _canvasPPU_dataPtr, _canvasPPU_nDataBytes);
        _canvasPPU_dataHeap.set(new Uint8Array(_canvasPPU_data.buffer));
        _csm.readCanvasInfo(modelPtr, _canvasSize_dataHeap.byteOffset, _canvasOrigin_dataHeap.byteOffset, _canvasPPU_dataHeap.byteOffset);
        _canvasSize_data = new Float32Array(_canvasSize_dataHeap.buffer, _canvasSize_dataHeap.byteOffset, _canvasSize_dataHeap.length);
        _canvasOrigin_data = new Float32Array(_canvasOrigin_dataHeap.buffer, _canvasOrigin_dataHeap.byteOffset, _canvasOrigin_dataHeap.length);
        _canvasPPU_data = new Float32Array(_canvasPPU_dataHeap.buffer, _canvasPPU_dataHeap.byteOffset, _canvasPPU_dataHeap.length);
        this.CanvasWidth = _canvasSize_data[0];
        this.CanvasHeight = _canvasSize_data[1];
        this.CanvasOriginX = _canvasOrigin_data[0];
        this.CanvasOriginY = _canvasOrigin_data[1];
        this.PixelsPerUnit = _canvasPPU_data[0];
        _csm.free(_canvasSize_dataHeap.byteOffset);
        _csm.free(_canvasOrigin_dataHeap.byteOffset);
        _csm.free(_canvasPPU_dataHeap.byteOffset);
      }
      return CanvasInfo2;
    })()
  );
  Live2DCubismCore2.CanvasInfo = CanvasInfo;
  var Parameters = (
    /** @class */
    /* @__PURE__ */ (function() {
      function Parameters2(modelPtr) {
        var length = 0;
        var length2 = null;
        this.count = _csm.getParameterCount(modelPtr);
        length = _csm.getParameterCount(modelPtr);
        this.ids = new Array(length);
        var _ids = new Uint32Array(_em.HEAPU32.buffer, _csm.getParameterIds(modelPtr), length);
        for (var i = 0; i < _ids.length; i++) {
          this.ids[i] = _em.UTF8ToString(_ids[i]);
        }
        length = _csm.getParameterCount(modelPtr);
        this.minimumValues = new Float32Array(_em.HEAPF32.buffer, _csm.getParameterMinimumValues(modelPtr), length);
        length = _csm.getParameterCount(modelPtr);
        this.types = new Int32Array(_em.HEAP32.buffer, _csm.getParameterTypes(modelPtr), length);
        length = _csm.getParameterCount(modelPtr);
        this.maximumValues = new Float32Array(_em.HEAPF32.buffer, _csm.getParameterMaximumValues(modelPtr), length);
        length = _csm.getParameterCount(modelPtr);
        this.defaultValues = new Float32Array(_em.HEAPF32.buffer, _csm.getParameterDefaultValues(modelPtr), length);
        length = _csm.getParameterCount(modelPtr);
        this.values = new Float32Array(_em.HEAPF32.buffer, _csm.getParameterValues(modelPtr), length);
        length = _csm.getParameterCount(modelPtr);
        this.keyCounts = new Int32Array(_em.HEAP32.buffer, _csm.getParameterKeyCounts(modelPtr), length);
        length = _csm.getParameterCount(modelPtr);
        length2 = new Int32Array(_em.HEAP32.buffer, _csm.getParameterKeyCounts(modelPtr), length);
        this.keyValues = new Array(length);
        var _keyValues = new Uint32Array(_em.HEAPU32.buffer, _csm.getParameterKeyValues(modelPtr), length);
        for (var i = 0; i < _keyValues.length; i++) {
          this.keyValues[i] = new Float32Array(_em.HEAPF32.buffer, _keyValues[i], length2[i]);
        }
      }
      return Parameters2;
    })()
  );
  Live2DCubismCore2.Parameters = Parameters;
  var Parts = (
    /** @class */
    /* @__PURE__ */ (function() {
      function Parts2(modelPtr) {
        var length = 0;
        this.count = _csm.getPartCount(modelPtr);
        length = _csm.getPartCount(modelPtr);
        this.ids = new Array(length);
        var _ids = new Uint32Array(_em.HEAPU32.buffer, _csm.getPartIds(modelPtr), length);
        for (var i = 0; i < _ids.length; i++) {
          this.ids[i] = _em.UTF8ToString(_ids[i]);
        }
        length = _csm.getPartCount(modelPtr);
        this.opacities = new Float32Array(_em.HEAPF32.buffer, _csm.getPartOpacities(modelPtr), length);
        length = _csm.getPartCount(modelPtr);
        this.parentIndices = new Int32Array(_em.HEAP32.buffer, _csm.getPartParentPartIndices(modelPtr), length);
      }
      return Parts2;
    })()
  );
  Live2DCubismCore2.Parts = Parts;
  var Drawables = (
    /** @class */
    (function() {
      function Drawables2(modelPtr) {
        this._modelPtr = modelPtr;
        var length = 0;
        var length2 = null;
        this.count = _csm.getDrawableCount(modelPtr);
        length = _csm.getDrawableCount(modelPtr);
        this.ids = new Array(length);
        var _ids = new Uint32Array(_em.HEAPU32.buffer, _csm.getDrawableIds(modelPtr), length);
        for (var i = 0; i < _ids.length; i++) {
          this.ids[i] = _em.UTF8ToString(_ids[i]);
        }
        length = _csm.getDrawableCount(modelPtr);
        this.constantFlags = new Uint8Array(_em.HEAPU8.buffer, _csm.getDrawableConstantFlags(modelPtr), length);
        length = _csm.getDrawableCount(modelPtr);
        this.dynamicFlags = new Uint8Array(_em.HEAPU8.buffer, _csm.getDrawableDynamicFlags(modelPtr), length);
        length = _csm.getDrawableCount(modelPtr);
        this.textureIndices = new Int32Array(_em.HEAP32.buffer, _csm.getDrawableTextureIndices(modelPtr), length);
        length = _csm.getDrawableCount(modelPtr);
        this.drawOrders = new Int32Array(_em.HEAP32.buffer, _csm.getDrawableDrawOrders(modelPtr), length);
        length = _csm.getDrawableCount(modelPtr);
        this.renderOrders = new Int32Array(_em.HEAP32.buffer, _csm.getDrawableRenderOrders(modelPtr), length);
        length = _csm.getDrawableCount(modelPtr);
        this.opacities = new Float32Array(_em.HEAPF32.buffer, _csm.getDrawableOpacities(modelPtr), length);
        length = _csm.getDrawableCount(modelPtr);
        this.maskCounts = new Int32Array(_em.HEAP32.buffer, _csm.getDrawableMaskCounts(modelPtr), length);
        length = _csm.getDrawableCount(modelPtr);
        this.vertexCounts = new Int32Array(_em.HEAP32.buffer, _csm.getDrawableVertexCounts(modelPtr), length);
        length = _csm.getDrawableCount(modelPtr);
        this.indexCounts = new Int32Array(_em.HEAP32.buffer, _csm.getDrawableIndexCounts(modelPtr), length);
        length = _csm.getDrawableCount(modelPtr);
        this.multiplyColors = new Float32Array(_em.HEAPF32.buffer, _csm.getDrawableMultiplyColors(modelPtr), length * 4);
        length = _csm.getDrawableCount(modelPtr);
        this.screenColors = new Float32Array(_em.HEAPF32.buffer, _csm.getDrawableScreenColors(modelPtr), length * 4);
        length = _csm.getDrawableCount(modelPtr);
        this.parentPartIndices = new Int32Array(_em.HEAP32.buffer, _csm.getDrawableParentPartIndices(modelPtr), length);
        length = _csm.getDrawableCount(modelPtr);
        length2 = new Int32Array(_em.HEAP32.buffer, _csm.getDrawableMaskCounts(modelPtr), length);
        this.masks = new Array(length);
        var _masks = new Uint32Array(_em.HEAPU32.buffer, _csm.getDrawableMasks(modelPtr), length);
        for (var i = 0; i < _masks.length; i++) {
          this.masks[i] = new Int32Array(_em.HEAP32.buffer, _masks[i], length2[i]);
        }
        length = _csm.getDrawableCount(modelPtr);
        length2 = new Int32Array(_em.HEAP32.buffer, _csm.getDrawableVertexCounts(modelPtr), length);
        this.vertexPositions = new Array(length);
        var _vertexPositions = new Uint32Array(_em.HEAPU32.buffer, _csm.getDrawableVertexPositions(modelPtr), length);
        for (var i = 0; i < _vertexPositions.length; i++) {
          this.vertexPositions[i] = new Float32Array(_em.HEAPF32.buffer, _vertexPositions[i], length2[i] * 2);
        }
        length = _csm.getDrawableCount(modelPtr);
        length2 = new Int32Array(_em.HEAP32.buffer, _csm.getDrawableVertexCounts(modelPtr), length);
        this.vertexUvs = new Array(length);
        var _vertexUvs = new Uint32Array(_em.HEAPU32.buffer, _csm.getDrawableVertexUvs(modelPtr), length);
        for (var i = 0; i < _vertexUvs.length; i++) {
          this.vertexUvs[i] = new Float32Array(_em.HEAPF32.buffer, _vertexUvs[i], length2[i] * 2);
        }
        length = _csm.getDrawableCount(modelPtr);
        length2 = new Int32Array(_em.HEAP32.buffer, _csm.getDrawableIndexCounts(modelPtr), length);
        this.indices = new Array(length);
        var _indices = new Uint32Array(_em.HEAPU32.buffer, _csm.getDrawableIndices(modelPtr), length);
        for (var i = 0; i < _indices.length; i++) {
          this.indices[i] = new Uint16Array(_em.HEAPU16.buffer, _indices[i], length2[i]);
        }
      }
      Drawables2.prototype.resetDynamicFlags = function() {
        _csm.resetDrawableDynamicFlags(this._modelPtr);
      };
      return Drawables2;
    })()
  );
  Live2DCubismCore2.Drawables = Drawables;
  var Utils = (
    /** @class */
    (function() {
      function Utils2() {
      }
      Utils2.hasBlendAdditiveBit = function(bitfield) {
        return (bitfield & 1 << 0) == 1 << 0;
      };
      Utils2.hasBlendMultiplicativeBit = function(bitfield) {
        return (bitfield & 1 << 1) == 1 << 1;
      };
      Utils2.hasIsDoubleSidedBit = function(bitfield) {
        return (bitfield & 1 << 2) == 1 << 2;
      };
      Utils2.hasIsInvertedMaskBit = function(bitfield) {
        return (bitfield & 1 << 3) == 1 << 3;
      };
      Utils2.hasIsVisibleBit = function(bitfield) {
        return (bitfield & 1 << 0) == 1 << 0;
      };
      Utils2.hasVisibilityDidChangeBit = function(bitfield) {
        return (bitfield & 1 << 1) == 1 << 1;
      };
      Utils2.hasOpacityDidChangeBit = function(bitfield) {
        return (bitfield & 1 << 2) == 1 << 2;
      };
      Utils2.hasDrawOrderDidChangeBit = function(bitfield) {
        return (bitfield & 1 << 3) == 1 << 3;
      };
      Utils2.hasRenderOrderDidChangeBit = function(bitfield) {
        return (bitfield & 1 << 4) == 1 << 4;
      };
      Utils2.hasVertexPositionsDidChangeBit = function(bitfield) {
        return (bitfield & 1 << 5) == 1 << 5;
      };
      Utils2.hasBlendColorDidChangeBit = function(bitfield) {
        return (bitfield & 1 << 6) == 1 << 6;
      };
      return Utils2;
    })()
  );
  Live2DCubismCore2.Utils = Utils;
  var _em_module = (function() {
    var _scriptDir = "undefined" != typeof document && document.currentScript ? document.currentScript.src : void 0;
    return function(_em_module2) {
      _em_module2 = _em_module2 || {};
      var b, m, e = {};
      for (m in b = b || (void 0 !== _em_module2 ? _em_module2 : {})) b.hasOwnProperty(m) && (e[m] = b[m]);
      var w, z, A, v, x, r = false, n = "object" == typeof window, q = "function" == typeof importScripts, r = "object" == typeof process && "object" == typeof process.versions && "string" == typeof process.versions.node && !n && !q, t = !n && !r && !q, u = "", G = (r ? (u = __dirname + "/", v = function(a, c) {
        var d = B(a);
        return d || (z = z || require("fs"), a = (A = A || require("path")).normalize(a), d = z.readFileSync(a)), c ? d : d.toString();
      }, x = function(a) {
        return assert((a = (a = v(a, true)).buffer ? a : new Uint8Array(a)).buffer), a;
      }, 1 < process.argv.length && process.argv[1].replace(/\\/g, "/"), process.argv.slice(2), process.on("uncaughtException", function(a) {
        throw a;
      }), process.on("unhandledRejection", C), b.inspect = function() {
        return "[Emscripten Module object]";
      }) : t ? ("undefined" != typeof read && (v = function(a) {
        var c = B(a);
        return c ? D(c) : read(a);
      }), x = function(a) {
        var c;
        if (!(c = B(a))) {
          if ("function" == typeof readbuffer) return new Uint8Array(readbuffer(a));
          assert("object" == typeof (c = read(a, "binary")));
        }
        return c;
      }, "undefined" != typeof print && ((console = "undefined" == typeof console ? {} : console).log = print, console.warn = console.error = "undefined" != typeof printErr ? printErr : print)) : (n || q) && (q ? u = self.location.href : document.currentScript && (u = document.currentScript.src), u = 0 !== (u = _scriptDir ? _scriptDir : u).indexOf("blob:") ? u.substr(0, u.lastIndexOf("/") + 1) : "", v = function(a) {
        try {
          var c = new XMLHttpRequest();
          return c.open("GET", a, false), c.send(null), c.responseText;
        } catch (d) {
          if (a = B(a)) return D(a);
          throw d;
        }
      }, q && (x = function(a) {
        try {
          var c = new XMLHttpRequest();
          return c.open("GET", a, false), c.responseType = "arraybuffer", c.send(null), new Uint8Array(c.response);
        } catch (d) {
          if (a = B(a)) return a;
          throw d;
        }
      }), w = function(a) {
        var c = E, d = F, f = new XMLHttpRequest();
        f.open("GET", c, true), f.responseType = "arraybuffer", f.onload = function() {
          var g;
          200 == f.status || 0 == f.status && f.response ? d(f.response) : (g = B(c)) ? d(g.buffer) : a();
        }, f.onerror = a, f.send(null);
      }), b.print || console.log.bind(console)), H = b.printErr || console.warn.bind(console);
      for (m in e) e.hasOwnProperty(m) && (b[m] = e[m]);
      var e = null, I = Array(1), J = 0, K = false;
      function assert(a, c) {
        a || C("Assertion failed: " + c);
      }
      var buffer, N, M, O, L = "undefined" != typeof TextDecoder ? new TextDecoder("utf8") : void 0;
      function ca(a, c, d) {
        var f = c + d;
        for (d = c; a[d] && !(f <= d); ) ++d;
        if (16 < d - c && a.subarray && L) return L.decode(a.subarray(c, d));
        for (f = ""; c < d; ) {
          var h, p, g = a[c++];
          128 & g ? (h = 63 & a[c++], 192 == (224 & g) ? f += String.fromCharCode((31 & g) << 6 | h) : (p = 63 & a[c++], (g = 224 == (240 & g) ? (15 & g) << 12 | h << 6 | p : (7 & g) << 18 | h << 12 | p << 6 | 63 & a[c++]) < 65536 ? f += String.fromCharCode(g) : (g -= 65536, f += String.fromCharCode(55296 | g >> 10, 56320 | 1023 & g)))) : f += String.fromCharCode(g);
        }
        return f;
      }
      function da(a, c) {
        return a ? ca(M, a, c) : "";
      }
      function ea(a) {
        return 0 < a % 16777216 && (a += 16777216 - a % 16777216), a;
      }
      function fa(a) {
        buffer = a, b.HEAP8 = N = new Int8Array(a), b.HEAP16 = new Int16Array(a), b.HEAP32 = O = new Int32Array(a), b.HEAPU8 = M = new Uint8Array(a), b.HEAPU16 = new Uint16Array(a), b.HEAPU32 = new Uint32Array(a), b.HEAPF32 = new Float32Array(a), b.HEAPF64 = new Float64Array(a);
      }
      "undefined" != typeof TextDecoder && new TextDecoder("utf-16le");
      n = b.TOTAL_MEMORY || 16777216;
      function P(a) {
        for (; 0 < a.length; ) {
          var d, c = a.shift();
          "function" == typeof c ? c() : "number" == typeof (d = c.C) ? void 0 === c.w ? b.dynCall_v(d) : b.dynCall_vi(d, c.w) : d(void 0 === c.w ? null : c.w);
        }
      }
      n = (buffer = b.buffer || new ArrayBuffer(n)).byteLength, fa(buffer), O[1052] = 5247296;
      var ia = [], ja = [], ka = [], la = [];
      Math.imul && -5 === Math.imul(4294967295, 5) || (Math.imul = function(a, c) {
        var d = 65535 & a, f = 65535 & c;
        return d * f + ((a >>> 16) * f + d * (c >>> 16) << 16) | 0;
      }), Math.clz32 || (Math.clz32 = function(a) {
        var c = 32, d = a >> 16;
        return d && (c -= 16, a = d), (d = a >> 8) && (c -= 8, a = d), (d = a >> 4) && (c -= 4, a = d), (d = a >> 2) && (c -= 2, a = d), a >> 1 ? c - 2 : c - a;
      }), Math.trunc || (Math.trunc = function(a) {
        return a < 0 ? Math.ceil(a) : Math.floor(a);
      });
      var Q = 0, S = null, T = null;
      function C(a) {
        throw b.onAbort && b.onAbort(a), G(a), H(a), K = true, "abort(" + a + "). Build with -s ASSERTIONS=1 for more info.";
      }
      b.preloadedImages = {}, b.preloadedAudios = {};
      var E = null, U = "data:application/octet-stream;base64,";
      function na(a) {
        return a.replace(/\b__Z[\w\d_]+/g, function(a2) {
          return a2 == a2 ? a2 : a2 + " [" + a2 + "]";
        });
      }
      function oa() {
        var a = Error();
        if (!a.stack) {
          try {
            throw Error(0);
          } catch (c) {
            a = c;
          }
          if (!a.stack) return "(no stack trace available)";
        }
        return a.stack.toString();
      }
      var V = [
        null,
        [],
        []
      ];
      function W(a, c) {
        var d = V[a];
        0 === c || 10 === c ? ((1 === a ? G : H)(ca(d, 0)), d.length = 0) : d.push(c);
      }
      function pa(a, c, d, f) {
        try {
          for (var g = 0, h = 0; h < d; h++) {
            for (var p = O[c + 8 * h >> 2], k = O[c + (8 * h + 4) >> 2], y = 0; y < k; y++) W(a, M[p + y]);
            g += k;
          }
          return O[f >> 2] = g, 0;
        } catch (R) {
          return "undefined" != typeof FS && R instanceof FS.A || C(R), R.B;
        }
      }
      function qa() {
        return N.length;
      }
      function ra(a) {
        try {
          var c = new ArrayBuffer(a);
          if (c.byteLength == a) return new Int8Array(c).set(N), sa(c), fa(c), 1;
        } catch (d) {
        }
      }
      var ta = !(E = "data:application/octet-stream;base64,AAAAAAAAAAARAAoAERERAAAAAAUAAAAAAAAJAAAAAAsAAAAAAAAAABEADwoREREDCgcAARMJCwsAAAkGCwAACwAGEQAAABEREQAAAAAAAAAAAAAAAAAAAAALAAAAAAAAAAARAAoKERERAAoAAAIACQsAAAAJAAsAAAsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAADAAAAAAMAAAAAAkMAAAAAAAMAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAA0AAAAEDQAAAAAJDgAAAAAADgAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAPAAAAAA8AAAAACRAAAAAAABAAABAAABIAAAASEhIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEgAAABISEgAAAAAAAAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsAAAAAAAAAAAAAAAoAAAAACgAAAAAJCwAAAAAACwAACwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAMAAAAAAwAAAAACQwAAAAAAAwAAAwAADAxMjM0NTY3ODlBQkNERUYFAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAgAAABgKAAAABAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAK/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBbiBlcnJvciBvY2N1cnJlZCBpbiB0aGUgaW50ZXJwb2xhdGlvbiBmb3IgYmxlbmQgc2hhcGVzLiBDb21iaW5hdGlvbkNvdW50IGlzICVkLgBbQ1NNXSBbRV1XYXJwRGVmb3JtZXI6OlRyYW5zZm9ybVRhcmdldCgpIGVycm9yLiBbJWRdIHAwMT0oJS40ZiAsICUuNGYpCgBbQ1NNXSBbRV1Jbml0aWFsaXplRGVmb3JtZXJzKCk6IFVua25vd24gRGVmb3JtZXIgVHlwZS4KAExpdmUyRCBDdWJpc20gU0RLIENvcmUgVmVyc2lvbiAlZC4lZC4lZABNT0MzAFtDU01dIFtFXWNzbVJldml2ZU1vY0luUGxhY2UgaXMgZmFpbGVkLiBDb3JydXB0ZWQgIG1vYzMgZmlsZS4KAFtDU01dIFtFXWNzbVJldml2ZU1vY0luUGxhY2UgaXMgZmFpbGVkLiBUaGUgQ29yZSB1bnN1cHBvcnQgbGF0ZXIgdGhhbiBtb2MzIHZlcjpbJWRdLiBUaGlzIG1vYzMgdmVyIGlzIFslZF0uCgBbQ1NNXSBbRV1jc21HZXRNb2NWZXJzaW9uIGlzIGZhaWxlZC4gQ29ycnVwdGVkIG1vYzMgZmlsZS4KAFtDU01dIFtFXSVzOiAlcwoAY3NtR2V0TW9jVmVyc2lvbgAiYWRkcmVzcyIgaXMgbnVsbC4AY3NtUmV2aXZlTW9jSW5QbGFjZQAiYWRkcmVzcyIgYWxpZ25tZW50IGlzIGludmFsaWQuACJzaXplIiBpcyBpbnZhbGlkLgBjc21SZWFkQ2FudmFzSW5mbwAibW9kZWwiIGlzIGludmFsaWQuACJvdXRTaXplSW5QaXhlbHMiIGlzIG51bGwuACJvdXRPcmlnaW5JblBpeGVscyIgaXMgbnVsbC4AIm91dFBpeGVsc1BlclVuaXQiIGlzIG51bGwuAGNzbUdldFNpemVvZk1vZGVsACJtb2MiIGlzIGludmFsaWQuAGNzbUluaXRpYWxpemVNb2RlbEluUGxhY2UAInNpemUiIGlzIGludmFsaWQAY3NtVXBkYXRlTW9kZWwAY3NtR2V0UGFyYW1ldGVyQ291bnQAY3NtR2V0UGFyYW1ldGVySWRzAGNzbUdldFBhcmFtZXRlclR5cGVzAGNzbUdldFBhcmFtZXRlck1pbmltdW1WYWx1ZXMAY3NtR2V0UGFyYW1ldGVyTWF4aW11bVZhbHVlcwBjc21HZXRQYXJhbWV0ZXJEZWZhdWx0VmFsdWVzAGNzbUdldFBhcmFtZXRlclZhbHVlcwBjc21HZXRQYXJ0Q291bnQAY3NtR2V0UGFydElkcwBjc21HZXRQYXJ0T3BhY2l0aWVzAGNzbUdldFBhcnRQYXJlbnRQYXJ0SW5kaWNlcwBjc21HZXREcmF3YWJsZUNvdW50AGNzbUdldERyYXdhYmxlSWRzAGNzbUdldERyYXdhYmxlQ29uc3RhbnRGbGFncwBjc21HZXREcmF3YWJsZUR5bmFtaWNGbGFncwBjc21HZXREcmF3YWJsZVRleHR1cmVJbmRpY2VzAGNzbUdldERyYXdhYmxlRHJhd09yZGVycwBjc21HZXREcmF3YWJsZVJlbmRlck9yZGVycwBjc21HZXREcmF3YWJsZU9wYWNpdGllcwBjc21HZXREcmF3YWJsZU1hc2tDb3VudHMAY3NtR2V0RHJhd2FibGVNYXNrcwBjc21HZXREcmF3YWJsZVZlcnRleENvdW50cwBjc21HZXREcmF3YWJsZVZlcnRleFBvc2l0aW9ucwBjc21HZXREcmF3YWJsZVZlcnRleFV2cwBjc21HZXREcmF3YWJsZUluZGV4Q291bnRzAGNzbUdldERyYXdhYmxlSW5kaWNlcwBjc21HZXREcmF3YWJsZU11bHRpcGx5Q29sb3JzAGNzbUdldERyYXdhYmxlU2NyZWVuQ29sb3JzAGNzbUdldERyYXdhYmxlUGFyZW50UGFydEluZGljZXMAY3NtUmVzZXREcmF3YWJsZUR5bmFtaWNGbGFncwBjc21HZXRQYXJhbWV0ZXJLZXlDb3VudHMAY3NtR2V0UGFyYW1ldGVyS2V5VmFsdWVzAFtDU01dIFtXXVJvdGF0aW9uRGVmb3JtZXI6IE5vdCBmb3VuZCB0cmFuc2Zvcm1lZCBEaXJlY3Rpb24uCgBbQ1NNXSBbRV1VcGRhdGVEZWZvcm1lckhpZXJhcmNoeSgpOiBVbmtub3duIERlZm9ybWVyIFR5cGUuCgAlcwoALSsgICAwWDB4AChudWxsKQAtMFgrMFggMFgtMHgrMHggMHgAaW5mAElORgBuYW4ATkFOAC4=");
      function D(a) {
        for (var c = [], d = 0; d < a.length; d++) {
          var f = a[d];
          255 < f && (ta && assert(false, "Character code " + f + " (" + String.fromCharCode(f) + ")  at offset " + d + " not in 0x00-0xFF."), f &= 255), c.push(String.fromCharCode(f));
        }
        return c.join("");
      }
      var ua = "function" == typeof atob ? atob : function(a) {
        var c = "", d = 0;
        a = a.replace(/[^A-Za-z0-9\+\/=]/g, "");
        do {
          var f = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(a.charAt(d++)), g = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(a.charAt(d++)), h = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(a.charAt(d++)), p = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(a.charAt(d++)), f = f << 2 | g >> 4, g = (15 & g) << 4 | h >> 2, k = (3 & h) << 6 | p;
        } while (c += String.fromCharCode(f), 64 !== h && (c += String.fromCharCode(g)), 64 !== p && (c += String.fromCharCode(k)), d < a.length);
        return c;
      };
      function B(a) {
        if (String.prototype.startsWith ? a.startsWith(U) : 0 === a.indexOf(U)) {
          if (a = a.slice(U.length), "boolean" == typeof r && r) {
            try {
              var c = Buffer.from(a, "base64");
            } catch (h) {
              c = new Buffer(a, "base64");
            }
            var d = new Uint8Array(c.buffer, c.byteOffset, c.byteLength);
          } else try {
            for (var f = ua(a), g = new Uint8Array(f.length), c = 0; c < f.length; ++c) g[c] = f.charCodeAt(c);
            d = g;
          } catch (h) {
            throw Error("Converting base64 string to bytes failed.");
          }
          return d;
        }
      }
      var F, Ca, Y2, q = (function(global, env, buffer2) {
        var a = new global.Int8Array(buffer2), b2 = new global.Int16Array(buffer2), c = new global.Int32Array(buffer2), d = new global.Uint8Array(buffer2), e2 = new global.Uint16Array(buffer2), f = new global.Float32Array(buffer2), g = new global.Float64Array(buffer2), h = 0 | env.v, q2 = global.Math.floor, r2 = global.Math.pow, s = global.Math.cos, t2 = global.Math.sin, u2 = global.Math.atan2, v2 = global.Math.imul, w2 = global.Math.clz32, x2 = env.a, y = env.b, z2 = env.c, A2 = env.d, B2 = env.e, C2 = env.f, D2 = env.g, E2 = env.h, F2 = env.i, G2 = env.j, H2 = env.k, I2 = env.l, J2 = env.m, S2 = 4416;
        function ea2(a2) {
          var b3, d2, g2, h2, i, j, n2, o, p, q3, r3, s2, t3, u3, v3, w3, x3, y2, k = 0, l = 0, m2 = 0 | c[(a2 |= 0) + 500 >> 2];
          if (!((0 | m2) <= 0)) {
            n2 = 0 | c[a2 + 504 >> 2], o = 0 | c[a2 + 444 >> 2], d2 = 0 | c[a2 + 536 >> 2], l = 0;
            do {
              if (g2 = 0 | c[n2 + (24 * l | 0) + 12 >> 2], h2 = 0 | c[o + (c[n2 + (24 * l | 0) + 4 >> 2] << 2) >> 2], i = 0 | c[o + (c[n2 + (24 * l | 0) + 8 >> 2] << 2) >> 2], j = 0 | c[n2 + (24 * l | 0) + 16 >> 2], a2 = 0 | c[n2 + (24 * l | 0) + 20 >> 2], b3 = +f[d2 + (l << 2) >> 2], 0 < (0 | g2))
                for (k = 0; x3 = +f[j + (k << 2) >> 2], s2 = +f[j + ((p = 1 | k) << 2) >> 2], w3 = (0 | e2[a2 + (k << 1) >> 1]) << 1 & 65534, v3 = +f[(y2 = h2 + (w3 << 2) | 0) >> 2], r3 = +f[(w3 = h2 + ((1 | w3) << 2) | 0) >> 2], p = (0 | e2[a2 + (p << 1) >> 1]) << 1 & 65534, u3 = +f[(t3 = i + (p << 2) | 0) >> 2], q3 = +f[(p = i + ((1 | p) << 2) | 0) >> 2], f[y2 >> 2] = v3 + x3 * (u3 - v3) * b3, f[w3 >> 2] = r3 + x3 * (q3 - r3) * b3, f[t3 >> 2] = u3 + s2 * (v3 - u3) * b3, f[p >> 2] = q3 + s2 * (r3 - q3) * b3, (0 | (k = k + 2 | 0)) < (0 | g2); ) ;
            } while ((0 | (l = l + 1 | 0)) != (0 | m2));
          }
        }
        function fa2(a2) {
          var b3 = 0 | c[(a2 |= 0) >> 2];
          (0 | d[4 + b3 >> 0]) < 4 || ga(a2, 0 | c[a2 + 596 >> 2], 0 | c[a2 + 600 >> 2], 0 | c[984 + b3 >> 2], 0 | c[a2 + 152 >> 2], 0 | c[796 + b3 >> 2]);
        }
        function ga(a2, b3, d2, e3, g2, h2) {
          a2 |= 0, e3 |= 0, g2 |= 0, h2 |= 0;
          var l, o, p, q3, r3, s2, t3, u3, w3, i = 0, j = 0, k = 0, m2 = 0, n2 = 0, v3 = S2;
          if (S2 = S2 + 16 | 0, u3 = v3 + 8 | 0, t3 = v3, s2 = (d2 |= 0) + (12 * (b3 |= 0) | 0) | 0, (0 | b3) <= 0) S2 = v3;
          else {
            do {
              b3 = 0 | c[d2 >> 2], o = 0 | c[g2 + (b3 << 2) >> 2], q3 = (b3 = 0 | c[h2 + (b3 << 2) >> 2]) << 1, n2 = 0 | c[d2 + 4 >> 2], i = 0 | c[d2 + 8 >> 2], p = 0 | c[1028 + (0 | c[a2 >> 2]) >> 2], r3 = i + (48 * n2 | 0) | 0;
              a: do {
                if (0 < (0 | n2)) {
                  if ((0 | b3) <= 0) {
                    for (; ; )
                      if (3 <= (b3 = 0 | c[i + 8 >> 2]) >>> 0 && (c[u3 >> 2] = b3, ia2(0, 784, u3)), r3 >>> 0 <= (i = i + 48 | 0) >>> 0) break a;
                  }
                  do {
                    j = e3 + (c[i + 4 >> 2] << 2) | 0, b3 = 0 | c[i + 8 >> 2];
                    b: do {
                      if (0 | b3) switch (n2 = p + (c[j + (c[i + 12 >> 2] << 2) >> 2] << 2) | 0, 0 | b3) {
                        case 1:
                          for (j = i + 20 | 0, b3 = i + 44 | 0, k = 0; f[(m2 = o + (k << 2) | 0) >> 2] = +f[m2 >> 2] + +f[b3 >> 2] * (+f[n2 + (k << 2) >> 2] * +f[j >> 2]), (0 | (k = k + 1 | 0)) != (0 | q3); ) ;
                          break;
                        case 2:
                          for (j = p + (c[j + (c[i + 16 >> 2] << 2) >> 2] << 2) | 0, k = i + 20 | 0, l = i + 24 | 0, b3 = i + 44 | 0, m2 = 0; f[(w3 = o + (m2 << 2) | 0) >> 2] = +f[w3 >> 2] + +f[b3 >> 2] * (+f[n2 + (m2 << 2) >> 2] * +f[k >> 2] + +f[j + (m2 << 2) >> 2] * +f[l >> 2]), (0 | (m2 = m2 + 1 | 0)) != (0 | q3); ) ;
                          break;
                        default:
                          c[t3 >> 2] = b3, ia2(0, 784, t3);
                          break b;
                      }
                    } while (0);
                  } while ((i = i + 48 | 0) >>> 0 < r3 >>> 0);
                }
              } while (0);
            } while ((d2 = d2 + 12 | 0) >>> 0 < s2 >>> 0);
            S2 = v3;
          }
        }
        function ha(a2) {
          var b3 = 0 | c[(a2 |= 0) >> 2];
          (0 | d[4 + b3 >> 0]) < 4 || ga(a2, 0 | c[a2 + 604 >> 2], 0 | c[a2 + 608 >> 2], 0 | c[1024 + b3 >> 2], 0 | c[a2 + 444 >> 2], 0 | c[892 + b3 >> 2]);
        }
        function ia2(a2, b3, d2) {
          a2 |= 0, b3 |= 0, d2 |= 0;
          var e3, f2, g2 = S2;
          S2 = S2 + 272 | 0, a2 = g2 + 16 | 0, f2 = g2, S2 = ((e3 = 0 | c[904]) && (c[f2 >> 2] = d2, _b(a2, b3, f2), Z2[1 & e3](a2)), g2);
        }
        function ma(b3, d2, e3) {
          e3 |= 0;
          var m2, f2 = 0, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, n2 = 0, o = 0, p = 0, o = 0 | a[(b3 |= 0) + 4 >> 0];
          if (c[(d2 |= 0) >> 2] = 628, p = 0 | c[(n2 = b3 + 704 | 0) >> 2], 0 < (0 | (j = 0 | c[p >> 2]))) {
            for (f2 = 0 | c[b3 + 1048 >> 2], g2 = 0 | c[b3 + 720 >> 2], i = h2 = 0; i = (1 << c[f2 + (c[g2 + (h2 << 2) >> 2] << 2) >> 2]) + i | 0, (0 | (h2 = h2 + 1 | 0)) != (0 | j); ) ;
            f2 = i << 2;
          } else f2 = 0;
          if (c[d2 + 4 >> 2] = 12 * j, c[d2 + 8 >> 2] = c[p >> 2] << 2, c[d2 + 12 >> 2] = c[p >> 2] << 2, c[d2 + 16 >> 2] = c[p >> 2] << 2, c[d2 + 20 >> 2] = c[p >> 2] << 2, c[d2 + 24 >> 2] = c[p >> 2] << 2, c[d2 + 28 >> 2] = f2, c[d2 + 32 >> 2] = c[p >> 2] << 2, c[d2 + 36 >> 2] = f2, c[d2 + 40 >> 2] = f2, c[d2 + 44 >> 2] = c[(m2 = p + 4 | 0) >> 2] << 5, c[d2 + 48 >> 2] = c[m2 >> 2] << 2, c[d2 + 52 >> 2] = c[m2 >> 2] << 2, c[d2 + 56 >> 2] = c[m2 >> 2] << 2, c[d2 + 60 >> 2] = c[m2 >> 2] << 4, c[d2 + 64 >> 2] = c[m2 >> 2] << 4, 0 < (0 | (l = 0 | c[(m2 = p + 8 | 0) >> 2]))) {
            for (g2 = 0 | c[b3 + 796 >> 2], h2 = 0 | c[b3 + 1048 >> 2], i = 0 | c[b3 + 780 >> 2], f2 = k = j = 0; f2 = (15 + (c[g2 + (j << 2) >> 2] << 3) & -16) + f2 | 0, k = (1 << c[h2 + (c[i + (j << 2) >> 2] << 2) >> 2]) + k | 0, (0 | (j = j + 1 | 0)) != (0 | l); ) ;
            g2 = k << 2;
          } else f2 = g2 = 0;
          if (c[d2 + 68 >> 2] = 24 * l, c[d2 + 72 >> 2] = c[m2 >> 2] << 2, c[d2 + 76 >> 2] = c[m2 >> 2] << 2, c[d2 + 80 >> 2] = c[m2 >> 2] << 2, c[d2 + 84 >> 2] = f2, c[d2 + 88 >> 2] = c[m2 >> 2] << 4, c[d2 + 92 >> 2] = c[m2 >> 2] << 4, c[d2 + 96 >> 2] = c[m2 >> 2] << 2, c[d2 + 100 >> 2] = g2, c[d2 + 104 >> 2] = c[m2 >> 2] << 2, c[d2 + 108 >> 2] = g2, c[d2 + 112 >> 2] = g2, c[d2 + 116 >> 2] = g2, c[d2 + 120 >> 2] = g2, c[d2 + 124 >> 2] = g2, c[d2 + 128 >> 2] = g2, c[d2 + 132 >> 2] = g2, c[d2 + 136 >> 2] = g2, c[d2 + 140 >> 2] = g2, c[d2 + 144 >> 2] = c[m2 >> 2] << 2, c[d2 + 148 >> 2] = c[m2 >> 2] << 2, c[d2 + 152 >> 2] = c[m2 >> 2] << 2, c[d2 + 156 >> 2] = c[m2 >> 2] << 2, c[d2 + 160 >> 2] = c[m2 >> 2] << 2, c[d2 + 164 >> 2] = c[m2 >> 2] << 2, 0 < (0 | (j = 0 | c[(k = p + 12 | 0) >> 2]))) {
            for (f2 = 0 | c[b3 + 1048 >> 2], g2 = 0 | c[b3 + 812 >> 2], i = h2 = 0; i = (1 << c[f2 + (c[g2 + (h2 << 2) >> 2] << 2) >> 2]) + i | 0, (0 | (h2 = h2 + 1 | 0)) != (0 | j); ) ;
            f2 = i << 2;
          } else f2 = 0;
          if (c[d2 + 168 >> 2] = 12 * j, c[d2 + 172 >> 2] = c[k >> 2] << 2, c[d2 + 176 >> 2] = c[k >> 2] << 2, c[d2 + 180 >> 2] = c[k >> 2] << 2, c[d2 + 184 >> 2] = c[k >> 2] << 2, c[d2 + 188 >> 2] = c[k >> 2] << 2, c[d2 + 192 >> 2] = c[k >> 2] << 2, c[d2 + 196 >> 2] = c[k >> 2] << 2, c[d2 + 200 >> 2] = c[k >> 2] << 2, c[d2 + 204 >> 2] = c[k >> 2] << 4, c[d2 + 208 >> 2] = c[k >> 2] << 4, c[d2 + 212 >> 2] = c[k >> 2] << 2, c[d2 + 216 >> 2] = f2, c[d2 + 220 >> 2] = c[k >> 2] << 2, c[d2 + 224 >> 2] = f2, c[d2 + 228 >> 2] = f2, c[d2 + 232 >> 2] = f2, c[d2 + 236 >> 2] = f2, c[d2 + 240 >> 2] = f2, c[d2 + 244 >> 2] = f2, c[d2 + 248 >> 2] = f2, c[d2 + 252 >> 2] = f2, c[d2 + 256 >> 2] = f2, c[d2 + 260 >> 2] = f2, c[d2 + 264 >> 2] = f2, c[d2 + 268 >> 2] = f2, c[d2 + 272 >> 2] = c[k >> 2] << 2, c[d2 + 276 >> 2] = c[k >> 2] << 2, c[d2 + 280 >> 2] = c[k >> 2] << 2, c[d2 + 284 >> 2] = c[k >> 2] << 2, c[d2 + 288 >> 2] = c[k >> 2] << 2, c[d2 + 292 >> 2] = c[k >> 2] << 2, 0 < (0 | (l = 0 | c[(m2 = p + 16 | 0) >> 2]))) {
            for (g2 = 0 | c[b3 + 892 >> 2], h2 = 0 | c[b3 + 1048 >> 2], i = 0 | c[b3 + 852 >> 2], f2 = k = j = 0; f2 = (15 + (c[g2 + (j << 2) >> 2] << 3) & -16) + f2 | 0, k = (1 << c[h2 + (c[i + (j << 2) >> 2] << 2) >> 2]) + k | 0, (0 | (j = j + 1 | 0)) != (0 | l); ) ;
            g2 = k << 2;
          } else f2 = g2 = 0;
          if (c[d2 + 296 >> 2] = 20 * l, c[d2 + 300 >> 2] = c[m2 >> 2] << 2, c[d2 + 304 >> 2] = c[m2 >> 2], c[d2 + 308 >> 2] = c[m2 >> 2] << 2, c[d2 + 312 >> 2] = c[m2 >> 2] << 2, c[d2 + 316 >> 2] = c[m2 >> 2] << 2, c[d2 + 320 >> 2] = f2, c[d2 + 324 >> 2] = c[m2 >> 2] << 2, c[d2 + 328 >> 2] = c[m2 >> 2] << 4, c[d2 + 332 >> 2] = c[m2 >> 2] << 4, c[d2 + 336 >> 2] = c[m2 >> 2] << 2, c[d2 + 340 >> 2] = c[m2 >> 2] << 2, c[d2 + 344 >> 2] = c[m2 >> 2] << 2, c[d2 + 348 >> 2] = c[m2 >> 2] << 4, c[d2 + 352 >> 2] = c[m2 >> 2] << 4, c[d2 + 356 >> 2] = c[m2 >> 2] << 2, c[d2 + 360 >> 2] = g2, c[d2 + 364 >> 2] = c[m2 >> 2] << 2, c[d2 + 368 >> 2] = g2, c[d2 + 372 >> 2] = g2, c[d2 + 376 >> 2] = g2, c[d2 + 380 >> 2] = g2, c[d2 + 384 >> 2] = g2, c[d2 + 388 >> 2] = g2, c[d2 + 392 >> 2] = g2, c[d2 + 396 >> 2] = g2, c[d2 + 400 >> 2] = g2, c[d2 + 404 >> 2] = g2, c[d2 + 408 >> 2] = c[m2 >> 2] << 2, c[d2 + 412 >> 2] = c[m2 >> 2] << 2, c[d2 + 416 >> 2] = c[m2 >> 2] << 2, c[d2 + 420 >> 2] = c[m2 >> 2] << 2, c[d2 + 424 >> 2] = c[m2 >> 2] << 2, c[d2 + 428 >> 2] = c[m2 >> 2] << 2, n2 = 0 | c[n2 >> 2], c[d2 + 432 >> 2] = 52 * (0 | c[(g2 = n2 + 20 | 0) >> 2]), f2 = (m2 = 3 < (255 & o)) ? 0 : c[g2 >> 2] << 2, c[d2 + 436 >> 2] = f2, c[d2 + 440 >> 2] = c[g2 >> 2] << 2, c[d2 + 444 >> 2] = 28 * (0 | c[n2 + 52 >> 2]), 0 < (0 | (j = 0 | c[p + 48 >> 2]))) {
            for (f2 = 0 | c[b3 + 1048 >> 2], i = h2 = g2 = 0; h2 = (o = 0 | c[f2 + (g2 << 2) >> 2]) + h2 | 0, i = (1 << o) + i | 0, (0 | (g2 = g2 + 1 | 0)) != (0 | j); ) ;
            g2 = h2 << 2, f2 = i << 2;
          } else f2 = g2 = 0;
          if (c[d2 + 448 >> 2] = 36 * j, c[d2 + 452 >> 2] = g2, c[d2 + 456 >> 2] = f2, c[d2 + 460 >> 2] = f2, c[d2 + 488 >> 2] = 28 * (0 | c[(g2 = p + 72 | 0) >> 2]), 0 < (0 | (g2 = 0 | c[g2 >> 2]))) {
            for (h2 = 0 | c[b3 + 1152 >> 2], i = 0 | c[b3 + 1160 >> 2], f2 = 0 | c[b3 + 1164 >> 2], l = k = j = 0; k = (0 | k) < (0 | (o = 0 | c[h2 + (j << 2) >> 2])) ? o : k, l = (0 | (o = (0 | c[i + (j << 2) >> 2]) - (0 | c[f2 + (j << 2) >> 2]) | 0)) < (0 | l) ? l : o + 1 | 0, (0 | (j = j + 1 | 0)) != (0 | g2); ) ;
            g2 = k << 2, f2 = l << 2;
          } else f2 = g2 = 0;
          if (c[d2 + 492 >> 2] = c[p + 76 >> 2] << 4, c[d2 + 496 >> 2] = f2, c[d2 + 500 >> 2] = g2, c[d2 + 504 >> 2] = f2, 0 < (0 | (j = 0 | c[(k = p + 80 | 0) >> 2]))) {
            for (f2 = 0 | c[b3 + 1048 >> 2], g2 = 0 | c[b3 + 1188 >> 2], i = h2 = 0; i = (1 << c[f2 + (c[g2 + (h2 << 2) >> 2] << 2) >> 2]) + i | 0, (0 | (h2 = h2 + 1 | 0)) != (0 | j); ) ;
            f2 = i << 2;
          } else f2 = 0;
          if (c[d2 + 508 >> 2] = 24 * j, c[d2 + 512 >> 2] = c[k >> 2] << 2, c[d2 + 516 >> 2] = c[k >> 2] << 2, c[d2 + 520 >> 2] = f2, c[d2 + 524 >> 2] = c[k >> 2] << 2, c[d2 + 528 >> 2] = f2, c[d2 + 532 >> 2] = f2, m2) {
            if (c[d2 + 464 >> 2] = 20 * (0 | c[n2 + 120 >> 2]), c[d2 + 468 >> 2] = 28 * (0 | c[n2 + 100 >> 2]), 0 < (0 | (i = 0 | c[p + 104 >> 2]))) {
              for (f2 = 0 | c[b3 + 1080 >> 2], h2 = g2 = 0; h2 = (0 | c[f2 + (g2 << 2) >> 2]) + h2 | 0, (0 | (g2 = g2 + 1 | 0)) != (0 | i); ) ;
              f2 = h2 << 2;
            } else f2 = 0;
            c[d2 + 472 >> 2] = 48 * i, c[d2 + 476 >> 2] = f2, c[d2 + 480 >> 2] = 12 * (0 | c[n2 + 108 >> 2]), c[d2 + 484 >> 2] = 12 * (0 | c[n2 + 112 >> 2]), f2 = g2 = c[d2 + 540 >> 2] = 0;
          } else {
            if (0 < (0 | (m2 = 0 | c[(n2 = p + 20 | 0) >> 2]))) {
              k = 0 | c[b3 + 948 >> 2], l = 0 | c[b3 + 952 >> 2], i = 0 | c[b3 + 1036 >> 2], f2 = j = 0;
              do {
                if (b3 = 0 | c[l + (j << 2) >> 2], h2 = (g2 = i + (c[k + (j << 2) >> 2] << 2) | 0) + (b3 << 2) | 0, 0 < (0 | b3))
                  for (; f2 = (0 | c[g2 >> 2]) + f2 | 0, (g2 = g2 + 4 | 0) >>> 0 < h2 >>> 0; ) ;
              } while ((0 | (j = j + 1 | 0)) != (0 | m2));
            } else f2 = 0;
            c[d2 + 540 >> 2] = m2 << 2, g2 = f2 << 2, f2 = c[n2 >> 2] << 2;
          }
          for (c[d2 + 536 >> 2] = f2, c[d2 + 544 >> 2] = g2, g2 = f2 = 0; g2 = (b3 = 15 + (0 | c[(p = d2 + (f2 << 2) | 0) >> 2]) & -16) + (c[p >> 2] = g2) | 0, 137 != (0 | (f2 = f2 + 1 | 0)); ) ;
          c[e3 >> 2] = g2;
        }
        function na2(b3, e3, g2) {
          b3 |= 0, e3 |= 0, g2 |= 0;
          var C3, D3, G3, J3, M2, V2, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, s2 = 0, t3 = 0, u3 = 0, v3 = 0, w3 = 0, x3 = 0, y2 = 0, z3 = 0, A3 = 0, B3 = 0, E3 = 0, F3 = 0, H3 = 0, I3 = 0, K2 = 0, L2 = 0, N2 = 0, O2 = 0, P2 = 0, Q2 = 0, R = 0, T2 = 0, U2 = 0, W3 = 0, X3 = 0, Y4 = 0, Z3 = 0, _2 = S2;
          if (S2 = S2 + 560 | 0, H3 = _2 + 552 | 0, h2 = (p = _2) + 556 | 0, Vc(0 | p, 0, 548), ma(b3, p, h2), g2 >>> 0 < (h2 = 0 | c[h2 >> 2]) >>> 0) return S2 = _2, (Z3 = 0) | Z3;
          if (Vc(0 | e3, 0, 0 | h2), Z3 = e3 + (0 | c[p >> 2]) | 0, c[(D3 = Z3 + 8 | 0) >> 2] = e3 + (0 | c[p + 4 >> 2]), c[Z3 + 40 >> 2] = e3 + (0 | c[p + 8 >> 2]), c[Z3 + 44 >> 2] = e3 + (0 | c[p + 12 >> 2]), c[Z3 + 48 >> 2] = e3 + (0 | c[p + 16 >> 2]), c[(E3 = Z3 + 52 | 0) >> 2] = e3 + (0 | c[p + 20 >> 2]), c[(F3 = Z3 + 16 | 0) >> 2] = e3 + (0 | c[p + 24 >> 2]), c[Z3 + 24 >> 2] = e3 + (0 | c[p + 28 >> 2]), c[Z3 + 28 >> 2] = e3 + (0 | c[p + 32 >> 2]), c[Z3 + 32 >> 2] = e3 + (0 | c[p + 36 >> 2]), c[Z3 + 36 >> 2] = e3 + (0 | c[p + 40 >> 2]), j = 0 | c[(Y4 = b3 + 704 | 0) >> 2], c[(G3 = Z3 + 308 | 0) >> 2] = e3 + (0 | c[p + 44 >> 2]), c[Z3 + 312 >> 2] = e3 + (0 | c[p + 48 >> 2]), c[Z3 + 316 >> 2] = e3 + (0 | c[p + 52 >> 2]), c[Z3 + 320 >> 2] = e3 + (0 | c[p + 56 >> 2]), c[Z3 + 324 >> 2] = e3 + (0 | c[p + 60 >> 2]), c[Z3 + 328 >> 2] = e3 + (0 | c[p + 64 >> 2]), c[(L2 = Z3 + 60 | 0) >> 2] = e3 + (0 | c[p + 68 >> 2]), c[Z3 + 144 >> 2] = e3 + (0 | c[p + 72 >> 2]), c[Z3 + 148 >> 2] = e3 + (0 | c[p + 76 >> 2]), h2 = e3 + (0 | c[p + 80 >> 2]) | 0, c[(k = Z3 + 152 | 0) >> 2] = h2, 0 < (0 | (j = 0 | c[j + 8 >> 2])) && (l = e3 + (0 | c[p + 84 >> 2]) | 0, m2 = b3 + 796 | 0, c[h2 >> 2] = l, 1 != (0 | j)))
            for (h2 = 0, i = 1, g2 = l; ; ) {
              if (g2 = g2 + (15 + (c[(0 | c[m2 >> 2]) + (h2 << 2) >> 2] << 3) & -16) | 0, c[(0 | c[k >> 2]) + (i << 2) >> 2] = g2, (0 | j) <= (0 | (h2 = i + 1 | 0))) break;
              W3 = i, i = h2, h2 = W3;
            }
          if (c[Z3 + 156 >> 2] = e3 + (0 | c[p + 88 >> 2]), c[Z3 + 160 >> 2] = e3 + (0 | c[p + 92 >> 2]), c[(I3 = Z3 + 68 | 0) >> 2] = e3 + (0 | c[p + 96 >> 2]), c[Z3 + 76 >> 2] = e3 + (0 | c[p + 100 >> 2]), c[Z3 + 80 >> 2] = e3 + (0 | c[p + 104 >> 2]), c[Z3 + 84 >> 2] = e3 + (0 | c[p + 108 >> 2]), c[Z3 + 88 >> 2] = e3 + (0 | c[p + 112 >> 2]), c[Z3 + 92 >> 2] = e3 + (0 | c[p + 116 >> 2]), c[Z3 + 96 >> 2] = e3 + (0 | c[p + 120 >> 2]), c[Z3 + 100 >> 2] = e3 + (0 | c[p + 124 >> 2]), c[Z3 + 104 >> 2] = e3 + (0 | c[p + 128 >> 2]), c[Z3 + 108 >> 2] = e3 + (0 | c[p + 132 >> 2]), c[Z3 + 112 >> 2] = e3 + (0 | c[p + 136 >> 2]), c[Z3 + 116 >> 2] = e3 + (0 | c[p + 140 >> 2]), c[Z3 + 120 >> 2] = e3 + (0 | c[p + 144 >> 2]), c[Z3 + 124 >> 2] = e3 + (0 | c[p + 148 >> 2]), c[Z3 + 128 >> 2] = e3 + (0 | c[p + 152 >> 2]), c[Z3 + 132 >> 2] = e3 + (0 | c[p + 156 >> 2]), c[Z3 + 136 >> 2] = e3 + (0 | c[p + 160 >> 2]), c[Z3 + 140 >> 2] = e3 + (0 | c[p + 164 >> 2]), c[(J3 = Z3 + 168 | 0) >> 2] = e3 + (0 | c[p + 168 >> 2]), c[Z3 + 264 >> 2] = e3 + (0 | c[p + 172 >> 2]), c[Z3 + 268 >> 2] = e3 + (0 | c[p + 176 >> 2]), c[Z3 + 272 >> 2] = e3 + (0 | c[p + 180 >> 2]), c[Z3 + 276 >> 2] = e3 + (0 | c[p + 184 >> 2]), c[Z3 + 280 >> 2] = e3 + (0 | c[p + 188 >> 2]), c[Z3 + 284 >> 2] = e3 + (0 | c[p + 192 >> 2]), c[Z3 + 288 >> 2] = e3 + (0 | c[p + 196 >> 2]), c[Z3 + 292 >> 2] = e3 + (0 | c[p + 200 >> 2]), c[Z3 + 296 >> 2] = e3 + (0 | c[p + 204 >> 2]), c[Z3 + 300 >> 2] = e3 + (0 | c[p + 208 >> 2]), c[(K2 = Z3 + 176 | 0) >> 2] = e3 + (0 | c[p + 212 >> 2]), c[Z3 + 184 >> 2] = e3 + (0 | c[p + 216 >> 2]), c[Z3 + 188 >> 2] = e3 + (0 | c[p + 220 >> 2]), c[Z3 + 192 >> 2] = e3 + (0 | c[p + 224 >> 2]), c[Z3 + 196 >> 2] = e3 + (0 | c[p + 228 >> 2]), c[Z3 + 200 >> 2] = e3 + (0 | c[p + 232 >> 2]), c[Z3 + 204 >> 2] = e3 + (0 | c[p + 236 >> 2]), c[Z3 + 208 >> 2] = e3 + (0 | c[p + 240 >> 2]), c[Z3 + 212 >> 2] = e3 + (0 | c[p + 244 >> 2]), c[Z3 + 216 >> 2] = e3 + (0 | c[p + 248 >> 2]), c[Z3 + 220 >> 2] = e3 + (0 | c[p + 252 >> 2]), c[Z3 + 224 >> 2] = e3 + (0 | c[p + 256 >> 2]), c[Z3 + 228 >> 2] = e3 + (0 | c[p + 260 >> 2]), c[Z3 + 232 >> 2] = e3 + (0 | c[p + 264 >> 2]), c[Z3 + 236 >> 2] = e3 + (0 | c[p + 268 >> 2]), c[Z3 + 240 >> 2] = e3 + (0 | c[p + 272 >> 2]), c[Z3 + 244 >> 2] = e3 + (0 | c[p + 276 >> 2]), c[Z3 + 248 >> 2] = e3 + (0 | c[p + 280 >> 2]), c[Z3 + 252 >> 2] = e3 + (0 | c[p + 284 >> 2]), c[Z3 + 256 >> 2] = e3 + (0 | c[p + 288 >> 2]), c[Z3 + 260 >> 2] = e3 + (0 | c[p + 292 >> 2]), j = 0 | c[Y4 >> 2], c[(O2 = Z3 + 336 | 0) >> 2] = e3 + (0 | c[p + 296 >> 2]), c[Z3 + 424 >> 2] = e3 + (0 | c[p + 300 >> 2]), c[Z3 + 432 >> 2] = e3 + (0 | c[p + 304 >> 2]), c[Z3 + 436 >> 2] = e3 + (0 | c[p + 308 >> 2]), c[Z3 + 440 >> 2] = e3 + (0 | c[p + 312 >> 2]), h2 = e3 + (0 | c[p + 316 >> 2]) | 0, c[(k = Z3 + 444 | 0) >> 2] = h2, 0 < (0 | (j = 0 | c[j + 16 >> 2])) && (n2 = e3 + (0 | c[p + 320 >> 2]) | 0, o = b3 + 892 | 0, c[h2 >> 2] = n2, 1 != (0 | j)))
            for (h2 = 0, i = 1, g2 = n2; ; ) {
              if (g2 = g2 + (15 + (c[(0 | c[o >> 2]) + (h2 << 2) >> 2] << 3) & -16) | 0, c[(0 | c[k >> 2]) + (i << 2) >> 2] = g2, (0 | j) <= (0 | (h2 = i + 1 | 0))) break;
              W3 = i, i = h2, h2 = W3;
            }
          if (c[Z3 + 448 >> 2] = e3 + (0 | c[p + 324 >> 2]), c[(P2 = Z3 + 452 | 0) >> 2] = e3 + (0 | c[p + 328 >> 2]), c[(Q2 = Z3 + 456 | 0) >> 2] = e3 + (0 | c[p + 332 >> 2]), c[Z3 + 460 >> 2] = e3 + (0 | c[p + 336 >> 2]), c[Z3 + 464 >> 2] = e3 + (0 | c[p + 340 >> 2]), c[Z3 + 468 >> 2] = e3 + (0 | c[p + 344 >> 2]), c[Z3 + 472 >> 2] = e3 + (0 | c[p + 348 >> 2]), c[Z3 + 476 >> 2] = e3 + (0 | c[p + 352 >> 2]), c[(N2 = Z3 + 344 | 0) >> 2] = e3 + (0 | c[p + 356 >> 2]), c[Z3 + 352 >> 2] = e3 + (0 | c[p + 360 >> 2]), c[Z3 + 356 >> 2] = e3 + (0 | c[p + 364 >> 2]), c[Z3 + 360 >> 2] = e3 + (0 | c[p + 368 >> 2]), c[Z3 + 364 >> 2] = e3 + (0 | c[p + 372 >> 2]), c[Z3 + 368 >> 2] = e3 + (0 | c[p + 376 >> 2]), c[Z3 + 372 >> 2] = e3 + (0 | c[p + 380 >> 2]), c[Z3 + 376 >> 2] = e3 + (0 | c[p + 384 >> 2]), c[Z3 + 380 >> 2] = e3 + (0 | c[p + 388 >> 2]), c[Z3 + 384 >> 2] = e3 + (0 | c[p + 392 >> 2]), c[Z3 + 388 >> 2] = e3 + (0 | c[p + 396 >> 2]), c[Z3 + 392 >> 2] = e3 + (0 | c[p + 400 >> 2]), c[Z3 + 396 >> 2] = e3 + (0 | c[p + 404 >> 2]), c[Z3 + 400 >> 2] = e3 + (0 | c[p + 408 >> 2]), c[Z3 + 404 >> 2] = e3 + (0 | c[p + 412 >> 2]), c[Z3 + 408 >> 2] = e3 + (0 | c[p + 416 >> 2]), c[Z3 + 412 >> 2] = e3 + (0 | c[p + 420 >> 2]), c[Z3 + 416 >> 2] = e3 + (0 | c[p + 424 >> 2]), c[Z3 + 420 >> 2] = e3 + (0 | c[p + 428 >> 2]), A3 = 0 | c[p + 436 >> 2], C3 = 0 | c[p + 440 >> 2], c[(W3 = Z3 + 544 | 0) >> 2] = e3 + (0 | c[p + 432 >> 2]), c[(B3 = Z3 + 548 | 0) >> 2] = e3 + A3, c[(A3 = Z3 + 552 | 0) >> 2] = e3 + C3, c[(C3 = Z3 + 560 | 0) >> 2] = e3 + (0 | c[p + 444 >> 2]), h2 = 0 | c[Y4 >> 2], j = e3 + (0 | c[p + 448 >> 2]) | 0, c[(U2 = Z3 + 568 | 0) >> 2] = j, 0 < (0 | (h2 = 0 | c[h2 + 48 >> 2])))
            for (g2 = 0 | c[b3 + 1048 >> 2], k = e3 + (0 | c[p + 452 >> 2]) | 0, m2 = e3 + ((l = 0) | c[p + 456 >> 2]) | 0, o = e3 + (0 | c[p + 460 >> 2]) | 0; ; ) {
              if (c[j + (36 * l | 0) >> 2] = k, c[j + (36 * l | 0) + 16 >> 2] = m2, c[j + (36 * l | 0) + 20 >> 2] = o, n2 = 1 << (i = 0 | c[g2 + (l << 2) >> 2]), (0 | (l = l + 1 | 0)) == (0 | h2)) break;
              k = k + (i << 2) | 0, m2 = m2 + (n2 << 2) | 0, o = o + (n2 << 2) | 0;
            }
          if (h2 = 0 | c[Y4 >> 2], i = e3 + (0 | c[p + 488 >> 2]) | 0, c[(M2 = Z3 + 484 | 0) >> 2] = i, 0 < (0 | (h2 = 0 | c[h2 + 72 >> 2])))
            for (g2 = 0 | c[b3 + 1152 >> 2], k = e3 + ((j = 0) | c[p + 492 >> 2]) | 0; k = (c[i + (28 * j | 0) + 12 >> 2] = k) + (c[g2 + (j << 2) >> 2] << 4) | 0, (0 | (j = j + 1 | 0)) != (0 | h2); ) ;
          if (c[Z3 + 488 >> 2] = e3 + (0 | c[p + 496 >> 2]), c[Z3 + 492 >> 2] = e3 + (0 | c[p + 500 >> 2]), c[Z3 + 496 >> 2] = e3 + (0 | c[p + 504 >> 2]), c[(R = Z3 + 504 | 0) >> 2] = e3 + (0 | c[p + 508 >> 2]), c[Z3 + 536 >> 2] = e3 + (0 | c[p + 512 >> 2]), c[(T2 = Z3 + 512 | 0) >> 2] = e3 + (0 | c[p + 516 >> 2]), c[Z3 + 520 >> 2] = e3 + (0 | c[p + 520 >> 2]), c[Z3 + 524 >> 2] = e3 + (0 | c[p + 524 >> 2]), c[Z3 + 528 >> 2] = e3 + (0 | c[p + 528 >> 2]), c[Z3 + 532 >> 2] = e3 + (0 | c[p + 532 >> 2]), z3 = 3 < (0 | d[(V2 = b3 + 4 | 0) >> 0])) {
            if (c[Z3 + 576 >> 2] = e3 + (0 | c[p + 464 >> 2]), c[Z3 + 584 >> 2] = e3 + (0 | c[p + 468 >> 2]), h2 = 0 | c[p + 476 >> 2], j = 0 | c[Y4 >> 2], l = e3 + (0 | c[p + 472 >> 2]) | 0, c[Z3 + 592 >> 2] = l, 0 < (0 | (j = 0 | c[j + 104 >> 2])))
              for (k = 0 | c[b3 + 1080 >> 2], h2 = e3 + h2 | 0, g2 = 0; ; ) {
                if (c[l + (48 * g2 | 0) + 40 >> 2] = h2, (0 | (i = g2 + 1 | 0)) == (0 | j)) break;
                h2 = h2 + (c[k + (g2 << 2) >> 2] << 2) | 0, g2 = i;
              }
            c[Z3 + 600 >> 2] = e3 + (0 | c[p + 480 >> 2]), c[Z3 + 608 >> 2] = e3 + (0 | c[p + 484 >> 2]), g2 = 0 | c[Y4 >> 2], h2 = 0 | c[g2 + 20 >> 2];
          } else if (g2 = 0 | c[p + 536 >> 2], i = 0 | c[p + 544 >> 2], c[Z3 + 616 >> 2] = e3 + (0 | c[p + 540 >> 2]), c[(p = Z3 + 612 | 0) >> 2] = e3 + g2, g2 = 0 | c[Y4 >> 2], 0 < (0 | (h2 = 0 | c[g2 + 20 >> 2])))
            for (m2 = b3 + 948 | 0, n2 = b3 + 952 | 0, l = b3 + 1036 | 0, k = e3 + i | (o = 0); ; ) {
              if (h2 = 0 | c[(0 | c[m2 >> 2]) + (o << 2) >> 2], i = (y2 = 0 | c[(0 | c[n2 >> 2]) + (o << 2) >> 2]) + h2 | 0, 0 < (0 | y2)) {
                for (g2 = 0 | c[l >> 2], j = 0; j = (0 | c[g2 + (h2 << 2) >> 2]) + j | 0, (0 | (h2 = h2 + 1 | 0)) < (0 | i); ) ;
                h2 = (0 | c[p >> 2]) + (o << 2) | 0, j ? (g2 = k, i = j) : X3 = 27;
              } else h2 = (0 | c[p >> 2]) + (o << 2) | 0, X3 = 27;
              if (27 == (0 | X3) && (i = g2 = X3 = 0), c[h2 >> 2] = g2, g2 = 0 | c[Y4 >> 2], (0 | (h2 = 0 | c[g2 + 20 >> 2])) <= (0 | (o = o + 1 | 0))) break;
              k = k + (i << 2) | 0;
            }
          c[Z3 >> 2] = b3, c[Z3 + 620 >> 2] = 1, c[Z3 + 624 >> 2] = 1 & a[20 + (0 | c[b3 + 708 >> 2]) >> 0], k = (c[Z3 + 540 >> 2] = h2) + -1 | 0;
          a: do {
            if (0 < (0 | h2)) {
              if (e3 = 0 | c[W3 >> 2], q3 = 0 | c[b3 + 928 >> 2], s2 = 0 | c[b3 + 924 >> 2], u3 = 0 | c[b3 + 936 >> 2], v3 = 0 | c[b3 + 932 >> 2], w3 = 0 | c[b3 + 940 >> 2], x3 = 0 | c[b3 + 952 >> 2], y2 = b3 + 948 | 0, p = 0 | c[A3 >> 2], o = Z3 + 584 | 0, n2 = b3 + 956 | 0, !z3)
                for (; ; ) {
                  if (c[e3 + (52 * k | 0) >> 2] = 0, c[e3 + (52 * k | 0) + 4 >> 2] = c[(i = q3 + (k << 2) | 0) >> 2], c[e3 + (52 * k | 0) + 8 >> 2] = c[(A3 = s2 + (k << 2) | 0) >> 2], f[e3 + (52 * k | 0) + 12 >> 2] = +f[A3 >> 2] - +f[i >> 2], c[e3 + (52 * k | 0) + 16 >> 2] = c[u3 + (k << 2) >> 2], c[e3 + (52 * k | 0) + 44 >> 2] = c[(i = v3 + (k << 2) | 0) >> 2], t3 = +r2(0.10000000149011612, 0 | c[w3 + (k << 2) >> 2]), f[e3 + (52 * k | 0) + 20 >> 2] = t3, f[e3 + (52 * k | 0) + 24 >> 2] = 1.5 * t3, A3 = 0 | c[x3 + (k << 2) >> 2], j = (c[e3 + (52 * k | 0) + 32 >> 2] = A3) ? (0 | c[C3 >> 2]) + (28 * (0 | c[(0 | c[y2 >> 2]) + (k << 2) >> 2]) | 0) | 0 : 0, c[e3 + (52 * k | 0) + 28 >> 2] = j, c[e3 + (52 * k | 0) + 48 >> 2] = 1, c[p + (k << 2) >> 2] = c[i >> 2], !(0 < (0 | k))) break a;
                  k = k + -1 | 0;
                }
              for (l = 0 | c[b3 + 944 >> 2], m2 = 0 | c[b3 + 960 >> 2]; ; ) {
                if (c[e3 + (52 * k | 0) >> 2] = c[l + (k << 2) >> 2], c[e3 + (52 * k | 0) + 4 >> 2] = c[(j = q3 + (k << 2) | 0) >> 2], c[e3 + (52 * k | 0) + 8 >> 2] = c[(A3 = s2 + (k << 2) | 0) >> 2], f[e3 + (52 * k | 0) + 12 >> 2] = +f[A3 >> 2] - +f[j >> 2], c[e3 + (52 * k | 0) + 16 >> 2] = c[u3 + (k << 2) >> 2], c[e3 + (52 * k | 0) + 44 >> 2] = c[(j = v3 + (k << 2) | 0) >> 2], t3 = +r2(0.10000000149011612, 0 | c[w3 + (k << 2) >> 2]), f[e3 + (52 * k | 0) + 20 >> 2] = t3, f[e3 + (52 * k | 0) + 24 >> 2] = 1.5 * t3, A3 = 0 | c[x3 + (k << 2) >> 2], i = (c[e3 + (52 * k | 0) + 32 >> 2] = A3) ? (0 | c[C3 >> 2]) + (28 * (0 | c[(0 | c[y2 >> 2]) + (k << 2) >> 2]) | 0) | 0 : 0, c[e3 + (52 * k | 0) + 28 >> 2] = i, A3 = 0 | c[m2 + (k << 2) >> 2], i = (c[e3 + (52 * k | 0) + 40 >> 2] = A3) ? (0 | c[o >> 2]) + (28 * (0 | c[(0 | c[n2 >> 2]) + (k << 2) >> 2]) | 0) | 0 : 0, c[e3 + (52 * k | 0) + 36 >> 2] = i, c[e3 + (52 * k | 0) + 48 >> 2] = 1, c[p + (k << 2) >> 2] = c[j >> 2], !(0 < (0 | k))) break;
                k = k + -1 | 0;
              }
            }
          } while (0);
          if (z3 ? (c[B3 >> 2] = c[b3 + 944 >> 2], l = g2, m2 = b3) : (Vc(0 | c[B3 >> 2], 0, h2 << 2 | 0), m2 = 0 | c[Z3 >> 2], l = 0 | c[m2 + 704 >> 2]), h2 = 0 | c[l + 52 >> 2], 0 < (0 | (c[Z3 + 556 >> 2] = h2)))
            for (g2 = 0 | c[C3 >> 2], i = 0 | c[m2 + 1036 >> 2], j = 0 | c[m2 + 1132 >> 2], k = 0 | c[m2 + 1032 >> 2]; c[g2 + (28 * (h2 = (B3 = h2) + -1 | 0) | 0) >> 2] = c[i + (h2 << 2) >> 2], c[g2 + (28 * h2 | 0) + 4 >> 2] = j + (c[k + (h2 << 2) >> 2] << 2), c[g2 + (28 * h2 | 0) + 8 >> 2] = 0, f[g2 + (28 * h2 | 0) + 12 >> 2] = 0, c[g2 + (28 * h2 | 0) + 16 >> 2] = 0, c[g2 + (28 * h2 | 0) + 20 >> 2] = 1, (c[g2 + (28 * h2 | 0) + 24 >> 2] = 1) < (0 | B3); ) ;
          if (h2 = 0 | c[l + 48 >> 2], 0 < (0 | (c[Z3 + 564 >> 2] = h2))) {
            n2 = m2 + 1048 | 0, o = m2 + 1040 | 0, m2 = m2 + 1044 | 0;
            do {
              if (l = h2, g2 = 0 | c[U2 >> 2], i = 0 | c[(0 | c[n2 >> 2]) + ((h2 = h2 + -1 | 0) << 2) >> 2], 0 < (0 | (c[g2 + (36 * h2 | 0) + 4 >> 2] = i)))
                for (j = g2 + (36 * h2 | 0) | 0, k = 0; c[(0 | c[j >> 2]) + (k << 2) >> 2] = (0 | c[C3 >> 2]) + (28 * (0 | c[(0 | c[o >> 2]) + ((0 | c[(0 | c[m2 >> 2]) + (h2 << 2) >> 2]) + k << 2) >> 2]) | 0), (0 | (k = k + 1 | 0)) != (0 | i); ) ;
            } while (c[g2 + (36 * h2 | 0) + 8 >> 2] = 1 << i, c[g2 + (36 * h2 | 0) + 24 >> 2] = 1, (c[g2 + (36 * h2 | 0) + 28 >> 2] = 1) < (0 | l));
            q3 = 0 | c[Z3 >> 2], l = 0 | c[q3 + 704 >> 2];
          } else q3 = m2;
          if (g2 = 0 | c[l >> 2], 0 < (0 | (c[(e3 = Z3 + 4 | 0) >> 2] = g2))) {
            for (j = 0 | c[D3 >> 2], o = 0 | c[U2 >> 2], p = 0 | c[q3 + 720 >> 2], k = 0 | c[q3 + 740 >> 2], m2 = 0 | c[q3 + 736 >> 2], n2 = 0 | c[q3 + 732 >> 2], h2 = 0 | c[E3 >> 2], i = g2; c[j + (12 * (i = (E3 = i) + -1 | 0) | 0) >> 2] = o + (36 * (0 | c[p + (i << 2) >> 2]) | 0), c[j + (12 * i | 0) + 4 >> 2] = c[k + (i << 2) >> 2], c[j + (12 * i | 0) + 8 >> 2] = c[m2 + (i << 2) >> 2], f[h2 + (i << 2) >> 2] = 0 == (0 | c[n2 + (i << 2) >> 2]) ? 0 : 1, 1 < (0 | E3); ) ;
            for (i = 0 | c[F3 >> 2], h2 = 0; E3 = 0 | c[o + (36 * (0 | c[p + ((g2 = (F3 = g2) + -1 | 0) << 2) >> 2]) | 0) + 8 >> 2], h2 = (c[i + (g2 << 2) >> 2] = E3) + h2 | 0, 1 < (0 | F3); ) ;
            g2 = 0 | c[e3 >> 2];
          } else h2 = 0;
          if (c[Z3 + 20 >> 2] = h2, c[Z3 + 12 >> 2] = g2, h2 = 0 | c[l + 4 >> 2], 0 < (0 | (c[Z3 + 304 >> 2] = h2))) {
            m2 = q3 + 752 | 0, o = q3 + 764 | 0, n2 = q3 + 768 | 0, l = q3 + 772 | 0, p = q3 + 776 | 0, k = q3 + 760 | 0;
            do {
              switch (j = h2, g2 = 0 | c[G3 >> 2], c[g2 + ((h2 = h2 + -1 | 0) << 5) >> 2] = (0 | c[U2 >> 2]) + (36 * (0 | c[(0 | c[m2 >> 2]) + (h2 << 2) >> 2]) | 0), c[g2 + (h2 << 5) + 4 >> 2] = c[(0 | c[o >> 2]) + (h2 << 2) >> 2], c[g2 + (h2 << 5) + 8 >> 2] = c[(0 | c[n2 >> 2]) + (h2 << 2) >> 2], F3 = 0 | c[(0 | c[l >> 2]) + (h2 << 2) >> 2], c[g2 + (h2 << 5) + 12 >> 2] = F3, i = 0 | c[(0 | c[p >> 2]) + (h2 << 2) >> 2], c[g2 + (h2 << 5) + 16 >> 2] = i, c[g2 + (h2 << 5) + 28 >> 2] = c[(0 | c[k >> 2]) + (h2 << 2) >> 2], 0 | F3) {
                case 0:
                  c[(0 | c[L2 >> 2]) + (24 * i | 0) + 20 >> 2] = h2, c[g2 + (h2 << 5) + 20 >> 2] = 2, c[g2 + (h2 << 5) + 24 >> 2] = 2;
                  break;
                case 1:
                  c[(0 | c[J3 >> 2]) + (12 * i | 0) + 8 >> 2] = h2, c[g2 + (h2 << 5) + 20 >> 2] = 3, c[g2 + (h2 << 5) + 24 >> 2] = 3;
                  break;
                default:
                  ia2(0, 937, H3);
              }
            } while (1 < (0 | j));
            B3 = 0 | c[Z3 >> 2], z3 = 0 | c[B3 + 704 >> 2];
          } else z3 = l, B3 = q3;
          if (i = 0 | c[z3 + 8 >> 2], h2 = (c[(e3 = Z3 + 56 | 0) >> 2] = i) + -1 | 0, p = 0 < (0 | i))
            if (j = 0 | c[L2 >> 2], k = 0 | c[U2 >> 2], l = 0 | c[B3 + 780 >> 2], m2 = 0 | c[B3 + 800 >> 2], n2 = 0 | c[B3 + 804 >> 2], o = 0 | c[B3 + 796 >> 2], 1 < (0 | d[B3 + 4 >> 0]))
              for (g2 = 0 | c[B3 + 808 >> 2]; ; ) {
                if (c[j + (24 * h2 | 0) >> 2] = k + (36 * (0 | c[l + (h2 << 2) >> 2]) | 0), c[j + (24 * h2 | 0) + 4 >> 2] = c[m2 + (h2 << 2) >> 2], c[j + (24 * h2 | 0) + 8 >> 2] = c[n2 + (h2 << 2) >> 2], c[j + (24 * h2 | 0) + 16 >> 2] = c[o + (h2 << 2) >> 2], c[j + (24 * h2 | 0) + 12 >> 2] = c[g2 + (h2 << 2) >> 2], !(0 < (0 | h2))) break;
                h2 = h2 + -1 | 0;
              }
            else
              for (; ; ) {
                if (c[j + (24 * h2 | 0) >> 2] = k + (36 * (0 | c[l + (h2 << 2) >> 2]) | 0), c[j + (24 * h2 | 0) + 4 >> 2] = c[m2 + (h2 << 2) >> 2], c[j + (24 * h2 | 0) + 8 >> 2] = c[n2 + (h2 << 2) >> 2], c[j + (24 * h2 | 0) + 16 >> 2] = c[o + (h2 << 2) >> 2], !((c[j + (24 * h2 | 0) + 12 >> 2] = 0) < (0 | h2))) break;
                h2 = h2 + -1 | 0;
              }
          if (g2 = 0 | c[z3 + 12 >> 2], 0 < (0 | (c[(n2 = Z3 + 164 | 0) >> 2] = g2)))
            for (h2 = 0 | c[J3 >> 2], j = 0 | c[U2 >> 2], k = 0 | c[B3 + 812 >> 2], l = 0 | c[B3 + 828 >> 2], m2 = g2; c[h2 + (12 * (m2 = (H3 = m2) + -1 | 0) | 0) >> 2] = j + (36 * (0 | c[k + (m2 << 2) >> 2]) | 0), c[h2 + (12 * m2 | 0) + 4 >> 2] = c[l + (m2 << 2) >> 2], 1 < (0 | H3); ) ;
          if (p) {
            for (j = 0 | c[L2 >> 2], g2 = 0 | c[I3 >> 2], h2 = 0; I3 = 0 | c[8 + (0 | c[j + (24 * (i = (L2 = i) + -1 | 0) | 0) >> 2]) >> 2], h2 = (c[g2 + (i << 2) >> 2] = I3) + h2 | 0, 1 < (0 | L2); ) ;
            i = 0 | c[e3 >> 2], g2 = 0 | c[n2 >> 2];
          } else h2 = 0;
          if (c[Z3 + 72 >> 2] = h2, c[Z3 + 64 >> 2] = i, 0 < (0 | g2)) {
            for (j = 0 | c[J3 >> 2], i = 0 | c[K2 >> 2], h2 = 0; K2 = 0 | c[8 + (0 | c[j + (12 * (g2 = (L2 = g2) + -1 | 0) | 0) >> 2]) >> 2], h2 = (c[i + (g2 << 2) >> 2] = K2) + h2 | 0, 1 < (0 | L2); ) ;
            g2 = 0 | c[n2 >> 2];
          } else h2 = 0;
          if (c[Z3 + 180 >> 2] = h2, c[Z3 + 172 >> 2] = g2, A3 = B3 + 704 | 0, h2 = 0 | c[z3 + 16 >> 2], 0 < (0 | (c[(p = Z3 + 332 | 0) >> 2] = h2))) {
            for (g2 = 0 | c[O2 >> 2], n2 = 0 | c[U2 >> 2], o = 0 | c[B3 + 852 >> 2], i = 0 | c[B3 + 876 >> 2], j = 0 | c[B3 + 880 >> 2], k = 0 | c[B3 + 892 >> 2], l = 0 | c[B3 + 872 >> 2], m2 = h2; c[g2 + (20 * (m2 = (O2 = m2) + -1 | 0) | 0) >> 2] = n2 + (36 * (0 | c[o + (m2 << 2) >> 2]) | 0), c[g2 + (20 * m2 | 0) + 4 >> 2] = c[i + (m2 << 2) >> 2], c[g2 + (20 * m2 | 0) + 8 >> 2] = c[j + (m2 << 2) >> 2], c[g2 + (20 * m2 | 0) + 16 >> 2] = c[k + (m2 << 2) >> 2], c[g2 + (20 * m2 | 0) + 12 >> 2] = c[l + (m2 << 2) >> 2], 1 < (0 | O2); ) ;
            for (g2 = 0 | c[N2 >> 2], i = 0; N2 = 0 | c[n2 + (36 * (0 | c[o + ((h2 = (O2 = h2) + -1 | 0) << 2) >> 2]) | 0) + 8 >> 2], i = (c[g2 + (h2 << 2) >> 2] = N2) + i | 0, 1 < (0 | O2); ) ;
            if (h2 = 0 | c[p >> 2], c[Z3 + 348 >> 2] = i, 0 < (0 | (c[Z3 + 340 >> 2] = h2)))
              for (j = 0 | c[P2 >> 2], g2 = 0 | c[Q2 >> 2], i = h2 << 2; ; ) {
                if (f[j + ((i = (Q2 = i) + -4 | 0) << 2) >> 2] = 1, f[j + ((O2 = Q2 + -3 | 0) << 2) >> 2] = 1, f[j + ((P2 = Q2 + -2 | 0) << 2) >> 2] = 1, f[j + ((Q2 = Q2 + -1 | 0) << 2) >> 2] = 1, f[g2 + (i << 2) >> 2] = 0, f[g2 + (O2 << 2) >> 2] = 0, ((f[g2 + (P2 << 2) >> 2] = 0) | h2) <= (f[g2 + (Q2 << 2) >> 2] = 1)) break;
                h2 = h2 + -1 | 0;
              }
          } else c[Z3 + 348 >> 2] = 0, c[Z3 + 340 >> 2] = h2;
          if (y2 = 0 | c[z3 + 72 >> 2], 0 < (0 | (c[Z3 + 480 >> 2] = y2))) {
            h2 = 0 | c[M2 >> 2], g2 = 0 | c[B3 + 1152 >> 2], i = 0 | c[B3 + 1156 >> 2], j = 0 | c[B3 + 1160 >> 2], k = 0 | c[B3 + 1164 >> 2], l = 0 | c[B3 + 1148 >> 2], s2 = B3 + 1172 | 0, v3 = B3 + 1168 | 0, u3 = B3 + 1176 | 0, w3 = 0;
            do {
              if (m2 = 0 | c[g2 + (w3 << 2) >> 2], c[h2 + (28 * w3 | 0) + 4 >> 2] = m2, c[h2 + (28 * w3 | 0) >> 2] = c[i + (w3 << 2) >> 2], Q2 = 0 | c[j + (w3 << 2) >> 2], c[h2 + (28 * w3 | 0) + 16 >> 2] = Q2, n2 = 0 | c[k + (w3 << 2) >> 2], c[h2 + (28 * w3 | 0) + 20 >> 2] = n2, c[h2 + (28 * w3 | 0) + 24 >> 2] = Q2 + 1 - n2, n2 = (c[h2 + (28 * w3 | 0) + 8 >> 2] = 0) | c[l + (w3 << 2) >> 2], 0 < (0 | m2))
                for (o = 0 | c[h2 + (28 * w3 | 0) + 12 >> 2], p = 0 | c[s2 >> 2], e3 = 0 | c[v3 >> 2], q3 = 0 | c[u3 >> 2], x3 = 0; c[o + (x3 << 4) + 4 >> 2] = c[p + ((Q2 = x3 + n2 | 0) << 2) >> 2], c[o + (x3 << 4) >> 2] = c[e3 + (Q2 << 2) >> 2], c[o + (x3 << 4) + 8 >> 2] = c[q3 + (Q2 << 2) >> 2], (0 | (x3 = x3 + 1 | (c[o + (x3 << 4) + 12 >> 2] = 0))) != (0 | m2); ) ;
            } while ((0 | (w3 = w3 + 1 | 0)) != (0 | y2));
          }
          g2 = 0 | c[z3 + 80 >> 2], c[(e3 = Z3 + 500 | 0) >> 2] = g2;
          do {
            if (0 < (0 | g2)) {
              for (n2 = 0 | c[R >> 2], o = 0 | c[U2 >> 2], p = 0 | c[B3 + 1188 >> 2], h2 = 0 | c[B3 + 1200 >> 2], i = 0 | c[B3 + 1204 >> 2], j = 0 | c[B3 + 1212 >> 2], k = 0 | c[B3 + 1216 >> 2], l = 0 | c[B3 + 1208 >> 2], m2 = 0 | c[B3 + 1220 >> 2]; c[n2 + (24 * (g2 = (U2 = g2) + -1 | 0) | 0) >> 2] = o + (36 * (0 | c[p + (g2 << 2) >> 2]) | 0), c[n2 + (24 * g2 | 0) + 4 >> 2] = c[h2 + (g2 << 2) >> 2], c[n2 + (24 * g2 | 0) + 8 >> 2] = c[i + (g2 << 2) >> 2], c[n2 + (24 * g2 | 0) + 12 >> 2] = c[j + (g2 << 2) >> 2], R = 0 | c[l + (g2 << 2) >> 2], c[n2 + (24 * g2 | 0) + 16 >> 2] = k + (R << 2), c[n2 + (24 * g2 | 0) + 20 >> 2] = m2 + (R << 1), 1 < (0 | U2); ) ;
              if ((0 | (g2 = 0 | c[e3 >> 2])) <= 0) {
                h2 = 0;
                break;
              }
              for (i = 0 | c[T2 >> 2], h2 = 0; T2 = 0 | c[o + (36 * (0 | c[p + ((g2 = (U2 = g2) + -1 | 0) << 2) >> 2]) | 0) + 8 >> 2], h2 = (c[i + (g2 << 2) >> 2] = T2) + h2 | 0, 1 < (0 | U2); ) ;
              g2 = 0 | c[e3 >> 2];
            } else h2 = 0;
          } while (0);
          c[Z3 + 516 >> 2] = h2, c[Z3 + 508 >> 2] = g2;
          do {
            if (3 < (0 | d[V2 >> 0])) {
              if ((255 & (h2 = 0 | a[B3 + 4 >> 0])) < 4) break;
              if (g2 = 0 | c[z3 + 120 >> 2], 0 < (0 | (c[Z3 + 572 >> 2] = g2)))
                for (o = 0 | c[Z3 + 576 >> 2], i = 0 | c[W3 >> 2], j = 0 | c[B3 + 1112 >> 2], k = 0 | c[B3 + 1124 >> 2], l = 0 | c[B3 + 1116 >> 2], m2 = 0 | c[B3 + 1128 >> 2], n2 = 0 | c[B3 + 1120 >> 2]; c[o + (20 * (g2 = (X3 = g2) + -1 | 0) | 0) >> 2] = i + (52 * (0 | c[j + (g2 << 2) >> 2]) | 0), W3 = 0 | c[l + (g2 << 2) >> 2], c[o + (20 * g2 | 0) + 4 >> 2] = k + (W3 << 2), c[o + (20 * g2 | 0) + 8 >> 2] = m2 + (W3 << 2), c[o + (20 * g2 | 0) + 12 >> 2] = c[n2 + (g2 << 2) >> 2], 1 < (0 | X3); ) ;
              if (g2 = 0 | c[z3 + 100 >> 2], 0 < (0 | (c[Z3 + 580 >> 2] = g2)))
                for (i = 0 | c[Z3 + 584 >> 2], j = 0 | c[B3 + 1056 >> 2], k = 0 | c[B3 + 1132 >> 2], l = 0 | c[B3 + 1052 >> 2], m2 = 0 | c[B3 + 1060 >> 2]; c[i + (28 * (g2 = (X3 = g2) + -1 | 0) | 0) >> 2] = c[j + (g2 << 2) >> 2], c[i + (28 * g2 | 0) + 4 >> 2] = k + (c[l + (g2 << 2) >> 2] << 2), c[i + (28 * g2 | 0) + 8 >> 2] = c[m2 + (g2 << 2) >> 2], c[i + (28 * g2 | 0) + 12 >> 2] = 0, f[i + (28 * g2 | 0) + 16 >> 2] = 0, c[i + (28 * g2 | 0) + 20 >> 2] = 1, (c[i + (28 * g2 | 0) + 24 >> 2] = 1) < (0 | X3); ) ;
              if (g2 = 0 | c[z3 + 104 >> 2], 0 < (0 | (c[Z3 + 588 >> 2] = g2))) {
                p = Z3 + 592 | 0, q3 = Z3 + 584 | 0, o = B3 + 1064 | 0, s2 = B3 + 1068 | 0, m2 = B3 + 1080 | 0, e3 = Z3 + 576 | 0, n2 = B3 + 1108 | 0, l = B3 + 1076 | 0;
                do {
                  if (k = g2, h2 = 0 | c[p >> 2], c[h2 + (48 * (g2 = g2 + -1 | 0) | 0) >> 2] = (0 | c[q3 >> 2]) + (28 * (0 | c[(0 | c[o >> 2]) + (g2 << 2) >> 2]) | 0), c[h2 + (48 * g2 | 0) + 4 >> 2] = c[(0 | c[s2 >> 2]) + (g2 << 2) >> 2], c[h2 + (48 * g2 | 0) + 8 >> 2] = 0, c[h2 + (48 * g2 | 0) + 28 >> 2] = 1, c[h2 + (48 * g2 | 0) + 32 >> 2] = 1, j = 0 | c[(0 | c[m2 >> 2]) + (g2 << 2) >> 2], 0 < (0 | (c[h2 + (48 * g2 | 0) + 36 >> 2] = j)))
                    for (h2 = h2 + (48 * g2 | 0) + 40 | 0, i = 0; c[(0 | c[h2 >> 2]) + (i << 2) >> 2] = (0 | c[e3 >> 2]) + (20 * (0 | c[(0 | c[n2 >> 2]) + ((0 | c[(0 | c[l >> 2]) + (g2 << 2) >> 2]) + i << 2) >> 2]) | 0), (0 | (i = i + 1 | 0)) != (0 | j); ) ;
                } while (1 < (0 | k));
                o = 0 | c[Z3 >> 2], h2 = 0 | a[o + 4 >> 0];
              } else o = B3;
              if (n2 = 0 | c[Y4 >> 2], g2 = 0 | c[n2 + 108 >> 2], (255 & h2) < 4) break;
              if (0 < (0 | (c[Z3 + 596 >> 2] = g2)))
                for (i = 0 | c[Z3 + 600 >> 2], j = 0 | c[b3 + 1084 >> 2], k = 0 | c[b3 + 1092 >> 2], l = 0 | c[Z3 + 592 >> 2], m2 = 0 | c[b3 + 1088 >> 2], h2 = g2; c[i + (12 * (h2 = (Y4 = h2) + -1 | 0) | 0) >> 2] = c[j + (h2 << 2) >> 2], c[i + (12 * h2 | 0) + 4 >> 2] = c[k + (h2 << 2) >> 2], c[i + (12 * h2 | 0) + 8 >> 2] = l + (48 * (0 | c[m2 + (h2 << 2) >> 2]) | 0), 1 < (0 | Y4); ) ;
              if (h2 = 0 | c[n2 + 112 >> 2], 0 < (0 | (c[Z3 + 604 >> 2] = h2)))
                for (i = 0 | c[Z3 + 608 >> 2], j = 0 | c[b3 + 1096 >> 2], k = 0 | c[b3 + 1104 >> 2], l = 0 | c[Z3 + 592 >> 2], g2 = 0 | c[b3 + 1100 >> 2]; c[i + (12 * (h2 = (b3 = h2) + -1 | 0) | 0) >> 2] = c[j + (h2 << 2) >> 2], c[i + (12 * h2 | 0) + 4 >> 2] = c[k + (h2 << 2) >> 2], c[i + (12 * h2 | 0) + 8 >> 2] = l + (48 * (0 | c[g2 + (h2 << 2) >> 2]) | 0), 1 < (0 | b3); ) ;
              if (i = 0 | c[o + 1132 >> 2], j = 0 | c[20 + (0 | c[o + 704 >> 2]) >> 2], k = Z3 + 612 | 0, c[Z3 + 616 >> 2] = c[o + 972 >> 2], h2 = 0 | c[o + 964 >> 2], c[k >> 2] = h2, (0 | j) <= 0) break;
              if (c[h2 >> 2] = i + (c[c[(g2 = o + 968 | 0) >> 2] >> 2] << 2), 1 == (0 | j)) break;
              for (h2 = 1; c[(0 | c[k >> 2]) + (h2 << 2) >> 2] = i + (c[(0 | c[g2 >> 2]) + (h2 << 2) >> 2] << 2), (0 | (h2 = h2 + 1 | 0)) != (0 | j); ) ;
            } else {
              if ((0 | c[z3 + 20 >> 2]) <= 0) break;
              y2 = B3 + 948 | 0, z3 = B3 + 952 | 0, v3 = Z3 + 612 | 0, w3 = B3 + 1032 | 0, x3 = B3 + 1036 | 0, q3 = B3 + 1132 | 0, s2 = Z3 + 616 | 0, u3 = 0;
              do {
                if (h2 = 0 | c[(0 | c[y2 >> 2]) + (u3 << 2) >> 2], p = (b3 = 0 | c[(0 | c[z3 >> 2]) + (u3 << 2) >> 2]) + h2 | 0, e3 = 0 | c[(0 | c[v3 >> 2]) + (u3 << 2) >> 2], 0 < (0 | b3)) {
                  n2 = 0 | c[w3 >> 2], o = 0 | c[x3 >> 2], m2 = h2, h2 = 0;
                  do {
                    if (g2 = 0 | c[n2 + (m2 << 2) >> 2], l = (b3 = 0 | c[o + (m2 << 2) >> 2]) + g2 | 0, 0 < (0 | b3)) {
                      k = 0 | c[q3 >> 2];
                      do {
                        t3 = +f[k + (g2 << 2) >> 2], i = e3 + (h2 << 2) | 0;
                        b: do {
                          if (0 < (0 | h2))
                            for (j = e3; ; ) {
                              if (+f[j >> 2] == t3) break b;
                              if (i >>> 0 <= (j = j + 4 | 0) >>> 0) {
                                X3 = 146;
                                break;
                              }
                            }
                          else X3 = 146;
                        } while (0);
                      } while (146 == (0 | X3) && (X3 = 0, f[i >> 2] = t3, h2 = h2 + 1 | 0), (0 | (g2 = g2 + 1 | 0)) < (0 | l));
                    }
                  } while ((0 | (m2 = m2 + 1 | 0)) < (0 | p));
                } else h2 = 0;
                !(function(a2, b4) {
                  a2 |= 0;
                  var d2 = 0, e4 = 0, f2 = 0, g3 = 0, h3 = 0, i2 = 0, j2 = 0, k2 = 0, l2 = 0, m3 = 0;
                  S2 = (m3 = S2) + 208 | 0, f2 = (b4 |= 0) << 2, c[(i2 = k2 = (j2 = m3) + 192 | 0) >> 2] = 1, c[i2 + 4 >> 2] = 0;
                  a: do {
                    if (0 | f2) {
                      for (c[j2 + 4 >> 2] = 4, c[j2 >> 2] = 4, d2 = b4 = 4, e4 = 2; ; ) {
                        if (b4 = b4 + 4 + d2 | 0, !((c[j2 + (e4 << 2) >> 2] = b4) >>> 0 < f2 >>> 0)) break;
                        i2 = d2, d2 = b4, e4 = e4 + 1 | 0, b4 = i2;
                      }
                      if (a2 >>> 0 < (g3 = a2 + f2 + -4 | 0) >>> 0) {
                        h3 = g3, i2 = 4 + k2 | 0, d2 = a2, e4 = b4 = 1;
                        do {
                          do {
                            if (3 != (3 & b4 | 0)) {
                              if ((0 | c[j2 + ((f2 = e4 + -1 | 0) << 2) >> 2]) >>> 0 < (h3 - d2 | 0) >>> 0 ? xc(d2, e4, j2) : zc(d2, b4, 0 | c[i2 >> 2], e4, 0, j2), 1 == (0 | e4)) {
                                Ac(k2, 1), e4 = 0;
                                break;
                              }
                              Ac(k2, f2), e4 = 1;
                              break;
                            }
                          } while (xc(d2, e4, j2), yc(k2, 2), e4 = e4 + 2 | 0, 0);
                        } while (b4 = 1 | c[k2 >> 2], c[k2 >> 2] = b4, (d2 = d2 + 4 | 0) >>> 0 < g3 >>> 0);
                        f2 = 0 | c[(g3 = i2) >> 2];
                      } else g3 = 4 + k2 | 0, f2 = 0, d2 = a2, e4 = b4 = 1;
                      for (zc(d2, b4, f2, e4, 0, j2), f2 = 4 + k2 | 0; ; ) {
                        if (1 == (0 | e4) & 1 == (0 | b4)) {
                          if (!(0 | c[f2 >> 2])) break a;
                          l2 = 21;
                        } else (0 | e4) < 2 ? l2 = 21 : (Ac(k2, 2), a2 = e4 + -2 | 0, c[k2 >> 2] = 7 ^ c[k2 >> 2], yc(k2, 1), zc(d2 + (0 - (0 | c[j2 + (a2 << 2) >> 2])) + -4 | 0, 0 | c[k2 >> 2], 0 | c[g3 >> 2], e4 + -1 | 0, 1, j2), Ac(k2, 1), b4 = 1 | c[k2 >> 2], c[k2 >> 2] = b4, zc(d2 = d2 + -4 | 0, b4, 0 | c[g3 >> 2], a2, 1, j2), e4 = a2);
                        21 == (0 | l2) && (a2 = (l2 = 0) | Bc(k2), yc(k2, a2), b4 = 0 | c[k2 >> 2], d2 = d2 + -4 | 0, e4 = a2 + e4 | 0);
                      }
                    }
                  } while (0);
                  S2 = m3;
                })(e3, h2), c[(0 | c[s2 >> 2]) + (u3 << 2) >> 2] = h2, u3 = u3 + 1 | 0;
              } while ((0 | u3) < (0 | c[20 + (0 | c[A3 >> 2]) >> 2]));
            }
          } while (0);
          return Gb(Z3), S2 = _2, 0 | Z3;
        }
        function oa2(a2, b3) {
          return 0 | ((a2 = +f[(a2 |= 0) >> 2]) < (b3 = +f[(b3 |= 0) >> 2]) ? -1 : b3 < a2 & 1);
        }
        function pa2(b3) {
          var d2 = 0 | a[(b3 |= 0) + 4 >> 0];
          c[b3 + 704 >> 2] = b3 + (0 | c[b3 + 64 >> 2]), c[b3 + 708 >> 2] = b3 + (0 | c[b3 + 68 >> 2]), c[b3 + 712 >> 2] = b3 + (0 | c[b3 + 72 >> 2]), c[b3 + 716 >> 2] = b3 + (0 | c[b3 + 76 >> 2]), c[b3 + 720 >> 2] = b3 + (0 | c[b3 + 80 >> 2]), c[b3 + 724 >> 2] = b3 + (0 | c[b3 + 84 >> 2]), c[b3 + 728 >> 2] = b3 + (0 | c[b3 + 88 >> 2]), c[b3 + 732 >> 2] = b3 + (0 | c[b3 + 92 >> 2]), c[b3 + 736 >> 2] = b3 + (0 | c[b3 + 96 >> 2]), c[b3 + 740 >> 2] = b3 + (0 | c[b3 + 100 >> 2]), c[b3 + 744 >> 2] = b3 + (0 | c[b3 + 104 >> 2]), c[b3 + 748 >> 2] = b3 + (0 | c[b3 + 108 >> 2]), c[b3 + 752 >> 2] = b3 + (0 | c[b3 + 112 >> 2]), c[b3 + 756 >> 2] = b3 + (0 | c[b3 + 116 >> 2]), c[b3 + 760 >> 2] = b3 + (0 | c[b3 + 120 >> 2]), c[b3 + 764 >> 2] = b3 + (0 | c[b3 + 124 >> 2]), c[b3 + 768 >> 2] = b3 + (0 | c[b3 + 128 >> 2]), c[b3 + 772 >> 2] = b3 + (0 | c[b3 + 132 >> 2]), c[b3 + 776 >> 2] = b3 + (0 | c[b3 + 136 >> 2]), c[b3 + 780 >> 2] = b3 + (0 | c[b3 + 140 >> 2]), c[b3 + 784 >> 2] = b3 + (0 | c[b3 + 144 >> 2]), c[b3 + 788 >> 2] = b3 + (0 | c[b3 + 148 >> 2]), c[b3 + 796 >> 2] = b3 + (0 | c[b3 + 152 >> 2]), c[b3 + 800 >> 2] = b3 + (0 | c[b3 + 156 >> 2]), c[b3 + 804 >> 2] = b3 + (0 | c[b3 + 160 >> 2]), c[b3 + 812 >> 2] = b3 + (0 | c[b3 + 164 >> 2]), c[b3 + 816 >> 2] = b3 + (0 | c[b3 + 168 >> 2]), c[b3 + 820 >> 2] = b3 + (0 | c[b3 + 172 >> 2]), c[b3 + 828 >> 2] = b3 + (0 | c[b3 + 176 >> 2]), c[b3 + 832 >> 2] = b3 + (0 | c[b3 + 180 >> 2]), c[b3 + 836 >> 2] = b3 + (0 | c[b3 + 184 >> 2]), c[b3 + 840 >> 2] = b3 + (0 | c[b3 + 188 >> 2]), c[b3 + 844 >> 2] = b3 + (0 | c[b3 + 192 >> 2]), c[b3 + 848 >> 2] = b3 + (0 | c[b3 + 196 >> 2]), c[b3 + 852 >> 2] = b3 + (0 | c[b3 + 200 >> 2]), c[b3 + 856 >> 2] = b3 + (0 | c[b3 + 204 >> 2]), c[b3 + 860 >> 2] = b3 + (0 | c[b3 + 208 >> 2]), c[b3 + 868 >> 2] = b3 + (0 | c[b3 + 212 >> 2]), c[b3 + 872 >> 2] = b3 + (0 | c[b3 + 216 >> 2]), c[b3 + 876 >> 2] = b3 + (0 | c[b3 + 220 >> 2]), c[b3 + 880 >> 2] = b3 + (0 | c[b3 + 224 >> 2]), c[b3 + 884 >> 2] = b3 + (0 | c[b3 + 228 >> 2]), c[b3 + 888 >> 2] = b3 + (0 | c[b3 + 232 >> 2]), c[b3 + 892 >> 2] = b3 + (0 | c[b3 + 236 >> 2]), c[b3 + 896 >> 2] = b3 + (0 | c[b3 + 240 >> 2]), c[b3 + 900 >> 2] = b3 + (0 | c[b3 + 244 >> 2]), c[b3 + 904 >> 2] = b3 + (0 | c[b3 + 248 >> 2]), c[b3 + 908 >> 2] = b3 + (0 | c[b3 + 252 >> 2]), c[b3 + 912 >> 2] = b3 + (0 | c[b3 + 256 >> 2]), c[b3 + 916 >> 2] = b3 + (0 | c[b3 + 260 >> 2]), c[b3 + 920 >> 2] = b3 + (0 | c[b3 + 264 >> 2]), c[b3 + 924 >> 2] = b3 + (0 | c[b3 + 268 >> 2]), c[b3 + 928 >> 2] = b3 + (0 | c[b3 + 272 >> 2]), c[b3 + 932 >> 2] = b3 + (0 | c[b3 + 276 >> 2]), c[b3 + 936 >> 2] = b3 + (0 | c[b3 + 280 >> 2]), c[b3 + 940 >> 2] = b3 + (0 | c[b3 + 284 >> 2]), c[b3 + 948 >> 2] = b3 + (0 | c[b3 + 288 >> 2]), c[b3 + 952 >> 2] = b3 + (0 | c[b3 + 292 >> 2]), c[b3 + 976 >> 2] = b3 + (0 | c[b3 + 296 >> 2]), c[b3 + 980 >> 2] = b3 + (0 | c[b3 + 300 >> 2]), c[b3 + 984 >> 2] = b3 + (0 | c[b3 + 304 >> 2]), c[b3 + 988 >> 2] = b3 + (0 | c[b3 + 308 >> 2]), c[b3 + 992 >> 2] = b3 + (0 | c[b3 + 312 >> 2]), c[b3 + 996 >> 2] = b3 + (0 | c[b3 + 316 >> 2]), c[b3 + 1e3 >> 2] = b3 + (0 | c[b3 + 320 >> 2]), c[b3 + 1004 >> 2] = b3 + (0 | c[b3 + 324 >> 2]), c[b3 + 1008 >> 2] = b3 + (0 | c[b3 + 328 >> 2]), c[b3 + 1012 >> 2] = b3 + (0 | c[b3 + 332 >> 2]), c[b3 + 1016 >> 2] = b3 + (0 | c[b3 + 336 >> 2]), c[b3 + 1020 >> 2] = b3 + (0 | c[b3 + 340 >> 2]), c[b3 + 1024 >> 2] = b3 + (0 | c[b3 + 344 >> 2]), c[b3 + 1028 >> 2] = b3 + (0 | c[b3 + 348 >> 2]), c[b3 + 1040 >> 2] = b3 + (0 | c[b3 + 352 >> 2]), c[b3 + 1044 >> 2] = b3 + (0 | c[b3 + 356 >> 2]), c[b3 + 1048 >> 2] = b3 + (0 | c[b3 + 360 >> 2]), c[b3 + 1032 >> 2] = b3 + (0 | c[b3 + 364 >> 2]), c[b3 + 1036 >> 2] = b3 + (0 | c[b3 + 368 >> 2]), c[b3 + 1132 >> 2] = b3 + (0 | c[b3 + 372 >> 2]), c[b3 + 1136 >> 2] = b3 + (0 | c[b3 + 376 >> 2]), c[b3 + 1140 >> 2] = b3 + (0 | c[b3 + 380 >> 2]), c[b3 + 1144 >> 2] = b3 + (0 | c[b3 + 384 >> 2]), c[b3 + 1148 >> 2] = b3 + (0 | c[b3 + 388 >> 2]), c[b3 + 1152 >> 2] = b3 + (0 | c[b3 + 392 >> 2]), c[b3 + 1156 >> 2] = b3 + (0 | c[b3 + 396 >> 2]), c[b3 + 1160 >> 2] = b3 + (0 | c[b3 + 400 >> 2]), c[b3 + 1164 >> 2] = b3 + (0 | c[b3 + 404 >> 2]), c[b3 + 1168 >> 2] = b3 + (0 | c[b3 + 408 >> 2]), c[b3 + 1172 >> 2] = b3 + (0 | c[b3 + 412 >> 2]), c[b3 + 1176 >> 2] = b3 + (0 | c[b3 + 416 >> 2]), c[b3 + 1180 >> 2] = b3 + (0 | c[b3 + 420 >> 2]), c[b3 + 1184 >> 2] = b3 + (0 | c[b3 + 424 >> 2]), c[b3 + 1188 >> 2] = b3 + (0 | c[b3 + 428 >> 2]), c[b3 + 1192 >> 2] = b3 + (0 | c[b3 + 432 >> 2]), c[b3 + 1196 >> 2] = b3 + (0 | c[b3 + 436 >> 2]), c[b3 + 1200 >> 2] = b3 + (0 | c[b3 + 440 >> 2]), c[b3 + 1204 >> 2] = b3 + (0 | c[b3 + 444 >> 2]), c[b3 + 1208 >> 2] = b3 + (0 | c[b3 + 448 >> 2]), c[b3 + 1212 >> 2] = b3 + (0 | c[b3 + 452 >> 2]), c[b3 + 1216 >> 2] = b3 + (0 | c[b3 + 456 >> 2]), c[b3 + 1220 >> 2] = b3 + (0 | c[b3 + 460 >> 2]), c[b3 + 1224 >> 2] = b3 + (0 | c[b3 + 464 >> 2]), (255 & d2) <= 1 || (c[b3 + 808 >> 2] = b3 + (0 | c[b3 + 468 >> 2]), (255 & d2) <= 3 || (c[b3 + 964 >> 2] = b3 + (0 | c[b3 + 472 >> 2]), c[b3 + 968 >> 2] = b3 + (0 | c[b3 + 476 >> 2]), c[b3 + 972 >> 2] = b3 + (0 | c[b3 + 480 >> 2]), c[b3 + 792 >> 2] = b3 + (0 | c[b3 + 484 >> 2]), c[b3 + 824 >> 2] = b3 + (0 | c[b3 + 488 >> 2]), c[b3 + 864 >> 2] = b3 + (0 | c[b3 + 492 >> 2]), c[b3 + 1228 >> 2] = b3 + (0 | c[b3 + 496 >> 2]), c[b3 + 1232 >> 2] = b3 + (0 | c[b3 + 500 >> 2]), c[b3 + 1236 >> 2] = b3 + (0 | c[b3 + 504 >> 2]), c[b3 + 1240 >> 2] = b3 + (0 | c[b3 + 508 >> 2]), c[b3 + 1244 >> 2] = b3 + (0 | c[b3 + 512 >> 2]), c[b3 + 1248 >> 2] = b3 + (0 | c[b3 + 516 >> 2]), c[b3 + 944 >> 2] = b3 + (0 | c[b3 + 520 >> 2]), c[b3 + 956 >> 2] = b3 + (0 | c[b3 + 524 >> 2]), c[b3 + 960 >> 2] = b3 + (0 | c[b3 + 528 >> 2]), c[b3 + 1052 >> 2] = b3 + (0 | c[b3 + 532 >> 2]), c[b3 + 1056 >> 2] = b3 + (0 | c[b3 + 536 >> 2]), c[b3 + 1060 >> 2] = b3 + (0 | c[b3 + 540 >> 2]), c[b3 + 1064 >> 2] = b3 + (0 | c[b3 + 544 >> 2]), c[b3 + 1068 >> 2] = b3 + (0 | c[b3 + 548 >> 2]), c[b3 + 1072 >> 2] = b3 + (0 | c[b3 + 552 >> 2]), c[b3 + 1076 >> 2] = b3 + (0 | c[b3 + 556 >> 2]), c[b3 + 1080 >> 2] = b3 + (0 | c[b3 + 560 >> 2]), c[b3 + 1084 >> 2] = b3 + (0 | c[b3 + 564 >> 2]), c[b3 + 1088 >> 2] = b3 + (0 | c[b3 + 568 >> 2]), c[b3 + 1092 >> 2] = b3 + (0 | c[b3 + 572 >> 2]), c[b3 + 1096 >> 2] = b3 + (0 | c[b3 + 576 >> 2]), c[b3 + 1100 >> 2] = b3 + (0 | c[b3 + 580 >> 2]), c[b3 + 1104 >> 2] = b3 + (0 | c[b3 + 584 >> 2]), c[b3 + 1108 >> 2] = b3 + (0 | c[b3 + 588 >> 2]), c[b3 + 1112 >> 2] = b3 + (0 | c[b3 + 592 >> 2]), c[b3 + 1116 >> 2] = b3 + (0 | c[b3 + 596 >> 2]), c[b3 + 1120 >> 2] = b3 + (0 | c[b3 + 600 >> 2]), c[b3 + 1124 >> 2] = b3 + (0 | c[b3 + 604 >> 2]), c[b3 + 1128 >> 2] = b3 + (0 | c[b3 + 608 >> 2])));
        }
        function qa2(d2) {
          d2 |= 0;
          var n2, o, p, e3 = 0, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, q3 = 0, r3 = 0, s2 = 0, t3 = S2;
          if (S2 = S2 + 32 | 0, g2 = t3 + 24 | 0, c[(s2 = t3) >> 2] = 4, c[s2 + 4 >> 2] = 2, c[s2 + 8 >> 2] = 2, !(function(a2, b3) {
            a2 |= 0, b3 |= 0;
            var d3 = 0, e4 = 0;
            S2 = (a2 = S2) + 272 | 0, d3 = a2 + 16 | 0, c[(e4 = a2) >> 2] = b3, _b(d3, 993, e4), (function(a3) {
              a3 |= 0;
              var b4 = 0, d4 = 0;
              S2 = (b4 = S2) + 16 | 0, c[(d4 = b4) >> 2] = a3, (function(a4, b5, d5) {
                a4 |= 0, b5 |= 0, d5 |= 0, S2 = (b5 = S2) + 16 | 0, c[(a4 = b5) >> 2] = d5, $b(496, 2518, a4), S2 = b5;
              })(0, 0, d4), S2 = b4;
            })(d3), S2 = a2;
          })(0, s2), 0 | uc(d2)) return ia2(0, 1038, t3 + 16 | 0), S2 = t3, (s2 = 0) | s2;
          if (4 < (255 & (e3 = 0 | a[(h2 = d2 + 4 | 0) >> 0]))) return c[g2 >> 2] = 4, c[g2 + 4 >> 2] = 255 & e3, ia2(0, 1101, g2), S2 = t3, (s2 = 0) | s2;
          if (0 | a[(e3 = d2 + 5 | 0) >> 0] ? (pb(h2, 1), qb(d2 + 64 | 0, 4, 160), a[e3 >> 0] = 0, pa2(d2), e3 = 0 | a[h2 >> 0], qb(0 | c[(g2 = d2 + 704 | 0) >> 2], 4, 32), pb(0 | c[(s2 = d2 + 708 | 0) >> 2], 4), pb(4 + (0 | c[s2 >> 2]) | 0, 4), pb(8 + (0 | c[s2 >> 2]) | 0, 4), pb(12 + (0 | c[s2 >> 2]) | 0, 4), pb(16 + (0 | c[s2 >> 2]) | 0, 4), pb(20 + (0 | c[s2 >> 2]) | 0, 1), qb(0 | c[d2 + 720 >> 2], 4, 0 | c[c[g2 >> 2] >> 2]), qb(0 | c[d2 + 724 >> 2], 4, 0 | c[c[g2 >> 2] >> 2]), qb(0 | c[d2 + 728 >> 2], 4, 0 | c[c[g2 >> 2] >> 2]), qb(0 | c[d2 + 732 >> 2], 4, 0 | c[c[g2 >> 2] >> 2]), qb(0 | c[d2 + 736 >> 2], 4, 0 | c[c[g2 >> 2] >> 2]), qb(0 | c[d2 + 740 >> 2], 4, 0 | c[c[g2 >> 2] >> 2]), qb(0 | c[d2 + 752 >> 2], 4, 0 | c[4 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 756 >> 2], 4, 0 | c[4 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 760 >> 2], 4, 0 | c[4 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 764 >> 2], 4, 0 | c[4 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 768 >> 2], 4, 0 | c[4 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 772 >> 2], 4, 0 | c[4 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 776 >> 2], 4, 0 | c[4 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 780 >> 2], 4, 0 | c[8 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 784 >> 2], 4, 0 | c[8 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 788 >> 2], 4, 0 | c[8 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 796 >> 2], 4, 0 | c[8 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 800 >> 2], 4, 0 | c[8 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 804 >> 2], 4, 0 | c[8 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 812 >> 2], 4, 0 | c[12 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 816 >> 2], 4, 0 | c[12 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 820 >> 2], 4, 0 | c[12 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 828 >> 2], 4, 0 | c[12 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 852 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 856 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 860 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 868 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 872 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 876 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 880 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 884 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 888 >> 2], 1, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 892 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 896 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 900 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 904 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 908 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 912 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 924 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 928 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 932 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 936 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 940 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 948 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 952 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 976 >> 2], 4, 0 | c[24 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 980 >> 2], 4, 0 | c[28 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 984 >> 2], 4, 0 | c[28 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 988 >> 2], 4, 0 | c[32 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 992 >> 2], 4, 0 | c[32 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 996 >> 2], 4, 0 | c[32 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1e3 >> 2], 4, 0 | c[32 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1004 >> 2], 4, 0 | c[32 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1008 >> 2], 4, 0 | c[32 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1012 >> 2], 4, 0 | c[32 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1016 >> 2], 4, 0 | c[36 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1020 >> 2], 4, 0 | c[36 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1024 >> 2], 4, 0 | c[36 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1028 >> 2], 4, 0 | c[40 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1040 >> 2], 4, 0 | c[44 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1044 >> 2], 4, 0 | c[48 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1048 >> 2], 4, 0 | c[48 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1032 >> 2], 4, 0 | c[52 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1036 >> 2], 4, 0 | c[52 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1132 >> 2], 4, 0 | c[56 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1136 >> 2], 4, 0 | c[60 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1140 >> 2], 2, 0 | c[64 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1144 >> 2], 4, 0 | c[68 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1148 >> 2], 4, 0 | c[72 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1152 >> 2], 4, 0 | c[72 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1156 >> 2], 4, 0 | c[72 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1160 >> 2], 4, 0 | c[72 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1164 >> 2], 4, 0 | c[72 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1168 >> 2], 4, 0 | c[76 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1172 >> 2], 4, 0 | c[76 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1176 >> 2], 4, 0 | c[76 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1188 >> 2], 4, 0 | c[80 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1192 >> 2], 4, 0 | c[80 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1196 >> 2], 4, 0 | c[80 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1200 >> 2], 4, 0 | c[80 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1204 >> 2], 4, 0 | c[80 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1208 >> 2], 4, 0 | c[80 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1212 >> 2], 4, 0 | c[80 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1216 >> 2], 4, 0 | c[84 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1220 >> 2], 2, 0 | c[84 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1224 >> 2], 4, 0 | c[88 + (0 | c[g2 >> 2]) >> 2]), 1 < (255 & e3) && (qb(0 | c[d2 + 808 >> 2], 4, 0 | c[8 + (0 | c[g2 >> 2]) >> 2]), 3 < (255 & e3)) && (qb(0 | c[d2 + 968 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 972 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 792 >> 2], 4, 0 | c[8 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 824 >> 2], 4, 0 | c[12 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 864 >> 2], 4, 0 | c[16 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1228 >> 2], 4, 0 | c[92 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1232 >> 2], 4, 0 | c[92 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1236 >> 2], 4, 0 | c[92 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1240 >> 2], 4, 0 | c[96 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1244 >> 2], 4, 0 | c[96 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1248 >> 2], 4, 0 | c[96 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 944 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 956 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 960 >> 2], 4, 0 | c[20 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1052 >> 2], 4, 0 | c[100 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1056 >> 2], 4, 0 | c[100 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1060 >> 2], 4, 0 | c[100 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1064 >> 2], 4, 0 | c[104 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1068 >> 2], 4, 0 | c[104 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1072 >> 2], 4, 0 | c[104 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1076 >> 2], 4, 0 | c[104 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1080 >> 2], 4, 0 | c[104 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1084 >> 2], 4, 0 | c[108 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1088 >> 2], 4, 0 | c[108 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1092 >> 2], 4, 0 | c[108 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1096 >> 2], 4, 0 | c[112 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1100 >> 2], 4, 0 | c[112 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1104 >> 2], 4, 0 | c[112 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1108 >> 2], 4, 0 | c[116 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1112 >> 2], 4, 0 | c[120 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1116 >> 2], 4, 0 | c[120 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1120 >> 2], 4, 0 | c[120 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1124 >> 2], 4, 0 | c[124 + (0 | c[g2 >> 2]) >> 2]), qb(0 | c[d2 + 1128 >> 2], 4, 0 | c[124 + (0 | c[g2 >> 2]) >> 2]))) : (pa2(d2), g2 = d2 + 704 | 0), 0 | c[905] || (c[905] = 1), e3 = 0 | c[g2 >> 2], 0 < (0 | c[e3 >> 2]))
            for (h2 = d2 + 716 | 0, i = d2 + 712 | 0, j = 0; c[(0 | c[i >> 2]) + (j << 2) >> 2] = (0 | c[h2 >> 2]) + (j << 6), e3 = 0 | c[g2 >> 2], (0 | (j = j + 1 | 0)) < (0 | c[e3 >> 2]); ) ;
          if (0 < (0 | c[e3 + 4 >> 2]))
            for (h2 = d2 + 748 | 0, i = d2 + 744 | 0, j = 0; c[(0 | c[i >> 2]) + (j << 2) >> 2] = (0 | c[h2 >> 2]) + (j << 6), e3 = 0 | c[g2 >> 2], (0 | (j = j + 1 | 0)) < (0 | c[e3 + 4 >> 2]); ) ;
          if (0 < (0 | c[e3 + 16 >> 2]))
            for (k = d2 + 848 | 0, l = d2 + 832 | 0, r3 = d2 + 1136 | 0, p = d2 + 896 | 0, q3 = d2 + 836 | 0, m2 = d2 + 1140 | 0, n2 = d2 + 900 | 0, o = d2 + 840 | 0, h2 = d2 + 1144 | 0, i = d2 + 908 | 0, j = d2 + 844 | 0, s2 = 0; c[(0 | c[l >> 2]) + (s2 << 2) >> 2] = (0 | c[k >> 2]) + (s2 << 6), c[(0 | c[q3 >> 2]) + (s2 << 2) >> 2] = (0 | c[r3 >> 2]) + (c[(0 | c[p >> 2]) + (s2 << 2) >> 2] << 2), c[(0 | c[o >> 2]) + (s2 << 2) >> 2] = (0 | c[m2 >> 2]) + (c[(0 | c[n2 >> 2]) + (s2 << 2) >> 2] << 1), c[(0 | c[j >> 2]) + (s2 << 2) >> 2] = (0 | c[h2 >> 2]) + (c[(0 | c[i >> 2]) + (s2 << 2) >> 2] << 2), e3 = 0 | c[g2 >> 2], (0 | (s2 = s2 + 1 | 0)) < (0 | c[e3 + 16 >> 2]); ) ;
          if (0 < (0 | c[e3 + 20 >> 2]))
            for (h2 = d2 + 920 | 0, i = d2 + 916 | 0, j = 0; c[(0 | c[i >> 2]) + (j << 2) >> 2] = (0 | c[h2 >> 2]) + (j << 6), e3 = 0 | c[g2 >> 2], (0 | (j = j + 1 | 0)) < (0 | c[e3 + 20 >> 2]); ) ;
          if (0 < (0 | c[e3 + 80 >> 2]))
            for (h2 = d2 + 1184 | 0, i = d2 + 1180 | 0, j = 0; c[(0 | c[i >> 2]) + (j << 2) >> 2] = (0 | c[h2 >> 2]) + (j << 6), e3 = 0 | c[g2 >> 2], (0 | (j = j + 1 | 0)) < (0 | c[e3 + 80 >> 2]); ) ;
          if (1 & a[20 + (0 | c[d2 + 708 >> 2]) >> 0]) return S2 = t3, 0 | (s2 = d2);
          if ((0 | (m2 = 0 | c[e3 + 16 >> 2])) <= 0) return S2 = t3, 0 | (s2 = d2);
          e3 = 0 | c[d2 + 1140 >> 2], g2 = 0 | c[d2 + 900 >> 2], h2 = 0 | c[d2 + 904 >> 2], j = 0;
          do {
            if (i = e3 + (c[g2 + (j << 2) >> 2] << 1) | 0, l = (s2 = 0 | c[h2 + (j << 2) >> 2]) + -1 | 0, 1 < (0 | s2))
              for (k = 0; r3 = 0 | b2[(q3 = i + (k << 1) | 0) >> 1], b2[q3 >> 1] = 0 | b2[(s2 = i + (k + 2 << 1) | 0) >> 1], b2[s2 >> 1] = r3, (0 | (k = k + 3 | 0)) < (0 | l); ) ;
          } while ((0 | (j = j + 1 | 0)) != (0 | m2));
          g2 = 0 | c[d2 + 1136 >> 2], h2 = 0 | c[d2 + 896 >> 2], i = 0 | c[d2 + 892 >> 2], k = 0;
          do {
            if (j = (e3 = g2 + (c[h2 + (k << 2) >> 2] << 2) | 0) + ((s2 = 0 | c[i + (k << 2) >> 2]) << 1 << 2) | 0, 0 < (0 | s2))
              for (e3 = e3 + 4 | 0; f[e3 >> 2] = 1 - +f[e3 >> 2], (e3 = e3 + 8 | 0) >>> 0 < j >>> 0; ) ;
          } while ((0 | (k = k + 1 | 0)) != (0 | m2));
          return S2 = t3, 0 | d2;
        }
        function ra2(a2) {
          var b3 = S2;
          return S2 = S2 + 16 | 0, 0 | uc(a2 |= 0) ? (ia2(0, 1210, b3), S2 = b3, (a2 = 0) | a2) : (a2 = 0 | d[a2 + 4 >> 0], S2 = b3, 0 | a2);
        }
        function ta2(a2) {
          var j, k, l, m2, b3 = 0, e3 = 0, f2 = 0, g2 = 0, h2 = 0, i = 0, e3 = (a2 |= 0) + 64 | 0, b3 = a2 + 144 | 0;
          if (xa2(e3, 0 | c[a2 + 88 >> 2], 0 | c[a2 + 148 >> 2], 0 | c[b3 >> 2]), za2(e3, 0 | c[a2 + 92 >> 2], 0 | c[a2 + 152 >> 2], 0 | c[796 + (0 | c[a2 >> 2]) >> 2], 2, 0 | c[b3 >> 2]), !((0 | d[4 + (0 | c[a2 >> 2]) >> 0]) < 4 || (xa2(e3, 0 | c[a2 + 96 >> 2], 0 | c[(m2 = a2 + 120 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 100 >> 2], 0 | c[(f2 = a2 + 124 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 104 >> 2], 0 | c[(g2 = a2 + 128 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 108 >> 2], 0 | c[(j = a2 + 132 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 112 >> 2], 0 | c[(k = a2 + 136 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 116 >> 2], 0 | c[(l = a2 + 140 | 0) >> 2], 0 | c[b3 >> 2]), b3 = 0 | c[a2 + 156 >> 2], e3 = 0 | c[m2 >> 2], f2 = 0 | c[f2 >> 2], g2 = 0 | c[g2 >> 2], (0 | (m2 = 0 | c[a2 + 56 >> 2])) <= 0))) {
            for (i = h2 = 0; ; ) {
              if (c[b3 + (h2 << 2) >> 2] = c[e3 + (i << 2) >> 2], c[b3 + ((1 | h2) << 2) >> 2] = c[f2 + (i << 2) >> 2], c[b3 + ((2 | h2) << 2) >> 2] = c[g2 + (i << 2) >> 2], (0 | (i = i + 1 | 0)) == (0 | m2)) break;
              h2 = h2 + 4 | 0;
            }
            for (i = 0 | c[a2 + 160 >> 2], h2 = 0 | c[j >> 2], g2 = 0 | c[k >> 2], b3 = 0 | c[l >> 2], f2 = e3 = 0; ; ) {
              if (c[i + (e3 << 2) >> 2] = c[h2 + (f2 << 2) >> 2], c[i + ((1 | e3) << 2) >> 2] = c[g2 + (f2 << 2) >> 2], c[i + ((2 | e3) << 2) >> 2] = c[b3 + (f2 << 2) >> 2], (0 | (f2 = f2 + 1 | 0)) == (0 | m2)) break;
              e3 = e3 + 4 | 0;
            }
          }
        }
        function ua2(a2) {
          var j, k, l, m2, b3 = 0, e3 = 0, f2 = 0, g2 = 0, h2 = 0, i = 0, e3 = (a2 |= 0) + 172 | 0, b3 = a2 + 264 | 0;
          if (xa2(e3, 0 | c[a2 + 196 >> 2], 0 | c[a2 + 268 >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 200 >> 2], 0 | c[a2 + 284 >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 204 >> 2], 0 | c[a2 + 276 >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 208 >> 2], 0 | c[a2 + 280 >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 212 >> 2], 0 | c[a2 + 272 >> 2], 0 | c[b3 >> 2]), !((0 | d[4 + (0 | c[a2 >> 2]) >> 0]) < 4 || (xa2(e3, 0 | c[a2 + 216 >> 2], 0 | c[(m2 = a2 + 240 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 220 >> 2], 0 | c[(f2 = a2 + 244 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 224 >> 2], 0 | c[(g2 = a2 + 248 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 228 >> 2], 0 | c[(j = a2 + 252 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 232 >> 2], 0 | c[(k = a2 + 256 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 236 >> 2], 0 | c[(l = a2 + 260 | 0) >> 2], 0 | c[b3 >> 2]), b3 = 0 | c[a2 + 296 >> 2], e3 = 0 | c[m2 >> 2], f2 = 0 | c[f2 >> 2], g2 = 0 | c[g2 >> 2], (0 | (m2 = 0 | c[a2 + 164 >> 2])) <= 0))) {
            for (i = h2 = 0; ; ) {
              if (c[b3 + (h2 << 2) >> 2] = c[e3 + (i << 2) >> 2], c[b3 + ((1 | h2) << 2) >> 2] = c[f2 + (i << 2) >> 2], c[b3 + ((2 | h2) << 2) >> 2] = c[g2 + (i << 2) >> 2], (0 | (i = i + 1 | 0)) == (0 | m2)) break;
              h2 = h2 + 4 | 0;
            }
            for (i = 0 | c[a2 + 300 >> 2], h2 = 0 | c[j >> 2], g2 = 0 | c[k >> 2], b3 = 0 | c[l >> 2], f2 = e3 = 0; ; ) {
              if (c[i + (e3 << 2) >> 2] = c[h2 + (f2 << 2) >> 2], c[i + ((1 | e3) << 2) >> 2] = c[g2 + (f2 << 2) >> 2], c[i + ((2 | e3) << 2) >> 2] = c[b3 + (f2 << 2) >> 2], (0 | (f2 = f2 + 1 | 0)) == (0 | m2)) break;
              e3 = e3 + 4 | 0;
            }
          }
        }
        function va(a2) {
          var j, k, l, m2, b3 = 0, e3 = 0, f2 = 0, g2 = 0, h2 = 0, i = 0, e3 = (a2 |= 0) + 340 | 0, b3 = a2 + 424 | 0;
          if (xa2(e3, 0 | c[a2 + 364 >> 2], 0 | c[a2 + 448 >> 2], 0 | c[b3 >> 2]), ya2(e3, 0 | c[a2 + 368 >> 2], 0 | c[a2 + 440 >> 2], 0 | c[b3 >> 2]), za2(e3, 0 | c[a2 + 372 >> 2], 0 | c[a2 + 444 >> 2], 0 | c[892 + (0 | c[a2 >> 2]) >> 2], 2, 0 | c[b3 >> 2]), !((0 | d[4 + (0 | c[a2 >> 2]) >> 0]) < 4 || (xa2(e3, 0 | c[a2 + 376 >> 2], 0 | c[(m2 = a2 + 400 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 380 >> 2], 0 | c[(f2 = a2 + 404 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 384 >> 2], 0 | c[(g2 = a2 + 408 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 388 >> 2], 0 | c[(j = a2 + 412 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 392 >> 2], 0 | c[(k = a2 + 416 | 0) >> 2], 0 | c[b3 >> 2]), xa2(e3, 0 | c[a2 + 396 >> 2], 0 | c[(l = a2 + 420 | 0) >> 2], 0 | c[b3 >> 2]), b3 = 0 | c[a2 + 452 >> 2], e3 = 0 | c[m2 >> 2], f2 = 0 | c[f2 >> 2], g2 = 0 | c[g2 >> 2], (0 | (m2 = 0 | c[a2 + 332 >> 2])) <= 0))) {
            for (i = h2 = 0; ; ) {
              if (c[b3 + (h2 << 2) >> 2] = c[e3 + (i << 2) >> 2], c[b3 + ((1 | h2) << 2) >> 2] = c[f2 + (i << 2) >> 2], c[b3 + ((2 | h2) << 2) >> 2] = c[g2 + (i << 2) >> 2], (0 | (i = i + 1 | 0)) == (0 | m2)) break;
              h2 = h2 + 4 | 0;
            }
            for (i = 0 | c[a2 + 456 >> 2], h2 = 0 | c[j >> 2], g2 = 0 | c[k >> 2], b3 = 0 | c[l >> 2], f2 = e3 = 0; ; ) {
              if (c[i + (e3 << 2) >> 2] = c[h2 + (f2 << 2) >> 2], c[i + ((1 | e3) << 2) >> 2] = c[g2 + (f2 << 2) >> 2], c[i + ((2 | e3) << 2) >> 2] = c[b3 + (f2 << 2) >> 2], (0 | (f2 = f2 + 1 | 0)) == (0 | m2)) break;
              e3 = e3 + 4 | 0;
            }
          }
        }
        function xa2(a2, b3, d2, e3) {
          b3 |= 0, d2 |= 0, e3 |= 0;
          var m2, n2, o, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0;
          if (0 < (0 | (g2 = 0 | c[(a2 |= 0) + 8 >> 2])))
            for (h2 = 0 | c[a2 + 20 >> 2], i = 0 | c[a2 + 12 >> 2], j = 0; f[i + (j << 2) >> 2] = +f[b3 + (j << 2) >> 2] * +f[h2 + (j << 2) >> 2], (0 | (j = j + 1 | 0)) != (0 | g2); ) ;
          if (!((0 | (n2 = 0 | c[a2 >> 2])) <= 0))
            if (l = a2 + 16 | 0, o = 0 | c[a2 + 4 >> 2], m2 = a2 + 12 | 0, e3)
              for (b3 = j = 0; ; ) {
                if (0 | c[e3 >> 2]) {
                  if (h2 = (a2 = 0 | c[(0 | c[l >> 2]) + (b3 << 2) >> 2]) + j | 0, 0 < (0 | a2))
                    for (g2 = 0 | c[m2 >> 2], i = j, k = 0; k += +f[g2 + (i << 2) >> 2], (0 | (i = i + 1 | 0)) < (0 | h2); ) ;
                  else k = 0;
                  f[d2 + (b3 << 2) >> 2] = k;
                }
                if ((0 | (g2 = b3 + 1 | 0)) == (0 | n2)) break;
                e3 = e3 + 4 | 0, j = (0 | c[o + (b3 << 2) >> 2]) + j | 0, b3 = g2;
              }
            else
              for (j = 0 | c[l >> 2], a2 = b3 = 0; ; ) {
                if (h2 = (l = 0 | c[j + (a2 << 2) >> 2]) + b3 | 0, 0 < (0 | l))
                  for (g2 = 0 | c[m2 >> 2], i = b3, k = 0; k += +f[g2 + (i << 2) >> 2], (0 | (i = i + 1 | 0)) < (0 | h2); ) ;
                else k = 0;
                if (f[d2 + (a2 << 2) >> 2] = k, (0 | (g2 = a2 + 1 | 0)) == (0 | n2)) break;
                b3 = (0 | c[o + (a2 << 2) >> 2]) + b3 | 0, a2 = g2;
              }
        }
        function ya2(a2, b3, d2, e3) {
          b3 |= 0, d2 |= 0, e3 |= 0;
          var m2, n2, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0;
          if (0 < (0 | (g2 = 0 | c[(a2 |= 0) + 8 >> 2])))
            for (h2 = 0 | c[a2 + 20 >> 2], i = 0 | c[a2 + 12 >> 2], j = 0; f[i + (j << 2) >> 2] = +f[b3 + (j << 2) >> 2] * +f[h2 + (j << 2) >> 2], (0 | (j = j + 1 | 0)) != (0 | g2); ) ;
          if (!((0 | (g2 = 0 | c[a2 >> 2])) <= 0))
            if (l = a2 + 16 | 0, m2 = 0 | c[a2 + 4 >> 2], n2 = a2 + 12 | 0, e3)
              for (b3 = j = 0; ; ) {
                if (0 | c[e3 >> 2]) {
                  if (h2 = (i = 0 | c[(0 | c[l >> 2]) + (b3 << 2) >> 2]) + j | 0, 0 < (0 | i))
                    for (g2 = 0 | c[n2 >> 2], i = j, k = 0; k += +f[g2 + (i << 2) >> 2], (0 | (i = i + 1 | 0)) < (0 | h2); ) ;
                  else k = 0;
                  c[d2 + (b3 << 2) >> 2] = ~~(k + 0.0010000000474974513), g2 = 0 | c[a2 >> 2];
                }
                if (!((0 | (h2 = b3 + 1 | 0)) < (0 | g2))) break;
                e3 = e3 + 4 | 0, j = (0 | c[m2 + (b3 << 2) >> 2]) + j | 0, b3 = h2;
              }
            else
              for (j = 0 | c[l >> 2], e3 = b3 = 0; ; ) {
                if (h2 = (l = 0 | c[j + (e3 << 2) >> 2]) + b3 | 0, 0 < (0 | l))
                  for (g2 = 0 | c[n2 >> 2], i = b3, k = 0; k += +f[g2 + (i << 2) >> 2], (0 | (i = i + 1 | 0)) < (0 | h2); ) ;
                else k = 0;
                if (c[d2 + (e3 << 2) >> 2] = ~~(k + 0.0010000000474974513), !((0 | (g2 = e3 + 1 | 0)) < (0 | c[a2 >> 2]))) break;
                b3 = (0 | c[m2 + (e3 << 2) >> 2]) + b3 | 0, e3 = g2;
              }
        }
        function za2(a2, b3, d2, e3, g2, h2) {
          b3 |= 0, d2 |= 0, e3 |= 0, g2 |= 0, h2 |= 0;
          var r3, s2, u3, w3, x3, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, t3 = 0 | c[(a2 |= 0) >> 2];
          if (!((0 | t3) <= 0))
            if (w3 = a2 + 16 | 0, u3 = 0 | c[a2 + 4 >> 2], s2 = a2 + 20 | 0, r3 = g2 << 2, h2)
              for (p = o = 0; ; ) {
                if (0 | c[h2 >> 2] && (l = 0 | c[d2 + (p << 2) >> 2], a2 = 0 | c[e3 + (p << 2) >> 2], n2 = 0 | v2(a2, g2), m2 = (i = 0 | c[(0 | c[w3 >> 2]) + (p << 2) >> 2]) + o | 0, (k = 0 < (0 | n2)) && Vc(0 | l, 0, 0 | v2(r3, a2)), 0 < (0 | i) && (q3 = 0 | c[s2 >> 2], k))) {
                  i = o;
                  do {
                    for (a2 = 0 | c[b3 + (i << 2) >> 2], j = +f[q3 + (i << 2) >> 2], k = 0; f[(x3 = l + (k << 2) | 0) >> 2] = +f[x3 >> 2] + j * +f[a2 + (k << 2) >> 2], (0 | (k = k + 1 | 0)) != (0 | n2); ) ;
                  } while ((0 | (i = i + 1 | 0)) < (0 | m2));
                }
                if ((0 | (a2 = p + 1 | 0)) == (0 | t3)) break;
                h2 = h2 + 4 | 0, o = (0 | c[u3 + (p << 2) >> 2]) + o | 0, p = a2;
              }
            else
              for (o = n2 = 0; ; ) {
                if (k = 0 | c[d2 + (o << 2) >> 2], a2 = 0 | c[e3 + (o << 2) >> 2], m2 = 0 | v2(a2, g2), l = (h2 = 0 | c[(0 | c[w3 >> 2]) + (o << 2) >> 2]) + n2 | 0, (i = 0 < (0 | m2)) && Vc(0 | k, 0, 0 | v2(r3, a2)), 0 < (0 | h2) && (p = 0 | c[s2 >> 2], i)) {
                  h2 = n2;
                  do {
                    for (a2 = 0 | c[b3 + (h2 << 2) >> 2], j = +f[p + (h2 << 2) >> 2], i = 0; f[(q3 = k + (i << 2) | 0) >> 2] = +f[q3 >> 2] + j * +f[a2 + (i << 2) >> 2], (0 | (i = i + 1 | 0)) != (0 | m2); ) ;
                  } while ((0 | (h2 = h2 + 1 | 0)) < (0 | l));
                }
                if ((0 | (a2 = o + 1 | 0)) == (0 | t3)) break;
                n2 = (0 | c[u3 + (o << 2) >> 2]) + n2 | 0, o = a2;
              }
        }
        function Ha(a2) {
          var b3 = 0, d2 = S2;
          return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | (function(a3) {
            a3 |= 0;
            var b4, e3, d3 = S2;
            return S2 = S2 + 560 | 0, b4 = (e3 = d3) + 548 | 0, Vc(0 | e3, 0, 548), ma(a3, e3, b4), S2 = d3, 0 | c[b4 >> 2];
          })(a2), S2 = d2, 0 | b3) : (c[b3 >> 2] = 1515, c[b3 + 4 >> 2] = 1533, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
        }
        function Ia(a2, b3, d2) {
          b3 |= 0, d2 |= 0;
          var e3, g2, f2 = 0, h2 = 0, i = S2;
          return S2 = S2 + 32 | 0, h2 = i + 24 | 0, g2 = i + 16 | 0, f2 = i + 8 | 0, e3 = i, (a2 |= 0) ? b3 ? ((f2 = b3) + 15 & -16 | 0) != (0 | f2) ? (c[g2 >> 2] = 1551, c[4 + g2 >> 2] = 1342, ia2(0, 1269, g2), S2 = i, (h2 = 0) | h2) : (b3 = 0 | na2(a2, b3, d2)) ? (S2 = i, 0 | (h2 = b3)) : (c[h2 >> 2] = 1551, c[h2 + 4 >> 2] = 1577, ia2(0, 1269, h2), S2 = i, (h2 = 0) | h2) : (c[f2 >> 2] = 1551, c[f2 + 4 >> 2] = 1303, ia2(0, 1269, f2), S2 = i, (h2 = 0) | h2) : (c[e3 >> 2] = 1551, c[e3 + 4 >> 2] = 1533, ia2(0, 1269, e3), S2 = i, (h2 = 0) | h2);
        }
        function ob(a2, b3, c2, d2) {
          if (c2 = +c2, d2 = +d2, (b3 = +u2(+(b3 = +b3), +(a2 = +a2)) - +u2(+d2, +c2)) < -3.1415927410125732)
            for (; (b3 += 6.2831854820251465) < -3.1415927410125732; ) ;
          if (!(3.1415927410125732 < b3)) return +(c2 = b3);
          for (; 3.1415927410125732 < (b3 += -6.2831854820251465); ) ;
          return +b3;
        }
        function pb(b3, c2) {
          b3 |= 0, c2 |= 0;
          var d2;
          if (!((c2 = b3 + c2 + -1 | 0) >>> 0 <= b3 >>> 0))
            for (; d2 = 0 | a[b3 >> 0], a[b3 >> 0] = 0 | a[c2 >> 0], b3 = b3 + 1 | 0, a[c2 >> 0] = d2, b3 >>> 0 < (c2 = c2 + -1 | 0) >>> 0; ) ;
        }
        function qb(b3, c2, d2) {
          b3 |= 0, c2 |= 0;
          var g2, e3 = 0, f2 = 0;
          if (d2 |= 0)
            do {
              if (d2 = d2 + -1 | 0, (f2 = b3) >>> 0 < (e3 = (b3 = b3 + c2 | 0) + -1 | 0) >>> 0)
                for (; g2 = 0 | a[f2 >> 0], a[f2 >> 0] = 0 | a[e3 >> 0], f2 = f2 + 1 | 0, a[e3 >> 0] = g2, f2 >>> 0 < (e3 = e3 + -1 | 0) >>> 0; ) ;
            } while (0 != (0 | d2));
        }
        function xb(a2) {
          var s2, l, o, b3 = 0, e3 = 0, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, n2 = 0, p = 0, q3 = 0, r3 = 0, t3 = 0, u3 = 0, v3 = 0, m2 = (b3 = 0 | c[(l = (a2 |= 0) + 336 | 0) >> 2]) + (20 * (n2 = 0 | c[(o = a2 + 332 | 0) >> 2]) | 0) | 0, p = a2 + 424 | 0, i = 0 | c[a2 + 48 >> 2], j = 0 | c[a2 + 316 >> 2], k = 0 | c[a2 + 308 >> 2];
          if (0 < (0 | n2))
            for (n2 = 0 | c[p >> 2], g2 = 0 | c[a2 + 448 >> 2], h2 = 0 | c[a2 + 444 >> 2]; ; ) {
              if (0 | c[n2 >> 2] && (-1 != (0 | (e3 = 0 | c[b3 + 4 >> 2])) && (f[g2 >> 2] = +f[i + (e3 << 2) >> 2] * +f[g2 >> 2]), -1 != (0 | (e3 = 0 | c[b3 + 8 >> 2])) && (f[g2 >> 2] = +f[j + (e3 << 2) >> 2] * +f[g2 >> 2], r3 = 0 | c[h2 >> 2], $[3 & c[k + (e3 << 5) + 24 >> 2]](a2, e3, r3, r3, 0 | c[b3 + 16 >> 2]))), m2 >>> 0 <= (b3 = b3 + 20 | 0) >>> 0) break;
              n2 = n2 + 4 | 0, g2 = g2 + 4 | 0, h2 = h2 + 4 | 0;
            }
          if (!((0 | d[4 + (0 | c[a2 >> 2]) >> 0]) < 4 || (k = (b3 = 0 | c[l >> 2]) + (20 * (r3 = 0 | c[o >> 2]) | 0) | 0, i = 0 | c[a2 + 324 >> 2], j = 0 | c[a2 + 328 >> 2], (0 | r3) <= 0)))
            for (h2 = 0 | c[p >> 2], e3 = b3, g2 = 0 | c[a2 + 452 >> 2], b3 = 0 | c[a2 + 456 >> 2]; ; ) {
              if (0 | c[h2 >> 2] && -1 != (0 | (q3 = 0 | c[e3 + 8 >> 2])) && (t3 = +f[g2 >> 2] * +f[(o = i + ((p = q3 << 2) << 2) | 0) >> 2], f[g2 >> 2] = t3, u3 = +f[(r3 = g2 + 4 | 0) >> 2] * +f[4 + o >> 2], f[r3 >> 2] = u3, v3 = +f[(a2 = g2 + 8 | 0) >> 2] * +f[8 + o >> 2], f[g2 >> 2] = t3 < 0 ? 0 : 1 < t3 ? 1 : t3, f[r3 >> 2] = u3 < 0 ? 0 : 1 < u3 ? 1 : u3, f[a2 >> 2] = v3 < 0 ? 0 : 1 < v3 ? 1 : v3, f[g2 + 12 >> 2] = 1, v3 = +f[b3 >> 2], u3 = +f[(p = j + (p << 2) | 0) >> 2], f[b3 >> 2] = u3 = v3 + u3 - v3 * u3, v3 = +f[(a2 = b3 + 4 | 0) >> 2], t3 = +f[p + 4 >> 2], f[a2 >> 2] = t3 = v3 + t3 - v3 * t3, s2 = (v3 = +f[(r3 = b3 + 8 | 0) >> 2]) + (s2 = +f[p + 8 >> 2]) - v3 * s2, f[b3 >> 2] = u3 < 0 ? 0 : 1 < u3 ? 1 : u3, f[a2 >> 2] = t3 < 0 ? 0 : 1 < t3 ? 1 : t3, f[r3 >> 2] = s2 < 0 ? 0 : 1 < s2 ? 1 : s2, f[b3 + 12 >> 2] = 1), k >>> 0 <= (e3 = e3 + 20 | 0) >>> 0) break;
              h2 = h2 + 4 | 0, g2 = g2 + 16 | 0, b3 = b3 + 16 | 0;
            }
        }
        function yb(a2) {
          var e3, b3 = 0 | c[(a2 |= 0) + 332 >> 2];
          0 | c[a2 + 428 >> 2] && (Uc(0 | c[a2 + 460 >> 2], 0 | c[a2 + 436 >> 2], 0 | (e3 = b3 << 2)), Uc(0 | c[a2 + 464 >> 2], 0 | c[a2 + 440 >> 2], 0 | e3), Uc(0 | c[a2 + 468 >> 2], 0 | c[a2 + 448 >> 2], 0 | e3), (0 | d[4 + (0 | c[a2 >> 2]) >> 0]) <= 3 || (Uc(0 | c[a2 + 472 >> 2], 0 | c[a2 + 452 >> 2], 0 | (e3 = b3 << 4)), Uc(0 | c[a2 + 476 >> 2], 0 | c[a2 + 456 >> 2], 0 | e3)));
        }
        function zb(b3) {
          var j, k, m2, n2, o, p, q3, r3, s2, t3, y2, d2 = 0, e3 = 0, g2 = 0, h2 = 0, i = 0, l = 0, u3 = 0, v3 = 0, x3 = 0, e3 = 0 | a[4 + (0 | c[(b3 |= 0) >> 2]) >> 0], w3 = 0 | c[b3 + 332 >> 2], d2 = b3 + 428 | 0;
          if (0 | c[b3 + 620 >> 2]) {
            if (!(((c[d2 >> 2] = 0) | w3) <= 0))
              for (h2 = b3 + 424 | 0, i = b3 + 432 | 0, d2 = b3 + 448 | 0, e3 = 0; g2 = 0 != (0 | c[(0 | c[h2 >> 2]) + (e3 << 2) >> 2]) && 0 != +f[(0 | c[d2 >> 2]) + (e3 << 2) >> 2] ? 127 : 126, a[(0 | c[i >> 2]) + e3 >> 0] = g2, (0 | (e3 = e3 + 1 | 0)) != (0 | w3); ) ;
          } else if (0 | c[d2 >> 2]) {
            if (!(((c[d2 >> 2] = 0) | w3) <= 0))
              if (m2 = b3 + 424 | 0, p = b3 + 432 | 0, o = b3 + 448 | 0, r3 = b3 + 468 | 0, n2 = b3 + 440 | 0, q3 = b3 + 464 | 0, t3 = b3 + 436 | 0, s2 = b3 + 460 | 0, j = b3 + 452 | 0, l = b3 + 472 | 0, k = b3 + 456 | 0, i = b3 + 476 | 0, (255 & e3) <= 3)
                for (d2 = 0; l = 0 == (0 | c[(0 | c[m2 >> 2]) + (d2 << 2) >> 2]), x3 = +f[(0 | c[o >> 2]) + (d2 << 2) >> 2], v3 = (0 | c[p >> 2]) + d2 | 0, u3 = (1 & a[v3 >> 0]) == (u3 = 0 != x3 & (1 ^ l) & 1) << 24 >> 24 ? u3 : 2 | u3, u3 = x3 != +f[(0 | c[r3 >> 2]) + (d2 << 2) >> 2] ? 4 | u3 : u3, u3 = (0 | c[(0 | c[n2 >> 2]) + (d2 << 2) >> 2]) == (0 | c[(0 | c[q3 >> 2]) + (d2 << 2) >> 2]) ? u3 : 8 | u3, u3 = (0 | c[(0 | c[t3 >> 2]) + (d2 << 2) >> 2]) == (0 | c[(0 | c[s2 >> 2]) + (d2 << 2) >> 2]) ? u3 : 16 | u3, a[v3 >> 0] = l ? u3 : 32 | u3, (0 | (d2 = d2 + 1 | 0)) != (0 | w3); ) ;
              else
                for (h2 = g2 = 0; ; ) {
                  if (y2 = 0 == (0 | c[(0 | c[m2 >> 2]) + (g2 << 2) >> 2]), x3 = +f[(0 | c[o >> 2]) + (g2 << 2) >> 2], e3 = (0 | c[p >> 2]) + g2 | 0, d2 = (1 & a[e3 >> 0]) == (d2 = 0 != x3 & (1 ^ y2) & 1) << 24 >> 24 ? d2 : 2 | d2, d2 = x3 != +f[(0 | c[r3 >> 2]) + (g2 << 2) >> 2] ? 4 | d2 : d2, d2 = (0 | c[(0 | c[n2 >> 2]) + (g2 << 2) >> 2]) == (0 | c[(0 | c[q3 >> 2]) + (g2 << 2) >> 2]) ? d2 : 8 | d2, d2 = (0 | c[(0 | c[t3 >> 2]) + (g2 << 2) >> 2]) == (0 | c[(0 | c[s2 >> 2]) + (g2 << 2) >> 2]) ? d2 : 16 | d2, d2 = y2 ? d2 : 32 | d2, y2 = (0 | c[j >> 2]) + (h2 << 2) | 0, b3 = (0 | c[l >> 2]) + (h2 << 2) | 0, +f[y2 >> 2] == +f[b3 >> 2] && +f[4 + y2 >> 2] == +f[b3 + 4 >> 2] && +f[8 + y2 >> 2] == +f[b3 + 8 >> 2] && +f[12 + y2 >> 2] == +f[b3 + 12 >> 2] && (u3 = (0 | c[k >> 2]) + (h2 << 2) | 0, v3 = (0 | c[i >> 2]) + (h2 << 2) | 0, +f[u3 >> 2] == +f[v3 >> 2]) && +f[u3 + 4 >> 2] == +f[v3 + 4 >> 2] && +f[u3 + 8 >> 2] == +f[v3 + 8 >> 2] && +f[u3 + 12 >> 2] == +f[v3 + 12 >> 2] || (d2 |= 64), a[e3 >> 0] = d2, (0 | (g2 = g2 + 1 | 0)) == (0 | w3)) break;
                  h2 = h2 + 4 | 0;
                }
          } else if (!((0 | w3) <= 0))
            for (g2 = b3 + 424 | 0, h2 = b3 + 432 | 0, d2 = b3 + 448 | 0, e3 = 0; 0 != (0 | c[(0 | c[g2 >> 2]) + (e3 << 2) >> 2]) && 0 != +f[(0 | c[d2 >> 2]) + (e3 << 2) >> 2] ? (v3 = (0 | c[h2 >> 2]) + e3 | 0, a[v3 >> 0] = 1 | a[v3 >> 0]) : (v3 = (0 | c[h2 >> 2]) + e3 | 0, a[v3 >> 0] = -2 & a[v3 >> 0]), (0 | (e3 = e3 + 1 | 0)) != (0 | w3); ) ;
        }
        function Bb(a2) {
          var C3, D3, E3, F3, G3, A3, B3, b3 = 0, e3 = 0, f2 = 0, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, r3 = 0, s2 = 0, t3 = 0, u3 = 0, v3 = 0, w3 = 0, x3 = 0, y2 = 0, z3 = 0, H3 = 0, I3 = 0, J3 = 0, K2 = 0, k = 0 | c[(A3 = (a2 |= 0) + 60 | 0) >> 2], b3 = 0 | c[a2 >> 2], l = 0 | c[b3 + 784 >> 2], m2 = 0 | c[(B3 = a2 + 56 | 0) >> 2], n2 = 0 | c[b3 + 1028 >> 2];
          if (0 < (0 | m2)) {
            for (s2 = a2 + 80 | 0, v3 = a2 + 92 | 0, u3 = a2 + 88 | 0, w3 = a2 + 84 | 0, t3 = b3 + 984 | 0, h2 = b3 + 980 | 0, j = i = 0; ; ) {
              if (g2 = 0 | c[k + (24 * i | 0) >> 2], 15 == (0 | (z3 = 0 != (0 | c[(b3 = g2 + 24 | 0) >> 2]) || 0 | c[g2 + 28 >> 2] ? 15 : z3)) && (c[((z3 = 0) | c[s2 >> 2]) + (i << 2) >> 2] = c[(r3 = g2 + 12 | 0) >> 2], 0 | c[b3 >> 2]) && (o = 0 | c[l + (i << 2) >> 2], x3 = (p = 0 | c[g2 + 16 >> 2]) + ((H3 = 0 | c[r3 >> 2]) << 2) | 0, 0 < (0 | H3)))
                for (b3 = p, e3 = (0 | c[u3 >> 2]) + (j << 2) | 0, f2 = (0 | c[v3 >> 2]) + (j << 2) | 0; ; ) {
                  if (H3 = (0 | c[b3 >> 2]) + o | 0, c[f2 >> 2] = n2 + (c[(0 | c[t3 >> 2]) + (H3 << 2) >> 2] << 2), c[e3 >> 2] = c[(0 | c[h2 >> 2]) + (H3 << 2) >> 2], x3 >>> 0 <= (b3 = b3 + 4 | 0) >>> 0) break;
                  e3 = e3 + 4 | 0, f2 = f2 + 4 | 0;
                }
              if (0 | c[g2 + 28 >> 2] && (y2 = (q3 = 0 | c[g2 + 20 >> 2]) + ((H3 = 0 | c[g2 + 12 >> 2]) << 2) | 0, 0 < (0 | H3)))
                for (b3 = (0 | c[w3 >> 2]) + (j << 2) | 0, e3 = q3; ; ) {
                  if (c[b3 >> 2] = c[e3 >> 2], y2 >>> 0 <= (e3 = e3 + 4 | 0) >>> 0) break;
                  b3 = b3 + 4 | 0;
                }
              if ((0 | (i = i + 1 | 0)) == (0 | m2)) break;
              j = (0 | c[g2 + 8 >> 2]) + j | 0;
            }
            b3 = 0 | c[a2 >> 2];
          }
          if (!((0 | d[b3 + 4 >> 0]) < 4 || (G3 = 0 | c[A3 >> 2], H3 = 0 | c[b3 + 792 >> 2], (0 | (A3 = 0 | c[B3 >> 2])) <= 0)))
            for (D3 = a2 + 96 | 0, C3 = a2 + 100 | 0, B3 = a2 + 104 | 0, F3 = a2 + 108 | 0, E3 = a2 + 112 | 0, z3 = a2 + 116 | 0, x3 = b3 + 1228 | 0, v3 = b3 + 1232 | 0, u3 = b3 + 1236 | 0, y2 = b3 + 1240 | 0, w3 = b3 + 1244 | 0, k = b3 + 1248 | 0, m2 = l = 0; ; ) {
              if (b3 = 0 | c[G3 + (24 * l | 0) >> 2], 0 | c[b3 + 24 >> 2] && (I3 = 0 | c[H3 + (l << 2) >> 2], K2 = (J3 = 0 | c[b3 + 16 >> 2]) + ((a2 = 0 | c[b3 + 12 >> 2]) << 2) | 0, 0 < (0 | a2)))
                for (e3 = 0 | c[x3 >> 2], f2 = 0 | c[v3 >> 2], g2 = 0 | c[u3 >> 2], h2 = 0 | c[y2 >> 2], i = 0 | c[w3 >> 2], j = 0 | c[k >> 2], n2 = J3, o = (0 | c[B3 >> 2]) + (m2 << 2) | 0, p = (0 | c[C3 >> 2]) + (m2 << 2) | 0, q3 = (0 | c[D3 >> 2]) + (m2 << 2) | 0, r3 = (0 | c[z3 >> 2]) + (m2 << 2) | 0, s2 = (0 | c[E3 >> 2]) + (m2 << 2) | 0, t3 = (0 | c[F3 >> 2]) + (m2 << 2) | 0; ; ) {
                  if (a2 = (0 | c[n2 >> 2]) + I3 | 0, c[q3 >> 2] = c[e3 + (a2 << 2) >> 2], c[p >> 2] = c[f2 + (a2 << 2) >> 2], c[o >> 2] = c[g2 + (a2 << 2) >> 2], c[t3 >> 2] = c[h2 + (a2 << 2) >> 2], c[s2 >> 2] = c[i + (a2 << 2) >> 2], c[r3 >> 2] = c[j + (a2 << 2) >> 2], K2 >>> 0 <= (n2 = n2 + 4 | 0) >>> 0) break;
                  o = o + 4 | 0, p = p + 4 | 0, q3 = q3 + 4 | 0, r3 = r3 + 4 | 0, s2 = s2 + 4 | 0, t3 = t3 + 4 | 0;
                }
              if ((0 | (l = l + 1 | 0)) == (0 | A3)) break;
              m2 = (0 | c[b3 + 8 >> 2]) + m2 | 0;
            }
        }
        function Cb(a2) {
          var H3, I3, J3, K2, L2, Q2, b3 = 0, e3 = 0, f2 = 0, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, r3 = 0, s2 = 0, t3 = 0, u3 = 0, v3 = 0, w3 = 0, x3 = 0, y2 = 0, z3 = 0, A3 = 0, B3 = 0, C3 = 0, D3 = 0, E3 = 0, F3 = 0, G3 = 0, M2 = 0, N2 = 0, O2 = 0, P2 = 0, T2 = 0, U2 = 0, V2 = 0, W3 = 0, S3 = 0 | c[(a2 |= 0) + 168 >> 2], R = 0 | c[a2 >> 2], r3 = 0 | c[816 + R >> 2];
          if (0 < (0 | (s2 = 0 | c[(Q2 = a2 + 164 | 0) >> 2])))
            for (A3 = a2 + 188 | 0, w3 = a2 + 200 | 0, E3 = a2 + 204 | 0, G3 = a2 + 208 | 0, K2 = a2 + 212 | 0, B3 = a2 + 196 | 0, L2 = a2 + 192 | 0, v3 = 992 + R | 0, D3 = 996 + R | 0, F3 = 1e3 + R | 0, J3 = 1004 + R | 0, C3 = 988 + R | 0, H3 = 1008 + R | 0, x3 = a2 + 288 | 0, I3 = 1012 + R | 0, y2 = a2 + 292 | 0, O2 = N2 = 0; ; ) {
              if (t3 = 0 | c[S3 + (12 * N2 | 0) >> 2], 14 == (0 | (P2 = 0 != (0 | c[(b3 = t3 + 24 | 0) >> 2]) || 0 | c[t3 + 28 >> 2] ? 14 : P2)) && (c[((P2 = 0) | c[A3 >> 2]) + (N2 << 2) >> 2] = c[(z3 = t3 + 12 | 0) >> 2], 0 | c[b3 >> 2])) {
                if (b3 = 0 | c[r3 + (N2 << 2) >> 2], k = (e3 = 0 | c[t3 + 16 >> 2]) + ((q3 = 0 | c[z3 >> 2]) << 2) | 0, 0 < (0 | q3))
                  for (f2 = 0 | c[v3 >> 2], g2 = 0 | c[D3 >> 2], h2 = 0 | c[F3 >> 2], i = 0 | c[J3 >> 2], j = 0 | c[C3 >> 2], l = (0 | c[w3 >> 2]) + (O2 << 2) | 0, m2 = e3, n2 = (0 | c[B3 >> 2]) + (O2 << 2) | 0, o = (0 | c[E3 >> 2]) + (O2 << 2) | 0, p = (0 | c[G3 >> 2]) + (O2 << 2) | 0, q3 = (0 | c[K2 >> 2]) + (O2 << 2) | 0; ; ) {
                    if (W3 = (0 | c[m2 >> 2]) + b3 | 0, c[l >> 2] = c[f2 + (W3 << 2) >> 2], c[o >> 2] = c[g2 + (W3 << 2) >> 2], c[p >> 2] = c[h2 + (W3 << 2) >> 2], c[q3 >> 2] = c[i + (W3 << 2) >> 2], c[n2 >> 2] = c[j + (W3 << 2) >> 2], k >>> 0 <= (m2 = m2 + 4 | 0) >>> 0) break;
                    l = l + 4 | 0, n2 = n2 + 4 | 0, o = o + 4 | 0, p = p + 4 | 0, q3 = q3 + 4 | 0;
                  }
                W3 = (0 | c[e3 >> 2]) + b3 | 0, c[(0 | c[x3 >> 2]) + (N2 << 2) >> 2] = c[(0 | c[H3 >> 2]) + (W3 << 2) >> 2], c[(0 | c[y2 >> 2]) + (N2 << 2) >> 2] = c[(0 | c[I3 >> 2]) + (W3 << 2) >> 2];
              }
              if (0 | c[t3 + 28 >> 2] && (M2 = (u3 = 0 | c[t3 + 20 >> 2]) + ((W3 = 0 | c[t3 + 12 >> 2]) << 2) | 0, 0 < (0 | W3)))
                for (b3 = (0 | c[L2 >> 2]) + (O2 << 2) | 0, e3 = u3; ; ) {
                  if (c[b3 >> 2] = c[e3 >> 2], M2 >>> 0 <= (e3 = e3 + 4 | 0) >>> 0) break;
                  b3 = b3 + 4 | 0;
                }
              if ((0 | (N2 = N2 + 1 | 0)) == (0 | s2)) break;
              O2 = (0 | c[t3 + 8 >> 2]) + O2 | 0;
            }
          if (!((0 | d[4 + R >> 0]) < 4 || (G3 = 0 | c[824 + R >> 2], (0 | (A3 = 0 | c[Q2 >> 2])) <= 0)))
            for (D3 = a2 + 216 | 0, C3 = a2 + 220 | 0, B3 = a2 + 224 | 0, F3 = a2 + 228 | 0, E3 = a2 + 232 | 0, z3 = a2 + 236 | 0, x3 = 1228 + R | 0, v3 = 1232 + R | 0, u3 = 1236 + R | 0, y2 = 1240 + R | 0, w3 = 1244 + R | 0, k = 1248 + R | 0, m2 = l = 0; ; ) {
              if (j = 0 | c[S3 + (12 * l | 0) >> 2], 0 | c[j + 24 >> 2] && (U2 = 0 | c[G3 + (l << 2) >> 2], V2 = (T2 = 0 | c[j + 16 >> 2]) + ((W3 = 0 | c[j + 12 >> 2]) << 2) | 0, 0 < (0 | W3)))
                for (b3 = 0 | c[x3 >> 2], e3 = 0 | c[v3 >> 2], f2 = 0 | c[u3 >> 2], g2 = 0 | c[y2 >> 2], h2 = 0 | c[w3 >> 2], i = 0 | c[k >> 2], n2 = T2, o = (0 | c[B3 >> 2]) + (m2 << 2) | 0, p = (0 | c[C3 >> 2]) + (m2 << 2) | 0, q3 = (0 | c[D3 >> 2]) + (m2 << 2) | 0, r3 = (0 | c[z3 >> 2]) + (m2 << 2) | 0, s2 = (0 | c[E3 >> 2]) + (m2 << 2) | 0, t3 = (0 | c[F3 >> 2]) + (m2 << 2) | 0; ; ) {
                  if (W3 = (0 | c[n2 >> 2]) + U2 | 0, c[q3 >> 2] = c[b3 + (W3 << 2) >> 2], c[p >> 2] = c[e3 + (W3 << 2) >> 2], c[o >> 2] = c[f2 + (W3 << 2) >> 2], c[t3 >> 2] = c[g2 + (W3 << 2) >> 2], c[s2 >> 2] = c[h2 + (W3 << 2) >> 2], c[r3 >> 2] = c[i + (W3 << 2) >> 2], V2 >>> 0 <= (n2 = n2 + 4 | 0) >>> 0) break;
                  o = o + 4 | 0, p = p + 4 | 0, q3 = q3 + 4 | 0, r3 = r3 + 4 | 0, s2 = s2 + 4 | 0, t3 = t3 + 4 | 0;
                }
              if ((0 | (l = l + 1 | 0)) == (0 | A3)) break;
              m2 = (0 | c[j + 8 >> 2]) + m2 | 0;
            }
        }
        function Db(a2) {
          var F3, G3, D3, E3, b3 = 0, e3 = 0, f2 = 0, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, r3 = 0, s2 = 0, t3 = 0, u3 = 0, v3 = 0, w3 = 0, x3 = 0, y2 = 0, z3 = 0, A3 = 0, B3 = 0, C3 = 0, H3 = 0, I3 = 0, J3 = 0, K2 = 0, l = 0 | c[(D3 = (a2 |= 0) + 336 | 0) >> 2], b3 = 0 | c[a2 >> 2], m2 = 0 | c[b3 + 856 >> 2], n2 = 0 | c[(E3 = a2 + 332 | 0) >> 2], o = 0 | c[b3 + 1028 >> 2];
          if (0 < (0 | n2)) {
            for (t3 = a2 + 356 | 0, y2 = a2 + 372 | 0, w3 = a2 + 364 | 0, u3 = a2 + 368 | 0, z3 = a2 + 360 | 0, v3 = b3 + 1024 | 0, x3 = b3 + 1016 | 0, i = b3 + 1020 | 0, k = j = 0; ; ) {
              if (h2 = 0 | c[l + (20 * j | 0) >> 2], 15 == (0 | (C3 = 0 != (0 | c[(b3 = h2 + 24 | 0) >> 2]) || 0 | c[h2 + 28 >> 2] ? 15 : C3)) && (c[((C3 = 0) | c[t3 >> 2]) + (j << 2) >> 2] = c[(s2 = h2 + 12 | 0) >> 2], 0 | c[b3 >> 2]) && (p = 0 | c[m2 + (j << 2) >> 2], A3 = (q3 = 0 | c[h2 + 16 >> 2]) + ((H3 = 0 | c[s2 >> 2]) << 2) | 0, 0 < (0 | H3)))
                for (b3 = (0 | c[u3 >> 2]) + (k << 2) | 0, e3 = q3, f2 = (0 | c[w3 >> 2]) + (k << 2) | 0, g2 = (0 | c[y2 >> 2]) + (k << 2) | 0; ; ) {
                  if (H3 = (0 | c[e3 >> 2]) + p | 0, c[g2 >> 2] = o + (c[(0 | c[v3 >> 2]) + (H3 << 2) >> 2] << 2), c[f2 >> 2] = c[(0 | c[x3 >> 2]) + (H3 << 2) >> 2], c[b3 >> 2] = c[(0 | c[i >> 2]) + (H3 << 2) >> 2], A3 >>> 0 <= (e3 = e3 + 4 | 0) >>> 0) break;
                  b3 = b3 + 4 | 0, f2 = f2 + 4 | 0, g2 = g2 + 4 | 0;
                }
              if (0 | c[h2 + 28 >> 2] && (B3 = (r3 = 0 | c[h2 + 20 >> 2]) + ((H3 = 0 | c[h2 + 12 >> 2]) << 2) | 0, 0 < (0 | H3)))
                for (b3 = (0 | c[z3 >> 2]) + (k << 2) | 0, e3 = r3; ; ) {
                  if (c[b3 >> 2] = c[e3 >> 2], B3 >>> 0 <= (e3 = e3 + 4 | 0) >>> 0) break;
                  b3 = b3 + 4 | 0;
                }
              if ((0 | (j = j + 1 | 0)) == (0 | n2)) break;
              k = (0 | c[h2 + 8 >> 2]) + k | 0;
            }
            b3 = 0 | c[a2 >> 2];
          }
          if (!((0 | d[b3 + 4 >> 0]) < 4 || (G3 = 0 | c[D3 >> 2], H3 = 0 | c[b3 + 864 >> 2], (0 | (A3 = 0 | c[E3 >> 2])) <= 0)))
            for (D3 = a2 + 376 | 0, C3 = a2 + 380 | 0, B3 = a2 + 384 | 0, F3 = a2 + 388 | 0, E3 = a2 + 392 | 0, z3 = a2 + 396 | 0, x3 = b3 + 1228 | 0, v3 = b3 + 1232 | 0, u3 = b3 + 1236 | 0, y2 = b3 + 1240 | 0, w3 = b3 + 1244 | 0, k = b3 + 1248 | 0, m2 = l = 0; ; ) {
              if (b3 = 0 | c[G3 + (20 * l | 0) >> 2], 0 | c[b3 + 24 >> 2] && (I3 = 0 | c[H3 + (l << 2) >> 2], K2 = (J3 = 0 | c[b3 + 16 >> 2]) + ((a2 = 0 | c[b3 + 12 >> 2]) << 2) | 0, 0 < (0 | a2)))
                for (e3 = 0 | c[x3 >> 2], f2 = 0 | c[v3 >> 2], g2 = 0 | c[u3 >> 2], h2 = 0 | c[y2 >> 2], i = 0 | c[w3 >> 2], j = 0 | c[k >> 2], n2 = J3, o = (0 | c[B3 >> 2]) + (m2 << 2) | 0, p = (0 | c[C3 >> 2]) + (m2 << 2) | 0, q3 = (0 | c[D3 >> 2]) + (m2 << 2) | 0, r3 = (0 | c[z3 >> 2]) + (m2 << 2) | 0, s2 = (0 | c[E3 >> 2]) + (m2 << 2) | 0, t3 = (0 | c[F3 >> 2]) + (m2 << 2) | 0; ; ) {
                  if (a2 = (0 | c[n2 >> 2]) + I3 | 0, c[q3 >> 2] = c[e3 + (a2 << 2) >> 2], c[p >> 2] = c[f2 + (a2 << 2) >> 2], c[o >> 2] = c[g2 + (a2 << 2) >> 2], c[t3 >> 2] = c[h2 + (a2 << 2) >> 2], c[s2 >> 2] = c[i + (a2 << 2) >> 2], c[r3 >> 2] = c[j + (a2 << 2) >> 2], K2 >>> 0 <= (n2 = n2 + 4 | 0) >>> 0) break;
                  o = o + 4 | 0, p = p + 4 | 0, q3 = q3 + 4 | 0, r3 = r3 + 4 | 0, s2 = s2 + 4 | 0, t3 = t3 + 4 | 0;
                }
              if ((0 | (l = l + 1 | 0)) == (0 | A3)) break;
              m2 = (0 | c[b3 + 8 >> 2]) + m2 | 0;
            }
        }
        function Gb(a2) {
          var d2, e3, g2, b3 = 0;
          if (yb(a2 |= 0), !(function(a3) {
            a3 |= 0;
            var b4 = 0, d3 = 0, e4 = 0, g3 = 0, h2 = 0, i = 0, j = 0, k = 0;
            if (b4 = 0 | c[a3 + 4 >> 2], h2 = 0 | c[a3 >> 2], i = b4 + (52 * h2 | 0) | 0, !((0 | h2) <= 0))
              for (h2 = 0 | c[a3 + 12 >> 2]; ; ) {
                if (d3 = +f[h2 >> 2], g3 = 0 == (0 | c[b4 + 16 >> 2]), a3 = b4 + 4 | 0, d3 = g3 ? (k = +f[a3 >> 2], j = +f[b4 + 8 >> 2], d3 < k ? k : j < d3 ? j : d3) : (k = +f[b4 + 12 >> 2], (j = +f[a3 >> 2]) + k * ((d3 = (d3 - j) / k) - (0 | ~~+q2(+d3)))), a3 = b4 + 48 | 0, +f[(e4 = b4 + 44 | 0) >> 2] != d3 ? (c[a3 >> 2] = 1, f[e4 >> 2] = d3) : c[a3 >> 2] = 0, g3 && (f[h2 >> 2] = d3), i >>> 0 <= (b4 = b4 + 52 | 0) >>> 0) break;
                h2 = h2 + 4 | 0;
              }
          })(a2 + 540 | 0), !(function(a3) {
            a3 |= 0;
            var b4 = 0, d3 = 0, e4 = 0, g3 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, r3 = 0, s2 = 0, t3 = 0, u3 = 0;
            if (b4 = 0 | c[a3 + 544 >> 2], n2 = 0 | c[a3 + 540 >> 2], s2 = b4 + (52 * n2 | 0) | 0, !((0 | n2) <= 0)) {
              n2 = 0 == (0 | c[a3 + 620 >> 2]);
              do {
                a: do {
                  if (0 == (0 | c[b4 >> 2]) && (o = +f[b4 + 44 >> 2], p = +f[b4 + 20 >> 2], q3 = +f[b4 + 24 >> 2], r3 = 0 | c[b4 + 28 >> 2], l = 0 | c[b4 + 32 >> 2], t3 = r3 + (28 * l | 0) | 0, 0 < (0 | l))) {
                    if (!n2)
                      for (l = r3; ; ) {
                        h2 = 0 | c[l >> 2];
                        do {
                          if (1 <= (0 | h2)) {
                            if (g3 = 0 | c[l + 4 >> 2], e4 = +f[g3 >> 2], d3 = e4 - p, 1 == (0 | h2)) {
                              h2 = !(o < p + e4) | !(d3 < o), d3 = a3 = 0, m2 = 41;
                              break;
                            }
                            if (o < d3) {
                              g3 = l + 16 | 0, i = 1, d3 = a3 = 0, m2 = 43;
                              break;
                            }
                            if (o < p + e4) d3 = a3 = h2 = 0, m2 = 41;
                            else {
                              for (a3 = 1; ; ) {
                                if (d3 = +f[g3 + (a3 << 2) >> 2], o < p + d3) break;
                                if (!((0 | (a3 = a3 + 1 | 0)) < (0 | h2))) {
                                  m2 = 40;
                                  break;
                                }
                                e4 = d3;
                              }
                              if (40 == (0 | m2)) {
                                g3 = l + 16 | 0, a3 = h2 + -(i = 1) | 0, d3 = 0, m2 = 43;
                                break;
                              }
                              m2 = (d3 = d3 - p < o ? h2 = 0 : (a3 = a3 + -1 | 0, (d3 -= e4) < q3 ? h2 = 0 : (h2 = 0, (o - e4) / d3)), 41);
                            }
                          } else d3 = a3 = h2 = 0, m2 = 41;
                        } while (0);
                        if (41 == (0 | m2) && (h2 | (m2 = 0) == (0 | c[(g3 = l + 16 | 0) >> 2]) ? (i = 1 & h2, m2 = 43) : (c[l + 24 >> 2] = 1, c[l + 20 >> 2] = 1, k = l + 8 | 0, j = l + 12 | 0, h2 = 0)), 43 == (0 | m2) && (e4 = +f[(j = l + 12 | (m2 = 0)) >> 2], u3 = e4 != d3, h2 = 1 & ((0 | c[(k = l + 8 | 0) >> 2]) != (0 | a3) | u3 & (0 == d3 | 0 == e4)), c[l + 24 >> 2] = 1 & u3, c[l + 20 >> 2] = h2, h2 = i), f[j >> 2] = d3, c[k >> 2] = a3, c[g3 >> 2] = h2, t3 >>> 0 <= (l = l + 28 | 0) >>> 0) break a;
                      }
                    if (!(0 | c[b4 + 48 >> 2])) {
                      for (a3 = r3; ; )
                        if (c[a3 + 24 >> 2] = 0, c[a3 + 20 >> 2] = 0, t3 >>> 0 <= (a3 = a3 + 28 | 0) >>> 0) break a;
                    }
                    l = r3;
                    do {
                      h2 = 0 | c[l >> 2];
                      do {
                        if (1 <= (0 | h2)) {
                          if (g3 = 0 | c[l + 4 >> 2], e4 = +f[g3 >> 2], d3 = e4 - p, 1 == (0 | h2)) {
                            h2 = !(o < p + e4) | !(d3 < o), d3 = a3 = 0, m2 = 24;
                            break;
                          }
                          if (o < d3) {
                            g3 = l + 16 | 0, i = 1, d3 = a3 = 0, m2 = 26;
                            break;
                          }
                          if (o < p + e4) d3 = a3 = h2 = 0, m2 = 24;
                          else {
                            for (a3 = 1; ; ) {
                              if (d3 = +f[g3 + (a3 << 2) >> 2], o < p + d3) break;
                              if (!((0 | (a3 = a3 + 1 | 0)) < (0 | h2))) {
                                m2 = 21;
                                break;
                              }
                              e4 = d3;
                            }
                            if (21 == (0 | m2)) {
                              g3 = l + 16 | 0, a3 = h2 + -(i = 1) | 0, d3 = 0, m2 = 26;
                              break;
                            }
                            m2 = (d3 = d3 - p < o ? h2 = 0 : (a3 = a3 + -1 | 0, (d3 -= e4) < q3 ? h2 = 0 : (h2 = 0, (o - e4) / d3)), 24);
                          }
                        } else d3 = a3 = h2 = 0, m2 = 24;
                      } while (0);
                    } while (24 == (0 | m2) && (h2 | (m2 = 0) == (0 | c[(g3 = l + 16 | 0) >> 2]) ? (i = 1 & h2, m2 = 26) : (c[l + 24 >> 2] = 1, c[l + 20 >> 2] = 1, k = l + 8 | 0, j = l + 12 | 0, h2 = 0)), 26 == (0 | m2) && (e4 = +f[(j = l + 12 | (m2 = 0)) >> 2], u3 = e4 != d3, h2 = 1 & ((0 | c[(k = l + 8 | 0) >> 2]) != (0 | a3) | u3 & (0 == d3 | 0 == e4)), c[l + 24 >> 2] = 1 & u3, c[l + 20 >> 2] = h2, h2 = i), f[j >> 2] = d3, c[k >> 2] = a3, c[g3 >> 2] = h2, (l = l + 28 | 0) >>> 0 < t3 >>> 0);
                  }
                } while (0);
              } while ((b4 = b4 + 52 | 0) >>> 0 < s2 >>> 0);
            }
          })(a2), Nb(a2), !(function(a3) {
            a3 |= 0;
            var b4 = 0, d3 = 0, e4 = 0, g3 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, r3 = 0, s2 = 0, t3 = 0, u3 = 0, w3 = 0, x3 = 0, y2 = 0, z3 = 0;
            if (b4 = 0 | c[a3 + 568 >> 2], p = 0 | c[a3 + 564 >> 2], t3 = b4 + (36 * p | 0) | 0, !((0 | p) <= 0)) {
              p = 0 == (0 | c[a3 + 620 >> 2]);
              do {
                o = 0 | c[b4 + 4 >> 2];
                a: do {
                  if (0 < (0 | o))
                    for (i = 0 | c[b4 >> 2], e4 = a3 = d3 = j = 0; ; ) {
                      if (g3 = 0 | c[i + (j << 2) >> 2], 0 | c[g3 + 16 >> 2]) {
                        e4 = 1, a3 = d3 = 0;
                        break a;
                      }
                      if (e4 = e4 || 0 | c[g3 + 24 >> 2], a3 = a3 || 0 | c[g3 + 20 >> 2], d3 = d3 + (0 != +f[g3 + 12 >> 2] & 1) | 0, (0 | o) <= (0 | (j = j + 1 | 0))) {
                        i = d3, x3 = 11;
                        break;
                      }
                    }
                  else e4 = a3 = i = 0, x3 = 11;
                } while (0);
                b: do {
                  if (11 == (0 | x3))
                    if (d3 = p ? a3 : 1, (x3 = 0) != ((a3 = p ? e4 : 1) | d3 | 0) && (w3 = 1 << i, c[b4 + 12 >> 2] = w3, q3 = 0 | c[b4 >> 2], r3 = 0 | c[b4 + 16 >> 2], s2 = 0 | c[b4 + 20 >> 2], u3 = r3 + (w3 << 2) | 0, 31 != (0 | i))) {
                      for (Vc(0 | r3, 0, ((e4 = r3 + 4 | 0) >>> 0 < u3 >>> 0 ? u3 : e4) + ~r3 + 4 & -4 | 0), e4 = s2 + (w3 << 2) | 0, g3 = s2; f[g3 >> 2] = 1, (g3 = g3 + 4 | 0) >>> 0 < e4 >>> 0; ) ;
                      if (1 <= (0 | o)) {
                        if (!i)
                          for (i = 0, k = 1; ; ) {
                            if (g3 = 0 | c[q3 + (i << 2) >> 2], j = 0 | v2(0 | c[g3 + 8 >> 2], k), 0 == (h2 = +f[g3 + 12 >> 2]))
                              for (e4 = 0; c[(n2 = r3 + (e4 << 2) | 0) >> 2] = (0 | c[n2 >> 2]) + j, (0 | (e4 = e4 + 1 | 0)) != (0 | w3); ) ;
                            else c[r3 >> 2] = (0 | c[r3 >> 2]) + j, f[s2 >> 2] = (1 - h2) * +f[s2 >> 2];
                            if (k = 0 | v2(0 | c[g3 >> 2], k), (0 | (i = i + 1 | 0)) == (0 | o)) {
                              e4 = 0;
                              break b;
                            }
                          }
                        m2 = 0, n2 = e4 = 1;
                        do {
                          if (l = 0 | c[q3 + (m2 << 2) >> 2], g3 = 0 | c[8 + l >> 2], k = 0 | v2(g3, n2), 0 == (h2 = +f[(j = 12 + l | 0) >> 2]))
                            for (g3 = 0; c[(j = r3 + (g3 << 2) | 0) >> 2] = (0 | c[j >> 2]) + k, (0 | (g3 = g3 + 1 | 0)) != (0 | w3); ) ;
                          else {
                            for (i = 0 | v2(g3 + 1 | 0, n2), c[r3 >> 2] = (0 | c[r3 >> 2]) + k, f[s2 >> 2] = (1 - h2) * +f[s2 >> 2], g3 = 1; h2 = +f[j >> 2], z3 = 0 != (g3 & e4 | 0), c[(y2 = r3 + (g3 << 2) | 0) >> 2] = (z3 ? i : k) + (0 | c[y2 >> 2]), f[(y2 = s2 + (g3 << 2) | 0) >> 2] = (z3 ? h2 : 1 - h2) * +f[y2 >> 2], (0 | (g3 = g3 + 1 | 0)) != (0 | w3); ) ;
                            e4 <<= 1;
                          }
                        } while (n2 = 0 | v2(0 | c[l >> 2], n2), (0 | (m2 = m2 + 1 | 0)) != (0 | o));
                        e4 = 0;
                      } else e4 = 0;
                    } else e4 = 0;
                } while (0);
              } while (c[b4 + 28 >> 2] = a3, c[b4 + 24 >> 2] = d3, c[b4 + 32 >> 2] = e4, (b4 = b4 + 36 | 0) >>> 0 < t3 >>> 0);
            }
          })(a2), Ob(a2), e3 = 0 | c[a2 + 4 >> 2], d2 = (b3 = 0 | c[a2 + 52 >> 2]) + (e3 << 2) | 0, 0 < (0 | e3))
            for (; g2 = +f[b3 >> 2], f[b3 >> 2] = g2 < 0 ? 0 : 1 < g2 ? 1 : g2, (b3 = b3 + 4 | 0) >>> 0 < d2 >>> 0; ) ;
          !(function(a3, b4, d3) {
            a3 |= 0, b4 |= 0, d3 |= 0;
            var e4 = 0, f2 = 0;
            if (f2 = b4 + (12 * a3 | 0) | 0, !((0 | a3) <= 0))
              for (e4 = d3; ; ) {
                do {
                  if (0 | c[b4 + 8 >> 2]) {
                    if (-1 != (0 | (a3 = 0 | c[b4 + 4 >> 2])) && 0 == (0 | c[d3 + (a3 << 2) >> 2])) {
                      a3 = 0;
                      break;
                    }
                    a3 = 0 == (0 | c[32 + (0 | c[b4 >> 2]) >> 2]);
                  } else a3 = 0;
                } while (0);
                if (c[e4 >> 2] = 1 & a3, f2 >>> 0 <= (b4 = b4 + 12 | 0) >>> 0) break;
                e4 = e4 + 4 | 0;
              }
          })(e3, 0 | c[a2 + 8 >> 2], 0 | c[a2 + 40 >> 2]), (function(a3) {
            var e4, f2, i, q3, r3, b4 = 0, d3 = 0, g3 = 0, h2 = 0, k = 0, l = 0, o = 0, p = 0, s2 = 0, t3 = 0, u3 = 0, j = 0 | c[(a3 |= 0) + 8 >> 2], b4 = 0 | c[a3 >> 2], m2 = 0 | c[b4 + 724 >> 2], n2 = 0 | c[a3 + 4 >> 2];
            if (!((0 | n2) <= 0))
              for (q3 = a3 + 28 | 0, r3 = a3 + 36 | 0, i = a3 + 32 | 0, f2 = b4 + 976 | 0, h2 = g3 = 0; ; ) {
                if (e4 = 0 | c[j + (12 * g3 | 0) >> 2], 6 == (0 | (u3 = 0 != (0 | c[(a3 = 24 + e4 | 0) >> 2]) || 0 | c[28 + e4 >> 2] ? 6 : u3)) && (c[((u3 = 0) | c[q3 >> 2]) + (g3 << 2) >> 2] = c[(p = 12 + e4 | 0) >> 2], 0 | c[a3 >> 2]) && (o = 0 | c[m2 + (g3 << 2) >> 2], s2 = (k = 0 | c[16 + e4 >> 2]) + ((d3 = 0 | c[p >> 2]) << 2) | 0, 0 < (0 | d3)))
                  for (a3 = 0 | c[f2 >> 2], b4 = (0 | c[r3 >> 2]) + (h2 << 2) | 0, d3 = k; ; ) {
                    if (c[b4 >> 2] = c[a3 + ((0 | c[d3 >> 2]) + o << 2) >> 2], s2 >>> 0 <= (d3 = d3 + 4 | 0) >>> 0) break;
                    b4 = b4 + 4 | 0;
                  }
                if (0 | c[28 + e4 >> 2] && (t3 = (l = 0 | c[20 + e4 >> 2]) + ((d3 = 0 | c[12 + e4 >> 2]) << 2) | 0, 0 < (0 | d3)))
                  for (a3 = (0 | c[i >> 2]) + (h2 << 2) | 0, b4 = l; ; ) {
                    if (c[a3 >> 2] = c[b4 >> 2], t3 >>> 0 <= (b4 = b4 + 4 | 0) >>> 0) break;
                    a3 = a3 + 4 | 0;
                  }
                if ((0 | (g3 = g3 + 1 | 0)) == (0 | n2)) break;
                h2 = (0 | c[8 + e4 >> 2]) + h2 | 0;
              }
          })(a2), (function(a3) {
            ya2((a3 |= 0) + 12 | 0, 0 | c[a3 + 36 >> 2], 0 | c[a3 + 44 >> 2], 0 | c[a3 + 40 >> 2]);
          })(a2), (function(a3) {
            var b4 = 0, d3 = 0, e4 = 0, f2 = 0, g3 = 0, h2 = 0, i = 0, j = 0, k = 0;
            if (S2 = (k = S2) + 16 | 0, j = k, b4 = c[(a3 = a3 | 0) + 308 >> 2] | 0, e4 = c[a3 + 304 >> 2] | 0, i = b4 + (e4 << 5) | 0, f2 = c[a3 + 40 >> 2] | 0, g3 = c[a3 + 312 >> 2] | 0, h2 = c[a3 + 144 >> 2] | 0, d3 = c[a3 + 264 >> 2] | 0, (0 | e4) <= 0) S2 = k;
            else {
              for (e4 = g3; ; ) {
                do {
                  if (0 | c[b4 + 28 >> 2]) {
                    if (-1 != (0 | (a3 = 0 | c[b4 + 4 >> 2])) && 0 == (0 | c[f2 + (a3 << 2) >> 2])) {
                      a3 = 0;
                      break;
                    }
                    if (-1 != (0 | (a3 = 0 | c[b4 + 8 >> 2])) && 0 == (0 | c[g3 + (a3 << 2) >> 2])) {
                      a3 = 0;
                      break;
                    }
                    a3 = 0 == (0 | c[32 + (0 | c[b4 >> 2]) >> 2]);
                  } else a3 = 0;
                } while (0);
                switch (a3 &= 1, c[e4 >> 2] = a3, 0 | c[b4 + 12 >> 2]) {
                  case 0:
                    c[h2 + (c[b4 + 16 >> 2] << 2) >> 2] = a3;
                    break;
                  case 1:
                    c[d3 + (c[b4 + 16 >> 2] << 2) >> 2] = a3;
                    break;
                  default:
                    ia2(0, 2458, j);
                }
                if (i >>> 0 <= (b4 = b4 + 32 | 0) >>> 0) break;
                e4 = e4 + 4 | 0;
              }
              S2 = k;
            }
          })(a2), Bb(a2), Cb(a2), ta2(a2), ua2(a2), (function(a3) {
            a3 |= 0;
            var b4 = 0, d3 = 0, e4 = 0, f2 = 0, g3 = 0;
            if (b4 = 0 | c[a3 + 336 >> 2], d3 = 0 | c[a3 + 332 >> 2], g3 = b4 + (20 * d3 | 0) | 0, e4 = 0 | c[a3 + 40 >> 2], f2 = 0 | c[a3 + 312 >> 2], !((0 | d3) <= 0))
              for (d3 = 0 | c[a3 + 424 >> 2]; ; ) {
                do {
                  if (0 | c[b4 + 12 >> 2]) {
                    if (-1 != (0 | (a3 = 0 | c[b4 + 4 >> 2])) && 0 == (0 | c[e4 + (a3 << 2) >> 2])) {
                      a3 = 0;
                      break;
                    }
                    if (-1 != (0 | (a3 = 0 | c[b4 + 8 >> 2])) && 0 == (0 | c[f2 + (a3 << 2) >> 2])) {
                      a3 = 0;
                      break;
                    }
                    a3 = 0 == (0 | c[32 + (0 | c[b4 >> 2]) >> 2]);
                  } else a3 = 0;
                } while (0);
                if (c[d3 >> 2] = 1 & a3, g3 >>> 0 <= (b4 = b4 + 20 | 0) >>> 0) break;
                d3 = d3 + 4 | 0;
              }
          })(a2), Db(a2), va(a2), (function(a3) {
            var e4, f2, i, q3, r3, b4 = 0, d3 = 0, g3 = 0, h2 = 0, k = 0, l = 0, o = 0, p = 0, s2 = 0, t3 = 0, u3 = 0, j = 0 | c[(a3 |= 0) + 504 >> 2], b4 = 0 | c[a3 >> 2], m2 = 0 | c[b4 + 1192 >> 2], n2 = 0 | c[a3 + 500 >> 2];
            if (!((0 | n2) <= 0))
              for (q3 = a3 + 524 | 0, r3 = a3 + 532 | 0, i = a3 + 528 | 0, f2 = b4 + 1224 | 0, h2 = g3 = 0; ; ) {
                if (e4 = 0 | c[j + (24 * g3 | 0) >> 2], 6 == (0 | (u3 = 0 != (0 | c[(a3 = 24 + e4 | 0) >> 2]) || 0 | c[28 + e4 >> 2] ? 6 : u3)) && (c[((u3 = 0) | c[q3 >> 2]) + (g3 << 2) >> 2] = c[(p = 12 + e4 | 0) >> 2], 0 | c[a3 >> 2]) && (o = 0 | c[m2 + (g3 << 2) >> 2], s2 = (k = 0 | c[16 + e4 >> 2]) + ((d3 = 0 | c[p >> 2]) << 2) | 0, 0 < (0 | d3)))
                  for (a3 = 0 | c[f2 >> 2], b4 = (0 | c[r3 >> 2]) + (h2 << 2) | 0, d3 = k; ; ) {
                    if (c[b4 >> 2] = c[a3 + ((0 | c[d3 >> 2]) + o << 2) >> 2], s2 >>> 0 <= (d3 = d3 + 4 | 0) >>> 0) break;
                    b4 = b4 + 4 | 0;
                  }
                if (0 | c[28 + e4 >> 2] && (t3 = (l = 0 | c[20 + e4 >> 2]) + ((d3 = 0 | c[12 + e4 >> 2]) << 2) | 0, 0 < (0 | d3)))
                  for (a3 = (0 | c[i >> 2]) + (h2 << 2) | 0, b4 = l; ; ) {
                    if (c[a3 >> 2] = c[b4 >> 2], t3 >>> 0 <= (b4 = b4 + 4 | 0) >>> 0) break;
                    a3 = a3 + 4 | 0;
                  }
                if ((0 | (g3 = g3 + 1 | 0)) == (0 | n2)) break;
                h2 = (0 | c[8 + e4 >> 2]) + h2 | 0;
              }
          })(a2), (function(a3) {
            xa2((a3 |= 0) + 508 | 0, 0 | c[a3 + 532 >> 2], 0 | c[a3 + 536 >> 2], 0);
          })(a2), fa2(a2), ha(a2), (function(a3) {
            var b4 = 0, d3 = 0, g3 = 0, h2 = 0, j = 0, i = (b4 = 0 | c[(a3 |= 0) + 8 >> 2]) + (12 * (j = 0 | c[a3 + 4 >> 2]) | 0) | 0, e4 = 0 | c[a3 + 48 >> 2];
            if (!((0 | j) <= 0))
              for (j = 0 | c[a3 + 40 >> 2], d3 = e4, a3 = 0 | c[a3 + 52 >> 2]; ; ) {
                if (0 | c[j >> 2] && (g3 = +f[a3 >> 2], f[d3 >> 2] = g3, -1 != (0 | (h2 = 0 | c[b4 + 4 >> 2]))) && (f[d3 >> 2] = g3 * +f[e4 + (h2 << 2) >> 2]), i >>> 0 <= (b4 = b4 + 12 | 0) >>> 0) break;
                j = j + 4 | 0, d3 = d3 + 4 | 0, a3 = a3 + 4 | 0;
              }
          })(a2), (function(a3) {
            var d3 = 0, e4 = 0, f2 = 0, b4 = 0 | c[(a3 |= 0) + 304 >> 2];
            if (!((0 | b4) <= 0))
              for (d3 = 0 | c[a3 + 312 >> 2], e4 = 0 | c[a3 + 308 >> 2], f2 = 0; ; ) {
                if (0 | c[d3 >> 2] && _[3 & c[e4 + 20 >> 2]](a3, f2), (0 | (f2 = f2 + 1 | 0)) == (0 | b4)) break;
                d3 = d3 + 4 | 0, e4 = e4 + 32 | 0;
              }
          })(a2), xb(a2), ea2(a2), (function(a3) {
            a3 |= 0;
            var g3, j, b4 = 0, d3 = 0, e4 = 0, h2 = 0, i = 0;
            if (!(0 | c[a3 + 624 >> 2] || (g3 = (b4 = 0 | c[a3 + 336 >> 2]) + (20 * (h2 = 0 | c[a3 + 332 >> 2]) | 0) | 0, (0 | h2) <= 0)))
              for (h2 = 0 | c[a3 + 424 >> 2], a3 = 0 | c[a3 + 444 >> 2]; ; ) {
                if (0 | c[h2 >> 2] && (e4 = 0 | c[a3 >> 2], i = (d3 = 0 | c[b4 + 16 >> 2]) << 1, 0 < (0 | d3)))
                  for (d3 = 1; f[(j = e4 + (d3 << 2) | 0) >> 2] = -+f[j >> 2], (0 | (d3 = d3 + 2 | 0)) < (0 | i); ) ;
                if (g3 >>> 0 <= (b4 = b4 + 20 | 0) >>> 0) break;
                h2 = h2 + 4 | 0, a3 = a3 + 4 | 0;
              }
          })(a2), (function(a3) {
            a3 |= 0;
            var b4 = 0, d3 = 0, e4 = 0, f2 = 0, g3 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, r3 = 0;
            if (q3 = 0 | c[a3 + 480 >> 2], r3 = 0 | c[a3 + 484 >> 2], j = r3 + (28 * q3 | 0) | 0, b4 = 0 | c[a3 + 440 >> 2], d3 = 0 | c[a3 + 44 >> 2], e4 = 0 | c[a3 + 40 >> 2], f2 = 0 | c[a3 + 424 >> 2], !((0 | q3) <= 0)) {
              k = r3;
              do {
                if (0 < (0 | (g3 = 0 | c[k + 4 >> 2])))
                  for (h2 = 0 | c[k + 12 >> 2], i = k + 20 | 0, l = 0; p = 0 | c[h2 + (l << 4) + 4 >> 2], o = 1 == (0 | c[h2 + (l << 4) >> 2]), c[h2 + (l << 4) + 12 >> 2] = c[(0 == (0 | c[(o ? e4 : f2) + (p << 2) >> 2]) ? i : (o ? d3 : b4) + (p << 2) | 0) >> 2], (0 | (l = l + 1 | 0)) != (0 | g3); ) ;
              } while ((k = k + 28 | 0) >>> 0 < j >>> 0);
              n2 = 0 | c[a3 + 436 >> 2], o = a3 + 488 | 0, p = a3 + 492 | 0, l = a3 + 496 | 0, m2 = 0;
              do {
                if (0 < (0 | c[(a3 = r3 + (28 * m2 | 0) + 24 | 0) >> 2])) {
                  for (b4 = 0 | c[o >> 2], e4 = 0; c[b4 + (e4 << 2) >> 2] = -1, e4 = e4 + 1 | 0, d3 = 0 | c[a3 >> 2], (0 | e4) < (0 | d3); ) ;
                  if (0 < (0 | d3))
                    for (b4 = 0 | c[l >> 2], d3 = 0; c[b4 + (d3 << 2) >> 2] = -1, (0 | (d3 = d3 + 1 | 0)) < (0 | c[a3 >> 2]); ) ;
                }
                if (0 < (0 | c[(k = r3 + (28 * m2 | 0) + 4 | 0) >> 2])) {
                  for (j = 0 | c[p >> 2], d3 = 0; c[j + (d3 << 2) >> 2] = -1, d3 = d3 + 1 | 0, b4 = 0 | c[k >> 2], (0 | d3) < (0 | b4); ) ;
                  if (0 < (0 | b4))
                    for (e4 = 0 | c[r3 + (28 * m2 | 0) + 12 >> 2], g3 = r3 + (28 * m2 | 0) + 20 | 0, f2 = 0 | c[l >> 2], i = 0; d3 = (0 | c[e4 + (i << 4) + 12 >> 2]) - (0 | c[g3 >> 2]) | 0, b4 = -1 == (0 | (b4 = 0 | c[(h2 = f2 + (d3 << 2) | 0) >> 2])) ? (0 | c[o >> 2]) + (d3 << 2) | 0 : j + (b4 << 2) | 0, c[b4 >> 2] = i, (0 | (i = (c[h2 >> 2] = i) + 1 | 0)) < (0 | c[k >> 2]); ) ;
                }
                if (0 < (0 | (b4 = 0 | c[a3 >> 2]))) {
                  i = 0 | c[o >> 2], j = r3 + (28 * m2 | 0) + 12 | 0, d3 = (h2 = 0) | c[r3 + (28 * m2 | 0) + 8 >> 2];
                  do {
                    if (-1 != (0 | (e4 = 0 | c[i + (h2 << 2) >> 2]))) {
                      for (f2 = 0 | c[j >> 2], g3 = 0 | c[p >> 2]; b4 = 1 == (0 | c[f2 + (e4 << 4) >> 2]) ? (b4 = 0 | c[f2 + (e4 << 4) + 8 >> 2], c[r3 + (28 * b4 | 0) + 8 >> 2] = d3, 0 | c[r3 + (28 * b4 | 0) >> 2]) : (c[n2 + (c[f2 + (e4 << 4) + 4 >> 2] << 2) >> 2] = d3, 1), d3 = b4 + d3 | 0, !((0 | (e4 = 0 | c[g3 + ((k = e4) << 2) >> 2])) <= (0 | k) | -1 == (0 | e4)); ) ;
                      b4 = 0 | c[a3 >> 2];
                    }
                  } while ((0 | (h2 = h2 + 1 | 0)) < (0 | b4));
                }
              } while ((0 | (m2 = m2 + 1 | 0)) != (0 | q3));
            }
          })(a2), zb(a2), c[a2 + 620 >> 2] = 0;
        }
        function Nb(a2) {
          a2 |= 0;
          var l, s2, b3 = 0, e3 = 0, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, r3 = 0, t3 = 0, u3 = 0;
          if (!((0 | d[4 + (0 | c[a2 >> 2]) >> 0]) < 4 || (s2 = (b3 = 0 | c[a2 + 544 >> 2]) + (52 * (l = 0 | c[a2 + 540 >> 2]) | 0) | 0, (0 | l) <= 0))) {
            l = 0 == (0 | c[a2 + 620 >> 2]);
            do {
              a: do {
                if (1 == (0 | c[b3 >> 2]) && (q3 = +f[b3 + 44 >> 2], r3 = 0 | c[b3 + 36 >> 2], k = 0 | c[b3 + 40 >> 2], t3 = r3 + (28 * k | 0) | 0, 0 < (0 | k))) {
                  if (!l)
                    for (j = r3; ; ) {
                      g2 = 0 | c[j >> 2];
                      do {
                        if (2 <= (0 | g2) && (o = 0 | c[j + 4 >> 2], !(q3 <= (p = +f[o >> 2])))) {
                          for (h2 = 1, i = p; ; ) {
                            if (a2 = h2 + 1 | 0, q3 < (e3 = +f[o + (h2 << 2) >> 2])) {
                              k = 25;
                              break;
                            }
                            if (!((0 | a2) < (0 | g2))) {
                              k = 26;
                              break;
                            }
                            h2 = a2, i = e3;
                          }
                          if (25 == (0 | k)) {
                            a2 = h2 + -1 | 0, e3 = (q3 - i) / (e3 - i);
                            break;
                          }
                          if (26 == (0 | k)) {
                            a2 = g2 + -1 | 0, e3 = 0;
                            break;
                          }
                        } else e3 = a2 = 0;
                      } while (0);
                      if (i = +f[(h2 = j + 16 | 0) >> 2], g2 = 1 & ((0 | c[(k = j + 12 | 0) >> 2]) != (0 | a2) | (u3 = i != e3) & (0 == e3 | 0 == i)), c[j + 24 >> 2] = 1 & u3, c[j + 20 >> 2] = g2, f[h2 >> 2] = e3, c[k >> 2] = a2, t3 >>> 0 <= (j = j + 28 | 0) >>> 0) break a;
                    }
                  if (!(0 | c[b3 + 48 >> 2])) {
                    for (a2 = r3; ; )
                      if (c[a2 + 24 >> 2] = 0, t3 >>> (c[a2 + 20 >> 2] = 0) <= (a2 = a2 + 28 | 0) >>> 0) break a;
                  }
                  j = r3;
                  do {
                    g2 = 0 | c[j >> 2];
                    do {
                      if (2 <= (0 | g2) && (m2 = 0 | c[j + 4 >> 2], !(q3 <= (n2 = +f[m2 >> 2])))) {
                        for (h2 = 1, i = n2; ; ) {
                          if (a2 = h2 + 1 | 0, q3 < (e3 = +f[m2 + (h2 << 2) >> 2])) {
                            k = 17;
                            break;
                          }
                          if (!((0 | a2) < (0 | g2))) {
                            k = 18;
                            break;
                          }
                          h2 = a2, i = e3;
                        }
                        if (17 == (0 | k)) {
                          a2 = h2 + -1 | 0, e3 = (q3 - i) / (e3 - i);
                          break;
                        }
                        if (18 == (0 | k)) {
                          a2 = g2 + -1 | 0, e3 = 0;
                          break;
                        }
                      } else e3 = a2 = 0;
                    } while (0);
                  } while (i = +f[(k = j + 16 | 0) >> 2], h2 = 1 & ((0 | c[(u3 = j + 12 | 0) >> 2]) != (0 | a2) | (g2 = i != e3) & (0 == e3 | 0 == i)), c[j + 24 >> 2] = 1 & g2, c[j + 20 >> 2] = h2, f[k >> 2] = e3, c[u3 >> 2] = a2, (j = j + 28 | 0) >>> 0 < t3 >>> 0);
                }
              } while (0);
            } while ((b3 = b3 + 52 | 0) >>> 0 < s2 >>> 0);
          }
        }
        function Ob(a2) {
          a2 |= 0;
          var q3, r3, s2, t3, b3 = 0, e3 = 0, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0;
          if (!((0 | d[4 + (0 | c[a2 >> 2]) >> 0]) < 4 || (t3 = (b3 = 0 | c[a2 + 592 >> 2]) + (48 * (s2 = 0 | c[a2 + 588 >> 2]) | 0) | 0, (0 | s2) <= 0))) {
            s2 = 0 == (0 | c[a2 + 620 >> 2]);
            do {
              if (a2 = 0 | c[b3 >> 2], g2 = s2 ? 0 | c[a2 + 24 >> 2] : 1, (l = s2 ? 0 | c[a2 + 20 >> 2] : 1) | g2) {
                k = 0 | c[a2 + 12 >> 2], e3 = +f[a2 + 16 >> 2], j = (0 | k) == (0 | (a2 = 0 | c[a2 + 8 >> 2]));
                do {
                  if (0 != e3) {
                    if (i = k + 1 | 0, j) {
                      e3 = (g2 = a2 = c[b3 + 8 >> 2] = 1) - e3, j = 11;
                      break;
                    }
                    a2 = (0 | i) == (0 | a2) ? 1 : 2, j = 10;
                    break;
                  }
                } while (a2 = 1 & (1 ^ j), j = 10, 0);
                10 == (0 | j) && (j = 0, c[b3 + 8 >> 2] = a2, g2 ? (i = k, a2 = l, j = 11) : (i = k, a2 = l, g2 = 0)), 11 == (0 | j) && (f[b3 + 20 >> 2] = 1 - e3, f[b3 + 24 >> 2] = e3), a2 ? (c[b3 + 12 >> 2] = i, c[b3 + 16 >> 2] = i + 1) : a2 = 0;
              } else a2 = l;
              q3 = 0 | c[b3 + 36 >> 2];
              a: do {
                if (0 < (0 | q3)) {
                  if (r3 = 0 | c[b3 + 40 >> 2], !s2)
                    for (p = 0, e3 = 1; ; ) {
                      o = 0 | c[r3 + (p << 2) >> 2], j = 0 | c[o + 4 >> 2], k = 0 | c[o + 8 >> 2], l = 0 | c[o + 12 >> 2], n2 = +f[44 + (0 | c[o >> 2]) >> 2];
                      do {
                        if (1 <= (0 | l)) {
                          if (1 == (0 | l)) {
                            h2 = +f[k >> 2];
                            break;
                          }
                          if (n2 <= (h2 = +f[j >> 2])) {
                            h2 = +f[k >> 2];
                            break;
                          }
                          for (i = 1; ; ) {
                            if (n2 < (m2 = +f[j + (i << 2) >> 2])) {
                              j = 40;
                              break;
                            }
                            if (!((0 | (i = i + 1 | 0)) < (0 | l))) {
                              j = 41;
                              break;
                            }
                            h2 = m2;
                          }
                          if (40 == (0 | j)) {
                            h2 = (1 - (h2 = (n2 - h2) / (m2 - h2))) * +f[k + (i + -1 << 2) >> 2] + h2 * +f[k + (i << 2) >> 2];
                            break;
                          }
                          if (41 == (0 | j)) {
                            h2 = +f[k + (l + -1 << 2) >> 2];
                            break;
                          }
                        } else h2 = 1;
                      } while (0);
                      if (e3 = e3 < (f[o + 16 >> 2] = h2) ? e3 : h2, (0 | (p = p + 1 | 0)) == (0 | q3)) break a;
                    }
                  p = 0, e3 = 1;
                  do {
                    if (o = 0 | c[r3 + (p << 2) >> 2], i = 0 | c[o >> 2], 0 | c[i + 48 >> 2]) {
                      j = 0 | c[o + 4 >> 2], k = 0 | c[o + 8 >> 2], l = 0 | c[o + 12 >> 2], n2 = +f[i + 44 >> 2];
                      do {
                        if (1 <= (0 | l)) {
                          if (1 == (0 | l)) {
                            h2 = +f[k >> 2];
                            break;
                          }
                          if (n2 <= (h2 = +f[j >> 2])) {
                            h2 = +f[k >> 2];
                            break;
                          }
                          for (i = 1; ; ) {
                            if (n2 < (m2 = +f[j + (i << 2) >> 2])) {
                              j = 28;
                              break;
                            }
                            if (!((0 | (i = i + 1 | 0)) < (0 | l))) {
                              j = 27;
                              break;
                            }
                            h2 = m2;
                          }
                          if (27 == (0 | j)) {
                            h2 = +f[k + (l + -1 << 2) >> 2];
                            break;
                          }
                          if (28 == (0 | j)) {
                            h2 = (1 - (h2 = (n2 - h2) / (m2 - h2))) * +f[k + (i + -1 << 2) >> 2] + h2 * +f[k + (i << 2) >> 2];
                            break;
                          }
                        } else h2 = 1;
                      } while (0);
                      f[o + 16 >> 2] = h2;
                    } else h2 = +f[o + 16 >> 2];
                  } while (e3 = e3 < h2 ? e3 : h2, (0 | (p = p + 1 | 0)) != (0 | q3));
                } else e3 = 1;
              } while (0);
            } while (f[b3 + 44 >> 2] = e3, c[b3 + 28 >> 2] = a2, c[b3 + 32 >> 2] = g2, (b3 = b3 + 48 | 0) >>> 0 < t3 >>> 0);
          }
        }
        function _b(b3, d2, e3) {
          b3 |= 0, d2 |= 0, e3 |= 0;
          var f2, i, j, h2 = 0, g2 = S2;
          S2 = S2 + 144 | 0, Uc(0 | (i = g2), 640, 144), c[i + 48 >> 2] = h2 = (h2 = -2 - b3 | 0) >>> 0 < 256 ? h2 : 256, c[(f2 = i + 20 | 0) >> 2] = b3, j = (c[i + 44 >> 2] = b3) + h2 | 0, c[(b3 = i + 16 | 0) >> 2] = j, c[i + 28 >> 2] = j, $b(i, d2, e3), 0 | h2 && (j = 0 | c[f2 >> 2], a[j + (((0 | j) == (0 | c[b3 >> 2])) << 31 >> 31) >> 0] = 0), S2 = g2;
        }
        function $b(a2, b3, c2) {
          cc(a2 |= 0, b3 |= 0, c2 |= 0);
        }
        function ac(b3, e3, f2, g2, h2, i) {
          b3 |= 0, e3 = +e3, f2 |= 0, g2 |= 0, h2 |= 0, i |= 0;
          var C3, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, r3 = 0, s2 = 0, t3 = 0, u3 = 0, w3 = 0, x3 = 0, y2 = 0, A3 = 0, B3 = 0, D3 = 0, E3 = 0, F3 = 0, G3 = 0, H3 = S2;
          S2 = S2 + 560 | 0, m2 = H3 + 32 | 0, E3 = (l = (F3 = G3 = H3) + 540 | 0) + 12 | (c[(t3 = H3 + 536 | 0) >> 2] = 0), rc(e3), B3 = (0 | (j = 0 | z2())) < 0 ? (rc(e3 = -e3), j = 0 | z2(), D3 = 1, 2539) : (D3 = 0 != (2049 & h2 | 0) & 1, 0 == (2048 & h2 | 0) ? 0 == (1 & h2 | 0) ? 2540 : 2545 : 2542);
          do {
            if (true & 2146435072 == (2146435072 & j | 0)) G3 = 0 != (32 & i | 0), mc(b3, 32, f2, j = D3 + 3 | 0, -65537 & h2), ec(b3, B3, D3), ec(b3, e3 != e3 | false ? G3 ? 2566 : 2570 : G3 ? 2558 : 2562, 3), mc(b3, 32, f2, j, 8192 ^ h2);
            else {
              if ((j = 0 != (q3 = 2 * +sc(e3, t3))) && (c[t3 >> 2] = (0 | c[t3 >> 2]) - 1), 97 == (0 | (w3 = 32 | i))) {
                r3 = 0 == (0 | (o = 32 & i)) ? B3 : B3 + 9 | 0, p = 2 | D3, j = 12 - g2 | 0;
                do {
                  if (!(11 < g2 >>> 0 | 0 == (0 | j))) {
                    for (e3 = 8; e3 *= 16, 0 != (0 | (j = j + -1 | 0)); ) ;
                    if (45 == (0 | a[r3 >> 0])) {
                      e3 = -(e3 + (-q3 - e3));
                      break;
                    }
                    e3 = q3 + e3 - e3;
                    break;
                  }
                } while (e3 = q3, 0);
                for ((0 | (j = 0 | kc(j = (0 | (k = 0 | c[t3 >> 2])) < 0 ? 0 - k | 0 : k, ((0 | j) < 0) << 31 >> 31, E3))) == (0 | E3) && (a[(j = l + 11 | 0) >> 0] = 48), a[j + -1 >> 0] = 43 + (k >> 31 & 2), a[(n2 = j + -2 | 0) >> 0] = i + 15, k = (0 | g2) < 1, l = 0 == (8 & h2 | 0), j = G3; ; ) {
                  if (m2 = j + 1 | 0, a[j >> 0] = o | d[480 + (D3 = ~~e3) >> 0], e3 = 16 * (e3 - (0 | D3)), 1 != (m2 - F3 | 0) || l & k & 0 == e3 || (a[m2 >> 0] = 46, m2 = j + 2 | 0), 0 == e3) break;
                  j = m2;
                }
                mc(b3, 32, f2, E3 = (j = 0 != (0 | g2) && (-2 - F3 + m2 | 0) < (0 | g2) ? g2 + 2 + (k = E3) - (l = n2) | 0 : (k = E3) - F3 - (l = n2) + m2 | 0) + p | 0, h2), ec(b3, r3, p), mc(b3, 48, f2, E3, 65536 ^ h2), ec(b3, G3, F3 = m2 - F3 | 0), mc(b3, 48, j - (F3 + (G3 = k - l | 0)) | 0, 0, 0), ec(b3, n2, G3), mc(b3, 32, f2, E3, 8192 ^ h2), j = E3;
                break;
              }
              for (k = (0 | g2) < 0 ? 6 : g2, e3 = j ? (l = (0 | c[t3 >> 2]) - 28 | 0, c[t3 >> 2] = l, 268435456 * q3) : (l = 0 | c[t3 >> 2], q3), m2 = C3 = (0 | l) < 0 ? m2 : m2 + 288 | 0; c[m2 >> 2] = y2 = ~~e3 >>> 0, m2 = m2 + 4 | 0, 0 != (e3 = 1e9 * (e3 - (y2 >>> 0))); ) ;
              if (y2 = C3, 0 < (0 | l)) {
                j = C3;
                do {
                  if (o = (0 | l) < 29 ? l : 29, j >>> 0 <= (l = m2 + -4 | 0) >>> 0) {
                    for (n2 = 0; s2 = 0 | Mc(0 | (s2 = 0 | Sc(0 | c[l >> 2], 0, 0 | o)), 0 | z2(), 0 | n2, 0), x3 = 0 | Mc(0 | s2, 0 | (u3 = 0 | z2()), 0 | (x3 = 0 | Lc(0 | (n2 = 0 | Qc(0 | s2, 0 | u3, 1e9, 0)), 0 | z2(), -1e9, -1)), 0 | z2()), z2(), c[l >> 2] = x3, j >>> 0 <= (l = l + -4 | 0) >>> 0; ) ;
                    n2 && (c[(j = j + -4 | 0) >> 2] = n2);
                  }
                  a: do {
                    if (j >>> 0 < m2 >>> 0)
                      for (; ; ) {
                        if (0 | c[(l = m2 + -4 | 0) >> 2]) break a;
                        if (!(j >>> 0 < l >>> 0)) {
                          m2 = l;
                          break;
                        }
                        m2 = l;
                      }
                  } while (0);
                } while (l = (0 | c[t3 >> 2]) - o | 0, 0 < (0 | (c[t3 >> 2] = l)));
              } else j = C3;
              if ((0 | l) < 0) {
                g2 = 1 + ((k + 25 | 0) / 9 | 0) | 0, s2 = 102 == (0 | w3);
                do {
                  if (r3 = (0 | (r3 = 0 - l | 0)) < 9 ? r3 : 9, j >>> 0 < m2 >>> 0) {
                    for (o = (1 << r3) - 1 | 0, n2 = r3 ? 1e9 >>> r3 : 1e9, p = 0, l = j; x3 = 0 | c[l >> 2], c[l >> 2] = (r3 ? x3 >>> r3 : x3) + p, p = 0 | v2(x3 & o, n2), (l = l + 4 | 0) >>> 0 < m2 >>> 0; ) ;
                    j = 0 == (0 | c[j >> 2]) ? j + 4 | 0 : j, p && (c[m2 >> 2] = p, m2 = m2 + 4 | 0);
                  } else j = 0 == (0 | c[j >> 2]) ? j + 4 | 0 : j;
                } while (m2 = (0 | g2) < ((x3 = m2 - (l = s2 ? C3 : j) | 0) >> 2 | 0) ? l + (g2 << 2) | 0 : m2, l = (0 | c[t3 >> 2]) + r3 | 0, (0 | (c[t3 >> 2] = l)) < 0);
                s2 = m2;
              } else s2 = m2;
              if (j >>> 0 < s2 >>> 0) {
                if (l = 9 * ((l = y2 - j | 0) >> 2) | 0, 10 <= (n2 = 0 | c[j >> 2]) >>> 0)
                  for (m2 = 10; l = l + 1 | 0, (m2 = 10 * m2 | 0) >>> 0 <= n2 >>> 0; ) ;
              } else l = 0;
              if ((0 | (m2 = k - (102 == (0 | w3) ? 0 : l) + (((u3 = 0 != (0 | k)) & (t3 = 103 == (0 | w3))) << 31 >> 31) | 0)) < ((9 * ((x3 = s2 - y2 | 0) >> 2) | 0) - 9 | 0)) {
                if (g2 = C3 + 4 + ((m2 = (0 | (x3 = m2 + 9216 | 0)) / 9 | 0) + -1024 << 2) | 0, (0 | (m2 = x3 + (0 | v2(m2, -9)) | 0)) < 8)
                  for (n2 = 10; ; ) {
                    if (n2 = 10 * n2 | 0, !((0 | m2) < 7)) break;
                    m2 = m2 + 1 | 0;
                  }
                else n2 = 10;
                if ((p = (g2 + 4 | 0) == (0 | s2)) & 0 == (0 | (o = (o = 0 | c[g2 >> 2]) - (r3 = 0 | v2(m2 = (o >>> 0) / (n2 >>> 0) | 0, n2)) | 0))) m2 = g2;
                else if (q3 = 0 == (1 & m2 | 0) ? 9007199254740992 : 9007199254740994, e3 = o >>> 0 < (x3 = n2 >>> 1) >>> 0 ? 0.5 : p & (0 | o) == (0 | x3) ? 1 : 1.5, D3 && (q3 = (x3 = 45 == (0 | a[B3 >> 0])) ? -q3 : q3, e3 = x3 ? -e3 : e3), c[g2 >> 2] = r3, q3 + e3 != q3) {
                  if (999999999 < (c[g2 >> 2] = x3 = r3 + n2 | 0) >>> 0)
                    for (l = g2; ; ) {
                      if ((m2 = l + -4 | 0) >>> (c[l >> 2] = 0) < j >>> 0 && (c[(j = j + -4 | 0) >> 2] = 0), x3 = 1 + (0 | c[m2 >> 2]) | 0, !(999999999 < (c[m2 >> 2] = x3) >>> 0)) break;
                      l = m2;
                    }
                  else m2 = g2;
                  if (l = 9 * ((l = y2 - j | 0) >> 2) | 0, 10 <= (o = 0 | c[j >> 2]) >>> 0)
                    for (n2 = 10; l = l + 1 | 0, (n2 = 10 * n2 | 0) >>> 0 <= o >>> 0; ) ;
                } else m2 = g2;
                x3 = j, j = (w3 = m2 + 4 | 0) >>> 0 < s2 >>> 0 ? w3 : s2;
              } else x3 = j, j = s2;
              r3 = 0 - l | 0;
              b: do {
                if (x3 >>> 0 < j >>> 0)
                  for (; ; ) {
                    if (0 | c[(m2 = j + -4 | 0) >> 2]) {
                      s2 = 1, w3 = j;
                      break b;
                    }
                    if (!(x3 >>> 0 < m2 >>> 0)) {
                      s2 = 0, w3 = m2;
                      break;
                    }
                    j = m2;
                  }
                else s2 = 0, w3 = j;
              } while (0);
              do {
                if (t3) {
                  if (n2 = (0 | l) < (0 | (j = k + (1 & (1 ^ u3)) | 0)) & -5 < (0 | l) ? (k = j + -1 - l | 0, i + -1 | 0) : (k = j + -1 | 0, i + -2 | 0), !(8 & h2)) {
                    if (s2 && 0 != (0 | (A3 = 0 | c[w3 + -4 >> 2])))
                      if ((A3 >>> 0) % 10 | 0) m2 = 0;
                      else
                        for (j = 10, m2 = 0; m2 = m2 + 1 | 0, !((A3 >>> 0) % ((j = 10 * j | 0) >>> 0) | 0); ) ;
                    else m2 = 9;
                    if (j = (9 * ((j = w3 - y2 | 0) >> 2) | 0) - 9 | 0, 102 == (32 | n2)) {
                      k = (0 | k) < (0 | (i = 0 < (0 | (i = j - m2 | 0)) ? i : 0)) ? k : i;
                      break;
                    }
                    k = (0 | k) < (0 | (i = 0 < (0 | (i = j + l - m2 | 0)) ? i : 0)) ? k : i;
                    break;
                  }
                } else n2 = i;
              } while (0);
              if (o = (g2 = 0 != (0 | k)) ? 1 : h2 >>> 3 & 1, p = 102 == (32 | n2)) j = (u3 = 0) < (0 | l) ? l : 0;
              else {
                if (((m2 = E3) - (j = 0 | kc(j = (0 | l) < 0 ? r3 : l, ((0 | j) < 0) << 31 >> 31, E3)) | 0) < 2)
                  for (; a[(j = j + -1 | 0) >> 0] = 48, (m2 - j | 0) < 2; ) ;
                a[j + -1 >> 0] = 43 + (l >> 31 & 2), a[(j = j + -2 | 0) >> 0] = n2, j = m2 - (u3 = j) | 0;
              }
              if (mc(b3, 32, f2, j = D3 + 1 + k + o + j | 0, h2), ec(b3, B3, D3), mc(b3, 48, f2, j, 65536 ^ h2), p) {
                p = r3 = G3 + 9 | 0, n2 = G3 + 8 | 0, m2 = o = C3 >>> 0 < x3 >>> 0 ? C3 : x3;
                do {
                  if (l = 0 | kc(0 | c[m2 >> 2], 0, r3), (0 | m2) == (0 | o)) (0 | l) == (0 | r3) && (a[n2 >> 0] = 48, l = n2);
                  else if (G3 >>> 0 < l >>> 0)
                    for (Vc(0 | G3, 48, l - F3 | 0); G3 >>> 0 < (l = l + -1 | 0) >>> 0; ) ;
                } while (ec(b3, l, p - l | 0), (m2 = m2 + 4 | 0) >>> 0 <= C3 >>> 0);
                if (0 == (8 & h2 | 0) & (1 ^ g2) || ec(b3, 2574, 1), m2 >>> 0 < w3 >>> 0 & 0 < (0 | k))
                  for (; ; ) {
                    if (G3 >>> 0 < (l = 0 | kc(0 | c[m2 >> 2], 0, r3)) >>> 0)
                      for (Vc(0 | G3, 48, l - F3 | 0); G3 >>> 0 < (l = l + -1 | 0) >>> 0; ) ;
                    if (ec(b3, l, (0 | k) < 9 ? k : 9), l = k + -9 | 0, !((m2 = m2 + 4 | 0) >>> 0 < w3 >>> 0 & 9 < (0 | k))) {
                      k = l;
                      break;
                    }
                    k = l;
                  }
                mc(b3, 48, k + 9 | 0, 9, 0);
              } else {
                if (x3 >>> 0 < (g2 = s2 ? w3 : x3 + 4 | 0) >>> 0 & -1 < (0 | k)) {
                  t3 = 0 == (8 & h2 | 0), s2 = r3 = G3 + 9 | 0, n2 = 0 - F3 | 0, p = G3 + 8 | 0, o = x3;
                  do {
                    (0 | (l = 0 | kc(0 | c[o >> 2], 0, r3))) == (0 | r3) && (a[p >> 0] = 48, l = p);
                    do {
                      if ((0 | o) == (0 | x3)) {
                        if (m2 = l + 1 | 0, ec(b3, l, 1), t3 & (0 | k) < 1) {
                          l = m2;
                          break;
                        }
                        ec(b3, 2574, 1), l = m2;
                      } else {
                        if (l >>> 0 <= G3 >>> 0) break;
                        for (Vc(0 | G3, 48, l + n2 | 0); G3 >>> 0 < (l = l + -1 | 0) >>> 0; ) ;
                      }
                    } while (0);
                  } while (ec(b3, l, (0 | (F3 = s2 - l | 0)) < (0 | k) ? F3 : k), (o = o + 4 | 0) >>> 0 < g2 >>> 0 & -1 < (0 | (k = k - F3 | 0)));
                }
                mc(b3, 48, k + 18 | 0, 18, 0), ec(b3, u3, E3 - u3 | 0);
              }
              mc(b3, 32, f2, j, 8192 ^ h2);
            }
          } while (0);
          return S2 = H3, 0 | ((0 | j) < (0 | f2) ? f2 : j);
        }
        function cc(b3, d2, e3) {
          b3 |= 0, d2 |= 0, e3 |= 0;
          var h2, i, j, k, l, m2, n2, o, f2 = 0, g2 = 0, p = S2;
          for (S2 = S2 + 224 | 0, l = p + 208 | 0, n2 = p + 80 | 0, g2 = (f2 = o = (m2 = p) + 160 | 0) + 40 | 0; (0 | (f2 = f2 + 4 | (c[f2 >> 2] = 0))) < (0 | g2); ) ;
          c[l >> 2] = c[e3 >> 2], 0 <= (0 | dc(0, d2, l, n2, o)) && (k = 32 & (e3 = 0 | c[b3 >> 2]), (0 | a[b3 + 74 >> 0]) < 1 && (c[b3 >> 2] = -33 & e3), 0 | c[(g2 = b3 + 48 | 0) >> 2] ? dc(b3, d2, l, n2, o) : (e3 = 0 | c[(f2 = b3 + 44 | 0) >> 2], c[f2 >> 2] = m2, c[(h2 = b3 + 28 | 0) >> 2] = m2, c[(j = b3 + 20 | 0) >> 2] = m2, c[g2 >> 2] = 80, c[(i = b3 + 16 | 0) >> 2] = m2 + 80, dc(b3, d2, l, n2, o), 0 | e3 && (X2[3 & c[b3 + 36 >> 2]](b3, 0, 0), c[f2 >> 2] = e3, c[g2 >> 2] = 0, c[i >> 2] = 0, c[h2 >> 2] = 0, c[j >> 2] = 0)), c[b3 >> 2] = c[b3 >> 2] | k), S2 = p;
        }
        function dc(d2, e3, f2, h2, i) {
          d2 |= 0, f2 |= 0, h2 |= 0, i |= 0;
          var v3, w3, x3, y2, A3, B3, C3, D3, E3, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, r3 = 0, s2 = 0, t3 = 0, u3 = 0, G3 = 0, F3 = S2;
          S2 = S2 + 64 | 0, B3 = F3 + 40 | 0, E3 = (w3 = F3) + 48 | 0, C3 = F3 + 60 | 0, c[(D3 = F3 + 56 | 0) >> 2] = e3 |= 0, A3 = 0 != (0 | d2), y2 = v3 = w3 + 40 | 0, w3 = w3 + 39 | 0, x3 = 4 + E3 | 0, m2 = j = e3 = 0;
          a: for (; ; ) {
            do {
              do {
                if (-1 < (0 | e3)) {
                  if ((2147483647 - e3 | 0) < (0 | j)) {
                    c[922] = 61, e3 = -1;
                    break;
                  }
                  e3 = j + e3 | 0;
                  break;
                }
              } while (0);
              if (p = 0 | c[D3 >> 2], !((j = 0 | a[p >> 0]) << 24 >> 24)) {
                u3 = 91;
                break a;
              }
              k = p;
              b: for (; ; ) {
                switch (j << 24 >> 24) {
                  case 37:
                    u3 = 10;
                    break b;
                  case 0:
                    j = k;
                    break b;
                }
                c[D3 >> 2] = t3 = k + 1 | 0, j = 0 | a[t3 >> 0], k = t3;
              }
              c: do {
                if (10 == (0 | u3)) {
                  u3 = 0, j = l = k;
                  do {
                    if (37 != (0 | a[l + 1 >> 0])) break c;
                  } while (j = j + 1 | 0, c[D3 >> 2] = l = l + 2 | 0, 37 == (0 | a[l >> 0]));
                }
              } while (0);
            } while (j = j - p | 0, A3 && ec(d2, p, j), 0 != (0 | j));
            if (l = 0 | c[D3 >> 2], o = 0 | fc(j = 0 | a[l + 1 >> 0]) ? (k = (o = 36 == (0 | a[l + 2 >> 0])) ? 3 : 1, r3 = o ? j + -48 | 0 : -1, o ? 1 : m2) : (r3 = -(k = 1), m2), c[D3 >> 2] = k = l + k | 0, 31 < (l = ((j = 0 | a[k >> 0]) << 24 >> 24) - 32 | 0) >>> 0 | 0 == (1 << l & 75913 | 0)) n2 = 0;
            else
              for (j = 0; ; ) {
                if (m2 = 1 << l | j, c[D3 >> 2] = k = k + 1 | 0, 31 < (l = ((j = 0 | a[k >> 0]) << 24 >> 24) - 32 | 0) >>> 0 | 0 == (1 << l & 75913 | 0)) {
                  n2 = m2;
                  break;
                }
                j = m2;
              }
            if (j << 24 >> 24 == 42) {
              if (0 != (0 | fc(j = 0 | a[(l = k + 1 | 0) >> 0])) && 36 == (0 | a[k + 2 >> 0])) c[i + (j + -48 << 2) >> 2] = 10, m2 = 1, j = k + 3 | 0, k = 0 | c[h2 + ((0 | a[l >> 0]) - 48 << 3) >> 2];
              else {
                if (0 | o) {
                  e3 = -1;
                  break;
                }
                A3 ? (m2 = 3 + (0 | c[f2 >> 2]) & -4, k = 0 | c[m2 >> 2], c[f2 >> 2] = m2 + 4, m2 = 0, j = l) : (j = l, k = m2 = 0);
              }
              l = c[D3 >> 2] = j, q3 = (s2 = (0 | k) < 0) ? 8192 | n2 : n2, t3 = m2, s2 = s2 ? 0 - k | 0 : k;
            } else {
              if ((0 | (j = 0 | gc(D3))) < 0) {
                e3 = -1;
                break;
              }
              l = 0 | c[D3 >> 2], q3 = n2, t3 = o, s2 = j;
            }
            do {
              if (46 == (0 | a[l >> 0])) {
                if (42 != (0 | a[(j = l + 1 | 0) >> 0])) {
                  c[D3 >> 2] = j, n2 = 0 | gc(D3), j = 0 | c[D3 >> 2];
                  break;
                }
                if (0 | fc(k = 0 | a[(j = l + 2 | 0) >> 0]) && 36 == (0 | a[l + 3 >> 0])) {
                  c[i + (k + -48 << 2) >> 2] = 10, n2 = 0 | c[h2 + ((0 | a[j >> 0]) - 48 << 3) >> 2], c[D3 >> 2] = j = l + 4 | 0;
                  break;
                }
                if (0 | t3) {
                  e3 = -1;
                  break a;
                }
                A3 ? (o = 3 + (0 | c[f2 >> 2]) & -4, k = 0 | c[o >> 2], c[f2 >> 2] = o + 4) : k = 0, c[D3 >> 2] = j, n2 = k;
              } else j = l, n2 = -1;
            } while (0);
            for (o = 0; ; ) {
              if (57 < ((0 | a[j >> 0]) - 65 | 0) >>> 0) {
                e3 = -1;
                break a;
              }
              if (c[D3 >> 2] = k = j + 1 | 0, !(((m2 = 255 & (l = 0 | a[(0 | a[j >> 0]) - 65 + (16 + (58 * o | 0)) >> 0])) + -1 | 0) >>> 0 < 8)) break;
              j = k, o = m2;
            }
            if (!(l << 24 >> 24)) {
              e3 = -1;
              break;
            }
            k = -1 < (0 | r3);
            do {
              if (l << 24 >> 24 == 19) {
                if (k) {
                  e3 = -1;
                  break a;
                }
                u3 = 52;
              } else {
                if (k) {
                  c[i + (r3 << 2) >> 2] = m2, r3 = 0 | c[(m2 = h2 + (r3 << 3) | 0) + 4 >> 2], c[(u3 = B3) >> 2] = c[m2 >> 2], c[u3 + 4 >> 2] = r3, u3 = 52;
                  break;
                }
                if (!A3) {
                  e3 = 0;
                  break a;
                }
                hc(B3, m2, f2), u3 = 53;
              }
            } while (0);
            52 == (0 | u3) && (u3 = 0, A3 ? u3 = 53 : j = 0);
            d: do {
              if (53 == (0 | u3)) {
                l = (u3 = 0) != (0 | o) & 3 == (15 & (l = 0 | a[j >> 0]) | 0) ? -33 & l : l, j = -65537 & q3, r3 = 0 == (8192 & q3 | 0) ? q3 : j;
                e: do {
                  switch (0 | l) {
                    case 110:
                      switch ((255 & o) << 24 >> 24) {
                        case 0:
                        case 1:
                          c[c[B3 >> 2] >> 2] = e3, j = 0;
                          break d;
                        case 2:
                          j = 0 | c[B3 >> 2], c[j >> 2] = e3, c[j + 4 >> 2] = ((0 | e3) < 0) << 31 >> 31, j = 0;
                          break d;
                        case 3:
                          b2[c[B3 >> 2] >> 1] = e3, j = 0;
                          break d;
                        case 4:
                          a[c[B3 >> 2] >> 0] = e3, j = 0;
                          break d;
                        case 6:
                          c[c[B3 >> 2] >> 2] = e3, j = 0;
                          break d;
                        case 7:
                          j = 0 | c[B3 >> 2], c[j >> 2] = e3, c[j + 4 >> 2] = ((0 | e3) < 0) << 31 >> 31, j = 0;
                          break d;
                        default:
                          j = 0;
                          break d;
                      }
                    case 112:
                      j = 8 | r3, k = 8 < n2 >>> 0 ? n2 : 8, m2 = 120, u3 = 65;
                      break;
                    case 88:
                    case 120:
                      j = r3, k = n2, m2 = l, u3 = 65;
                      break;
                    case 111:
                      n2 = 0 == (8 & (j = r3) | 0) | (0 | (l = y2 - (o = 0 | (function(b3, c2, d3) {
                        if (d3 |= 0, !(0 == (0 | (b3 |= 0)) & 0 == (0 | (c2 |= 0))))
                          for (; a[(d3 = d3 + -1 | 0) >> 0] = 7 & b3 | 48, b3 = 0 | Rc(0 | b3, 0 | c2, 3), c2 = 0 | z2(), !(0 == (0 | b3) & 0 == (0 | c2)); ) ;
                        return 0 | d3;
                      })(p = 0 | c[(q3 = B3) >> 2], q3 = 0 | c[q3 + 4 >> 2], v3)) | 0)) < (0 | n2) ? n2 : l + 1 | 0, l = 0, k = 2522, u3 = 71;
                      break;
                    case 105:
                    case 100:
                      if (j = 0 | c[(k = B3) >> 2], (0 | (k = 0 | c[k + 4 >> 2])) < 0) {
                        j = 0 | Nc(0, 0, 0 | j, 0 | k), k = 0 | z2(), c[(l = B3) >> 2] = j, c[l + 4 >> 2] = k, l = 1, m2 = 2522, u3 = 70;
                        break e;
                      }
                      l = 0 != (2049 & r3 | 0) & 1, m2 = 0 == (2048 & r3 | 0) ? 0 == (1 & r3 | 0) ? 2522 : 2524 : 2523, u3 = 70;
                      break e;
                    case 117:
                      j = 0 | c[(k = B3) >> 2], k = 0 | c[k + 4 >> 2], l = 0, m2 = 2522, u3 = 70;
                      break;
                    case 99:
                      a[w3 >> 0] = c[B3 >> 2], p = w3, o = j, m2 = 1, l = 0, k = 2522, j = y2;
                      break;
                    case 115:
                      p = q3 = 0 == (0 | (q3 = 0 | c[B3 >> 2])) ? 2532 : q3, o = j, m2 = (G3 = 0 == (0 | (r3 = 0 | (function(b3, d3) {
                        b3 |= 0;
                        var e4 = 0, f3 = 0;
                        e4 = 0 != (0 | (d3 |= 0));
                        a: do {
                          if (e4 & 0 != (3 & b3 | 0))
                            for (; ; ) {
                              if (!(0 | a[b3 >> 0])) break a;
                              if (!((e4 = 0 != (0 | (d3 = d3 + -1 | 0))) & 0 != (3 & (b3 = b3 + 1 | 0) | 0))) {
                                f3 = 5;
                                break;
                              }
                            }
                          else f3 = 5;
                        } while (0);
                        b: do {
                          if (5 == (0 | f3)) {
                            do {
                              if (e4) {
                                if (!(0 | a[b3 >> 0])) {
                                  if (d3) break b;
                                  break;
                                }
                                c: do {
                                  if (3 < d3 >>> 0)
                                    for (; ; ) {
                                      if ((-2139062144 & (e4 = 0 | c[b3 >> 2]) ^ -2139062144) & e4 + -16843009 | 0) break c;
                                      if (b3 = b3 + 4 | 0, (d3 = d3 + -4 | 0) >>> 0 <= 3) {
                                        f3 = 11;
                                        break;
                                      }
                                    }
                                  else f3 = 11;
                                } while (0);
                                if (11 == (0 | f3) && !d3) break;
                                for (; ; ) {
                                  if (!(0 | a[b3 >> 0])) break b;
                                  if (!(d3 = d3 + -1 | 0)) break;
                                  b3 = b3 + 1 | 0;
                                }
                              }
                            } while (0);
                            b3 = 0;
                          }
                        } while (0);
                        return 0 | b3;
                      })(q3, n2)))) ? n2 : r3 - q3 | 0, l = 0, k = 2522, j = G3 ? q3 + n2 | 0 : r3;
                      break;
                    case 67:
                      c[E3 >> 2] = c[B3 >> 2], c[x3 >> 2] = 0, l = c[B3 >> 2] = E3, n2 = -1, u3 = 78;
                      break;
                    case 83:
                      if (n2) {
                        l = 0 | c[B3 >> 2], u3 = 78;
                        break e;
                      }
                      mc(d2, 32, s2, 0, r3), j = 0, u3 = 88;
                      break e;
                    case 65:
                    case 71:
                    case 70:
                    case 69:
                    case 97:
                    case 103:
                    case 102:
                    case 101:
                      j = 0 | ac(d2, +g[B3 >> 3], s2, n2, r3, l);
                      break d;
                    default:
                      o = r3, m2 = n2, l = 0, k = 2522, j = y2;
                  }
                } while (0);
                f: do {
                  if (65 == (0 | u3)) o = 0 | ic(p = 0 | c[(q3 = B3) >> 2], q3 = 0 | c[q3 + 4 >> 2], v3, 32 & m2), n2 = k, l = (G3 = 0 == (8 & j | 0) | 0 == (0 | p) & 0 == (0 | q3)) ? 0 : 2, k = G3 ? 2522 : 2522 + (m2 >>> 4) | 0, u3 = 71;
                  else if (70 == (0 | u3)) o = 0 | kc(p = j, q3 = k, v3), j = r3, k = m2, u3 = 71;
                  else if (78 == (0 | u3)) {
                    for (j = u3 = 0, o = l; ; ) {
                      if (!(k = 0 | c[o >> 2])) break;
                      if ((m2 = (0 | (k = 0 | nc(C3, k))) < 0) | (n2 - j | 0) >>> 0 < k >>> 0) {
                        u3 = 82;
                        break;
                      }
                      if (!((j = k + j | 0) >>> 0 < n2 >>> 0)) break;
                      o = o + 4 | 0;
                    }
                    if (82 == (0 | u3) && (u3 = 0, m2)) {
                      e3 = -1;
                      break a;
                    }
                    if (mc(d2, 32, s2, j, r3), j)
                      for (m2 = 0; ; ) {
                        if (!(k = 0 | c[l >> 2])) {
                          u3 = 88;
                          break f;
                        }
                        if ((0 | j) < (0 | (m2 = (k = 0 | nc(C3, k)) + m2 | 0))) {
                          u3 = 88;
                          break f;
                        }
                        if (ec(d2, C3, k), j >>> 0 <= m2 >>> 0) {
                          u3 = 88;
                          break;
                        }
                        l = l + 4 | 0;
                      }
                    else j = 0, u3 = 88;
                  }
                } while (0);
                if (71 == (0 | u3)) G3 = (u3 = 0) != (0 | n2) | (m2 = 0 != (0 | p) | 0 != (0 | q3)), m2 = y2 - o + (1 & (1 ^ m2)) | 0, p = G3 ? o : v3, o = -1 < (0 | n2) ? -65537 & j : j, m2 = G3 ? (0 | m2) < (0 | n2) ? n2 : m2 : 0, j = y2;
                else if (88 == (0 | u3)) {
                  u3 = 0, mc(d2, 32, s2, j, 8192 ^ r3), j = (0 | j) < (0 | s2) ? s2 : j;
                  break;
                }
                mc(d2, 32, j = (0 | s2) < (0 | (G3 = (q3 = (0 | m2) < (0 | (r3 = j - p | 0)) ? r3 : m2) + l | 0)) ? G3 : s2, G3, o), ec(d2, k, l), mc(d2, 48, j, G3, 65536 ^ o), mc(d2, 48, q3, r3, 0), ec(d2, p, r3), mc(d2, 32, j, G3, 8192 ^ o);
              }
            } while (0);
            m2 = t3;
          }
          g: do {
            if (91 == (0 | u3) && !d2)
              if (m2) {
                for (e3 = 1; ; ) {
                  if (!(j = 0 | c[i + (e3 << 2) >> 2])) break;
                  if (hc(h2 + (e3 << 3) | 0, j, f2), 10 <= (e3 = e3 + 1 | 0) >>> 0) {
                    e3 = 1;
                    break g;
                  }
                }
                for (j = 0; ; ) {
                  if (e3 = e3 + 1 | 0, 0 | j) {
                    e3 = -1;
                    break g;
                  }
                  if (10 <= e3 >>> 0) {
                    e3 = 1;
                    break g;
                  }
                  j = 0 | c[i + (e3 << 2) >> 2];
                }
              } else e3 = 0;
          } while (0);
          return S2 = F3, 0 | e3;
        }
        function ec(a2, b3, d2) {
          b3 |= 0, d2 |= 0, 32 & c[(a2 |= 0) >> 2] || pc(b3, d2, a2);
        }
        function fc(a2) {
          return ((a2 |= 0) + -48 | 0) >>> 0 < 10 | 0;
        }
        function gc(b3) {
          var d2 = 0, e3 = 0, f2 = 0, e3 = 0 | c[(b3 |= 0) >> 2];
          if (0 | fc((d2 = 0 | a[e3 >> 0]) << 24 >> 24))
            for (f2 = d2, d2 = 0; d2 = (10 * d2 | 0) - 48 + (f2 << 24 >> 24) | 0, c[b3 >> 2] = e3 = e3 + 1 | 0, 0 != (0 | fc((f2 = 0 | a[e3 >> 0]) << 24 >> 24)); ) ;
          else d2 = 0;
          return 0 | d2;
        }
        function hc(a2, b3, d2) {
          a2 |= 0, b3 |= 0, d2 |= 0;
          var h2, e3 = 0, f2 = 0;
          a: do {
            if (b3 >>> 0 <= 20) {
              switch (0 | b3) {
                case 9:
                  e3 = 3 + (0 | c[d2 >> 2]) & -4, b3 = 0 | c[e3 >> 2], c[d2 >> 2] = e3 + 4, c[a2 >> 2] = b3;
                  break a;
                case 10:
                  e3 = 3 + (0 | c[d2 >> 2]) & -4, b3 = 0 | c[e3 >> 2], c[d2 >> 2] = e3 + 4, c[(e3 = a2) >> 2] = b3, c[e3 + 4 >> 2] = ((0 | b3) < 0) << 31 >> 31;
                  break a;
                case 11:
                  e3 = 3 + (0 | c[d2 >> 2]) & -4, b3 = 0 | c[e3 >> 2], c[d2 >> 2] = e3 + 4, c[(e3 = a2) >> 2] = b3, c[e3 + 4 >> 2] = 0;
                  break a;
                case 12:
                  e3 = 7 + (0 | c[d2 >> 2]) & -8, f2 = 0 | c[(b3 = e3) >> 2], b3 = 0 | c[b3 + 4 >> 2], c[d2 >> 2] = e3 + 8, c[(e3 = a2) >> 2] = f2, c[e3 + 4 >> 2] = b3;
                  break a;
                case 13:
                  f2 = 3 + (0 | c[d2 >> 2]) & -4, e3 = 0 | c[f2 >> 2], c[d2 >> 2] = f2 + 4, c[(f2 = a2) >> 2] = e3 = (65535 & e3) << 16 >> 16, c[f2 + 4 >> 2] = ((0 | e3) < 0) << 31 >> 31;
                  break a;
                case 14:
                  f2 = 3 + (0 | c[d2 >> 2]) & -4, e3 = 0 | c[f2 >> 2], c[d2 >> 2] = f2 + 4, c[(f2 = a2) >> 2] = 65535 & e3, c[f2 + 4 >> 2] = 0;
                  break a;
                case 15:
                  f2 = 3 + (0 | c[d2 >> 2]) & -4, e3 = 0 | c[f2 >> 2], c[d2 >> 2] = f2 + 4, c[(f2 = a2) >> 2] = e3 = (255 & e3) << 24 >> 24, c[f2 + 4 >> 2] = ((0 | e3) < 0) << 31 >> 31;
                  break a;
                case 16:
                  f2 = 3 + (0 | c[d2 >> 2]) & -4, e3 = 0 | c[f2 >> 2], c[d2 >> 2] = f2 + 4, c[(f2 = a2) >> 2] = 255 & e3, c[f2 + 4 >> 2] = 0;
                  break a;
                case 17:
                  f2 = 7 + (0 | c[d2 >> 2]) & -8, h2 = +g[f2 >> 3], c[d2 >> 2] = f2 + 8, g[a2 >> 3] = h2;
                  break a;
                case 18:
                  !(function(a3, b4) {
                    a3 |= 0;
                    var e4 = 7 + (0 | c[(b4 |= 0) >> 2]) & -8, d3 = +g[e4 >> 3];
                    c[b4 >> 2] = 8 + e4, g[a3 >> 3] = d3;
                  })(a2, d2);
                  break a;
                default:
                  break a;
              }
            }
          } while (0);
        }
        function ic(b3, c2, e3, f2) {
          if (e3 |= 0, f2 |= 0, !(0 == (0 | (b3 |= 0)) & 0 == (0 | (c2 |= 0))))
            for (; a[(e3 = e3 + -1 | 0) >> 0] = 0 | d[480 + (15 & b3) >> 0] | f2, !(0 == (0 | (b3 = 0 | Rc(0 | b3, 0 | c2, 4))) & 0 == (0 | (c2 = 0 | z2()))); ) ;
          return 0 | e3;
        }
        function kc(b3, c2, d2) {
          d2 |= 0;
          var e3, f2 = 0, g2 = 0;
          if (0 < (c2 |= 0) >>> 0 | 0 == (0 | c2) & 4294967295 < (b3 |= 0) >>> 0)
            for (; g2 = 0 | Mc(0 | (e3 = b3), 0 | (f2 = c2), 0 | (g2 = 0 | Lc(0 | (b3 = 0 | Qc(0 | b3, 0 | c2, 10, 0)), 0 | (c2 = 0 | z2()), -10, -1)), 0 | z2()), z2(), a[(d2 = d2 + -1 | 0) >> 0] = 255 & g2 | 48, 9 < f2 >>> 0 | 9 == (0 | f2) & 4294967295 < e3 >>> 0; ) ;
          if (b3)
            for (; f2 = 255 & ((g2 = b3) + (0 | v2(b3 = (b3 >>> 0) / 10 | 0, -10)) | 48), a[(d2 = d2 + -1 | 0) >> 0] = f2, 10 <= g2 >>> 0; ) ;
          return 0 | d2;
        }
        function mc(a2, b3, c2, d2, e3) {
          a2 |= 0, b3 |= 0;
          var f2, g2 = S2;
          if (S2 = S2 + 256 | 0, f2 = g2, (0 | (d2 |= 0)) < (0 | (c2 |= 0)) & 0 == (73728 & (e3 |= 0) | 0)) {
            if (Vc(0 | f2, b3 << 24 >> 24 | 0, 0 | ((e3 = c2 - d2 | 0) >>> 0 < 256 ? e3 : 256)), 255 < e3 >>> 0) {
              for (d2 = e3; ec(a2, f2, 256), 255 < (d2 = d2 + -256 | 0) >>> 0; ) ;
              e3 &= 255;
            }
            ec(a2, f2, e3);
          }
          S2 = g2;
        }
        function nc(a2, b3) {
          return b3 |= 0, 0 | (a2 = (a2 |= 0) ? 0 | oc(a2, b3) : 0);
        }
        function oc(b3, d2) {
          b3 |= 0, d2 |= 0;
          do {
            if (b3) {
              if (d2 >>> 0 < 128) {
                a[b3 >> 0] = d2, b3 = 1;
                break;
              }
              if (!(0 | c[916])) {
                if (57216 == (-128 & d2 | 0)) {
                  a[b3 >> 0] = d2, b3 = 1;
                  break;
                }
                c[922] = 25, b3 = -1;
                break;
              }
              if (d2 >>> 0 < 2048) {
                a[b3 >> 0] = d2 >>> 6 | 192, a[b3 + 1 >> 0] = 63 & d2 | 128, b3 = 2;
                break;
              }
              if (d2 >>> 0 < 55296 | 57344 == (-8192 & d2 | 0)) {
                a[b3 >> 0] = d2 >>> 12 | 224, a[b3 + 1 >> 0] = d2 >>> 6 & 63 | 128, a[b3 + 2 >> 0] = 63 & d2 | 128, b3 = 3;
                break;
              }
              if ((d2 + -65536 | 0) >>> 0 < 1048576) {
                a[b3 >> 0] = d2 >>> 18 | 240, a[b3 + 1 >> 0] = d2 >>> 12 & 63 | 128, a[b3 + 2 >> 0] = d2 >>> 6 & 63 | 128, a[b3 + 3 >> 0] = 63 & d2 | 128, b3 = 4;
                break;
              }
              c[922] = 25, b3 = -1;
              break;
            }
          } while (b3 = 1, 0);
          return 0 | b3;
        }
        function pc(b3, d2, e3) {
          b3 |= 0, d2 |= 0;
          var i, f2 = 0, g2 = 0, h2 = 0;
          (f2 = 0 | c[(g2 = (e3 |= 0) + 16 | 0) >> 2]) ? h2 = 5 : 0 | (function(b4) {
            var d3 = 0, e4 = 0;
            e4 = 0 | a[(d3 = 74 + (b4 |= 0) | 0) >> 0], a[d3 >> 0] = 255 + e4 | e4, d3 = 8 & (d3 = 0 | c[b4 >> 2]) ? (c[b4 >> 2] = 32 | d3, -1) : (c[b4 + 8 >> 2] = 0, c[b4 + 4 >> 2] = 0, d3 = 0 | c[b4 + 44 >> 2], c[b4 + 28 >> 2] = d3, c[b4 + 20 >> 2] = d3, c[b4 + 16 >> 2] = d3 + (0 | c[b4 + 48 >> 2]), 0);
            return 0 | d3;
          })(e3) || (f2 = 0 | c[g2 >> 2], h2 = 5);
          a: do {
            if (5 == (0 | h2)) {
              if ((f2 - (g2 = h2 = 0 | c[(i = e3 + 20 | 0) >> 2]) | 0) >>> 0 < d2 >>> 0) {
                X2[3 & c[e3 + 36 >> 2]](e3, b3, d2);
                break;
              }
              b: do {
                if ((0 | a[e3 + 75 >> 0]) < 0 | 0 == (0 | d2)) f2 = d2;
                else {
                  for (h2 = d2; ; ) {
                    if (10 == (0 | a[b3 + (f2 = h2 + -1 | 0) >> 0])) break;
                    if (!f2) {
                      f2 = d2;
                      break b;
                    }
                    h2 = f2;
                  }
                  if ((0 | X2[3 & c[e3 + 36 >> 2]](e3, b3, h2)) >>> 0 < h2 >>> 0) break a;
                  g2 = 0 | c[i >> 2], f2 = d2 - h2 | 0, b3 = b3 + h2 | 0;
                }
              } while (0);
              Uc(0 | g2, 0 | b3, 0 | f2), c[i >> 2] = (0 | c[i >> 2]) + f2;
            }
          } while (0);
        }
        function rc(a2) {
          return g[h >> 3] = a2 = +a2, a2 = 0 | c[h >> 2], y(0 | c[h + 4 >> 2]), 0 | a2;
        }
        function sc(a2, b3) {
          b3 |= 0;
          var e3, f2, d2 = 0;
          switch (g[h >> 3] = a2 = +a2, f2 = 0 | Rc(0 | (d2 = 0 | c[h >> 2]), 0 | (e3 = 0 | c[h + 4 >> 2]), 52), z2(), 2047 & f2) {
            case 0:
              d2 = 0 != a2 ? (a2 = +sc(18446744073709552e3 * a2, b3), (0 | c[b3 >> 2]) - 64 | 0) : 0, c[b3 >> 2] = d2;
              break;
            case 2047:
              break;
            default:
              c[b3 >> 2] = (2047 & f2) - 1022, c[h >> 2] = d2, c[h + 4 >> 2] = -2146435073 & e3 | 1071644672, a2 = +g[h >> 3];
          }
          return +a2;
        }
        function uc(b3) {
          var g2, c2 = 0, e3 = 0, f2 = 0, c2 = 0 | a[(b3 |= 0) >> 0];
          a: do {
            if (c2 << 24 >> 24)
              for (e3 = b3, f2 = 4, b3 = 1033; ; ) {
                if (!(c2 << 24 >> 24 == (g2 = 0 | a[b3 >> 0]) << 24 >> 24 & 0 != (0 | (f2 = f2 + -1 | 0)) & g2 << 24 >> 24 != 0)) break a;
                if (b3 = b3 + 1 | 0, !((c2 = 0 | a[(e3 = e3 + 1 | 0) >> 0]) << 24 >> 24)) {
                  c2 = 0;
                  break;
                }
              }
            else c2 = 0, b3 = 1033;
          } while (0);
          return (255 & c2) - (0 | d[b3 >> 0]) | 0;
        }
        function xc(a2, b3, d2) {
          b3 |= 0, d2 |= 0;
          var g2, h2, i, e3 = 0, f2 = 0, j = S2;
          S2 = S2 + 240 | 0, c[(i = j) >> 2] = a2 |= 0;
          a: do {
            if (1 < (0 | b3))
              for (f2 = e3 = a2, a2 = 1; ; ) {
                if (-1 < (0 | oa2(e3, g2 = (f2 = f2 + -4 | 0) + (0 - (0 | c[d2 + ((h2 = b3 + -2 | 0) << 2) >> 2])) | 0)) && -1 < (0 | oa2(e3, f2))) break a;
                if (e3 = i + (a2 << 2) | 0, a2 = a2 + 1 | 0, (0 | (b3 = -1 < (0 | oa2(g2, f2)) ? (f2 = c[e3 >> 2] = g2, b3 + -1 | 0) : (c[e3 >> 2] = f2, h2))) <= 1) break a;
                e3 = 0 | c[i >> 2];
              }
            else a2 = 1;
          } while (0);
          Dc(i, a2), S2 = j;
        }
        function yc(a2, b3) {
          var d2 = 0, e3 = 0, f2 = (a2 |= 0) + 4 | 0;
          31 < (b3 |= 0) >>> 0 ? (d2 = 0 | c[f2 >> 2], c[a2 >> 2] = d2, b3 = b3 + -32 | (e3 = c[f2 >> 2] = 0)) : (d2 = 0 | c[a2 >> 2], e3 = 0 | c[f2 >> 2]), c[a2 >> 2] = e3 << 32 - b3 | (b3 ? d2 >>> b3 : d2), c[f2 >> 2] = b3 ? e3 >>> b3 : e3;
        }
        function zc(a2, b3, d2, e3, f2, g2) {
          a2 |= 0, d2 |= 0, e3 |= 0, f2 |= 0, g2 |= 0;
          var j, k, l, h2 = 0, i = 0, m2 = S2;
          S2 = S2 + 240 | 0, c[(k = (l = m2) + 232 | 0) >> 2] = b3 |= 0, c[(j = 4 + k | 0) >> 2] = d2, c[l >> 2] = a2;
          a: do {
            if (1 != (0 | b3) | 0 != (0 | d2) && (h2 = a2 + (0 - (0 | c[g2 + (e3 << 2) >> 2])) | 0, 1 <= (0 | oa2(h2, a2))))
              for (b3 = h2, i = 1, h2 = 0 == (0 | f2); ; ) {
                if (h2 & 1 < (0 | e3)) {
                  if (-1 < (0 | oa2(h2 = a2 + -4 | 0, b3))) {
                    b3 = a2, h2 = i, d2 = 10;
                    break a;
                  }
                  if (-1 < (0 | oa2(h2 + (0 - (0 | c[g2 + (e3 + -2 << 2) >> 2])) | 0, b3))) {
                    b3 = a2, h2 = i, d2 = 10;
                    break a;
                  }
                }
                if (d2 = i + 1 | 0, c[l + (i << 2) >> 2] = b3, yc(k, f2 = 0 | Bc(k)), e3 = f2 + e3 | 0, !(1 != (0 | c[k >> 2]) | 0 != (0 | c[j >> 2]))) {
                  h2 = d2, d2 = 10;
                  break a;
                }
                if ((0 | oa2(h2 = b3 + (0 - (0 | c[g2 + (e3 << 2) >> 2])) | 0, 0 | c[l >> 2])) < 1) {
                  h2 = d2, d2 = 10;
                  break;
                }
                a2 = b3, b3 = h2, i = d2, h2 = 1;
              }
            else d2 = 9;
          } while (0);
          9 == (0 | d2) && 0 == (0 | f2) && (b3 = a2, h2 = 1, d2 = 10), 10 == (0 | d2) && (Dc(l, h2), xc(b3, e3, g2)), S2 = m2;
        }
        function Ac(a2, b3) {
          var d2 = 0, e3 = 0, f2 = (a2 |= 0) + 4 | 0;
          31 < (b3 |= 0) >>> 0 ? (d2 = 0 | c[a2 >> 2], c[f2 >> 2] = d2, b3 = b3 + -32 | (e3 = c[a2 >> 2] = 0)) : (d2 = 0 | c[f2 >> 2], e3 = 0 | c[a2 >> 2]), c[f2 >> 2] = ((f2 = 32 - b3 | 0) ? e3 >>> f2 : e3) | d2 << b3, c[a2 >> 2] = e3 << b3;
        }
        function Bc(a2) {
          var b3;
          return (b3 = 0 | Cc((0 | c[(a2 |= 0) >> 2]) - 1 | 0)) ? 0 | b3 : 0 | (0 == (0 | (a2 = 0 | Cc(0 | c[a2 + 4 >> 2]))) ? 0 : a2 + 32 | 0);
        }
        function Cc(a2) {
          var b3 = 0;
          if (a2 |= 0)
            if (1 & a2) b3 = 0;
            else
              for (b3 = 0; ; ) {
                if (b3 = b3 + 1 | 0, 2 & a2) break;
                a2 >>>= 1;
              }
          else b3 = 32;
          return 0 | b3;
        }
        function Dc(a2, b3) {
          a2 |= 0;
          var f2, d2 = 0, e3 = S2;
          if (S2 = S2 + 256 | 0, d2 = e3, 2 <= (0 | (b3 |= 0)))
            for (Uc(0 | (c[a2 + (b3 << 2) >> 2] = d2), 0 | c[a2 >> 2], 4), d2 = 0; Uc(0 | c[(f2 = a2 + (d2 << 2) | 0) >> 2], 0 | c[a2 + ((d2 = d2 + 1 | 0) << 2) >> 2], 4), c[f2 >> 2] = 4 + (0 | c[f2 >> 2]), (0 | d2) != (0 | b3); ) ;
          S2 = e3;
        }
        function Ec(a2) {
          a2 |= 0;
          var b3 = 0, d2 = 0, e3 = 0, f2 = 0, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, r3 = 0, s2 = 0, t3 = 0, u3 = 0, v3 = 0, w3 = S2;
          S2 = S2 + 16 | 0, n2 = w3;
          do {
            if (a2 >>> 0 < 245) {
              if (m2 = 0 | c[923], 3 & (d2 = (a2 = (k = a2 >>> 0 < 11 ? 16 : a2 + 11 & -8) >>> 3) ? m2 >>> a2 : m2) | 0) return a2 = 0 | c[(b3 = (f2 = 3732 + ((e3 = (1 & d2 ^ 1) + a2 | 0) << 1 << 2) | 0) + 8 | 0) >> 2], (0 | (d2 = 0 | c[(g2 = a2 + 8 | 0) >> 2])) == (0 | f2) ? c[923] = m2 & ~(1 << e3) : (c[d2 + 12 >> 2] = f2, c[b3 >> 2] = d2), c[a2 + 4 >> 2] = 3 | (v3 = e3 << 3), c[(v3 = a2 + v3 + 4 | 0) >> 2] = 1 | c[v3 >> 2], S2 = w3, 0 | (v3 = g2);
              if ((l = 0 | c[925]) >>> 0 < k >>> 0) {
                if (0 | d2) return g2 = 0 | c[(b3 = (d2 = 3732 + ((e3 = ((a2 = (e3 = (i = (e3 = ((e3 = d2 << a2 & ((e3 = 2 << a2) | 0 - e3)) & 0 - e3) - 1 | 0) >>> 12 & 16) ? e3 >>> i : e3) >>> 5 & 8) | i | (g2 = (e3 = a2 ? e3 >>> a2 : e3) >>> 2 & 4) | (b3 = (e3 = g2 ? e3 >>> g2 : e3) >>> 1 & 2) | (d2 = (e3 = b3 ? e3 >>> b3 : e3) >>> 1 & 1)) + (d2 ? e3 >>> d2 : e3) | 0) << 1 << 2) | 0) + 8 | 0) >> 2], (0 | (a2 = 0 | c[(i = g2 + 8 | 0) >> 2])) == (0 | d2) ? c[923] = a2 = m2 & ~(1 << e3) : (c[a2 + 12 >> 2] = d2, c[b3 >> 2] = a2, a2 = m2), h2 = (v3 = e3 << 3) - k | 0, c[g2 + 4 >> 2] = 3 | k, c[(f2 = g2 + k | 0) + 4 >> 2] = 1 | h2, c[g2 + v3 >> 2] = h2, 0 | l && (e3 = 0 | c[928], d2 = 3732 + ((b3 = l >>> 3) << 1 << 2) | 0, a2 = a2 & (b3 = 1 << b3) ? 0 | c[(b3 = a2 = d2 + 8 | 0) >> 2] : (c[923] = a2 | b3, b3 = d2 + 8 | 0, d2), c[b3 >> 2] = e3, c[a2 + 12 >> 2] = e3, c[e3 + 8 >> 2] = a2, c[e3 + 12 >> 2] = d2), c[925] = h2, c[928] = f2, S2 = w3, 0 | (v3 = i);
                if (g2 = 0 | c[924]) {
                  for (j = 0 | c[3996 + (((e3 = (j = (f2 = (j = (g2 & 0 - g2) - 1 | 0) >>> 12 & 16) ? j >>> f2 : j) >>> 5 & 8) | f2 | (h2 = (j = e3 ? j >>> e3 : j) >>> 2 & 4) | (d2 = (j = h2 ? j >>> h2 : j) >>> 1 & 2) | (i = (j = d2 ? j >>> d2 : j) >>> 1 & 1)) + (i ? j >>> i : j) << 2) >> 2], i = (-8 & c[j + 4 >> 2]) - k | 0, d2 = j; ; ) {
                    if (!(a2 = 0 | c[d2 + 16 >> 2]) && !(a2 = 0 | c[d2 + 20 >> 2])) break;
                    i = (h2 = (d2 = (-8 & c[a2 + 4 >> 2]) - k | 0) >>> 0 < i >>> 0) ? d2 : i, d2 = a2, j = h2 ? a2 : j;
                  }
                  if (j >>> 0 < (h2 = j + k | 0) >>> 0) {
                    f2 = 0 | c[j + 24 >> 2], b3 = 0 | c[j + 12 >> 2];
                    do {
                      if ((0 | b3) == (0 | j)) {
                        if (!(b3 = 0 | c[(a2 = j + 20 | 0) >> 2]) && !(b3 = 0 | c[(a2 = j + 16 | 0) >> 2])) {
                          d2 = 0;
                          break;
                        }
                        for (; ; )
                          if (d2 = 0 | c[(e3 = b3 + 20 | 0) >> 2]) b3 = d2, a2 = e3;
                          else {
                            if (!(d2 = 0 | c[(e3 = b3 + 16 | 0) >> 2])) break;
                            b3 = d2, a2 = e3;
                          }
                        c[a2 >> 2] = 0, d2 = b3;
                      } else d2 = 0 | c[j + 8 >> 2], c[d2 + 12 >> 2] = b3, c[b3 + 8 >> 2] = d2, d2 = b3;
                    } while (0);
                    do {
                      if (0 | f2) {
                        if (b3 = 0 | c[j + 28 >> 2], (0 | j) == (0 | c[(a2 = 3996 + (b3 << 2) | 0) >> 2])) {
                          if (!(c[a2 >> 2] = d2)) {
                            c[924] = g2 & ~(1 << b3);
                            break;
                          }
                        } else if (!(c[((0 | c[(v3 = f2 + 16 | 0) >> 2]) == (0 | j) ? v3 : f2 + 20 | 0) >> 2] = d2)) break;
                        c[d2 + 24 >> 2] = f2, 0 | (b3 = 0 | c[j + 16 >> 2]) && (c[d2 + 16 >> 2] = b3, c[b3 + 24 >> 2] = d2), 0 | (b3 = 0 | c[j + 20 >> 2]) && (c[d2 + 20 >> 2] = b3, c[b3 + 24 >> 2] = d2);
                      }
                    } while (0);
                    return i >>> 0 < 16 ? (c[j + 4 >> 2] = 3 | (v3 = i + k | 0), c[(v3 = j + v3 + 4 | 0) >> 2] = 1 | c[v3 >> 2]) : (c[j + 4 >> 2] = 3 | k, c[h2 + 4 >> 2] = 1 | i, c[h2 + i >> 2] = i, 0 | l && (e3 = 0 | c[928], d2 = 3732 + ((b3 = l >>> 3) << 1 << 2) | 0, a2 = (b3 = 1 << b3) & m2 ? 0 | c[(b3 = a2 = d2 + 8 | 0) >> 2] : (c[923] = b3 | m2, b3 = d2 + 8 | 0, d2), c[b3 >> 2] = e3, c[a2 + 12 >> 2] = e3, c[e3 + 8 >> 2] = a2, c[e3 + 12 >> 2] = d2), c[925] = i, c[928] = h2), S2 = w3, 0 | (v3 = j + 8 | 0);
                  }
                  m2 = k;
                } else m2 = k;
              } else m2 = k;
            } else if (a2 >>> 0 <= 4294967231)
              if (k = -8 & (a2 = a2 + 11 | 0), e3 = 0 | c[924]) {
                d2 = 0 - k | 0, j = (a2 >>>= 8) ? 16777215 < k >>> 0 ? 31 : 1 & ((r3 = (j = 14 - ((i = (i = (j = a2 << (m2 = (m2 = a2 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4) | m2 | (r3 = (r3 = (j <<= i) + 245760 | 0) >>> 16 & 2)) + ((j <<= r3) >>> 15) | 0) + 7 | 0) ? k >>> r3 : k) | j << 1 : 0, a2 = 0 | c[3996 + (j << 2) >> 2];
                a: do {
                  if (a2)
                    for (h2 = k << (31 == ((f2 = 0) | j) ? 0 : 25 - (j >>> 1) | 0), i = a2, a2 = 0; ; ) {
                      if ((g2 = (-8 & c[i + 4 >> 2]) - k | 0) >>> 0 < d2 >>> 0) {
                        if (!g2) {
                          d2 = 0, a2 = f2 = i, r3 = 65;
                          break a;
                        }
                        d2 = g2, a2 = i;
                      }
                      if (f2 = 0 == (0 | (r3 = 0 | c[i + 20 >> 2])) | (0 | r3) == (0 | (i = 0 | c[i + 16 + (h2 >>> 31 << 2) >> 2])) ? f2 : r3, !i) {
                        r3 = 61;
                        break;
                      }
                      h2 <<= 1;
                    }
                  else a2 = f2 = 0, r3 = 61;
                } while (0);
                if (61 == (0 | r3)) {
                  if (0 == (0 | f2) & 0 == (0 | a2)) {
                    if (!(a2 = ((a2 = 2 << j) | 0 - a2) & e3)) {
                      m2 = k;
                      break;
                    }
                    f2 = 0 | c[3996 + (((h2 = (f2 = (i = (f2 = (a2 & 0 - a2) - 1 | 0) >>> 12 & 16) ? f2 >>> i : f2) >>> 5 & 8) | i | (j = (f2 = h2 ? f2 >>> h2 : f2) >>> 2 & 4) | (m2 = (f2 = j ? f2 >>> j : f2) >>> 1 & 2) | (a2 = (f2 = m2 ? f2 >>> m2 : f2) >>> 1 & 1)) + (a2 ? f2 >>> a2 : f2) << 2) >> 2], a2 = 0;
                  }
                  f2 ? r3 = 65 : (i = d2, g2 = a2);
                }
                if (65 == (0 | r3))
                  for (; ; ) {
                    if (d2 = (g2 = (m2 = (-8 & c[f2 + 4 >> 2]) - k | 0) >>> 0 < d2 >>> 0) ? m2 : d2, g2 = g2 ? f2 : a2, !(a2 = (a2 = 0 | c[f2 + 16 >> 2]) || 0 | c[f2 + 20 >> 2])) {
                      i = d2;
                      break;
                    }
                    f2 = a2, a2 = g2;
                  }
                if (0 != (0 | g2) && i >>> 0 < ((0 | c[925]) - k | 0) >>> 0 && g2 >>> 0 < (l = g2 + k | 0) >>> 0) {
                  h2 = 0 | c[g2 + 24 >> 2], b3 = 0 | c[g2 + 12 >> 2];
                  do {
                    if ((0 | b3) == (0 | g2)) {
                      if (!(b3 = 0 | c[(a2 = g2 + 20 | 0) >> 2]) && !(b3 = 0 | c[(a2 = g2 + 16 | 0) >> 2])) {
                        b3 = 0;
                        break;
                      }
                      for (; ; )
                        if (d2 = 0 | c[(f2 = b3 + 20 | 0) >> 2]) b3 = d2, a2 = f2;
                        else {
                          if (!(d2 = 0 | c[(f2 = b3 + 16 | 0) >> 2])) break;
                          b3 = d2, a2 = f2;
                        }
                      c[a2 >> 2] = 0;
                    } else v3 = 0 | c[g2 + 8 >> 2], c[v3 + 12 >> 2] = b3, c[b3 + 8 >> 2] = v3;
                  } while (0);
                  do {
                    if (h2) {
                      if (a2 = 0 | c[g2 + 28 >> 2], (0 | g2) == (0 | c[(d2 = 3996 + (a2 << 2) | 0) >> 2])) {
                        if (!(c[d2 >> 2] = b3)) {
                          e3 &= ~(1 << a2), c[924] = e3;
                          break;
                        }
                      } else if (!(c[((0 | c[(v3 = h2 + 16 | 0) >> 2]) == (0 | g2) ? v3 : h2 + 20 | 0) >> 2] = b3)) break;
                      c[b3 + 24 >> 2] = h2, 0 | (a2 = 0 | c[g2 + 16 >> 2]) && (c[b3 + 16 >> 2] = a2, c[a2 + 24 >> 2] = b3), (a2 = 0 | c[g2 + 20 >> 2]) && (c[b3 + 20 >> 2] = a2, c[a2 + 24 >> 2] = b3);
                    }
                  } while (0);
                  b: do {
                    if (i >>> 0 < 16) c[g2 + 4 >> 2] = 3 | (v3 = i + k | 0), c[(v3 = g2 + v3 + 4 | 0) >> 2] = 1 | c[v3 >> 2];
                    else {
                      if (c[g2 + 4 >> 2] = 3 | k, c[l + 4 >> 2] = 1 | i, b3 = (c[l + i >> 2] = i) >>> 3, i >>> 0 < 256) {
                        d2 = 3732 + (b3 << 1 << 2) | 0, a2 = (a2 = 0 | c[923]) & (b3 = 1 << b3) ? 0 | c[(b3 = a2 = d2 + 8 | 0) >> 2] : (c[923] = a2 | b3, b3 = d2 + 8 | 0, d2), c[b3 >> 2] = l, c[a2 + 12 >> 2] = l, c[l + 8 >> 2] = a2, c[l + 12 >> 2] = d2;
                        break;
                      }
                      if (b3 = 3996 + ((d2 = (b3 = i >>> 8) ? 16777215 < i >>> 0 ? 31 : 1 & ((v3 = (d2 = 14 - ((t3 = (t3 = (d2 = b3 << (u3 = (u3 = b3 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4) | u3 | (v3 = (v3 = (d2 <<= t3) + 245760 | 0) >>> 16 & 2)) + ((d2 <<= v3) >>> 15) | 0) + 7 | 0) ? i >>> v3 : i) | d2 << 1 : 0) << 2) | 0, c[l + 28 >> 2] = d2, c[(a2 = l + 16 | 0) + 4 >> 2] = 0, c[a2 >> 2] = 0, !(e3 & (a2 = 1 << d2))) {
                        c[924] = e3 | a2, c[b3 >> 2] = l, c[l + 24 >> 2] = b3, c[l + 12 >> 2] = l, c[l + 8 >> 2] = l;
                        break;
                      }
                      b3 = 0 | c[b3 >> 2];
                      c: do {
                        if ((-8 & c[b3 + 4 >> 2] | 0) != (0 | i)) {
                          for (e3 = i << (31 == (0 | d2) ? 0 : 25 - (d2 >>> 1) | 0); ; ) {
                            if (!(a2 = 0 | c[(d2 = b3 + 16 + (e3 >>> 31 << 2) | 0) >> 2])) break;
                            if ((-8 & c[a2 + 4 >> 2] | 0) == (0 | i)) {
                              b3 = a2;
                              break c;
                            }
                            e3 <<= 1, b3 = a2;
                          }
                          c[d2 >> 2] = l, c[l + 24 >> 2] = b3, c[l + 12 >> 2] = l, c[l + 8 >> 2] = l;
                          break b;
                        }
                      } while (0);
                      v3 = 0 | c[(u3 = b3 + 8 | 0) >> 2], c[v3 + 12 >> 2] = l, c[u3 >> 2] = l, c[l + 8 >> 2] = v3, c[l + 12 >> 2] = b3, c[l + 24 >> 2] = 0;
                    }
                  } while (0);
                  return S2 = w3, 0 | (v3 = g2 + 8 | 0);
                }
                m2 = k;
              } else m2 = k;
            else m2 = -1;
          } while (0);
          if (m2 >>> 0 <= (d2 = 0 | c[925]) >>> 0) return b3 = 0 | c[928], 15 < (a2 = d2 - m2 | 0) >>> 0 ? (c[928] = v3 = b3 + m2 | 0, c[925] = a2, c[v3 + 4 >> 2] = 1 | a2, c[b3 + d2 >> 2] = a2, c[b3 + 4 >> 2] = 3 | m2) : (c[925] = 0, c[928] = 0, c[b3 + 4 >> 2] = 3 | d2, c[(v3 = b3 + d2 + 4 | 0) >> 2] = 1 | c[v3 >> 2]), S2 = w3, 0 | (v3 = b3 + 8 | 0);
          if (m2 >>> 0 < (h2 = 0 | c[926]) >>> 0) return c[926] = t3 = h2 - m2 | 0, v3 = 0 | c[929], c[929] = u3 = v3 + m2 | 0, c[u3 + 4 >> 2] = 1 | t3, c[v3 + 4 >> 2] = 3 | m2, S2 = w3, 0 | (v3 = v3 + 8 | 0);
          if (i = m2 + 48 | 0, (k = (g2 = (a2 = 0 | c[1041] ? 0 | c[1043] : (c[1043] = 4096, c[1042] = 4096, c[1044] = -1, c[1045] = -1, c[1046] = 0, c[1034] = 0, c[1041] = -16 & n2 ^ 1431655768, 4096)) + (j = m2 + 47 | 0) | 0) & (e3 = 0 - a2 | 0)) >>> 0 <= m2 >>> 0) return S2 = w3, (v3 = 0) | v3;
          if (0 | (a2 = 0 | c[1033]) && (n2 = (l = 0 | c[1031]) + k | 0) >>> 0 <= l >>> 0 | a2 >>> 0 < n2 >>> 0) return S2 = w3, (v3 = 0) | v3;
          d: do {
            if (4 & c[1034]) b3 = 0, r3 = 143;
            else {
              d2 = 0 | c[929];
              e: do {
                if (d2) {
                  for (f2 = 4140; ; ) {
                    if ((a2 = 0 | c[f2 >> 2]) >>> 0 <= d2 >>> 0 && (a2 + (0 | c[(q3 = f2 + 4 | 0) >> 2]) | 0) >>> 0 > d2 >>> 0) break;
                    if (!(a2 = 0 | c[f2 + 8 >> 2])) {
                      r3 = 128;
                      break e;
                    }
                    f2 = a2;
                  }
                  if ((b3 = g2 - h2 & e3) >>> 0 < 2147483647)
                    if ((0 | (a2 = 0 | Jc(b3))) == ((0 | c[f2 >> 2]) + (0 | c[q3 >> 2]) | 0)) {
                      if (-1 != (0 | a2)) {
                        h2 = a2, g2 = b3, r3 = 145;
                        break d;
                      }
                    } else e3 = a2, r3 = 136;
                  else b3 = 0;
                } else r3 = 128;
              } while (0);
              do {
                if (128 == (0 | r3))
                  if (-1 != (0 | (d2 = 0 | Jc(0))) && (b3 = d2, p = (b3 = (0 == ((p = (o = 0 | c[1042]) + -1 | 0) & b3 | 0) ? 0 : (p + b3 & 0 - o) - b3 | 0) + k | 0) + (o = 0 | c[1031]) | 0, m2 >>> 0 < b3 >>> 0 & b3 >>> 0 < 2147483647)) {
                    if (0 | (q3 = 0 | c[1033]) && p >>> 0 <= o >>> 0 | q3 >>> 0 < p >>> 0) {
                      b3 = 0;
                      break;
                    }
                    if ((0 | (a2 = 0 | Jc(b3))) == (0 | d2)) {
                      h2 = d2, g2 = b3, r3 = 145;
                      break d;
                    }
                    e3 = a2, r3 = 136;
                  } else b3 = 0;
              } while (0);
              do {
                if (136 == (0 | r3)) {
                  if (d2 = 0 - b3 | 0, !(b3 >>> 0 < i >>> 0 & b3 >>> 0 < 2147483647 & -1 != (0 | e3))) {
                    if (-1 == (0 | e3)) {
                      b3 = 0;
                      break;
                    }
                    h2 = e3, g2 = b3, r3 = 145;
                    break d;
                  }
                  if (2147483647 <= (a2 = j - b3 + (a2 = 0 | c[1043]) & 0 - a2) >>> 0) {
                    h2 = e3, g2 = b3, r3 = 145;
                    break d;
                  }
                  if (-1 == (0 | Jc(a2))) {
                    Jc(d2), b3 = 0;
                    break;
                  }
                  h2 = e3, g2 = a2 + b3 | 0, r3 = 145;
                  break d;
                }
              } while (0);
              c[1034] = 4 | c[1034], r3 = 143;
            }
          } while (0);
          if (143 == (0 | r3) && k >>> 0 < 2147483647 && !(-1 == (0 | (s2 = 0 | Jc(k))) | 1 ^ (t3 = (m2 + 40 | 0) >>> 0 < (u3 = (q3 = 0 | Jc(0)) - s2 | 0) >>> 0) | s2 >>> 0 < q3 >>> 0 & -1 != (0 | s2) & -1 != (0 | q3) ^ 1) && (h2 = s2, g2 = t3 ? u3 : b3, r3 = 145), 145 == (0 | r3)) {
            b3 = (0 | c[1031]) + g2 | 0, (c[1031] = b3) >>> 0 > (0 | c[1032]) >>> 0 && (c[1032] = b3), j = 0 | c[929];
            f: do {
              if (j) {
                for (f2 = 4140; ; ) {
                  if ((0 | h2) == ((b3 = 0 | c[f2 >> 2]) + (a2 = 0 | c[(e3 = f2 + 4 | 0) >> 2]) | 0)) {
                    r3 = 154;
                    break;
                  }
                  if (!(d2 = 0 | c[f2 + 8 >> 2])) break;
                  f2 = d2;
                }
                if (154 == (0 | r3) && 0 == (8 & c[f2 + 12 >> 2] | 0) && j >>> 0 < h2 >>> 0 & b3 >>> 0 <= j >>> 0) {
                  c[e3 >> 2] = a2 + g2, u3 = j + (t3 = 0 == (7 & (t3 = j + 8 | 0) | 0) ? 0 : 0 - t3 & 7) | 0, t3 = (v3 = (0 | c[926]) + g2 | 0) - t3 | 0, c[929] = u3, c[926] = t3, c[u3 + 4 >> 2] = 1 | t3, c[j + v3 + 4 >> 2] = 40, c[930] = c[1045];
                  break;
                }
                for (h2 >>> 0 < (0 | c[927]) >>> 0 && (c[927] = h2), d2 = h2 + g2 | 0, a2 = 4140; ; ) {
                  if ((0 | c[a2 >> 2]) == (0 | d2)) {
                    r3 = 162;
                    break;
                  }
                  if (!(b3 = 0 | c[a2 + 8 >> 2])) break;
                  a2 = b3;
                }
                if (162 == (0 | r3) && 0 == (8 & c[a2 + 12 >> 2] | 0)) {
                  c[a2 >> 2] = h2, c[(l = a2 + 4 | 0) >> 2] = (0 | c[l >> 2]) + g2, k = (l = h2 + (0 == (7 & (l = h2 + 8 | 0) | 0) ? 0 : 0 - l & 7) | 0) + m2 | 0, i = (b3 = d2 + (0 == (7 & (b3 = d2 + 8 | 0) | 0) ? 0 : 0 - b3 & 7) | 0) - l - m2 | 0, c[l + 4 >> 2] = 3 | m2;
                  g: do {
                    if ((0 | j) == (0 | b3)) v3 = (0 | c[926]) + i | 0, c[926] = v3, c[929] = k, c[k + 4 >> 2] = 1 | v3;
                    else {
                      if ((0 | c[928]) == (0 | b3)) {
                        v3 = (0 | c[925]) + i | 0, c[925] = v3, c[928] = k, c[k + 4 >> 2] = 1 | v3, c[k + v3 >> 2] = v3;
                        break;
                      }
                      if (1 == (3 & (a2 = 0 | c[b3 + 4 >> 2]) | 0)) {
                        h2 = -8 & a2, e3 = a2 >>> 3;
                        h: do {
                          if (a2 >>> 0 < 256) {
                            if (a2 = 0 | c[b3 + 8 >> 2], (0 | (d2 = 0 | c[b3 + 12 >> 2])) == (0 | a2)) {
                              c[923] = c[923] & ~(1 << e3);
                              break;
                            }
                            c[a2 + 12 >> 2] = d2, c[d2 + 8 >> 2] = a2;
                            break;
                          }
                          g2 = 0 | c[b3 + 24 >> 2], a2 = 0 | c[b3 + 12 >> 2];
                          do {
                            if ((0 | a2) == (0 | b3)) {
                              if (!(a2 = 0 | c[(d2 = (e3 = b3 + 16 | 0) + 4 | 0) >> 2])) {
                                if (!(a2 = 0 | c[e3 >> 2])) {
                                  a2 = 0;
                                  break;
                                }
                                d2 = e3;
                              }
                              for (; ; )
                                if (e3 = 0 | c[(f2 = a2 + 20 | 0) >> 2]) a2 = e3, d2 = f2;
                                else {
                                  if (!(e3 = 0 | c[(f2 = a2 + 16 | 0) >> 2])) break;
                                  a2 = e3, d2 = f2;
                                }
                              c[d2 >> 2] = 0;
                            } else v3 = 0 | c[b3 + 8 >> 2], c[v3 + 12 >> 2] = a2, c[a2 + 8 >> 2] = v3;
                          } while (0);
                          if (!g2) break;
                          e3 = 3996 + ((d2 = 0 | c[b3 + 28 >> 2]) << 2) | 0;
                          do {
                            if ((0 | c[e3 >> 2]) == (0 | b3)) {
                              if (0 | (c[e3 >> 2] = a2)) break;
                              c[924] = c[924] & ~(1 << d2);
                              break h;
                            }
                            if (!(c[((0 | c[(v3 = g2 + 16 | 0) >> 2]) == (0 | b3) ? v3 : g2 + 20 | 0) >> 2] = a2)) break h;
                          } while (0);
                        } while ((c[a2 + 24 >> 2] = g2, 0 | (d2 = 0 | c[(e3 = b3 + 16 | 0) >> 2]) && (c[a2 + 16 >> 2] = d2, c[d2 + 24 >> 2] = a2), d2 = 0 | c[e3 + 4 >> 2]) && (c[a2 + 20 >> 2] = d2, c[d2 + 24 >> 2] = a2, 0));
                        b3 = b3 + h2 | 0, f2 = h2 + i | 0;
                      } else f2 = i;
                      if (c[(b3 = b3 + 4 | 0) >> 2] = -2 & c[b3 >> 2], c[k + 4 >> 2] = 1 | f2, b3 = (c[k + f2 >> 2] = f2) >>> 3, f2 >>> 0 < 256) {
                        d2 = 3732 + (b3 << 1 << 2) | 0, a2 = (a2 = 0 | c[923]) & (b3 = 1 << b3) ? 0 | c[(b3 = a2 = d2 + 8 | 0) >> 2] : (c[923] = a2 | b3, b3 = d2 + 8 | 0, d2), c[b3 >> 2] = k, c[a2 + 12 >> 2] = k, c[k + 8 >> 2] = a2, c[k + 12 >> 2] = d2;
                        break;
                      }
                      b3 = f2 >>> 8;
                      do {
                        if (b3) {
                          if (16777215 < f2 >>> 0) {
                            e3 = 31;
                            break;
                          }
                          e3 = 1 & ((v3 = (e3 = 14 - ((t3 = (t3 = (e3 = b3 << (u3 = (u3 = b3 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4) | u3 | (v3 = (v3 = (e3 <<= t3) + 245760 | 0) >>> 16 & 2)) + ((e3 <<= v3) >>> 15) | 0) + 7 | 0) ? f2 >>> v3 : f2) | e3 << 1;
                        } else e3 = 0;
                      } while (0);
                      if (a2 = 3996 + (e3 << 2) | 0, c[k + 28 >> 2] = e3, c[(b3 = k + 16 | 0) + 4 >> 2] = 0, !((b3 = (c[b3 >> 2] = 0) | c[924]) & (d2 = 1 << e3))) {
                        c[924] = b3 | d2, c[a2 >> 2] = k, c[k + 24 >> 2] = a2, c[k + 12 >> 2] = k, c[k + 8 >> 2] = k;
                        break;
                      }
                      b3 = 0 | c[a2 >> 2];
                      i: do {
                        if ((-8 & c[b3 + 4 >> 2] | 0) != (0 | f2)) {
                          for (e3 = f2 << (31 == (0 | e3) ? 0 : 25 - (e3 >>> 1) | 0); ; ) {
                            if (!(a2 = 0 | c[(d2 = b3 + 16 + (e3 >>> 31 << 2) | 0) >> 2])) break;
                            if ((-8 & c[a2 + 4 >> 2] | 0) == (0 | f2)) {
                              b3 = a2;
                              break i;
                            }
                            e3 <<= 1, b3 = a2;
                          }
                          c[d2 >> 2] = k, c[k + 24 >> 2] = b3, c[k + 12 >> 2] = k, c[k + 8 >> 2] = k;
                          break g;
                        }
                      } while (0);
                      v3 = 0 | c[(u3 = b3 + 8 | 0) >> 2], c[v3 + 12 >> 2] = k, c[u3 >> 2] = k, c[k + 8 >> 2] = v3, c[k + 12 >> 2] = b3, c[k + 24 >> 2] = 0;
                    }
                  } while (0);
                  return S2 = w3, 0 | (v3 = l + 8 | 0);
                }
                for (a2 = 4140; ; ) {
                  if ((b3 = 0 | c[a2 >> 2]) >>> 0 <= j >>> 0 && j >>> 0 < (v3 = b3 + (0 | c[a2 + 4 >> 2]) | 0) >>> 0) break;
                  a2 = 0 | c[a2 + 8 >> 2];
                }
                for (b3 = (a2 = (a2 = (f2 = v3 + -47 | 0) + (0 == (7 & (a2 = f2 + 8 | 0) | 0) ? 0 : 0 - a2 & 7) | 0) >>> 0 < (f2 = j + 16 | 0) >>> 0 ? j : a2) + 8 | 0, u3 = h2 + (t3 = 0 == (7 & (t3 = h2 + 8 | 0) | 0) ? 0 : 0 - t3 & 7) | 0, t3 = (d2 = g2 + -40 | 0) - t3 | 0, c[929] = u3, c[926] = t3, c[u3 + 4 >> 2] = 1 | t3, c[h2 + d2 + 4 >> 2] = 40, c[930] = c[1045], c[(d2 = a2 + 4 | 0) >> 2] = 27, c[b3 >> 2] = c[1035], c[b3 + 4 >> 2] = c[1036], c[b3 + 8 >> 2] = c[1037], c[b3 + 12 >> 2] = c[1038], c[1035] = h2, c[1036] = g2, c[1038] = 0, c[1037] = b3, b3 = a2 + 24 | 0; c[(b3 = (u3 = b3) + 4 | 0) >> 2] = 7, (u3 + 8 | 0) >>> 0 < v3 >>> 0; ) ;
                if ((0 | a2) != (0 | j)) {
                  if (g2 = a2 - j | 0, c[d2 >> 2] = -2 & c[d2 >> 2], c[j + 4 >> 2] = 1 | g2, b3 = (c[a2 >> 2] = g2) >>> 3, g2 >>> 0 < 256) {
                    d2 = 3732 + (b3 << 1 << 2) | 0, a2 = (a2 = 0 | c[923]) & (b3 = 1 << b3) ? 0 | c[(b3 = a2 = d2 + 8 | 0) >> 2] : (c[923] = a2 | b3, b3 = d2 + 8 | 0, d2), c[b3 >> 2] = j, c[a2 + 12 >> 2] = j, c[j + 8 >> 2] = a2, c[j + 12 >> 2] = d2;
                    break;
                  }
                  if (d2 = 3996 + ((e3 = (b3 = g2 >>> 8) ? 16777215 < g2 >>> 0 ? 31 : 1 & ((v3 = (e3 = 14 - ((t3 = (t3 = (e3 = b3 << (u3 = (u3 = b3 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4) | u3 | (v3 = (v3 = (e3 <<= t3) + 245760 | 0) >>> 16 & 2)) + ((e3 <<= v3) >>> 15) | 0) + 7 | 0) ? g2 >>> v3 : g2) | e3 << 1 : 0) << 2) | 0, c[j + 28 >> 2] = e3, c[j + 20 >> 2] = 0, !((b3 = (c[f2 >> 2] = 0) | c[924]) & (a2 = 1 << e3))) {
                    c[924] = b3 | a2, c[d2 >> 2] = j, c[j + 24 >> 2] = d2, c[j + 12 >> 2] = j, c[j + 8 >> 2] = j;
                    break;
                  }
                  b3 = 0 | c[d2 >> 2];
                  j: do {
                    if ((-8 & c[b3 + 4 >> 2] | 0) != (0 | g2)) {
                      for (e3 = g2 << (31 == (0 | e3) ? 0 : 25 - (e3 >>> 1) | 0); ; ) {
                        if (!(a2 = 0 | c[(d2 = b3 + 16 + (e3 >>> 31 << 2) | 0) >> 2])) break;
                        if ((-8 & c[a2 + 4 >> 2] | 0) == (0 | g2)) {
                          b3 = a2;
                          break j;
                        }
                        e3 <<= 1, b3 = a2;
                      }
                      c[d2 >> 2] = j, c[j + 24 >> 2] = b3, c[j + 12 >> 2] = j, c[j + 8 >> 2] = j;
                      break f;
                    }
                  } while (0);
                  v3 = 0 | c[(u3 = b3 + 8 | 0) >> 2], c[v3 + 12 >> 2] = j, c[u3 >> 2] = j, c[j + 8 >> 2] = v3, c[j + 12 >> 2] = b3, c[j + 24 >> 2] = 0;
                }
              } else 0 == (0 | (v3 = 0 | c[927])) | h2 >>> 0 < v3 >>> 0 && (c[927] = h2), c[1035] = h2, c[1036] = g2, c[1038] = 0, c[932] = c[1041], c[931] = -1, c[936] = 3732, c[935] = 3732, c[938] = 3740, c[937] = 3740, c[940] = 3748, c[939] = 3748, c[942] = 3756, c[941] = 3756, c[944] = 3764, c[943] = 3764, c[946] = 3772, c[945] = 3772, c[948] = 3780, c[947] = 3780, c[950] = 3788, c[949] = 3788, c[952] = 3796, c[951] = 3796, c[954] = 3804, c[953] = 3804, c[956] = 3812, c[955] = 3812, c[958] = 3820, c[957] = 3820, c[960] = 3828, c[959] = 3828, c[962] = 3836, c[961] = 3836, c[964] = 3844, c[963] = 3844, c[966] = 3852, c[965] = 3852, c[968] = 3860, c[967] = 3860, c[970] = 3868, c[969] = 3868, c[972] = 3876, c[971] = 3876, c[974] = 3884, c[973] = 3884, c[976] = 3892, c[975] = 3892, c[978] = 3900, c[977] = 3900, c[980] = 3908, c[979] = 3908, c[982] = 3916, c[981] = 3916, c[984] = 3924, c[983] = 3924, c[986] = 3932, c[985] = 3932, c[988] = 3940, c[987] = 3940, c[990] = 3948, c[989] = 3948, c[992] = 3956, c[991] = 3956, c[994] = 3964, c[993] = 3964, c[996] = 3972, c[995] = 3972, c[998] = 3980, c[997] = 3980, u3 = h2 + (t3 = 0 == (7 & (t3 = h2 + 8 | 0) | 0) ? 0 : 0 - t3 & 7) | 0, t3 = (v3 = g2 + -40 | 0) - t3 | 0, c[929] = u3, c[926] = t3, c[u3 + 4 >> 2] = 1 | t3, c[h2 + v3 + 4 >> 2] = 40, c[930] = c[1045];
            } while (0);
            if (m2 >>> 0 < (b3 = 0 | c[926]) >>> 0) return c[926] = t3 = b3 - m2 | 0, v3 = 0 | c[929], c[929] = u3 = v3 + m2 | 0, c[u3 + 4 >> 2] = 1 | t3, c[v3 + 4 >> 2] = 3 | m2, S2 = w3, 0 | (v3 = v3 + 8 | 0);
          }
          return c[922] = 48, S2 = w3, (v3 = 0) | v3;
        }
        function Fc(a2) {
          var b3 = 0, d2 = 0, e3 = 0, f2 = 0, g2 = 0, h2 = 0, i = 0, j = 0, k = 0;
          if (a2 |= 0) {
            e3 = 0 | c[927], k = (d2 = a2 + -8 | 0) + (b3 = -8 & (a2 = 0 | c[a2 + -4 >> 2])) | 0;
            do {
              if (1 & a2) j = i = d2;
              else {
                if (f2 = 0 | c[d2 >> 2], !(3 & a2)) return;
                if (h2 = f2 + b3 | 0, (g2 = d2 + (0 - f2) | 0) >>> 0 < e3 >>> 0) return;
                if ((0 | c[928]) == (0 | g2)) {
                  if (3 == (3 & (a2 = 0 | c[(b3 = k + 4 | 0) >> 2]) | 0)) return c[925] = h2, c[b3 >> 2] = -2 & a2, c[g2 + 4 >> 2] = 1 | h2, void (c[g2 + h2 >> 2] = h2);
                  j = i = g2, b3 = h2;
                  break;
                }
                if (d2 = f2 >>> 3, f2 >>> 0 < 256) {
                  if (a2 = 0 | c[g2 + 8 >> 2], (0 | (b3 = 0 | c[g2 + 12 >> 2])) == (0 | a2)) {
                    c[923] = c[923] & ~(1 << d2), j = i = g2, b3 = h2;
                    break;
                  }
                  c[a2 + 12 >> 2] = b3, c[b3 + 8 >> 2] = a2, j = i = g2, b3 = h2;
                  break;
                }
                f2 = 0 | c[g2 + 24 >> 2], a2 = 0 | c[g2 + 12 >> 2];
                do {
                  if ((0 | a2) == (0 | g2)) {
                    if (!(a2 = 0 | c[(b3 = (d2 = g2 + 16 | 0) + 4 | 0) >> 2])) {
                      if (!(a2 = 0 | c[d2 >> 2])) {
                        d2 = 0;
                        break;
                      }
                      b3 = d2;
                    }
                    for (; ; )
                      if (d2 = 0 | c[(e3 = a2 + 20 | 0) >> 2]) a2 = d2, b3 = e3;
                      else {
                        if (!(d2 = 0 | c[(e3 = a2 + 16 | 0) >> 2])) break;
                        a2 = d2, b3 = e3;
                      }
                    c[b3 >> 2] = 0, d2 = a2;
                  } else d2 = 0 | c[g2 + 8 >> 2], c[d2 + 12 >> 2] = a2, c[a2 + 8 >> 2] = d2, d2 = a2;
                } while (0);
                if (f2) {
                  if (a2 = 0 | c[g2 + 28 >> 2], (0 | c[(b3 = 3996 + (a2 << 2) | 0) >> 2]) == (0 | g2)) {
                    if (!(c[b3 >> 2] = d2)) {
                      c[924] = c[924] & ~(1 << a2), j = i = g2, b3 = h2;
                      break;
                    }
                  } else if (!(c[((0 | c[(j = f2 + 16 | 0) >> 2]) == (0 | g2) ? j : f2 + 20 | 0) >> 2] = d2)) {
                    j = i = g2, b3 = h2;
                    break;
                  }
                  c[d2 + 24 >> 2] = f2, 0 | (a2 = 0 | c[(b3 = g2 + 16 | 0) >> 2]) && (c[d2 + 16 >> 2] = a2, c[a2 + 24 >> 2] = d2), b3 = (j = i = ((a2 = 0 | c[b3 + 4 >> 2]) && (c[d2 + 20 >> 2] = a2, c[a2 + 24 >> 2] = d2), g2), h2);
                } else j = i = g2, b3 = h2;
              }
            } while (0);
            if (!(k >>> 0 <= i >>> 0) && 1 & (d2 = 0 | c[(a2 = k + 4 | 0) >> 2])) {
              if (2 & d2) c[a2 >> 2] = -2 & d2, c[j + 4 >> 2] = 1 | b3, f2 = c[i + b3 >> 2] = b3;
              else {
                if ((0 | c[929]) == (0 | k)) return k = (0 | c[926]) + b3 | 0, c[926] = k, c[929] = j, c[j + 4 >> 2] = 1 | k, void ((0 | j) == (0 | c[928]) && (c[928] = 0, c[925] = 0));
                if ((0 | c[928]) == (0 | k)) return k = (0 | c[925]) + b3 | 0, c[925] = k, c[928] = i, c[j + 4 >> 2] = 1 | k, void (c[i + k >> 2] = k);
                f2 = (-8 & d2) + b3 | 0, e3 = d2 >>> 3;
                do {
                  if (d2 >>> 0 < 256) {
                    if (b3 = 0 | c[k + 8 >> 2], (0 | (a2 = 0 | c[k + 12 >> 2])) == (0 | b3)) {
                      c[923] = c[923] & ~(1 << e3);
                      break;
                    }
                    c[b3 + 12 >> 2] = a2, c[a2 + 8 >> 2] = b3;
                    break;
                  }
                  g2 = 0 | c[k + 24 >> 2], a2 = 0 | c[k + 12 >> 2];
                  do {
                    if ((0 | a2) == (0 | k)) {
                      if (!(a2 = 0 | c[(b3 = (d2 = k + 16 | 0) + 4 | 0) >> 2])) {
                        if (!(a2 = 0 | c[d2 >> 2])) {
                          d2 = 0;
                          break;
                        }
                        b3 = d2;
                      }
                      for (; ; )
                        if (d2 = 0 | c[(e3 = a2 + 20 | 0) >> 2]) a2 = d2, b3 = e3;
                        else {
                          if (!(d2 = 0 | c[(e3 = a2 + 16 | 0) >> 2])) break;
                          a2 = d2, b3 = e3;
                        }
                      c[b3 >> 2] = 0, d2 = a2;
                    } else d2 = 0 | c[k + 8 >> 2], c[d2 + 12 >> 2] = a2, c[a2 + 8 >> 2] = d2, d2 = a2;
                  } while (0);
                  if (0 | g2) {
                    if (a2 = 0 | c[k + 28 >> 2], (0 | c[(b3 = 3996 + (a2 << 2) | 0) >> 2]) == (0 | k)) {
                      if (!(c[b3 >> 2] = d2)) {
                        c[924] = c[924] & ~(1 << a2);
                        break;
                      }
                    } else if (!(c[((0 | c[(h2 = g2 + 16 | 0) >> 2]) == (0 | k) ? h2 : g2 + 20 | 0) >> 2] = d2)) break;
                    c[d2 + 24 >> 2] = g2, 0 | (a2 = 0 | c[(b3 = k + 16 | 0) >> 2]) && (c[d2 + 16 >> 2] = a2, c[a2 + 24 >> 2] = d2), 0 | (a2 = 0 | c[b3 + 4 >> 2]) && (c[d2 + 20 >> 2] = a2, c[a2 + 24 >> 2] = d2);
                  }
                } while (0);
                if (c[j + 4 >> 2] = 1 | f2, c[i + f2 >> 2] = f2, (0 | j) == (0 | c[928])) return void (c[925] = f2);
              }
              if (a2 = f2 >>> 3, f2 >>> 0 < 256) return d2 = 3732 + (a2 << 1 << 2) | 0, b3 = (b3 = 0 | c[923]) & (a2 = 1 << a2) ? 0 | c[(a2 = b3 = d2 + 8 | 0) >> 2] : (c[923] = b3 | a2, a2 = d2 + 8 | 0, d2), c[a2 >> 2] = j, c[b3 + 12 >> 2] = j, c[j + 8 >> 2] = b3, void (c[j + 12 >> 2] = d2);
              b3 = 3996 + ((e3 = (a2 = f2 >>> 8) ? 16777215 < f2 >>> 0 ? 31 : 1 & ((k = (e3 = 14 - ((h2 = (h2 = (e3 = a2 << (i = (i = a2 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4) | i | (k = (k = (e3 <<= h2) + 245760 | 0) >>> 16 & 2)) + ((e3 <<= k) >>> 15) | 0) + 7 | 0) ? f2 >>> k : f2) | e3 << 1 : 0) << 2) | 0, c[j + 28 >> 2] = e3, c[j + 20 >> 2] = 0, a2 = (c[j + 16 >> 2] = 0) | c[924], d2 = 1 << e3;
              a: do {
                if (a2 & d2) {
                  a2 = 0 | c[b3 >> 2];
                  b: do {
                    if ((-8 & c[a2 + 4 >> 2] | 0) != (0 | f2)) {
                      for (e3 = f2 << (31 == (0 | e3) ? 0 : 25 - (e3 >>> 1) | 0); ; ) {
                        if (!(b3 = 0 | c[(d2 = a2 + 16 + (e3 >>> 31 << 2) | 0) >> 2])) break;
                        if ((-8 & c[b3 + 4 >> 2] | 0) == (0 | f2)) {
                          a2 = b3;
                          break b;
                        }
                        e3 <<= 1, a2 = b3;
                      }
                      c[d2 >> 2] = j, c[j + 24 >> 2] = a2, c[j + 12 >> 2] = j, c[j + 8 >> 2] = j;
                      break a;
                    }
                  } while (0);
                  k = 0 | c[(i = a2 + 8 | 0) >> 2], c[k + 12 >> 2] = j, c[i >> 2] = j, c[j + 8 >> 2] = k, c[j + 12 >> 2] = a2, c[j + 24 >> 2] = 0;
                } else c[924] = a2 | d2, c[b3 >> 2] = j, c[j + 24 >> 2] = b3, c[j + 12 >> 2] = j, c[j + 8 >> 2] = j;
              } while (0);
              if (k = (0 | c[931]) - 1 | 0, !(0 | (c[931] = k))) {
                for (a2 = 4148; ; ) {
                  if (!(a2 = 0 | c[a2 >> 2])) break;
                  a2 = a2 + 8 | 0;
                }
                c[931] = -1;
              }
            }
          }
        }
        function Gc(a2, b3) {
          var d2 = 0, e3 = 0, f2 = 0, g2 = 0, h2 = 0, i = 0, j = 0, j = (a2 |= 0) + (b3 |= 0) | 0, d2 = 0 | c[a2 + 4 >> 2];
          do {
            if (1 & d2) i = a2, a2 = b3;
            else {
              if (e3 = 0 | c[a2 >> 2], !(3 & d2)) return;
              if (h2 = e3 + b3 | 0, (0 | c[928]) == (0 | (g2 = a2 + (0 - e3) | 0))) {
                if (3 == (3 & (d2 = 0 | c[(a2 = j + 4 | 0) >> 2]) | 0)) return c[925] = h2, c[a2 >> 2] = -2 & d2, c[g2 + 4 >> 2] = 1 | h2, void (c[j >> 2] = h2);
                i = g2, a2 = h2;
                break;
              }
              if (b3 = e3 >>> 3, e3 >>> 0 < 256) {
                if (d2 = 0 | c[g2 + 8 >> 2], (0 | (a2 = 0 | c[g2 + 12 >> 2])) == (0 | d2)) {
                  c[923] = c[923] & ~(1 << b3), i = g2, a2 = h2;
                  break;
                }
                c[d2 + 12 >> 2] = a2, c[a2 + 8 >> 2] = d2, i = g2, a2 = h2;
                break;
              }
              f2 = 0 | c[g2 + 24 >> 2], d2 = 0 | c[g2 + 12 >> 2];
              do {
                if ((0 | d2) == (0 | g2)) {
                  if (!(d2 = 0 | c[(a2 = (b3 = g2 + 16 | 0) + 4 | 0) >> 2])) {
                    if (!(d2 = 0 | c[b3 >> 2])) {
                      b3 = 0;
                      break;
                    }
                    a2 = b3;
                  }
                  for (; ; )
                    if (b3 = 0 | c[(e3 = d2 + 20 | 0) >> 2]) d2 = b3, a2 = e3;
                    else {
                      if (!(b3 = 0 | c[(e3 = d2 + 16 | 0) >> 2])) break;
                      d2 = b3, a2 = e3;
                    }
                  c[a2 >> 2] = 0, b3 = d2;
                } else b3 = 0 | c[g2 + 8 >> 2], c[b3 + 12 >> 2] = d2, c[d2 + 8 >> 2] = b3, b3 = d2;
              } while (0);
              if (f2) {
                if (d2 = 0 | c[g2 + 28 >> 2], (0 | c[(a2 = 3996 + (d2 << 2) | 0) >> 2]) == (0 | g2)) {
                  if (!(c[a2 >> 2] = b3)) {
                    c[924] = c[924] & ~(1 << d2), i = g2, a2 = h2;
                    break;
                  }
                } else if (!(c[((0 | c[(i = f2 + 16 | 0) >> 2]) == (0 | g2) ? i : f2 + 20 | 0) >> 2] = b3)) {
                  i = g2, a2 = h2;
                  break;
                }
                c[b3 + 24 >> 2] = f2, 0 | (d2 = 0 | c[(a2 = g2 + 16 | 0) >> 2]) && (c[b3 + 16 >> 2] = d2, c[d2 + 24 >> 2] = b3), a2 = (i = ((d2 = 0 | c[a2 + 4 >> 2]) && (c[b3 + 20 >> 2] = d2, c[d2 + 24 >> 2] = b3), g2), h2);
              } else i = g2, a2 = h2;
            }
          } while (0);
          if (2 & (b3 = 0 | c[(d2 = j + 4 | 0) >> 2])) c[d2 >> 2] = -2 & b3, c[i + 4 >> 2] = 1 | a2, c[i + a2 >> 2] = a2;
          else {
            if ((0 | c[929]) == (0 | j)) return j = (0 | c[926]) + a2 | 0, c[926] = j, c[929] = i, c[i + 4 >> 2] = 1 | j, void ((0 | i) == (0 | c[928]) && (c[928] = 0, c[925] = 0));
            if ((0 | c[928]) == (0 | j)) return j = (0 | c[925]) + a2 | 0, c[925] = j, c[928] = i, c[i + 4 >> 2] = 1 | j, void (c[i + j >> 2] = j);
            g2 = (-8 & b3) + a2 | 0, e3 = b3 >>> 3;
            do {
              if (b3 >>> 0 < 256) {
                if (a2 = 0 | c[j + 8 >> 2], (0 | (d2 = 0 | c[j + 12 >> 2])) == (0 | a2)) {
                  c[923] = c[923] & ~(1 << e3);
                  break;
                }
                c[a2 + 12 >> 2] = d2, c[d2 + 8 >> 2] = a2;
                break;
              }
              f2 = 0 | c[j + 24 >> 2], d2 = 0 | c[j + 12 >> 2];
              do {
                if ((0 | d2) == (0 | j)) {
                  if (!(d2 = 0 | c[(a2 = (b3 = j + 16 | 0) + 4 | 0) >> 2])) {
                    if (!(d2 = 0 | c[b3 >> 2])) {
                      b3 = 0;
                      break;
                    }
                    a2 = b3;
                  }
                  for (; ; )
                    if (b3 = 0 | c[(e3 = d2 + 20 | 0) >> 2]) d2 = b3, a2 = e3;
                    else {
                      if (!(b3 = 0 | c[(e3 = d2 + 16 | 0) >> 2])) break;
                      d2 = b3, a2 = e3;
                    }
                  c[a2 >> 2] = 0, b3 = d2;
                } else b3 = 0 | c[j + 8 >> 2], c[b3 + 12 >> 2] = d2, c[d2 + 8 >> 2] = b3, b3 = d2;
              } while (0);
              if (0 | f2) {
                if (d2 = 0 | c[j + 28 >> 2], (0 | c[(a2 = 3996 + (d2 << 2) | 0) >> 2]) == (0 | j)) {
                  if (!(c[a2 >> 2] = b3)) {
                    c[924] = c[924] & ~(1 << d2);
                    break;
                  }
                } else if (!(c[((0 | c[(h2 = f2 + 16 | 0) >> 2]) == (0 | j) ? h2 : f2 + 20 | 0) >> 2] = b3)) break;
                c[b3 + 24 >> 2] = f2, 0 | (d2 = 0 | c[(a2 = j + 16 | 0) >> 2]) && (c[b3 + 16 >> 2] = d2, c[d2 + 24 >> 2] = b3), 0 | (d2 = 0 | c[a2 + 4 >> 2]) && (c[b3 + 20 >> 2] = d2, c[d2 + 24 >> 2] = b3);
              }
            } while (0);
            if (c[i + 4 >> 2] = 1 | g2, c[i + g2 >> 2] = g2, (0 | i) == (0 | c[928])) return void (c[925] = g2);
            a2 = g2;
          }
          if (d2 = a2 >>> 3, a2 >>> 0 < 256) return b3 = 3732 + (d2 << 1 << 2) | 0, a2 = (a2 = 0 | c[923]) & (d2 = 1 << d2) ? 0 | c[(d2 = a2 = b3 + 8 | 0) >> 2] : (c[923] = a2 | d2, d2 = b3 + 8 | 0, b3), c[d2 >> 2] = i, c[a2 + 12 >> 2] = i, c[i + 8 >> 2] = a2, void (c[i + 12 >> 2] = b3);
          if (b3 = 3996 + ((f2 = (d2 = a2 >>> 8) ? 16777215 < a2 >>> 0 ? 31 : 1 & ((j = (f2 = 14 - ((g2 = (g2 = (f2 = d2 << (h2 = (h2 = d2 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4) | h2 | (j = (j = (f2 <<= g2) + 245760 | 0) >>> 16 & 2)) + ((f2 <<= j) >>> 15) | 0) + 7 | 0) ? a2 >>> j : a2) | f2 << 1 : 0) << 2) | 0, c[i + 28 >> 2] = f2, c[i + 20 >> 2] = 0, !((d2 = (c[i + 16 >> 2] = 0) | c[924]) & (e3 = 1 << f2))) return c[924] = d2 | e3, c[b3 >> 2] = i, c[i + 24 >> 2] = b3, c[i + 12 >> 2] = i, void (c[i + 8 >> 2] = i);
          d2 = 0 | c[b3 >> 2];
          a: do {
            if ((-8 & c[d2 + 4 >> 2] | 0) != (0 | a2)) {
              for (f2 = a2 << (31 == (0 | f2) ? 0 : 25 - (f2 >>> 1) | 0); ; ) {
                if (!(b3 = 0 | c[(e3 = d2 + 16 + (f2 >>> 31 << 2) | 0) >> 2])) break;
                if ((-8 & c[b3 + 4 >> 2] | 0) == (0 | a2)) {
                  d2 = b3;
                  break a;
                }
                f2 <<= 1, d2 = b3;
              }
              return c[e3 >> 2] = i, c[i + 24 >> 2] = d2, c[i + 12 >> 2] = i, void (c[i + 8 >> 2] = i);
            }
          } while (0);
          j = 0 | c[(h2 = d2 + 8 | 0) >> 2], c[j + 12 >> 2] = i, c[h2 >> 2] = i, c[i + 8 >> 2] = j, c[i + 12 >> 2] = d2, c[i + 24 >> 2] = 0;
        }
        function Ic(a2, b3, d2) {
          a2 |= 0;
          var e3;
          return 0 != (3 & (b3 |= 0) | 0) | 0 == (0 | (e3 = b3 >>> 2)) || 1073741823 + e3 & e3 | 0 ? 0 | (a2 = 28) : !((-64 - b3 | 0) >>> 0 < (d2 |= 0) >>> 0) && (b3 = 0 | (function(a3, b4) {
            b4 |= 0;
            var g2, d3 = 0, e4 = 0, f2 = 0, h2 = 0, i = 0;
            if ((d3 = 16 < (a3 |= 0) >>> 0 ? a3 : 16) + -1 & d3)
              for (a3 = 16; ; ) {
                if (!(a3 >>> 0 < d3 >>> 0)) break;
                a3 <<= 1;
              }
            else a3 = d3;
            if ((-64 - a3 | 0) >>> 0 <= b4 >>> 0) return c[922] = 48, (h2 = 0) | h2;
            if (!(d3 = 0 | Ec(12 + (g2 = b4 >>> 0 < 11 ? 16 : b4 + 11 & -8) + a3 | 0))) return (h2 = 0) | h2;
            f2 = d3 + -8 | 0;
            do {
              if (a3 + -1 & d3) {
                if (e4 = 15 < ((e4 = (d3 + a3 + -1 & 0 - a3) - 8 | 0) - (b4 = f2) | 0) >>> 0 ? e4 : e4 + a3 | 0, d3 = (-8 & (i = 0 | c[(a3 = d3 + -4 | 0) >> 2])) - (b4 = e4 - b4 | 0) | 0, 3 & i) {
                  c[(i = e4 + 4 | 0) >> 2] = d3 | 1 & c[i >> 2] | 2, c[(d3 = e4 + d3 + 4 | 0) >> 2] = 1 | c[d3 >> 2], c[a3 >> 2] = b4 | 1 & c[a3 >> 2] | 2, c[i >> 2] = 1 | c[i >> 2], Gc(f2, b4), a3 = b4 = e4;
                  break;
                }
                c[e4 >> 2] = (0 | c[f2 >> 2]) + b4, c[e4 + 4 >> 2] = d3, a3 = b4 = e4;
                break;
              }
            } while (a3 = b4 = f2, 0);
            return 3 & (a3 = 0 | c[(d3 = a3 + 4 | 0) >> 2]) | 0 && (16 + g2 | 0) >>> 0 < (h2 = -8 & a3) >>> 0 && (i = h2 - g2 | 0, f2 = b4 + g2 | 0, c[d3 >> 2] = g2 | 1 & a3 | 2, c[f2 + 4 >> 2] = 3 | i, c[(h2 = b4 + h2 + 4 | 0) >> 2] = 1 | c[h2 >> 2], Gc(f2, i)), 0 | (i = b4 + 8 | 0);
          })(16 < b3 >>> 0 ? b3 : 16, d2)) ? (c[a2 >> 2] = b3, (a2 = 0) | a2) : 0 | (a2 = 48);
        }
        function Jc(a2) {
          var b3, d2 = 0;
          return (a2 = (b3 = 0 | c[(d2 = 4208) >> 2]) + (a2 |= 0) | 0) >>> 0 > (0 | H2()) >>> 0 && 0 == (0 | J2(0 | a2)) ? (c[922] = 48, 0 | (d2 = -1)) : (c[d2 >> 2] = a2, 0 | (d2 = b3));
        }
        function Lc(a2, b3, c2, d2) {
          b3 |= 0, d2 |= 0;
          var e3 = 0, f2 = 0;
          return c2 = 0 | (function(a3, b4) {
            var f3, e4, c3, d3;
            return a3 = ((c3 = 0 | v2(e4 = 65535 & (b4 |= 0), f3 = 65535 & (a3 |= 0))) >>> 16) + (0 | v2(e4, d3 = a3 >>> 16)) | 0, b4 = 0 | v2(e4 = b4 >>> 16, f3), 0 | (y((a3 >>> 16) + (0 | v2(e4, d3)) + (((65535 & a3) + b4 | 0) >>> 16) | 0), a3 + b4 << 16 | 65535 & c3 | 0);
          })(e3 = a2 |= 0, f2 = c2 |= 0), a2 = 0 | z2(), 0 | (y((0 | v2(b3, f2)) + (0 | v2(d2, e3)) + a2 | 0 & a2 | 0), 0 | c2);
        }
        function Mc(a2, b3, c2, d2) {
          return 0 | (y((b3 |= 0) + (d2 |= 0) + ((c2 = (a2 |= 0) + (c2 |= 0) >>> 0) >>> 0 < a2 >>> 0 | 0) >>> 0 | 0), 0 | c2);
        }
        function Nc(a2, b3, c2, d2) {
          return 0 | (y(0 | (d2 = (b3 |= 0) - (d2 |= 0) - ((a2 |= 0) >>> 0 < (c2 |= 0) >>> 0 | 0) >>> 0)), a2 - c2 >>> 0 | 0);
        }
        function Oc(a2) {
          return 0 | ((a2 |= 0) ? 31 - (0 | w2(a2 ^ a2 - 1)) | 0 : 32);
        }
        function Pc(a2, b3, d2, e3, f2) {
          f2 |= 0;
          var g2 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, l = a2 |= 0, h2 = d2 |= 0, i = n2 = e3 |= 0;
          if (!(k = j = b3 |= 0)) return g2 = 0 != (0 | f2), i ? (g2 && (c[f2 >> 2] = 0 | a2, c[f2 + 4 >> 2] = 0 & b3), (f2 = n2 = 0) | (y(0 | n2), f2)) : (g2 && (c[f2 >> 2] = (l >>> 0) % (h2 >>> 0), c[f2 + 4 >> 2] = 0), f2 = (l >>> (n2 = 0)) / (h2 >>> 0) >>> 0, 0 | (y(0 | n2), f2));
          g2 = 0 == (0 | i);
          do {
            if (h2) {
              if (!g2) {
                if ((g2 = (0 | w2(0 | i)) - (0 | w2(0 | k)) | 0) >>> 0 <= 31) {
                  a2 = l >>> ((h2 = m2 = g2 + 1 | 0) >>> 0) & (b3 = g2 - 31 >> 31) | k << (i = 31 - g2 | 0), b3 &= k >>> (m2 >>> 0), g2 = 0, i = l << i;
                  break;
                }
                return f2 ? (c[f2 >> 2] = 0 | a2, c[f2 + 4 >> 2] = j | 0 & b3, (f2 = n2 = 0) | (y(0 | n2), f2)) : (f2 = n2 = 0) | (y(0 | n2), f2);
              }
              if ((g2 = h2 - 1 | 0) & h2 | 0) {
                a2 = (m2 = 32 - (i = 33 + (0 | w2(0 | h2)) - (0 | w2(0 | k)) | 0) | 0) - 1 >> 31 & k >>> ((o = i - 32 | 0) >>> 0) | (k << m2 | l >>> ((h2 = i) >>> 0)) & (b3 = o >> 31), b3 &= k >>> (i >>> 0), g2 = l << (p = 64 - i | 0) & (j = m2 >> 31), i = (k << p | l >>> (o >>> 0)) & j | l << m2 & i - 33 >> 31;
                break;
              }
              return 0 | f2 && (c[f2 >> 2] = g2 & l, c[f2 + 4 >> 2] = 0), 1 == (0 | h2) ? (p = 0 | a2, 0 | (y(0 | (o = j | 0 & b3)), p)) : (o = k >>> ((p = 0 | Oc(0 | h2)) >>> 0) | 0, p = k << 32 - p | l >>> (p >>> 0) | 0, 0 | (y(0 | o), p));
            }
            if (g2) return 0 | f2 && (c[f2 >> 2] = (k >>> 0) % (h2 >>> 0), c[f2 + 4 >> 2] = 0), p = (k >>> (o = 0)) / (h2 >>> 0) >>> 0, 0 | (y(0 | o), p);
            if (!l) return 0 | f2 && (c[f2 >> 2] = 0, c[f2 + 4 >> 2] = (k >>> 0) % (i >>> 0)), p = (k >>> (o = 0)) / (i >>> 0) >>> 0, 0 | (y(0 | o), p);
            if (!((g2 = i - 1 | 0) & i)) return 0 | f2 && (c[f2 >> 2] = 0 | a2, c[f2 + 4 >> 2] = g2 & k | 0 & b3), p = k >>> (((o = 0) | Oc(0 | i)) >>> 0), 0 | (y(0 | o), p);
            if ((g2 = (0 | w2(0 | i)) - (0 | w2(0 | k)) | 0) >>> 0 <= 30) {
              a2 = k << (i = 31 - g2 | 0) | l >>> ((h2 = b3 = g2 + 1 | 0) >>> 0), b3 = k >>> (b3 >>> 0), g2 = 0, i = l << i;
              break;
            }
            return f2 && (c[f2 >> 2] = 0 | a2, c[f2 + 4 >> 2] = j | 0 & b3), (p = o = 0) | (y(0 | o), p);
          } while (0);
          if (h2) {
            for (k = 0 | Mc(0 | (m2 = 0 | d2), 0 | (l = n2 | 0 & e3), -1, -1), d2 = 0 | z2(), j = i, i = 0; j = g2 >>> 31 | (e3 = j) << 1, g2 = i | g2 << 1, Nc(0 | k, 0 | d2, 0 | (e3 = a2 << 1 | e3 >>> 31 | 0), 0 | (n2 = a2 >>> 31 | b3 << 1 | 0)), i = 1 & (o = (p = 0 | z2()) >> 31 | ((0 | p) < 0 ? -1 : 0) << 1), a2 = 0 | Nc(0 | e3, 0 | n2, o & m2 | 0, (((0 | p) < 0 ? -1 : 0) >> 31 | ((0 | p) < 0 ? -1 : 0) << 1) & l | 0), b3 = 0 | z2(), 0 != (0 | (h2 = h2 - 1 | 0)); ) ;
            k = j, j = 0;
          } else k = i, i = j = 0;
          return (h2 = 0) | f2 && (c[f2 >> 2] = a2, c[f2 + 4 >> 2] = b3), p = -2 & (g2 << 1 | 0) | i, 0 | (y(0 | (o = (0 | g2) >>> 31 | (k | h2) << 1 | 0 & (h2 << 1 | g2 >>> 31) | j)), p);
        }
        function Qc(a2, b3, c2, d2) {
          return 0 | Pc(a2 |= 0, b3 |= 0, c2 |= 0, d2 |= 0, 0);
        }
        function Rc(a2, b3, c2) {
          return a2 |= 0, b3 |= 0, (0 | (c2 |= 0)) < 32 ? (y(b3 >>> c2 | 0), a2 >>> c2 | (b3 & (1 << c2) - 1) << 32 - c2) : (y(0), b3 >>> c2 - 32 | 0);
        }
        function Sc(a2, b3, c2) {
          return a2 |= 0, b3 |= 0, (0 | (c2 |= 0)) < 32 ? (y(b3 << c2 | (a2 & (1 << c2) - 1 << 32 - c2) >>> 32 - c2 | 0), a2 << c2) : (y(a2 << c2 - 32 | 0), 0);
        }
        function Tc() {
          return 4208;
        }
        function Uc(b3, d2, e3) {
          b3 |= 0, d2 |= 0;
          var f2, g2, h2;
          if (8192 <= (0 | (e3 |= 0))) return I2(0 | b3, 0 | d2, 0 | e3), 0 | b3;
          if (h2 = 0 | b3, g2 = b3 + e3 | 0, (3 & b3) == (3 & d2)) {
            for (; 3 & b3; ) {
              if (!e3) return 0 | h2;
              a[b3 >> 0] = 0 | a[d2 >> 0], b3 = b3 + 1 | 0, d2 = d2 + 1 | 0, e3 = e3 - 1 | 0;
            }
            for (f2 = (e3 = -4 & g2 | 0) - 64 | 0; (0 | b3) <= (0 | f2); ) c[b3 >> 2] = c[d2 >> 2], c[b3 + 4 >> 2] = c[d2 + 4 >> 2], c[b3 + 8 >> 2] = c[d2 + 8 >> 2], c[b3 + 12 >> 2] = c[d2 + 12 >> 2], c[b3 + 16 >> 2] = c[d2 + 16 >> 2], c[b3 + 20 >> 2] = c[d2 + 20 >> 2], c[b3 + 24 >> 2] = c[d2 + 24 >> 2], c[b3 + 28 >> 2] = c[d2 + 28 >> 2], c[b3 + 32 >> 2] = c[d2 + 32 >> 2], c[b3 + 36 >> 2] = c[d2 + 36 >> 2], c[b3 + 40 >> 2] = c[d2 + 40 >> 2], c[b3 + 44 >> 2] = c[d2 + 44 >> 2], c[b3 + 48 >> 2] = c[d2 + 48 >> 2], c[b3 + 52 >> 2] = c[d2 + 52 >> 2], c[b3 + 56 >> 2] = c[d2 + 56 >> 2], c[b3 + 60 >> 2] = c[d2 + 60 >> 2], b3 = b3 + 64 | 0, d2 = d2 + 64 | 0;
            for (; (0 | b3) < (0 | e3); ) c[b3 >> 2] = c[d2 >> 2], b3 = b3 + 4 | 0, d2 = d2 + 4 | 0;
          } else
            for (e3 = g2 - 4 | 0; (0 | b3) < (0 | e3); ) a[b3 >> 0] = 0 | a[d2 >> 0], a[b3 + 1 >> 0] = 0 | a[d2 + 1 >> 0], a[b3 + 2 >> 0] = 0 | a[d2 + 2 >> 0], a[b3 + 3 >> 0] = 0 | a[d2 + 3 >> 0], b3 = b3 + 4 | 0, d2 = d2 + 4 | 0;
          for (; (0 | b3) < (0 | g2); ) a[b3 >> 0] = 0 | a[d2 >> 0], b3 = b3 + 1 | 0, d2 = d2 + 1 | 0;
          return 0 | h2;
        }
        function Vc(b3, d2, e3) {
          var f2, g2, i, h2 = (b3 |= 0) + (e3 |= 0) | 0;
          if (d2 = (d2 | 0) & 255, 67 <= (0 | e3)) {
            for (; 3 & b3; ) a[b3 >> 0] = d2, b3 = b3 + 1 | 0;
            for (i = d2 | d2 << 8 | d2 << 16 | d2 << 24, g2 = (f2 = -4 & h2 | 0) - 64 | 0; (0 | b3) <= (0 | g2); ) c[b3 >> 2] = i, c[b3 + 4 >> 2] = i, c[b3 + 8 >> 2] = i, c[b3 + 12 >> 2] = i, c[b3 + 16 >> 2] = i, c[b3 + 20 >> 2] = i, c[b3 + 24 >> 2] = i, c[b3 + 28 >> 2] = i, c[b3 + 32 >> 2] = i, c[b3 + 36 >> 2] = i, c[b3 + 40 >> 2] = i, c[b3 + 44 >> 2] = i, c[b3 + 48 >> 2] = i, c[b3 + 52 >> 2] = i, c[b3 + 56 >> 2] = i, c[b3 + 60 >> 2] = i, b3 = b3 + 64 | 0;
            for (; (0 | b3) < (0 | f2); ) c[b3 >> 2] = i, b3 = b3 + 4 | 0;
          }
          for (; (0 | b3) < (0 | h2); ) a[b3 >> 0] = d2, b3 = b3 + 1 | 0;
          return h2 - e3 | 0;
        }
        function gd(a2) {
          return x2(0), 0;
        }
        function id(a2, b3, c2, d2) {
          return x2(2), 0;
        }
        var W2 = [gd, function(a2) {
          return 0 | A2(0, 0 | (a2 |= 0));
        }, function(a2) {
          return 0;
        }, gd], X2 = [function(a2, b3, c2) {
          return x2(1), 0;
        }, function(a2, b3, c2) {
          return 0 | B2(0, 0 | (a2 |= 0), 0 | (b3 |= 0), 0 | (c2 |= 0));
        }, function(a2, b3, d2) {
          b3 |= 0, d2 |= 0;
          var e3, i, j, k, m2, n2, o, f2 = 0, g2 = 0, h2 = 0, p = 0, l = S2;
          for (S2 = S2 + 32 | 0, i = (g2 = l) + 16 | 0, f2 = 0 | c[(j = (a2 |= 0) + 28 | 0) >> 2], c[g2 >> 2] = f2, f2 = (0 | c[(k = a2 + 20 | 0) >> 2]) - f2 | 0, c[g2 + 4 >> 2] = f2, c[g2 + 8 >> 2] = b3, e3 = a2 + 60 | 0, f2 = f2 + (c[g2 + 12 >> (h2 = 2)] = d2) | 0; ; ) {
            if ((0 | f2) == (0 | (b3 = 0 | (function(a3) {
              return 0 | (a3 = (a3 |= 0) << 16 >> 16 ? (c[922] = 65535 & a3, -1) : 0);
            })(0 | G2(0 | c[e3 >> 2], 0 | g2, 0 | h2, 0 | i)) ? c[i >> 2] = -1 : 0 | c[i >> 2]))) {
              b3 = 6;
              break;
            }
            if ((0 | b3) < 0) {
              b3 = 8;
              break;
            }
            p = 0 | c[g2 + 4 >> 2], c[(n2 = (m2 = p >>> 0 < b3 >>> 0) ? g2 + 8 | 0 : g2) >> 2] = (0 | c[n2 >> 2]) + (p = b3 - (m2 ? p : 0) | 0), c[(o = n2 + 4 | 0) >> 2] = (0 | c[o >> 2]) - p, g2 = n2, h2 = h2 + (m2 << 31 >> 31) | 0, f2 = f2 - b3 | 0;
          }
          return 6 == (0 | b3) ? (p = 0 | c[a2 + 44 >> 2], c[a2 + 16 >> 2] = p + (0 | c[a2 + 48 >> 2]), c[j >> 2] = p, c[k >> 2] = p) : 8 == (0 | b3) && (c[a2 + 16 >> 2] = 0, c[j >> 2] = 0, c[k >> 2] = 0, c[a2 >> 2] = 32 | c[a2 >> 2], d2 = 2 == (0 | h2) ? 0 : d2 - (0 | c[g2 + 4 >> 2]) | 0), S2 = l, 0 | d2;
        }, function(a2, b3, d2) {
          var e3, f2;
          return Uc(0 | (f2 = 0 | c[(e3 = (a2 |= 0) + 20 | 0) >> 2]), 0 | (b3 |= 0), 0 | (a2 = (d2 |= 0) >>> 0 < (a2 = (0 | c[a2 + 16 >> 2]) - f2 | 0) >>> 0 ? d2 : a2)), c[e3 >> 2] = (0 | c[e3 >> 2]) + a2, 0 | d2;
        }], Y3 = [id, function(a2, b3, c2, d2) {
          return 0 | C2(0, 0 | (a2 |= 0), 0 | (b3 |= 0), 0 | (c2 |= 0), 0 | (d2 |= 0));
        }, function(a2, b3, c2, d2) {
          return y(0), 0;
        }, id], Z2 = [function(a2) {
          x2(3);
        }, function(a2) {
          D2(0, 0 | (a2 |= 0));
        }], _ = [function(a2, b3) {
          x2(4);
        }, function(a2, b3) {
          E2(0, 0 | (a2 |= 0), 0 | (b3 |= 0));
        }, function(a2, b3) {
          var j, e3 = 0, g2 = 0, h2 = 0, i = 0, k = 0, l = 0, m2 = 0, n2 = 0, e3 = 0 | c[(j = (a2 |= 0) + 308 | 0) >> 2], g2 = 0 | c[a2 + 316 >> 2], h2 = 0 | c[a2 + 320 >> 2];
          -1 == (0 | (i = 0 | c[(k = e3 + ((b3 |= 0) << 5) + 8 | 0) >> 2])) ? (c[g2 + (b3 << 2) >> 2] = c[(0 | c[a2 + 148 >> 2]) + (c[e3 + (b3 << 5) + 16 >> 2] << 2) >> 2], f[h2 + (b3 << 2) >> 2] = 1) : (m2 = 0 | c[(l = e3 + (b3 << 5) + 16 | 0) >> 2], n2 = 0 | c[(0 | c[a2 + 152 >> 2]) + (m2 << 2) >> 2], $[3 & c[e3 + (i << 5) + 24 >> 2]](a2, i, n2, n2, 0 | c[(0 | c[a2 + 60 >> 2]) + (24 * m2 | 0) + 16 >> 2]), k = 0 | c[k >> 2], f[g2 + (b3 << 2) >> 2] = +f[(0 | c[a2 + 148 >> 2]) + (c[l >> 2] << 2) >> 2] * +f[g2 + (k << 2) >> 2], c[h2 + (b3 << 2) >> 2] = c[h2 + (k << 2) >> 2]), (0 | d[4 + (0 | c[a2 >> 2]) >> 0]) < 4 || (e3 = 0 | c[j >> 2], g2 = 0 | c[a2 + 324 >> 2], j = 0 | c[a2 + 328 >> 2], h2 = b3 << 2, i = c[e3 + (b3 << 5) + 16 >> 2] << 2, -1 == (0 | (e3 = 0 | c[e3 + (b3 << 5) + 8 >> 2])) ? (e3 = 0 | c[a2 + 156 >> 2], c[g2 + (h2 << 2) >> 2] = c[e3 + (i << 2) >> 2], c[g2 + ((b3 = 1 | h2) << 2) >> 2] = c[e3 + ((k = 1 | i) << 2) >> 2], c[g2 + ((n2 = 2 | h2) << 2) >> 2] = c[e3 + ((m2 = 2 | i) << 2) >> 2], f[g2 + ((e3 = 3 | h2) << 2) >> 2] = 1, l = 0 | c[a2 + 160 >> 2], c[j + (h2 << 2) >> 2] = c[l + (i << 2) >> 2], c[j + (b3 << 2) >> 2] = c[l + (k << 2) >> 2], c[j + (n2 << 2) >> 2] = c[l + (m2 << 2) >> 2]) : (m2 = e3 << 2, l = (0 | c[a2 + 156 >> 2]) + (i << 2) | 0, f[(e3 = g2 + (h2 << 2) | 0) >> 2] = +f[l >> 2] * +f[(n2 = g2 + (m2 << 2) | 0) >> 2], f[e3 + 4 >> 2] = +f[l + 4 >> 2] * +f[n2 + 4 >> 2], f[e3 + 8 >> 2] = +f[l + 8 >> 2] * +f[n2 + 8 >> 2], f[g2 + ((e3 = 3 | h2) << 2) >> 2] = 1, l = (0 | c[a2 + 160 >> 2]) + (i << 2) | 0, b3 = +f[l >> 2], k = +f[(m2 = j + (m2 << 2) | 0) >> 2], f[(n2 = j + (h2 << 2) | 0) >> 2] = b3 + k - b3 * k, k = +f[l + 4 >> 2], b3 = +f[m2 + 4 >> 2], f[n2 + 4 >> 2] = k + b3 - k * b3, b3 = +f[l + 8 >> 2], k = +f[m2 + 8 >> 2], f[n2 + 8 >> 2] = b3 + k - b3 * k), f[j + (e3 << 2) >> 2] = 1);
        }, function(a2, b3) {
          var n2, p, q3, r3, s2, t3, u3, v3, w3, x3, y2, z3, A3, B3, C3, e3 = 0, g2 = 0, h2 = 0, i = 0, j = 0, k = 0, l = 0, m2 = 0, o = 0, D3 = 0, E3 = 0, F3 = 0, G3 = 0, H3 = S2;
          if (S2 = S2 + 48 | 0, u3 = H3 + 8 | 0, s2 = H3 + 40 | 0, r3 = H3 + 32 | 0, q3 = (t3 = H3) + 24 | 0, F3 = H3 + 16 | 0, e3 = 0 | c[(y2 = (a2 |= 0) + 308 | 0) >> 2], w3 = 0 | c[a2 + 316 >> 2], x3 = 0 | c[a2 + 320 >> 2], -1 == (0 | (p = 0 | c[(B3 = e3 + ((b3 |= 0) << 5) + 8 | 0) >> 2]))) G3 = 0 | c[e3 + (b3 << 5) + 16 >> 2], c[w3 + (b3 << 2) >> 2] = c[(0 | c[a2 + 268 >> 2]) + (G3 << 2) >> 2], c[x3 + (b3 << 2) >> 2] = c[(0 | c[a2 + 272 >> 2]) + (G3 << 2) >> 2];
          else {
            for (v3 = 0 | c[(C3 = e3 + (b3 << 5) + 16 | 0) >> 2], j = 0 | c[(0 | c[(z3 = a2 + 276 | 0) >> 2]) + (v3 << 2) >> 2], c[F3 >> 2] = j, v3 = 0 | c[(0 | c[(A3 = a2 + 280 | 0) >> 2]) + (v3 << 2) >> 2], c[(D3 = F3 + 4 | 0) >> 2] = v3, E3 = 1 == (0 | c[e3 + (p << 5) + 12 >> 2]) ? -10 : -0.10000000149011612, c[s2 >> 2] = j, c[(j = 4 + s2 | 0) >> 2] = v3, $[3 & c[(v3 = e3 + (p << 5) + 24 | 0) >> 2]](a2, p, s2, r3, 1), h2 = 4 + q3 | 0, e3 = 4 + r3 | 0, g2 = t3 + 4 | 0, i = 9, o = 1; ; ) {
              if (f[q3 >> 2] = (m2 = 0 * o) + +f[s2 >> 2], f[h2 >> 2] = (n2 = E3 * o) + +f[j >> 2], $[3 & c[v3 >> 2]](a2, p, q3, t3, 1), l = +f[t3 >> 2] - +f[r3 >> 2], f[t3 >> 2] = l, k = +f[g2 >> 2] - +f[e3 >> 2], 0 != l | 0 != (f[g2 >> 2] = k)) break;
              if (f[q3 >> 2] = +f[s2 >> 2] - m2, f[h2 >> 2] = +f[j >> 2] - n2, $[3 & c[v3 >> 2]](a2, p, q3, t3, 1), k = +f[t3 >> 2] - +f[r3 >> 2], f[t3 >> 2] = k, m2 = +f[g2 >> 2] - +f[e3 >> 2], 0 != k | 0 != (f[g2 >> 2] = m2)) {
                G3 = 6;
                break;
              }
              if (!i) {
                G3 = 8;
                break;
              }
              i = i + -1 | 0, o *= 0.10000000149011612;
            }
            6 == (0 | G3) ? (l = -k, k = -m2) : 8 == (0 | G3) && (ia2(0, 2397, u3), k = l = 0), E3 = 180 * +ob(0, E3, l, k) / 3.1415927410125732, $[3 & c[v3 >> 2]](a2, 0 | c[B3 >> 2], F3, F3, 1), G3 = 0 | c[C3 >> 2], c[(0 | c[z3 >> 2]) + (G3 << 2) >> 2] = c[F3 >> 2], c[(0 | c[A3 >> 2]) + (G3 << 2) >> 2] = c[D3 >> 2], F3 = (0 | c[a2 + 284 >> 2]) + (G3 << 2) | 0, f[F3 >> 2] = +f[F3 >> 2] - E3, F3 = 0 | c[B3 >> 2], f[w3 + (b3 << 2) >> 2] = +f[(0 | c[a2 + 268 >> 2]) + (G3 << 2) >> 2] * +f[w3 + (F3 << 2) >> 2], G3 = (0 | c[a2 + 272 >> 2]) + (G3 << 2) | 0, E3 = +f[G3 >> 2] * +f[x3 + (F3 << 2) >> 2], f[x3 + (b3 << 2) >> 2] = E3, f[G3 >> 2] = E3;
          }
          S2 = ((0 | d[4 + (0 | c[a2 >> 2]) >> 0]) < 4 || (e3 = 0 | c[y2 >> 2], g2 = 0 | c[a2 + 324 >> 2], j = 0 | c[a2 + 328 >> 2], h2 = b3 << 2, i = c[e3 + (b3 << 5) + 16 >> 2] << 2, -1 == (0 | (e3 = 0 | c[e3 + (b3 << 5) + 8 >> 2])) ? (e3 = 0 | c[a2 + 296 >> 2], c[g2 + (h2 << 2) >> 2] = c[e3 + (i << 2) >> 2], c[g2 + ((F3 = 1 | h2) << 2) >> 2] = c[e3 + ((D3 = 1 | i) << 2) >> 2], c[g2 + ((b3 = 2 | h2) << 2) >> 2] = c[e3 + ((G3 = 2 | i) << 2) >> 2], f[g2 + ((e3 = 3 | h2) << 2) >> 2] = 1, a2 = 0 | c[a2 + 300 >> 2], c[j + (h2 << 2) >> 2] = c[a2 + (i << 2) >> 2], c[j + (F3 << 2) >> 2] = c[a2 + (D3 << 2) >> 2], c[j + (b3 << 2) >> 2] = c[a2 + (G3 << 2) >> 2]) : (F3 = e3 << 2, G3 = (0 | c[a2 + 296 >> 2]) + (i << 2) | 0, f[(e3 = g2 + (h2 << 2) | 0) >> 2] = +f[G3 >> 2] * +f[(b3 = g2 + (F3 << 2) | 0) >> 2], f[e3 + 4 >> 2] = +f[G3 + 4 >> 2] * +f[b3 + 4 >> 2], f[e3 + 8 >> 2] = +f[G3 + 8 >> 2] * +f[b3 + 8 >> 2], f[g2 + ((e3 = 3 | h2) << 2) >> 2] = 1, G3 = (0 | c[a2 + 300 >> 2]) + (i << 2) | 0, o = +f[G3 >> 2], E3 = +f[(a2 = j + (F3 << 2) | 0) >> 2], f[(b3 = j + (h2 << 2) | 0) >> 2] = o + E3 - o * E3, E3 = +f[G3 + 4 >> 2], o = +f[a2 + 4 >> 2], f[b3 + 4 >> 2] = E3 + o - E3 * o, o = +f[G3 + 8 >> 2], E3 = +f[a2 + 8 >> 2], f[b3 + 8 >> 2] = o + E3 - o * E3), f[j + (e3 << 2) >> 2] = 1), H3);
        }], $ = [function(a2, b3, c2, d2, e3) {
          x2(5);
        }, function(a2, b3, c2, d2, e3) {
          F2(0, 0 | (a2 |= 0), 0 | (b3 |= 0), 0 | (c2 |= 0), 0 | (d2 |= 0), 0 | (e3 |= 0));
        }, function(a2, b3, d2, e3, h2) {
          d2 |= 0, e3 |= 0;
          var B3, F3, G3, H3, I3, J3, K2, L2, N2, O2, P2, Q2, R, T2, U2, V2, W3, X3, Y4, ba, ca2, da2, ea3, i = 0, j = 0, k = 0, l = 0, m2 = 0, n2 = 0, o = 0, p = 0, q3 = 0, r3 = 0, s2 = 0, t3 = 0, u3 = 0, w3 = 0, x3 = 0, y2 = 0, z3 = 0, A3 = 0, C3 = 0, D3 = 0, E3 = 0, M2 = 0, _2 = 0, Z3 = S2;
          if (S2 = S2 + 32 | 0, Y4 = Z3, b3 = 0 | c[(0 | c[(a2 |= 0) + 308 >> 2]) + ((b3 |= 0) << 5) + 16 >> 2], i = 0 | c[a2 + 60 >> 2], R = 0 | c[(0 | c[a2 + 152 >> 2]) + (b3 << 2) >> 2], T2 = 0 | c[i + (24 * b3 | 0) + 8 >> 2], U2 = 0 | c[i + (24 * b3 | 0) + 4 >> 2], V2 = 1 + T2 | 0, (0 | (h2 |= 0)) <= 0) S2 = Z3;
          else {
            W3 = 0 | T2, X3 = 0 | U2, Q2 = 0 == (0 | c[i + (24 * b3 | 0) + 12 >> 2]), F3 = R + (T2 << 3) | 0, G3 = R + ((N2 = 0 | v2(U2, V2)) << 3) | 0, H3 = R + ((L2 = N2 + T2 | 0) << 3) | 0, I3 = 4 + R | 0, J3 = R + (T2 << 3) + 4 | 0, K2 = R + (N2 << 3) + 4 | 0, L2 = R + (L2 << 3) + 4 | 0, P2 = T2 - 1 | 0, O2 = U2 - 1 | 0, t3 = u3 = w3 = x3 = j = k = s2 = r3 = q3 = p = E3 = D3 = o = n2 = m2 = l = M2 = A3 = 0;
            do {
              y2 = (B3 = +f[d2 + (M2 << 3) >> 2]) * W3, C3 = (z3 = +f[d2 + (M2 << 3) + 4 >> 2]) * X3, a2 = !(1 <= B3), i = !(1 <= z3);
              do {
                if (i & a2 & !(B3 < 0) & !(z3 < 0)) {
                  if (a2 = ~~y2, b3 = (0 | v2(V2, i = ~~C3)) + a2 | 0, k = y2 - (0 | a2), j = C3 - (0 | i), !Q2) {
                    f[e3 + (M2 << 3) >> 2] = (y2 = 1 - j) * ((z3 = 1 - k) * +f[R + (b3 << 3) >> 2]) + y2 * (k * +f[R + ((_2 = b3 + 1 | 0) << 3) >> 2]) + j * (z3 * +f[R + ((a2 = b3 + V2 | 0) << 3) >> 2]) + j * (k * +f[R + ((i = a2 + 1 | 0) << 3) >> 2]), z3 = y2 * (z3 * +f[R + (b3 << 3) + 4 >> 2]) + y2 * (k * +f[R + (_2 << 3) + 4 >> 2]) + j * (z3 * +f[R + (a2 << 3) + 4 >> 2]), y2 = j * (k * +f[R + (i << 3) + 4 >> 2]);
                    break;
                  }
                  if (k + j <= 1) {
                    f[e3 + (M2 << 3) >> 2] = (z3 = 1 - k - j) * +f[R + (b3 << 3) >> 2] + k * +f[R + ((i = b3 + 1 | 0) << 3) >> 2] + j * +f[R + ((_2 = b3 + V2 | 0) << 3) >> 2], z3 = z3 * +f[R + (b3 << 3) + 4 >> 2] + k * +f[R + (i << 3) + 4 >> 2], y2 = j * +f[R + (_2 << 3) + 4 >> 2];
                    break;
                  }
                  f[e3 + (M2 << 3) >> 2] = (C3 = k + -1 + j) * +f[R + ((a2 = (i = b3 + V2 | 0) + 1 | 0) << 3) >> 2] + (z3 = 1 - k) * +f[R + (i << 3) >> 2] + (y2 = 1 - j) * +f[R + ((_2 = b3 + 1 | 0) << 3) >> 2], z3 = C3 * +f[R + (a2 << 3) + 4 >> 2] + z3 * +f[R + (i << 3) + 4 >> 2], y2 *= +f[R + (_2 << 3) + 4 >> 2];
                  break;
                }
                if (A3 || (ea3 = +f[R >> 2], da2 = +f[F3 >> 2], ca2 = +f[G3 >> 2], D3 = +f[H3 >> 2], ba = +f[I3 >> 2], t3 = (w3 = +f[J3 >> 2]) - (x3 = +f[K2 >> 2]), A3 = 1, D3 = 0.25 * (ea3 + da2 + ca2 + D3) - 0.5 * (ea3 = D3 - ea3), E3 = 0.25 * (ba + w3 + x3 + (E3 = +f[L2 >> 2])) - 0.5 * (ba = E3 - ba), x3 = 0.5 * ((u3 = da2 - ca2) + ea3), w3 = 0.5 * (t3 + ba), u3 = 0.5 * (ea3 - u3), t3 = 0.5 * (ba - t3)), !(z3 < 3 & -2 < B3 & B3 < 3 & -2 < z3)) {
                  f[e3 + (M2 << 3) >> 2] = z3 * u3 + (B3 * x3 + D3), z3 *= t3, y2 = B3 * w3 + E3;
                  break;
                }
                do {
                  if (B3 <= 0) {
                    if (z3 <= 0) {
                      l = D3 - (n2 = 2 * u3), m2 = E3 - (o = 2 * t3), n2 = (r3 = D3 - 2 * x3) - n2, o = (s2 = E3 - 2 * w3) - o, p = +f[R >> 2], q3 = +f[I3 >> 2], k = 0.5 * (2 + B3), j = 0.5 * (z3 + 2);
                      break;
                    }
                    if (i) {
                      o = (j = 0 | (i = (0 | U2) == (0 | (i = ~~C3)) ? O2 : i)) / X3, k = (0 | (_2 = i + 1 | 0)) / X3, i = 0 | v2(i, V2), _2 = 0 | v2(_2, V2), l = +f[R + (i << 3) >> 2], m2 = +f[R + (i << 3) + 4 >> 2], n2 = o * u3 + (r3 = D3 - 2 * x3), o = o * t3 + (s2 = E3 - 2 * w3), p = +f[R + (_2 << 3) >> 2], q3 = +f[R + (_2 << 3) + 4 >> 2], r3 = k * u3 + r3, s2 = k * t3 + s2, k = 0.5 * (2 + B3), j = C3 - j;
                      break;
                    }
                    l = +f[G3 >> 2], m2 = +f[K2 >> 2], n2 = u3 + (r3 = D3 - 2 * x3), o = t3 + (s2 = E3 - 2 * w3), p = (j = 3 * u3) + D3, q3 = (k = 3 * t3) + E3, r3 = j + r3, s2 = k + s2, k = 0.5 * (2 + B3), j = 0.5 * (z3 + -1);
                    break;
                  }
                  if (b3 = z3 <= 0, a2) {
                    if (b3) {
                      l = (m2 = (0 | (i = (_2 = (0 | T2) == (0 | (_2 = ~~y2)) ? P2 : _2) + 1 | 0)) / W3) * x3 + D3 - (n2 = 2 * u3), m2 = m2 * w3 + E3 - (o = 2 * t3), n2 = (p = (k = 0 | _2) / W3) * x3 + D3 - n2, o = p * w3 + E3 - o, p = +f[R + (i << 3) >> 2], q3 = +f[R + (i << 3) + 4 >> 2], r3 = +f[R + (_2 << 3) >> 2], s2 = +f[R + (_2 << 3) + 4 >> 2], k = y2 - k, j = 0.5 * (z3 + 2);
                      break;
                    }
                    if (i) {
                      c[Y4 >> 2] = M2, g[Y4 + 8 >> 3] = B3, g[Y4 + 16 >> 3] = z3, ia2(0, 865, Y4);
                      break;
                    }
                    k = 0 | (_2 = (0 | T2) == (0 | (_2 = ~~y2)) ? P2 : _2), q3 = (0 | (i = _2 + 1 | 0)) / W3, l = +f[R + ((i = i + N2 | 0) << 3) >> 2], m2 = +f[R + (i << 3) + 4 >> 2], n2 = +f[R + ((_2 = _2 + N2 | 0) << 3) >> 2], o = +f[R + (_2 << 3) + 4 >> 2], p = (r3 = 3 * u3) + (q3 * x3 + D3), q3 = (j = 3 * t3) + (q3 * w3 + E3), r3 += (s2 = k / W3) * x3 + D3, s2 = j + (s2 * w3 + E3), k = y2 - k, j = 0.5 * (z3 + -1);
                    break;
                  }
                  if (b3) {
                    l = (p = 3 * x3 + D3) - (n2 = 2 * u3), m2 = (q3 = 3 * w3 + E3) - (o = 2 * t3), n2 = x3 + D3 - n2, o = w3 + E3 - o, r3 = +f[F3 >> 2], s2 = +f[J3 >> 2], k = 0.5 * (B3 - 1), j = 0.5 * (z3 + 2);
                    break;
                  }
                  if (i) {
                    m2 = (j = 0 | (i = (0 | U2) == (0 | (i = ~~C3)) ? O2 : i)) / X3, r3 = (0 | (_2 = i + 1 | 0)) / X3, i = (0 | v2(i, V2)) + T2 | 0, _2 = (0 | v2(_2, V2)) + T2 | 0, l = m2 * u3 + (p = 3 * x3 + D3), m2 = m2 * t3 + (q3 = 3 * w3 + E3), n2 = +f[R + (i << 3) >> 2], o = +f[R + (i << 3) + 4 >> 2], p = r3 * u3 + p, q3 = r3 * t3 + q3, r3 = +f[R + (_2 << 3) >> 2], s2 = +f[R + (_2 << 3) + 4 >> 2], k = 0.5 * (B3 - 1), j = C3 - j;
                    break;
                  }
                  l = u3 + (p = 3 * x3 + D3), m2 = t3 + (q3 = 3 * w3 + E3), n2 = +f[H3 >> 2], o = +f[L2 >> 2], p = (r3 = 3 * u3) + p, q3 = (s2 = 3 * t3) + q3, r3 += x3 + D3, s2 += w3 + E3, k = 0.5 * (B3 - 1), j = 0.5 * (z3 + -1);
                  break;
                } while (0);
                if (k + j <= 1) {
                  f[e3 + (M2 << 3) >> 2] = n2 + (l - n2) * k + (r3 - n2) * j, z3 = o + (m2 - o) * k, y2 = (s2 - o) * j;
                  break;
                }
                f[e3 + (M2 << 3) >> 2] = p + (r3 - p) * (z3 = 1 - k) + (l - p) * (y2 = 1 - j), z3 = q3 + (s2 - q3) * z3, y2 *= m2 - q3;
                break;
              } while (0);
            } while (f[e3 + (M2 << 3) + 4 >> 2] = z3 + y2, (0 | (M2 = M2 + 1 | 0)) != (0 | h2));
            S2 = Z3;
          }
        }, function(a2, b3, d2, e3, g2) {
          a2 |= 0, b3 |= 0, d2 |= 0, e3 |= 0, g2 |= 0;
          var i, k, n2, o, h2 = 0, j = 0, l = 0, m2 = 0;
          if (b3 = 0 | c[(0 | c[a2 + 308 >> 2]) + (b3 << 5) + 16 >> 2], j = 3.1415927410125732 * (+f[(0 | c[a2 + 168 >> 2]) + (12 * b3 | 0) + 4 >> 2] + +f[(0 | c[a2 + 284 >> 2]) + (b3 << 2) >> 2]) / 180, h2 = +t2(j), j = +s(j), k = (j *= i = +f[(0 | c[a2 + 272 >> 2]) + (b3 << 2) >> 2]) * (l = 0 == (0 | c[(0 | c[a2 + 288 >> 2]) + (b3 << 2) >> 2]) ? 1 : -1), i = (h2 *= i) * (m2 = 0 == (0 | c[(0 | c[a2 + 292 >> 2]) + (b3 << 2) >> 2]) ? 1 : -1), l *= h2, m2 *= j, j = +f[(0 | c[a2 + 276 >> 2]) + (b3 << 2) >> 2], h2 = +f[(0 | c[a2 + 280 >> 2]) + (b3 << 2) >> 2], !((0 | g2) <= 0))
            for (b3 = 0; o = +f[d2 + (b3 << 3) >> 2], n2 = +f[d2 + (b3 << 3) + 4 >> 2], f[e3 + (b3 << 3) >> 2] = k * o - i * n2 + j, f[e3 + (b3 << 3) + 4 >> 2] = l * o + m2 * n2 + h2, (0 | (b3 = b3 + 1 | 0)) != (0 | g2); ) ;
        }];
        return {
          ___errno_location: function() {
            return 3688;
          },
          ___muldi3: Lc,
          ___udivdi3: Qc,
          _bitshift64Lshr: Rc,
          _bitshift64Shl: Sc,
          _csmFree: function(a2) {
            Fc(a2 |= 0);
          },
          _csmGetDrawableConstantFlags: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[888 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1896, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableCount: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 332 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1858, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, 0 | (b3 = -1));
          },
          _csmGetDrawableDrawOrders: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 440 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1980, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableDynamicFlags: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 432 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1924, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableIds: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[832 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1878, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableIndexCounts: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[904 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2182, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableIndices: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[840 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2208, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableMaskCounts: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[912 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2056, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableMasks: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[844 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2081, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableMultiplyColors: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 452 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2230, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableOpacities: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 448 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2032, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableParentPartIndices: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[876 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2286, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableRenderOrders: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 436 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2005, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableScreenColors: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 456 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2259, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableTextureIndices: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[884 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1951, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableVertexCounts: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[892 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2101, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableVertexPositions: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 444 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2128, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetDrawableVertexUvs: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[836 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2158, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetLatestMocVersion: function() {
            return 4;
          },
          _csmGetMocVersion: function(a2, b3) {
            b3 |= 0;
            var d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (a2 = 0 | ra2(a2), S2 = d2, 0 | a2) : (c[b3 >> 2] = 1286, c[b3 + 4 >> 2] = 1303, ia2(0, 1269, b3), S2 = d2, (a2 = 0) | a2);
          },
          _csmGetParameterCount: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 540 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1610, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, 0 | (b3 = -1));
          },
          _csmGetParameterDefaultValues: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[932 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1729, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetParameterIds: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[916 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1631, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetParameterKeyCounts: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 616 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2347, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetParameterKeyValues: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 612 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 2372, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetParameterMaximumValues: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[924 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1700, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetParameterMinimumValues: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[928 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1671, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetParameterTypes: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 548 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1650, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetParameterValues: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 552 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1758, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetPartCount: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 4 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1780, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, 0 | (b3 = -1));
          },
          _csmGetPartIds: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[712 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1796, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetPartOpacities: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[a2 + 52 >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1810, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetPartParentPartIndices: function(a2) {
            var b3 = 0, d2 = S2;
            return S2 = S2 + 16 | 0, b3 = d2, (a2 |= 0) ? (b3 = 0 | c[740 + (0 | c[a2 >> 2]) >> 2], S2 = d2, 0 | b3) : (c[b3 >> 2] = 1830, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3), S2 = d2, (b3 = 0) | b3);
          },
          _csmGetSizeofModel: Ha,
          _csmGetVersion: function() {
            return 67239938;
          },
          _csmInitializeModelInPlace: Ia,
          _csmMalloc: function(a2) {
            return 0 | Ec(a2 |= 0);
          },
          _csmMallocMoc: function(a2) {
            var b3, d2 = S2;
            return S2 = S2 + 16 | 0, Ic(b3 = d2, 64, a2 |= 0), S2 = d2, 0 | c[b3 >> 2];
          },
          _csmMallocModelAndInitialize: function(a2) {
            var b3 = 0, e3 = 0, f2 = S2;
            return S2 = S2 + 16 | 0, b3 = f2, 0 != (0 | (a2 |= 0)) && 0 == (0 | Ic(b3, 16, e3 = 0 | Ha(a2))) ? (b3 = 0 | Ia(a2, a2 = 0 | c[b3 >> 2], e3)) || (Fc(a2), b3 = 0) : b3 = 0, S2 = f2, 0 | b3;
          },
          _csmReadCanvasInfo: function(a2, b3, d2, e3) {
            b3 |= 0, d2 |= 0, e3 |= 0;
            var f2, g2, h2, i = 0, j = S2;
            if (S2 = S2 + 32 | 0, g2 = j + 24 | 0, i = j + 16 | 0, h2 = j + 8 | 0, f2 = j, a2 |= 0) return b3 ? d2 ? void (S2 = (e3 ? (i = 0 | c[708 + (0 | c[a2 >> 2]) >> 2], c[b3 >> 2] = c[i + 12 >> 2], c[b3 + 4 >> 2] = c[i + 16 >> 2], c[d2 >> 2] = c[i + 4 >> 2], c[d2 + 4 >> 2] = c[i + 8 >> 2], c[e3 >> 2] = c[i >> 2]) : (c[g2 >> 2] = 1393, c[4 + g2 >> 2] = 1487, ia2(0, 1269, g2)), j)) : (c[i >> 2] = 1393, c[i + 4 >> 2] = 1458, ia2(0, 1269, i), void (S2 = j)) : (c[h2 >> 2] = 1393, c[4 + h2 >> 2] = 1431, ia2(0, 1269, h2), void (S2 = j));
            c[f2 >> 2] = 1393, c[f2 + 4 >> 2] = 1411, ia2(0, 1269, f2), S2 = j;
          },
          _csmResetDrawableDynamicFlags: function(a2) {
            var b3, d2 = S2;
            S2 = S2 + 16 | 0, b3 = d2, S2 = ((a2 |= 0) ? c[a2 + 428 >> 2] = 1 : (c[b3 >> 2] = 2318, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3)), d2);
          },
          _csmReviveMocInPlace: function(a2, b3) {
            b3 |= 0;
            var e3, d2 = 0, f2 = 0, g2 = S2;
            return S2 = S2 + 32 | 0, f2 = g2 + 16 | 0, e3 = g2 + 8 | 0, d2 = g2, (a2 |= 0) ? ((d2 = a2) + 63 & -64 | 0) != (0 | d2) ? (c[e3 >> 2] = 1322, c[4 + e3 >> 2] = 1342, ia2(0, 1269, e3), S2 = g2, (f2 = 0) | f2) : 0 | b3 && (b3 + 63 & -64 | 0) == (0 | b3) ? (f2 = 0 | qa2(a2), S2 = g2, 0 | f2) : (c[f2 >> 2] = 1322, c[f2 + 4 >> 2] = 1374, ia2(0, 1269, f2), S2 = g2, (f2 = 0) | f2) : (c[d2 >> 2] = 1322, c[d2 + 4 >> 2] = 1303, ia2(0, 1269, d2), S2 = g2, (f2 = 0) | f2);
          },
          _csmSetLogFunction: function(a2) {
            c[904] = a2 |= 0;
          },
          _csmUpdateModel: function(a2) {
            var b3, d2 = S2;
            S2 = S2 + 16 | 0, b3 = d2, S2 = ((a2 |= 0) ? Gb(a2) : (c[b3 >> 2] = 1595, c[b3 + 4 >> 2] = 1411, ia2(0, 1269, b3)), d2);
          },
          _emscripten_get_sbrk_ptr: Tc,
          _emscripten_replace_memory: function(newBuffer) {
            return a = new Int8Array(newBuffer), d = new Uint8Array(newBuffer), b2 = new Int16Array(newBuffer), e2 = new Uint16Array(newBuffer), c = new Int32Array(newBuffer), f = new Float32Array(newBuffer), g = new Float64Array(newBuffer), true;
          },
          _free: Fc,
          _i64Add: Mc,
          _i64Subtract: Nc,
          _malloc: Ec,
          _memcpy: Uc,
          _memset: Vc,
          dynCall_ii: function(a2, b3) {
            return 0 | W2[3 & (a2 |= 0)](0 | (b3 |= 0));
          },
          dynCall_iiii: function(a2, b3, c2, d2) {
            return 0 | X2[3 & (a2 |= 0)](0 | (b3 |= 0), 0 | (c2 |= 0), 0 | (d2 |= 0));
          },
          dynCall_iiiii: function(a2, b3, c2, d2, e3) {
            return 0 | Y3[3 & (a2 |= 0)](0 | (b3 |= 0), 0 | (c2 |= 0), 0 | (d2 |= 0), 0 | (e3 |= 0));
          },
          dynCall_vi: function(a2, b3) {
            Z2[1 & (a2 |= 0)](0 | (b3 |= 0));
          },
          dynCall_vii: function(a2, b3, c2) {
            _[3 & (a2 |= 0)](0 | (b3 |= 0), 0 | (c2 |= 0));
          },
          dynCall_viiiii: function(a2, b3, c2, d2, e3, f2) {
            $[3 & (a2 |= 0)](0 | (b3 |= 0), 0 | (c2 |= 0), 0 | (d2 |= 0), 0 | (e3 |= 0), 0 | (f2 |= 0));
          },
          establishStackSpace: function(a2, b3) {
            S2 = a2 |= 0, b3 |= 0;
          },
          stackAlloc: function(a2) {
            var b3 = S2;
            return S2 = (S2 = S2 + (a2 |= 0) | 0) + 15 & -16, 0 | b3;
          },
          stackRestore: function(a2) {
            S2 = a2 |= 0;
          },
          stackSave: function() {
            return 0 | S2;
          }
        };
      })({
        Math,
        Int8Array,
        Int16Array,
        Int32Array,
        Uint8Array,
        Uint16Array,
        Float32Array,
        Float64Array
      }, {
        a: C,
        b: function(a) {
          J = a;
        },
        c: function() {
          return J;
        },
        d: function(a, c) {
          return I[a](c);
        },
        e: function(a, c, d, f) {
          return I[a](c, d, f);
        },
        f: function(a, c, d, f, g) {
          return I[a](c, d, f, g);
        },
        g: function(a, c) {
          I[a](c);
        },
        h: function(a, c, d) {
          I[a](c, d);
        },
        i: function(a, c, d, f, g, h) {
          I[a](c, d, f, g, h);
        },
        j: function() {
          return pa.apply(null, arguments);
        },
        k: qa,
        l: function(a, c, d) {
          M.set(M.subarray(c, c + d), a);
        },
        m: function(a) {
          if (2130706432 < a) return false;
          for (var c = Math.max(qa(), 16777216); c < a; ) c = c <= 536870912 ? ea(2 * c) : Math.min(ea((3 * c + 2147483648) / 4), 2130706432);
          return !!ra(c);
        },
        n: pa,
        o: function() {
          C("OOM");
        },
        p: function(a) {
          return a;
        },
        q: na,
        r: ra,
        s: function() {
          var a = b._fflush;
          a && a(0), V[1].length && W(1, 10), V[2].length && W(2, 10);
        },
        t: oa,
        u: function() {
          var a = oa();
          return b.extraStackTrace && (a += "\n" + b.extraStackTrace()), na(a);
        },
        v: 4400
      }, buffer), sa = (b.___errno_location = q.___errno_location, b.___muldi3 = q.___muldi3, b.___udivdi3 = q.___udivdi3, b._bitshift64Lshr = q._bitshift64Lshr, b._bitshift64Shl = q._bitshift64Shl, b._csmFree = q._csmFree, b._csmGetDrawableConstantFlags = q._csmGetDrawableConstantFlags, b._csmGetDrawableCount = q._csmGetDrawableCount, b._csmGetDrawableDrawOrders = q._csmGetDrawableDrawOrders, b._csmGetDrawableDynamicFlags = q._csmGetDrawableDynamicFlags, b._csmGetDrawableIds = q._csmGetDrawableIds, b._csmGetDrawableIndexCounts = q._csmGetDrawableIndexCounts, b._csmGetDrawableIndices = q._csmGetDrawableIndices, b._csmGetDrawableMaskCounts = q._csmGetDrawableMaskCounts, b._csmGetDrawableMasks = q._csmGetDrawableMasks, b._csmGetDrawableMultiplyColors = q._csmGetDrawableMultiplyColors, b._csmGetDrawableOpacities = q._csmGetDrawableOpacities, b._csmGetDrawableParentPartIndices = q._csmGetDrawableParentPartIndices, b._csmGetDrawableRenderOrders = q._csmGetDrawableRenderOrders, b._csmGetDrawableScreenColors = q._csmGetDrawableScreenColors, b._csmGetDrawableTextureIndices = q._csmGetDrawableTextureIndices, b._csmGetDrawableVertexCounts = q._csmGetDrawableVertexCounts, b._csmGetDrawableVertexPositions = q._csmGetDrawableVertexPositions, b._csmGetDrawableVertexUvs = q._csmGetDrawableVertexUvs, b._csmGetLatestMocVersion = q._csmGetLatestMocVersion, b._csmGetMocVersion = q._csmGetMocVersion, b._csmGetParameterCount = q._csmGetParameterCount, b._csmGetParameterDefaultValues = q._csmGetParameterDefaultValues, b._csmGetParameterIds = q._csmGetParameterIds, b._csmGetParameterKeyCounts = q._csmGetParameterKeyCounts, b._csmGetParameterKeyValues = q._csmGetParameterKeyValues, b._csmGetParameterMaximumValues = q._csmGetParameterMaximumValues, b._csmGetParameterMinimumValues = q._csmGetParameterMinimumValues, b._csmGetParameterTypes = q._csmGetParameterTypes, b._csmGetParameterValues = q._csmGetParameterValues, b._csmGetPartCount = q._csmGetPartCount, b._csmGetPartIds = q._csmGetPartIds, b._csmGetPartOpacities = q._csmGetPartOpacities, b._csmGetPartParentPartIndices = q._csmGetPartParentPartIndices, b._csmGetSizeofModel = q._csmGetSizeofModel, b._csmGetVersion = q._csmGetVersion, b._csmInitializeModelInPlace = q._csmInitializeModelInPlace, b._csmMalloc = q._csmMalloc, b._csmMallocMoc = q._csmMallocMoc, b._csmMallocModelAndInitialize = q._csmMallocModelAndInitialize, b._csmReadCanvasInfo = q._csmReadCanvasInfo, b._csmResetDrawableDynamicFlags = q._csmResetDrawableDynamicFlags, b._csmReviveMocInPlace = q._csmReviveMocInPlace, b._csmSetLogFunction = q._csmSetLogFunction, b._csmUpdateModel = q._csmUpdateModel, b._emscripten_get_sbrk_ptr = q._emscripten_get_sbrk_ptr, b._emscripten_replace_memory = q._emscripten_replace_memory), xa = (b._free = q._free, b._i64Add = q._i64Add, b._i64Subtract = q._i64Subtract, b._malloc = q._malloc, b._memcpy = q._memcpy, b._memset = q._memset, b.establishStackSpace = q.establishStackSpace, b.stackAlloc = q.stackAlloc), ya = b.stackRestore = q.stackRestore, za = b.stackSave = q.stackSave;
      function Z() {
        function a() {
          if (!Y2 && (Y2 = true, !K)) {
            if (P(ja), P(ka), b.onRuntimeInitialized && b.onRuntimeInitialized(), b.postRun)
              for ("function" == typeof b.postRun && (b.postRun = [b.postRun]); b.postRun.length; ) {
                var a2 = b.postRun.shift();
                la.unshift(a2);
              }
            P(la);
          }
        }
        if (!(0 < Q)) {
          if (b.preRun)
            for ("function" == typeof b.preRun && (b.preRun = [b.preRun]); b.preRun.length; ) !(function() {
              var a2 = b.preRun.shift();
              ia.unshift(a2);
            })();
          P(ia), 0 < Q || (b.setStatus ? (b.setStatus("Running..."), setTimeout(function() {
            setTimeout(function() {
              b.setStatus("");
            }, 1), a();
          }, 1)) : a());
        }
      }
      if (b.dynCall_ii = q.dynCall_ii, b.dynCall_iiii = q.dynCall_iiii, b.dynCall_iiiii = q.dynCall_iiiii, b.dynCall_vi = q.dynCall_vi, b.dynCall_vii = q.dynCall_vii, b.dynCall_viiiii = q.dynCall_viiiii, b.asm = q, b.ccall = function(a, c, d, f) {
        var g = {
          string: function(a2) {
            var c2 = 0;
            if (null != a2 && 0 !== a2) {
              var d2 = 1 + (a2.length << 2), f2 = c2 = xa(d2), g2 = M;
              if (0 < d2) {
                for (var d2 = f2 + d2 - 1, h2 = 0; h2 < a2.length; ++h2) {
                  var l = a2.charCodeAt(h2);
                  if ((l = 55296 <= l && l <= 57343 ? 65536 + ((1023 & l) << 10) | 1023 & a2.charCodeAt(++h2) : l) <= 127) {
                    if (d2 <= f2) break;
                    g2[f2++] = l;
                  } else {
                    if (l <= 2047) {
                      if (d2 <= f2 + 1) break;
                      g2[f2++] = 192 | l >> 6;
                    } else {
                      if (l <= 65535) {
                        if (d2 <= f2 + 2) break;
                        g2[f2++] = 224 | l >> 12;
                      } else {
                        if (d2 <= f2 + 3) break;
                        g2[f2++] = 240 | l >> 18, g2[f2++] = 128 | l >> 12 & 63;
                      }
                      g2[f2++] = 128 | l >> 6 & 63;
                    }
                    g2[f2++] = 128 | 63 & l;
                  }
                }
                g2[f2] = 0;
              }
            }
            return c2;
          },
          array: function(a2) {
            var c2 = xa(a2.length);
            return N.set(a2, c2), c2;
          }
        }, h = (function(a2) {
          var c2 = b["_" + a2];
          return assert(c2, "Cannot call unknown function " + a2 + ", make sure it is exported"), c2;
        })(a), p = [];
        if (a = 0, f)
          for (var k = 0; k < f.length; k++) {
            var y = g[d[k]];
            y ? (0 === a && (a = za()), p[k] = y(f[k])) : p[k] = f[k];
          }
        return d = (function(a2) {
          return "string" === c ? da(a2) : "boolean" === c ? !!a2 : a2;
        })(d = h.apply(null, p)), 0 !== a && ya(a), d;
      }, b.UTF8ToString = da, b.addFunction = function(a) {
        for (var c = 0; c < 1; c++)
          if (!I[c]) return I[c] = a, 1 + c;
        throw "Finished up all reserved function pointers. Use a higher value for RESERVED_FUNCTION_POINTERS.";
      }, E && ((String.prototype.startsWith ? E.startsWith(U) : 0 === E.indexOf(U)) || (n = E, E = b.locateFile ? b.locateFile(n, u) : u + n), r || t ? (q = x(E), M.set(q, 8)) : (Q++, b.monitorRunDependencies && b.monitorRunDependencies(Q), F = function(a) {
        a.byteLength && (a = new Uint8Array(a)), M.set(a, 8), b.memoryInitializerRequest && delete b.memoryInitializerRequest.response, Q--, b.monitorRunDependencies && b.monitorRunDependencies(Q), 0 == Q && (null !== S && (clearInterval(S), S = null), T && (a = T, T = null, a()));
      }, Ca = function() {
        w(function() {
          throw "could not load memory initializer " + E;
        });
      }, (u = B(E)) ? F(u.buffer) : b.memoryInitializerRequest ? (n = function() {
        var a = b.memoryInitializerRequest, c = a.response;
        if (200 !== a.status && 0 !== a.status) {
          if (!(c = B(b.memoryInitializerRequestURL))) return console.warn("a problem seems to have happened with Module.memoryInitializerRequest, status: " + a.status + ", retrying " + E), void Ca();
          c = c.buffer;
        }
        F(c);
      }, b.memoryInitializerRequest.response ? setTimeout(n, 0) : b.memoryInitializerRequest.addEventListener("load", n)) : Ca())), b.then = function(a) {
        var c;
        return Y2 ? a(b) : (c = b.onRuntimeInitialized, b.onRuntimeInitialized = function() {
          c && c(), a(b);
        }), b;
      }, T = function Fa() {
        Y2 || Z(), Y2 || (T = Fa);
      }, b.run = Z, b.preInit)
        for ("function" == typeof b.preInit && (b.preInit = [b.preInit]); 0 < b.preInit.length; ) b.preInit.pop()();
      return Z(), _em_module2;
    };
  })();
  var _em = _em_module();
})(Live2DCubismCore || (Live2DCubismCore = {}));

// miniprogram/pages/src1/type/csmvector.ts
var csmVector = class _csmVector {
  /**
   * 引数付きコンストラクタ
   * @param iniitalCapacity 初期化後のキャパシティ。データサイズは_capacity * sizeof(T)
   * @param zeroClear trueなら初期化時に確保した領域を0で埋める
   */
  constructor(initialCapacity = 0) {
    if (initialCapacity < 1) {
      this._ptr = [];
      this._capacity = 0;
      this._size = 0;
    } else {
      this._ptr = new Array(initialCapacity);
      this._capacity = initialCapacity;
      this._size = 0;
    }
  }
  /**
   * インデックスで指定した要素を返す
   */
  at(index) {
    return this._ptr[index];
  }
  /**
   * 要素をセット
   * @param index 要素をセットするインデックス
   * @param value セットする要素
   */
  set(index, value) {
    this._ptr[index] = value;
  }
  /**
   * コンテナを取得する
   */
  get(offset = 0) {
    const ret = new Array();
    for (let i = offset; i < this._size; i++) {
      ret.push(this._ptr[i]);
    }
    return ret;
  }
  /**
   * pushBack処理、コンテナに新たな要素を追加する
   * @param value PushBack処理で追加する値
   */
  pushBack(value) {
    if (this._size >= this._capacity) {
      this.prepareCapacity(
        this._capacity == 0 ? _csmVector.s_defaultSize : this._capacity * 2
      );
    }
    this._ptr[this._size++] = value;
  }
  /**
   * コンテナの全要素を解放する
   */
  clear() {
    this._ptr.length = 0;
    this._size = 0;
  }
  /**
   * コンテナの要素数を返す
   * @return コンテナの要素数
   */
  getSize() {
    return this._size;
  }
  /**
   * コンテナの全要素に対して代入処理を行う
   * @param newSize 代入処理後のサイズ
   * @param value 要素に代入する値
   */
  assign(newSize, value) {
    const curSize = this._size;
    if (curSize < newSize) {
      this.prepareCapacity(newSize);
    }
    for (let i = 0; i < newSize; i++) {
      this._ptr[i] = value;
    }
    this._size = newSize;
  }
  /**
   * サイズ変更
   */
  resize(newSize, value = null) {
    this.updateSize(newSize, value, true);
  }
  /**
   * サイズ変更
   */
  updateSize(newSize, value = null, callPlacementNew = true) {
    const curSize = this._size;
    if (curSize < newSize) {
      this.prepareCapacity(newSize);
      if (callPlacementNew) {
        for (let i = this._size; i < newSize; i++) {
          if (typeof value == "function") {
            this._ptr[i] = JSON.parse(JSON.stringify(new value()));
          } else {
            this._ptr[i] = value;
          }
        }
      } else {
        for (let i = this._size; i < newSize; i++) {
          this._ptr[i] = value;
        }
      }
    } else {
      const sub = this._size - newSize;
      this._ptr.splice(this._size - sub, sub);
    }
    this._size = newSize;
  }
  /**
   * コンテナにコンテナ要素を挿入する
   * @param position 挿入する位置
   * @param begin 挿入するコンテナの開始位置
   * @param end 挿入するコンテナの終端位置
   */
  insert(position, begin, end) {
    let dstSi = position._index;
    const srcSi = begin._index;
    const srcEi = end._index;
    const addCount = srcEi - srcSi;
    this.prepareCapacity(this._size + addCount);
    const addSize = this._size - dstSi;
    if (addSize > 0) {
      for (let i = 0; i < addSize; i++) {
        this._ptr.splice(dstSi + i, 0, null);
      }
    }
    for (let i = srcSi; i < srcEi; i++, dstSi++) {
      this._ptr[dstSi] = begin._vector._ptr[i];
    }
    this._size = this._size + addCount;
  }
  /**
   * コンテナからインデックスで指定した要素を削除する
   * @param index インデックス値
   * @return true 削除実行
   * @return false 削除範囲外
   */
  remove(index) {
    if (index < 0 || this._size <= index) {
      return false;
    }
    this._ptr.splice(index, 1);
    --this._size;
    return true;
  }
  /**
   * コンテナから要素を削除して他の要素をシフトする
   * @param ite 削除する要素
   */
  erase(ite) {
    const index = ite._index;
    if (index < 0 || this._size <= index) {
      return ite;
    }
    this._ptr.splice(index, 1);
    --this._size;
    const ite2 = new iterator(this, index);
    return ite2;
  }
  /**
   * コンテナのキャパシティを確保する
   * @param newSize 新たなキャパシティ。引数の値が現在のサイズ未満の場合は何もしない.
   */
  prepareCapacity(newSize) {
    if (newSize > this._capacity) {
      if (this._capacity == 0) {
        this._ptr = new Array(newSize);
        this._capacity = newSize;
      } else {
        this._ptr.length = newSize;
        this._capacity = newSize;
      }
    }
  }
  /**
   * コンテナの先頭要素を返す
   */
  begin() {
    const ite = this._size == 0 ? this.end() : new iterator(this, 0);
    return ite;
  }
  /**
   * コンテナの終端要素を返す
   */
  end() {
    const ite = new iterator(this, this._size);
    return ite;
  }
  getOffset(offset) {
    const newVector = new _csmVector();
    newVector._ptr = this.get(offset);
    newVector._size = this.get(offset).length;
    newVector._capacity = this.get(offset).length;
    return newVector;
  }
  static {
    // コンテナのキャパシティ
    this.s_defaultSize = 10;
  }
  // コンテナ初期化のデフォルトサイズ
};
var iterator = class _iterator {
  /**
   * コンストラクタ
   */
  constructor(v, index) {
    this._vector = v != void 0 ? v : null;
    this._index = index != void 0 ? index : 0;
  }
  /**
   * 代入
   */
  set(ite) {
    this._index = ite._index;
    this._vector = ite._vector;
    return this;
  }
  /**
   * 前置き++演算
   */
  preIncrement() {
    ++this._index;
    return this;
  }
  /**
   * 前置き--演算
   */
  preDecrement() {
    --this._index;
    return this;
  }
  /**
   * 後置き++演算子
   */
  increment() {
    const iteold = new _iterator(this._vector, this._index++);
    return iteold;
  }
  /**
   * 後置き--演算子
   */
  decrement() {
    const iteold = new _iterator(this._vector, this._index--);
    return iteold;
  }
  /**
   * ptr
   */
  ptr() {
    return this._vector._ptr[this._index];
  }
  /**
   * =演算子のオーバーロード
   */
  substitution(ite) {
    this._index = ite._index;
    this._vector = ite._vector;
    return this;
  }
  /**
   * !=演算子のオーバーロード
   */
  notEqual(ite) {
    return this._index != ite._index || this._vector != ite._vector;
  }
  // コンテナ
};
var Live2DCubismFramework;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.csmVector = csmVector;
  Live2DCubismFramework40.iterator = iterator;
})(Live2DCubismFramework || (Live2DCubismFramework = {}));

// miniprogram/pages/src1/type/csmstring.ts
var csmString = class {
  /**
   * 文字列を後方に追加する
   *
   * @param c 追加する文字列
   * @return 更新された文字列
   */
  append(c, length) {
    this.s += length !== void 0 ? c.substr(0, length) : c;
    return this;
  }
  /**
   * 文字サイズを拡張して文字を埋める
   * @param length    拡張する文字数
   * @param v         埋める文字
   * @return 更新された文字列
   */
  expansion(length, v) {
    for (let i = 0; i < length; i++) {
      this.append(v);
    }
    return this;
  }
  /**
   * 文字列の長さをバイト数で取得する
   */
  getBytes() {
    return encodeURIComponent(this.s).replace(/%../g, "x").length;
  }
  /**
   * 文字列の長さを返す
   */
  getLength() {
    return this.s.length;
  }
  /**
   * 文字列比較 <
   * @param s 比較する文字列
   * @return true:    比較する文字列より小さい
   * @return false:   比較する文字列より大きい
   */
  isLess(s) {
    return this.s < s.s;
  }
  /**
   * 文字列比較 >
   * @param s 比較する文字列
   * @return true:    比較する文字列より大きい
   * @return false:   比較する文字列より小さい
   */
  isGreat(s) {
    return this.s > s.s;
  }
  /**
   * 文字列比較 ==
   * @param s 比較する文字列
   * @return true:    比較する文字列と等しい
   * @return false:   比較する文字列と異なる
   */
  isEqual(s) {
    return this.s == s;
  }
  /**
   * 文字列が空かどうか
   * @return true: 空の文字列
   * @return false: 値が設定されている
   */
  isEmpty() {
    return this.s.length == 0;
  }
  /**
   * 引数付きコンストラクタ
   */
  constructor(s) {
    this.s = s;
  }
};
var Live2DCubismFramework2;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.csmString = csmString;
})(Live2DCubismFramework2 || (Live2DCubismFramework2 = {}));

// miniprogram/pages/src1/id/cubismid.ts
var CubismId = class _CubismId {
  /**
   * ID名を取得する
   */
  getString() {
    return this._id;
  }
  /**
   * コンストラクタ
   */
  constructor(id) {
    if (typeof id === "string") {
      this._id = new csmString(id);
      return;
    }
    this._id = id;
  }
  /**
   * idを比較
   * @param c 比較するid
   * @return 同じならばtrue,異なっていればfalseを返す
   */
  isEqual(c) {
    if (typeof c === "string") {
      return this._id.isEqual(c);
    } else if (c instanceof csmString) {
      return this._id.isEqual(c.s);
    } else if (c instanceof _CubismId) {
      return this._id.isEqual(c._id.s);
    }
    return false;
  }
  /**
   * idを比較
   * @param c 比較するid
   * @return 同じならばtrue,異なっていればfalseを返す
   */
  isNotEqual(c) {
    if (typeof c == "string") {
      return !this._id.isEqual(c);
    } else if (c instanceof csmString) {
      return !this._id.isEqual(c.s);
    } else if (c instanceof _CubismId) {
      return !this._id.isEqual(c._id.s);
    }
    return false;
  }
  // ID名
};
var Live2DCubismFramework3;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismId = CubismId;
})(Live2DCubismFramework3 || (Live2DCubismFramework3 = {}));

// miniprogram/pages/src1/id/cubismidmanager.ts
var CubismIdManager = class {
  /**
   * コンストラクタ
   */
  constructor() {
    this._ids = new csmVector();
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    for (let i = 0; i < this._ids.getSize(); ++i) {
      this._ids.set(i, void 0);
    }
    this._ids = null;
  }
  /**
   * ID名をリストから登録
   *
   * @param ids ID名リスト
   * @param count IDの個数
   */
  registerIds(ids) {
    for (let i = 0; i < ids.length; i++) {
      this.registerId(ids[i]);
    }
  }
  /**
   * ID名を登録
   *
   * @param id ID名
   */
  registerId(id) {
    let result = null;
    if ("string" == typeof id) {
      if ((result = this.findId(id)) != null) {
        return result;
      }
      result = new CubismId(id);
      this._ids.pushBack(result);
    } else {
      return this.registerId(id.s);
    }
    return result;
  }
  /**
   * ID名からIDを取得する
   *
   * @param id ID名
   */
  getId(id) {
    return this.registerId(id);
  }
  /**
   * ID名からIDの確認
   *
   * @return true 存在する
   * @return false 存在しない
   */
  isExist(id) {
    if ("string" == typeof id) {
      return this.findId(id) != null;
    }
    return this.isExist(id.s);
  }
  /**
   * ID名からIDを検索する。
   *
   * @param id ID名
   * @return 登録されているID。なければNULL。
   */
  findId(id) {
    for (let i = 0; i < this._ids.getSize(); ++i) {
      if (this._ids.at(i).getString().isEqual(id)) {
        return this._ids.at(i);
      }
    }
    return null;
  }
  // 登録されているIDのリスト
};
var Live2DCubismFramework4;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismIdManager = CubismIdManager;
})(Live2DCubismFramework4 || (Live2DCubismFramework4 = {}));

// miniprogram/pages/src1/math/cubismmatrix44.ts
var CubismMatrix44 = class _CubismMatrix44 {
  /**
   * コンストラクタ
   */
  constructor() {
    this._tr = new Float32Array(16);
    this.loadIdentity();
  }
  /**
   * 受け取った２つの行列の乗算を行う。
   *
   * @param a 行列a
   * @param b 行列b
   * @return 乗算結果の行列
   */
  static multiply(a, b, dst) {
    const c = new Float32Array([
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ]);
    const n = 4;
    for (let i = 0; i < n; ++i) {
      for (let j = 0; j < n; ++j) {
        for (let k = 0; k < n; ++k) {
          c[j + i * 4] += a[k + i * 4] * b[j + k * 4];
        }
      }
    }
    for (let i = 0; i < 16; ++i) {
      dst[i] = c[i];
    }
  }
  /**
   * 単位行列に初期化する
   */
  loadIdentity() {
    const c = new Float32Array([
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ]);
    this.setMatrix(c);
  }
  /**
   * 行列を設定
   *
   * @param tr 16個の浮動小数点数で表される4x4の行列
   */
  setMatrix(tr) {
    for (let i = 0; i < 16; ++i) {
      this._tr[i] = tr[i];
    }
  }
  /**
   * 行列を浮動小数点数の配列で取得
   *
   * @return 16個の浮動小数点数で表される4x4の行列
   */
  getArray() {
    return this._tr;
  }
  /**
   * X軸の拡大率を取得
   * @return X軸の拡大率
   */
  getScaleX() {
    return this._tr[0];
  }
  /**
   * Y軸の拡大率を取得する
   *
   * @return Y軸の拡大率
   */
  getScaleY() {
    return this._tr[5];
  }
  /**
   * X軸の移動量を取得
   * @return X軸の移動量
   */
  getTranslateX() {
    return this._tr[12];
  }
  /**
   * Y軸の移動量を取得
   * @return Y軸の移動量
   */
  getTranslateY() {
    return this._tr[13];
  }
  /**
   * X軸の値を現在の行列で計算
   *
   * @param src X軸の値
   * @return 現在の行列で計算されたX軸の値
   */
  transformX(src) {
    return this._tr[0] * src + this._tr[12];
  }
  /**
   * Y軸の値を現在の行列で計算
   *
   * @param src Y軸の値
   * @return 現在の行列で計算されたY軸の値
   */
  transformY(src) {
    return this._tr[5] * src + this._tr[13];
  }
  /**
   * X軸の値を現在の行列で逆計算
   */
  invertTransformX(src) {
    return (src - this._tr[12]) / this._tr[0];
  }
  /**
   * Y軸の値を現在の行列で逆計算
   */
  invertTransformY(src) {
    return (src - this._tr[13]) / this._tr[5];
  }
  /**
   * 現在の行列の位置を起点にして移動
   *
   * 現在の行列の位置を起点にして相対的に移動する。
   *
   * @param x X軸の移動量
   * @param y Y軸の移動量
   */
  translateRelative(x, y) {
    const tr1 = new Float32Array([
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      x,
      y,
      0,
      1
    ]);
    _CubismMatrix44.multiply(tr1, this._tr, this._tr);
  }
  /**
   * 現在の行列の位置を移動
   *
   * 現在の行列の位置を指定した位置へ移動する
   *
   * @param x X軸の移動量
   * @param y y軸の移動量
   */
  translate(x, y) {
    this._tr[12] = x;
    this._tr[13] = y;
  }
  /**
   * 現在の行列のX軸の位置を指定した位置へ移動する
   *
   * @param x X軸の移動量
   */
  translateX(x) {
    this._tr[12] = x;
  }
  /**
   * 現在の行列のY軸の位置を指定した位置へ移動する
   *
   * @param y Y軸の移動量
   */
  translateY(y) {
    this._tr[13] = y;
  }
  /**
   * 現在の行列の拡大率を相対的に設定する
   *
   * @param x X軸の拡大率
   * @param y Y軸の拡大率
   */
  scaleRelative(x, y) {
    const tr1 = new Float32Array([
      x,
      0,
      0,
      0,
      0,
      y,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ]);
    _CubismMatrix44.multiply(tr1, this._tr, this._tr);
  }
  /**
   * 現在の行列の拡大率を指定した倍率に設定する
   *
   * @param x X軸の拡大率
   * @param y Y軸の拡大率
   */
  scale(x, y) {
    this._tr[0] = x;
    this._tr[5] = y;
  }
  /**
   * 現在の行列に行列を乗算
   *
   * @param m 行列
   */
  multiplyByMatrix(m) {
    _CubismMatrix44.multiply(m.getArray(), this._tr, this._tr);
  }
  /**
   * オブジェクトのコピーを生成する
   */
  clone() {
    const cloneMatrix = new _CubismMatrix44();
    for (let i = 0; i < this._tr.length; i++) {
      cloneMatrix._tr[i] = this._tr[i];
    }
    return cloneMatrix;
  }
  // 4x4行列データ
};
var Live2DCubismFramework5;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismMatrix44 = CubismMatrix44;
})(Live2DCubismFramework5 || (Live2DCubismFramework5 = {}));

// miniprogram/pages/src1/rendering/cubismrenderer.ts
var CubismRenderer = class {
  /**
   * レンダラのインスタンスを生成して取得する
   *
   * @return レンダラのインスタンス
   */
  static create() {
    return null;
  }
  /**
   * レンダラのインスタンスを解放する
   */
  static delete(renderer) {
    renderer = null;
  }
  /**
   * レンダラの初期化処理を実行する
   * 引数に渡したモデルからレンダラの初期化処理に必要な情報を取り出すことができる
   * @param model モデルのインスタンス
   */
  initialize(model) {
    this._model = model;
  }
  /**
   * モデルを描画する
   */
  drawModel() {
    if (this.getModel() == null) return;
    this.doDrawModel();
  }
  /**
   * Model-View-Projection 行列をセットする
   * 配列は複製されるので、元の配列は外で破棄して良い
   * @param matrix44 Model-View-Projection 行列
   */
  setMvpMatrix(matrix44) {
    this._mvpMatrix4x4.setMatrix(matrix44.getArray());
  }
  /**
   * Model-View-Projection 行列を取得する
   * @return Model-View-Projection 行列
   */
  getMvpMatrix() {
    return this._mvpMatrix4x4;
  }
  /**
   * モデルの色をセットする
   * 各色0.0~1.0の間で指定する（1.0が標準の状態）
   * @param red 赤チャンネルの値
   * @param green 緑チャンネルの値
   * @param blue 青チャンネルの値
   * @param alpha αチャンネルの値
   */
  setModelColor(red, green, blue, alpha) {
    if (red < 0) {
      red = 0;
    } else if (red > 1) {
      red = 1;
    }
    if (green < 0) {
      green = 0;
    } else if (green > 1) {
      green = 1;
    }
    if (blue < 0) {
      blue = 0;
    } else if (blue > 1) {
      blue = 1;
    }
    if (alpha < 0) {
      alpha = 0;
    } else if (alpha > 1) {
      alpha = 1;
    }
    this._modelColor.R = red;
    this._modelColor.G = green;
    this._modelColor.B = blue;
    this._modelColor.A = alpha;
  }
  /**
   * モデルの色を取得する
   * 各色0.0~1.0の間で指定する(1.0が標準の状態)
   *
   * @return RGBAのカラー情報
   */
  getModelColor() {
    return JSON.parse(JSON.stringify(this._modelColor));
  }
  /**
   * 乗算済みαの有効・無効をセットする
   * 有効にするならtrue、無効にするならfalseをセットする
   */
  setIsPremultipliedAlpha(enable) {
    this._isPremultipliedAlpha = enable;
  }
  /**
   * 乗算済みαの有効・無効を取得する
   * @return true 乗算済みのα有効
   * @return false 乗算済みのα無効
   */
  isPremultipliedAlpha() {
    return this._isPremultipliedAlpha;
  }
  /**
   * カリング（片面描画）の有効・無効をセットする。
   * 有効にするならtrue、無効にするならfalseをセットする
   */
  setIsCulling(culling) {
    this._isCulling = culling;
  }
  /**
   * カリング（片面描画）の有効・無効を取得する。
   * @return true カリング有効
   * @return false カリング無効
   */
  isCulling() {
    return this._isCulling;
  }
  /**
   * テクスチャの異方性フィルタリングのパラメータをセットする
   * パラメータ値の影響度はレンダラの実装に依存する
   * @param n パラメータの値
   */
  setAnisotropy(n) {
    this._anisotropy = n;
  }
  /**
   * テクスチャの異方性フィルタリングのパラメータをセットする
   * @return 異方性フィルタリングのパラメータ
   */
  getAnisotropy() {
    return this._anisotropy;
  }
  /**
   * レンダリングするモデルを取得する
   * @return レンダリングするモデル
   */
  getModel() {
    return this._model;
  }
  /**
   * コンストラクタ
   */
  constructor() {
    this._isCulling = false;
    this._isPremultipliedAlpha = false;
    this._anisotropy = 0;
    this._model = null;
    this._modelColor = new CubismTextureColor();
    this._mvpMatrix4x4 = new CubismMatrix44();
    this._mvpMatrix4x4.loadIdentity();
  }
  // レンダリング対象のモデル
};
var CubismBlendMode = /* @__PURE__ */ ((CubismBlendMode2) => {
  CubismBlendMode2[CubismBlendMode2["CubismBlendMode_Normal"] = 0] = "CubismBlendMode_Normal";
  CubismBlendMode2[CubismBlendMode2["CubismBlendMode_Additive"] = 1] = "CubismBlendMode_Additive";
  CubismBlendMode2[CubismBlendMode2["CubismBlendMode_Multiplicative"] = 2] = "CubismBlendMode_Multiplicative";
  return CubismBlendMode2;
})(CubismBlendMode || {});
var CubismTextureColor = class {
  /**
   * コンストラクタ
   */
  constructor() {
    this.R = 1;
    this.G = 1;
    this.B = 1;
    this.A = 1;
  }
  // αチャンネル
};
var Live2DCubismFramework6;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismBlendMode = CubismBlendMode;
  Live2DCubismFramework40.CubismRenderer = CubismRenderer;
  Live2DCubismFramework40.CubismTextureColor = CubismTextureColor;
})(Live2DCubismFramework6 || (Live2DCubismFramework6 = {}));

// miniprogram/pages/src1/cubismframeworkconfig.ts
var CSM_LOG_LEVEL_VERBOSE = 0;
var CSM_LOG_LEVEL_DEBUG = 1;
var CSM_LOG_LEVEL_INFO = 2;
var CSM_LOG_LEVEL_WARNING = 3;
var CSM_LOG_LEVEL_ERROR = 4;
var CSM_LOG_LEVEL = CSM_LOG_LEVEL_VERBOSE;

// miniprogram/pages/src1/utils/cubismdebug.ts
var CubismLogPrint = (level, fmt, args) => {
  CubismDebug.print(level, "[CSM]" + fmt, args);
};
var CubismLogPrintIn = (level, fmt, args) => {
  CubismLogPrint(level, fmt + "\n", args);
};
var CSM_ASSERT = (expr) => {
  console.assert(expr);
};
var CubismLogVerbose;
var CubismLogDebug;
var CubismLogInfo;
var CubismLogWarning;
var CubismLogError;
if (CSM_LOG_LEVEL <= CSM_LOG_LEVEL_VERBOSE) {
  CubismLogVerbose = (fmt, ...args) => {
    CubismLogPrintIn(0 /* LogLevel_Verbose */, "[V]" + fmt, args);
  };
  CubismLogDebug = (fmt, ...args) => {
    CubismLogPrintIn(1 /* LogLevel_Debug */, "[D]" + fmt, args);
  };
  CubismLogInfo = (fmt, ...args) => {
    CubismLogPrintIn(2 /* LogLevel_Info */, "[I]" + fmt, args);
  };
  CubismLogWarning = (fmt, ...args) => {
    CubismLogPrintIn(3 /* LogLevel_Warning */, "[W]" + fmt, args);
  };
  CubismLogError = (fmt, ...args) => {
    CubismLogPrintIn(4 /* LogLevel_Error */, "[E]" + fmt, args);
  };
} else if (CSM_LOG_LEVEL == CSM_LOG_LEVEL_DEBUG) {
  CubismLogDebug = (fmt, ...args) => {
    CubismLogPrintIn(1 /* LogLevel_Debug */, "[D]" + fmt, args);
  };
  CubismLogInfo = (fmt, ...args) => {
    CubismLogPrintIn(2 /* LogLevel_Info */, "[I]" + fmt, args);
  };
  CubismLogWarning = (fmt, ...args) => {
    CubismLogPrintIn(3 /* LogLevel_Warning */, "[W]" + fmt, args);
  };
  CubismLogError = (fmt, ...args) => {
    CubismLogPrintIn(4 /* LogLevel_Error */, "[E]" + fmt, args);
  };
} else if (CSM_LOG_LEVEL == CSM_LOG_LEVEL_INFO) {
  CubismLogInfo = (fmt, ...args) => {
    CubismLogPrintIn(2 /* LogLevel_Info */, "[I]" + fmt, args);
  };
  CubismLogWarning = (fmt, ...args) => {
    CubismLogPrintIn(3 /* LogLevel_Warning */, "[W]" + fmt, args);
  };
  CubismLogError = (fmt, ...args) => {
    CubismLogPrintIn(4 /* LogLevel_Error */, "[E]" + fmt, args);
  };
} else if (CSM_LOG_LEVEL == CSM_LOG_LEVEL_WARNING) {
  CubismLogWarning = (fmt, ...args) => {
    CubismLogPrintIn(3 /* LogLevel_Warning */, "[W]" + fmt, args);
  };
  CubismLogError = (fmt, ...args) => {
    CubismLogPrintIn(4 /* LogLevel_Error */, "[E]" + fmt, args);
  };
} else if (CSM_LOG_LEVEL == CSM_LOG_LEVEL_ERROR) {
  CubismLogError = (fmt, ...args) => {
    CubismLogPrintIn(4 /* LogLevel_Error */, "[E]" + fmt, args);
  };
}
var CubismDebug = class {
  /**
   * ログを出力する。第一引数にログレベルを設定する。
   * CubismFramework.initialize()時にオプションで設定されたログ出力レベルを下回る場合はログに出さない。
   *
   * @param logLevel ログレベルの設定
   * @param format 書式付き文字列
   * @param args 可変長引数
   */
  static print(logLevel, format, args) {
    if (logLevel < CubismFramework.getLoggingLevel()) {
      return;
    }
    const logPrint = CubismFramework.coreLogFunction;
    if (!logPrint) return;
    const buffer = format.replace(/\{(\d+)\}/g, (m, k) => {
      return args[k];
    });
    logPrint(buffer);
  }
  /**
   * データから指定した長さだけダンプ出力する。
   * CubismFramework.initialize()時にオプションで設定されたログ出力レベルを下回る場合はログに出さない。
   *
   * @param logLevel ログレベルの設定
   * @param data ダンプするデータ
   * @param length ダンプする長さ
   */
  static dumpBytes(logLevel, data, length) {
    for (let i = 0; i < length; i++) {
      if (i % 16 == 0 && i > 0) this.print(logLevel, "\n");
      else if (i % 8 == 0 && i > 0) this.print(logLevel, "  ");
      this.print(logLevel, "{0} ", [data[i] & 255]);
    }
    this.print(logLevel, "\n");
  }
  /**
   * private コンストラクタ
   */
  constructor() {
  }
};
var Live2DCubismFramework7;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismDebug = CubismDebug;
})(Live2DCubismFramework7 || (Live2DCubismFramework7 = {}));

// miniprogram/pages/src1/type/csmmap.ts
var csmPair = class {
  /**
   * コンストラクタ
   * @param key Keyとしてセットする値
   * @param value Valueとしてセットする値
   */
  constructor(key, value) {
    this.first = key == void 0 ? null : key;
    this.second = value == void 0 ? null : value;
  }
  // valueとして用いる変数
};
var csmMap = class _csmMap {
  /**
   * 引数付きコンストラクタ
   * @param size 初期化時点で確保するサイズ
   */
  constructor(size) {
    if (size != void 0) {
      if (size < 1) {
        this._keyValues = [];
        this._dummyValue = null;
        this._size = 0;
      } else {
        this._keyValues = new Array(size);
        this._size = size;
      }
    } else {
      this._keyValues = [];
      this._dummyValue = null;
      this._size = 0;
    }
  }
  /**
   * デストラクタ
   */
  release() {
    this.clear();
  }
  /**
   * キーを追加する
   * @param key 新たに追加するキー
   */
  appendKey(key) {
    this.prepareCapacity(this._size + 1, false);
    this._keyValues[this._size] = new csmPair(key);
    this._size += 1;
  }
  /**
   * 添字演算子[key]のオーバーロード(get)
   * @param key 添字から特定されるValue値
   */
  getValue(key) {
    let found = -1;
    for (let i = 0; i < this._size; i++) {
      if (this._keyValues[i].first == key) {
        found = i;
        break;
      }
    }
    if (found >= 0) {
      return this._keyValues[found].second;
    } else {
      this.appendKey(key);
      return this._keyValues[this._size - 1].second;
    }
  }
  /**
   * 添字演算子[key]のオーバーロード(set)
   * @param key 添字から特定されるValue値
   * @param value 代入するValue値
   */
  setValue(key, value) {
    let found = -1;
    for (let i = 0; i < this._size; i++) {
      if (this._keyValues[i].first == key) {
        found = i;
        break;
      }
    }
    if (found >= 0) {
      this._keyValues[found].second = value;
    } else {
      this.appendKey(key);
      this._keyValues[this._size - 1].second = value;
    }
  }
  /**
   * 引数で渡したKeyを持つ要素が存在するか
   * @param key 存在を確認するkey
   * @return true 引数で渡したkeyを持つ要素が存在する
   * @return false 引数で渡したkeyを持つ要素が存在しない
   */
  isExist(key) {
    for (let i = 0; i < this._size; i++) {
      if (this._keyValues[i].first == key) {
        return true;
      }
    }
    return false;
  }
  /**
   * keyValueのポインタを全て解放する
   */
  clear() {
    this._keyValues = void 0;
    this._keyValues = null;
    this._keyValues = [];
    this._size = 0;
  }
  /**
   * コンテナのサイズを取得する
   *
   * @return コンテナのサイズ
   */
  getSize() {
    return this._size;
  }
  /**
   * コンテナのキャパシティを確保する
   * @param newSize 新たなキャパシティ。引数の値が現在のサイズ未満の場合は何もしない。
   * @param fitToSize trueなら指定したサイズに合わせる。falseならサイズを2倍確保しておく。
   */
  prepareCapacity(newSize, fitToSize) {
    if (newSize > this._keyValues.length) {
      if (this._keyValues.length == 0) {
        if (!fitToSize && newSize < _csmMap.DefaultSize)
          newSize = _csmMap.DefaultSize;
        this._keyValues.length = newSize;
      } else {
        if (!fitToSize && newSize < this._keyValues.length * 2)
          newSize = this._keyValues.length * 2;
        this._keyValues.length = newSize;
      }
    }
  }
  /**
   * コンテナの先頭要素を返す
   */
  begin() {
    const ite = new iterator2(this, 0);
    return ite;
  }
  /**
   * コンテナの終端要素を返す
   */
  end() {
    const ite = new iterator2(
      this,
      this._size
    );
    return ite;
  }
  /**
   * コンテナから要素を削除する
   *
   * @param ite 削除する要素
   */
  erase(ite) {
    const index = ite._index;
    if (index < 0 || this._size <= index) {
      return ite;
    }
    this._keyValues.splice(index, 1);
    --this._size;
    const ite2 = new iterator2(
      this,
      index
    );
    return ite2;
  }
  /**
   * コンテナの値を32ビット符号付き整数型でダンプする
   */
  dumpAsInt() {
    for (let i = 0; i < this._size; i++) {
      CubismLogDebug("{0} ,", this._keyValues[i]);
      CubismLogDebug("\n");
    }
  }
  static {
    this.DefaultSize = 10;
  }
  // コンテナの要素数
};
var iterator2 = class _iterator {
  /**
   * コンストラクタ
   */
  constructor(v, idx) {
    this._map = v != void 0 ? v : new csmMap();
    this._index = idx != void 0 ? idx : 0;
  }
  /**
   * =演算子のオーバーロード
   */
  set(ite) {
    this._index = ite._index;
    this._map = ite._map;
    return this;
  }
  /**
   * 前置き++演算子のオーバーロード
   */
  preIncrement() {
    ++this._index;
    return this;
  }
  /**
   * 前置き--演算子のオーバーロード
   */
  preDecrement() {
    --this._index;
    return this;
  }
  /**
   * 後置き++演算子のオーバーロード
   */
  increment() {
    const iteold = new _iterator(this._map, this._index++);
    return iteold;
  }
  /**
   * 後置き--演算子のオーバーロード
   */
  decrement() {
    const iteold = new _iterator(this._map, this._index);
    this._map = iteold._map;
    this._index = iteold._index;
    return this;
  }
  /**
   * *演算子のオーバーロード
   */
  ptr() {
    return this._map._keyValues[this._index];
  }
  /**
   * !=演算
   */
  notEqual(ite) {
    return this._index != ite._index || this._map != ite._map;
  }
  // コンテナ
};
var Live2DCubismFramework8;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.csmMap = csmMap;
  Live2DCubismFramework40.csmPair = csmPair;
  Live2DCubismFramework40.iterator = iterator2;
})(Live2DCubismFramework8 || (Live2DCubismFramework8 = {}));

// miniprogram/pages/src1/utils/cubismjson.ts
var CSM_JSON_ERROR_TYPE_MISMATCH = "Error: type mismatch";
var CSM_JSON_ERROR_INDEX_OF_BOUNDS = "Error: index out of bounds";
var Value = class _Value {
  /**
   * コンストラクタ
   */
  constructor() {
  }
  /**
   * 要素を文字列型で返す(string)
   */
  getRawString(defaultValue, indent) {
    return this.getString(defaultValue, indent);
  }
  /**
   * 要素を数値型で返す(number)
   */
  toInt(defaultValue = 0) {
    return defaultValue;
  }
  /**
   * 要素を数値型で返す(number)
   */
  toFloat(defaultValue = 0) {
    return defaultValue;
  }
  /**
   * 要素を真偽値で返す(boolean)
   */
  toBoolean(defaultValue = false) {
    return defaultValue;
  }
  /**
   * サイズを返す
   */
  getSize() {
    return 0;
  }
  /**
   * 要素を配列で返す(Value[])
   */
  getArray(defaultValue = null) {
    return defaultValue;
  }
  /**
   * 要素をコンテナで返す(array)
   */
  getVector(defaultValue = new csmVector()) {
    return defaultValue;
  }
  /**
   * 要素をマップで返す(csmMap<csmString, Value>)
   */
  getMap(defaultValue) {
    return defaultValue;
  }
  /**
   * 添字演算子[index]
   */
  getValueByIndex(index) {
    return _Value.errorValue.setErrorNotForClientCall(
      CSM_JSON_ERROR_TYPE_MISMATCH
    );
  }
  /**
   * 添字演算子[string | csmString]
   */
  getValueByString(s) {
    return _Value.nullValue.setErrorNotForClientCall(
      CSM_JSON_ERROR_TYPE_MISMATCH
    );
  }
  /**
   * マップのキー一覧をコンテナで返す
   *
   * @return マップのキーの一覧
   */
  getKeys() {
    return _Value.s_dummyKeys;
  }
  /**
   * Valueの種類がエラー値ならtrue
   */
  isError() {
    return false;
  }
  /**
   * Valueの種類がnullならtrue
   */
  isNull() {
    return false;
  }
  /**
   * Valueの種類が真偽値ならtrue
   */
  isBool() {
    return false;
  }
  /**
   * Valueの種類が数値型ならtrue
   */
  isFloat() {
    return false;
  }
  /**
   * Valueの種類が文字列ならtrue
   */
  isString() {
    return false;
  }
  /**
   * Valueの種類が配列ならtrue
   */
  isArray() {
    return false;
  }
  /**
   * Valueの種類がマップ型ならtrue
   */
  isMap() {
    return false;
  }
  equals(value) {
    return false;
  }
  /**
   * Valueの値が静的ならtrue、静的なら解放しない
   */
  isStatic() {
    return false;
  }
  /**
   * Valueにエラー値をセットする
   */
  setErrorNotForClientCall(errorStr) {
    return JsonError.errorValue;
  }
  /**
   * 初期化用メソッド
   */
  static staticInitializeNotForClientCall() {
    JsonBoolean.trueValue = new JsonBoolean(true);
    JsonBoolean.falseValue = new JsonBoolean(false);
    _Value.errorValue = new JsonError("ERROR", true);
    _Value.nullValue = new JsonNullvalue();
    _Value.s_dummyKeys = new csmVector();
  }
  /**
   * リリース用メソッド
   */
  static staticReleaseNotForClientCall() {
    JsonBoolean.trueValue = null;
    JsonBoolean.falseValue = null;
    _Value.errorValue = null;
    _Value.nullValue = null;
    _Value.s_dummyKeys = null;
  }
  // 一時的な返り値として返すNULL。   CubismFramework::Disposeするまではdeleteしない
};
var CubismJson = class _CubismJson {
  /**
   * コンストラクタ
   */
  constructor(buffer, length) {
    this._error = null;
    this._lineCount = 0;
    this._root = null;
    if (buffer != void 0) {
      this.parseBytes(buffer, length);
    }
  }
  /**
   * バイトデータから直接ロードしてパースする
   *
   * @param buffer バッファ
   * @param size バッファサイズ
   * @return CubismJsonクラスのインスタンス。失敗したらNULL
   */
  static create(buffer, size) {
    const json = new _CubismJson();
    const succeeded = json.parseBytes(buffer, size);
    if (!succeeded) {
      _CubismJson.delete(json);
      return null;
    } else {
      return json;
    }
  }
  /**
   * パースしたJSONオブジェクトの解放処理
   *
   * @param instance CubismJsonクラスのインスタンス
   */
  static delete(instance) {
    instance = null;
  }
  /**
   * パースしたJSONのルート要素を返す
   */
  getRoot() {
    return this._root;
  }
  /**
   *  UnicodeのバイナリをStringに変換
   *
   * @param buffer 変換するバイナリデータ
   * @return 変換後の文字列
   */
  arrayBufferToString(buffer) {
    const uint8Array = new Uint8Array(buffer);
    let str = "";
    for (let i = 0, len = uint8Array.length; i < len; ++i) {
      str += "%" + this.pad(uint8Array[i].toString(16));
    }
    str = decodeURIComponent(str);
    return str;
  }
  /**
   * エンコード、パディング
   */
  pad(n) {
    return n.length < 2 ? "0" + n : n;
  }
  /**
   * JSONのパースを実行する
   * @param buffer    パース対象のデータバイト
   * @param size      データバイトのサイズ
   * return true : 成功
   * return false: 失敗
   */
  parseBytes(buffer, size) {
    const endPos = new Array(1);
    const decodeBuffer = this.arrayBufferToString(buffer);
    this._root = this.parseValue(decodeBuffer, size, 0, endPos);
    if (this._error) {
      let strbuf = "\0";
      strbuf = "Json parse error : @line " + (this._lineCount + 1) + "\n";
      this._root = new JsonString(strbuf);
      CubismLogInfo("{0}", this._root.getRawString());
      return false;
    } else if (this._root == null) {
      this._root = new JsonError(new csmString(this._error), false);
      return false;
    }
    return true;
  }
  /**
   * パース時のエラー値を返す
   */
  getParseError() {
    return this._error;
  }
  /**
   * ルート要素の次の要素がファイルの終端だったらtrueを返す
   */
  checkEndOfFile() {
    return this._root.getArray()[1].equals("EOF");
  }
  /**
   * JSONエレメントからValue(float,String,Value*,Array,null,true,false)をパースする
   * エレメントの書式に応じて内部でParseString(), ParseObject(), ParseArray()を呼ぶ
   *
   * @param   buffer      JSONエレメントのバッファ
   * @param   length      パースする長さ
   * @param   begin       パースを開始する位置
   * @param   outEndPos   パース終了時の位置
   * @return      パースから取得したValueオブジェクト
   */
  parseValue(buffer, length, begin, outEndPos) {
    if (this._error) return null;
    let o = null;
    let i = begin;
    let f;
    for (; i < length; i++) {
      const c = buffer[i];
      switch (c) {
        case "-":
        case ".":
        case "0":
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9": {
          const afterString = new Array(1);
          f = strtod(buffer.slice(i), afterString);
          outEndPos[0] = buffer.indexOf(afterString[0]);
          return new JsonFloat(f);
        }
        case '"':
          return new JsonString(
            this.parseString(buffer, length, i + 1, outEndPos)
          );
        // \"の次の文字から
        case "[":
          o = this.parseArray(buffer, length, i + 1, outEndPos);
          return o;
        case "{":
          o = this.parseObject(buffer, length, i + 1, outEndPos);
          return o;
        case "n":
          if (i + 3 < length) {
            o = new JsonNullvalue();
            outEndPos[0] = i + 4;
          } else {
            this._error = "parse null";
          }
          return o;
        case "t":
          if (i + 3 < length) {
            o = JsonBoolean.trueValue;
            outEndPos[0] = i + 4;
          } else {
            this._error = "parse true";
          }
          return o;
        case "f":
          if (i + 4 < length) {
            o = JsonBoolean.falseValue;
            outEndPos[0] = i + 5;
          } else {
            this._error = "illegal ',' position";
          }
          return o;
        case ",":
          this._error = "illegal ',' position";
          return null;
        case "]":
          outEndPos[0] = i;
          return null;
        case "\n":
          this._lineCount++;
        case " ":
        case "	":
        case "\r":
        default:
          break;
      }
    }
    this._error = "illegal end of value";
    return null;
  }
  /**
   * 次の「"」までの文字列をパースする。
   *
   * @param   string  ->  パース対象の文字列
   * @param   length  ->  パースする長さ
   * @param   begin   ->  パースを開始する位置
   * @param  outEndPos   ->  パース終了時の位置
   * @return      パースした文F字列要素
   */
  parseString(string, length, begin, outEndPos) {
    if (this._error) return null;
    let i = begin;
    let c, c2;
    const ret = new csmString("");
    let bufStart = begin;
    for (; i < length; i++) {
      c = string[i];
      switch (c) {
        case '"': {
          outEndPos[0] = i + 1;
          ret.append(string.slice(bufStart), i - bufStart);
          return ret.s;
        }
        case "//": {
          i++;
          if (i - 1 > bufStart) {
            ret.append(string.slice(bufStart), i - bufStart);
          }
          bufStart = i + 1;
          if (i < length) {
            c2 = string[i];
            switch (c2) {
              case "\\":
                ret.expansion(1, "\\");
                break;
              case '"':
                ret.expansion(1, '"');
                break;
              case "/":
                ret.expansion(1, "/");
                break;
              case "b":
                ret.expansion(1, "\b");
                break;
              case "f":
                ret.expansion(1, "\f");
                break;
              case "n":
                ret.expansion(1, "\n");
                break;
              case "r":
                ret.expansion(1, "\r");
                break;
              case "t":
                ret.expansion(1, "	");
                break;
              case "u":
                this._error = "parse string/unicord escape not supported";
                break;
              default:
                break;
            }
          } else {
            this._error = "parse string/escape error";
          }
        }
        default: {
          break;
        }
      }
    }
    this._error = "parse string/illegal end";
    return null;
  }
  /**
   * JSONのオブジェクトエレメントをパースしてValueオブジェクトを返す
   *
   * @param buffer    JSONエレメントのバッファ
   * @param length    パースする長さ
   * @param begin     パースを開始する位置
   * @param outEndPos パース終了時の位置
   * @return パースから取得したValueオブジェクト
   */
  parseObject(buffer, length, begin, outEndPos) {
    if (this._error) return null;
    const ret = new JsonMap();
    let key = "";
    let i = begin;
    let c = "";
    const localRetEndPos2 = Array(1);
    let ok = false;
    for (; i < length; i++) {
      FOR_LOOP: for (; i < length; i++) {
        c = buffer[i];
        switch (c) {
          case '"':
            key = this.parseString(buffer, length, i + 1, localRetEndPos2);
            if (this._error) {
              return null;
            }
            i = localRetEndPos2[0];
            ok = true;
            break FOR_LOOP;
          //-- loopから出る
          case "}":
            outEndPos[0] = i + 1;
            return ret;
          // 空
          case ":":
            this._error = "illegal ':' position";
            break;
          case "\n":
            this._lineCount++;
          default:
            break;
        }
      }
      if (!ok) {
        this._error = "key not found";
        return null;
      }
      ok = false;
      FOR_LOOP2: for (; i < length; i++) {
        c = buffer[i];
        switch (c) {
          case ":":
            ok = true;
            i++;
            break FOR_LOOP2;
          case "}":
            this._error = "illegal '}' position";
            break;
          case "\n":
            this._lineCount++;
          // case ' ': case '\t' : case '\r':
          default:
            break;
        }
      }
      if (!ok) {
        this._error = "':' not found";
        return null;
      }
      const value = this.parseValue(buffer, length, i, localRetEndPos2);
      if (this._error) {
        return null;
      }
      i = localRetEndPos2[0];
      ret.put(key, value);
      FOR_LOOP3: for (; i < length; i++) {
        c = buffer[i];
        switch (c) {
          case ",":
            break FOR_LOOP3;
          case "}":
            outEndPos[0] = i + 1;
            return ret;
          // 正常終了
          case "\n":
            this._lineCount++;
          default:
            break;
        }
      }
    }
    this._error = "illegal end of perseObject";
    return null;
  }
  /**
   * 次の「"」までの文字列をパースする。
   * @param buffer    JSONエレメントのバッファ
   * @param length    パースする長さ
   * @param begin     パースを開始する位置
   * @param outEndPos パース終了時の位置
   * @return パースから取得したValueオブジェクト
   */
  parseArray(buffer, length, begin, outEndPos) {
    if (this._error) return null;
    let ret = new JsonArray();
    let i = begin;
    let c;
    const localRetEndpos2 = new Array(1);
    for (; i < length; i++) {
      const value = this.parseValue(buffer, length, i, localRetEndpos2);
      if (this._error) {
        return null;
      }
      i = localRetEndpos2[0];
      if (value) {
        ret.add(value);
      }
      FOR_LOOP: for (; i < length; i++) {
        c = buffer[i];
        switch (c) {
          case ",":
            break FOR_LOOP;
          case "]":
            outEndPos[0] = i + 1;
            return ret;
          // 終了
          case "\n":
            ++this._lineCount;
          //case ' ': case '\t': case '\r':
          default:
            break;
        }
      }
    }
    ret = void 0;
    this._error = "illegal end of parseObject";
    return null;
  }
  // パースされたルート要素
};
var JsonFloat = class extends Value {
  /**
   * コンストラクタ
   */
  constructor(v) {
    super();
    this._value = v;
  }
  /**
   * Valueの種類が数値型ならtrue
   */
  isFloat() {
    return true;
  }
  /**
   * 要素を文字列で返す(csmString型)
   */
  getString(defaultValue, indent) {
    const strbuf = "\0";
    this._value = parseFloat(strbuf);
    this._stringBuffer = strbuf;
    return this._stringBuffer;
  }
  /**
   * 要素を数値型で返す(number)
   */
  toInt(defaultValue = 0) {
    return parseInt(this._value.toString());
  }
  /**
   * 要素を数値型で返す(number)
   */
  toFloat(defaultValue = 0) {
    return this._value;
  }
  equals(value) {
    if ("number" === typeof value) {
      if (Math.round(value)) {
        return false;
      } else {
        return value == this._value;
      }
    }
    return false;
  }
  // JSON要素の値
};
var JsonBoolean = class extends Value {
  /**
   * Valueの種類が真偽値ならtrue
   */
  isBool() {
    return true;
  }
  /**
   * 要素を真偽値で返す(boolean)
   */
  toBoolean(defaultValue = false) {
    return this._boolValue;
  }
  /**
   * 要素を文字列で返す(csmString型)
   */
  getString(defaultValue, indent) {
    this._stringBuffer = this._boolValue ? "true" : "false";
    return this._stringBuffer;
  }
  equals(value) {
    if ("boolean" === typeof value) {
      return value == this._boolValue;
    }
    return false;
  }
  /**
   * Valueの値が静的ならtrue, 静的なら解放しない
   */
  isStatic() {
    return true;
  }
  /**
   * 引数付きコンストラクタ
   */
  constructor(v) {
    super();
    this._boolValue = v;
  }
  // JSON要素の値
};
var JsonString = class extends Value {
  constructor(s) {
    super();
    if ("string" === typeof s) {
      this._stringBuffer = s;
    }
    if (s instanceof csmString) {
      this._stringBuffer = s.s;
    }
  }
  /**
   * Valueの種類が文字列ならtrue
   */
  isString() {
    return true;
  }
  /**
   * 要素を文字列で返す(csmString型)
   */
  getString(defaultValue, indent) {
    return this._stringBuffer;
  }
  equals(value) {
    if ("string" === typeof value) {
      return this._stringBuffer == value;
    }
    if (value instanceof csmString) {
      return this._stringBuffer == value.s;
    }
    return false;
  }
};
var JsonError = class extends JsonString {
  /**
   * Valueの値が静的ならtrue、静的なら解放しない
   */
  isStatic() {
    return this._isStatic;
  }
  /**
   * エラー情報をセットする
   */
  setErrorNotForClientCall(s) {
    this._stringBuffer = s;
    return this;
  }
  /**
   * 引数付きコンストラクタ
   */
  constructor(s, isStatic) {
    if ("string" === typeof s) {
      super(s);
    } else {
      super(s);
    }
    this._isStatic = isStatic;
  }
  /**
   * Valueの種類がエラー値ならtrue
   */
  isError() {
    return true;
  }
  // 静的なValueかどうか
};
var JsonNullvalue = class extends Value {
  /**
   * Valueの種類がNULL値ならtrue
   */
  isNull() {
    return true;
  }
  /**
   * 要素を文字列で返す(csmString型)
   */
  getString(defaultValue, indent) {
    return this._stringBuffer;
  }
  /**
   * Valueの値が静的ならtrue, 静的なら解放しない
   */
  isStatic() {
    return true;
  }
  /**
   * Valueにエラー値をセットする
   */
  setErrorNotForClientCall(s) {
    this._stringBuffer = s;
    return JsonError.nullValue;
  }
  /**
   * コンストラクタ
   */
  constructor() {
    super();
    this._stringBuffer = "NullValue";
  }
};
var JsonArray = class extends Value {
  /**
   * コンストラクタ
   */
  constructor() {
    super();
    this._array = new csmVector();
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    for (let ite = this._array.begin(); ite.notEqual(this._array.end()); ite.preIncrement()) {
      let v = ite.ptr();
      if (v && !v.isStatic()) {
        v = void 0;
        v = null;
      }
    }
  }
  /**
   * Valueの種類が配列ならtrue
   */
  isArray() {
    return true;
  }
  /**
   * 添字演算子[index]
   */
  getValueByIndex(index) {
    if (index < 0 || this._array.getSize() <= index) {
      return Value.errorValue.setErrorNotForClientCall(
        CSM_JSON_ERROR_INDEX_OF_BOUNDS
      );
    }
    const v = this._array.at(index);
    if (v == null) {
      return Value.nullValue;
    }
    return v;
  }
  /**
   * 添字演算子[string | csmString]
   */
  getValueByString(s) {
    return Value.errorValue.setErrorNotForClientCall(
      CSM_JSON_ERROR_TYPE_MISMATCH
    );
  }
  /**
   * 要素を文字列で返す(csmString型)
   */
  getString(defaultValue, indent) {
    const stringBuffer = indent + "[\n";
    for (let ite = this._array.begin(); ite.notEqual(this._array.end()); ite.increment()) {
      const v = ite.ptr();
      this._stringBuffer += indent + "" + v.getString(indent + " ") + "\n";
    }
    this._stringBuffer = stringBuffer + indent + "]\n";
    return this._stringBuffer;
  }
  /**
   * 配列要素を追加する
   * @param v 追加する要素
   */
  add(v) {
    this._array.pushBack(v);
  }
  /**
   * 要素をコンテナで返す(csmVector<Value>)
   */
  getVector(defaultValue = null) {
    return this._array;
  }
  /**
   * 要素の数を返す
   */
  getSize() {
    return this._array.getSize();
  }
  // JSON要素の値
};
var JsonMap = class extends Value {
  /**
   * コンストラクタ
   */
  constructor() {
    super();
    this._map = new csmMap();
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    const ite = this._map.begin();
    while (ite.notEqual(this._map.end())) {
      let v = ite.ptr().second;
      if (v && !v.isStatic()) {
        v = void 0;
        v = null;
      }
      ite.preIncrement();
    }
  }
  /**
   * Valueの値がMap型ならtrue
   */
  isMap() {
    return true;
  }
  /**
   * 添字演算子[string | csmString]
   */
  getValueByString(s) {
    if (s instanceof csmString) {
      const ret = this._map.getValue(s.s);
      if (ret == null) {
        return Value.nullValue;
      }
      return ret;
    }
    for (let iter = this._map.begin(); iter.notEqual(this._map.end()); iter.preIncrement()) {
      if (iter.ptr().first == s) {
        if (iter.ptr().second == null) {
          return Value.nullValue;
        }
        return iter.ptr().second;
      }
    }
    return Value.nullValue;
  }
  /**
   * 添字演算子[index]
   */
  getValueByIndex(index) {
    return Value.errorValue.setErrorNotForClientCall(
      CSM_JSON_ERROR_TYPE_MISMATCH
    );
  }
  /**
   * 要素を文字列で返す(csmString型)
   */
  getString(defaultValue, indent) {
    this._stringBuffer = indent + "{\n";
    const ite = this._map.begin();
    while (ite.notEqual(this._map.end())) {
      const key = ite.ptr().first;
      const v = ite.ptr().second;
      this._stringBuffer += indent + " " + key + " : " + v.getString(indent + "   ") + " \n";
      ite.preIncrement();
    }
    this._stringBuffer += indent + "}\n";
    return this._stringBuffer;
  }
  /**
   * 要素をMap型で返す
   */
  getMap(defaultValue) {
    return this._map;
  }
  /**
   * Mapに要素を追加する
   */
  put(key, v) {
    this._map.setValue(key, v);
  }
  /**
   * Mapからキーのリストを取得する
   */
  getKeys() {
    if (!this._keys) {
      this._keys = new csmVector();
      const ite = this._map.begin();
      while (ite.notEqual(this._map.end())) {
        const key = ite.ptr().first;
        this._keys.pushBack(key);
        ite.preIncrement();
      }
    }
    return this._keys;
  }
  /**
   * Mapの要素数を取得する
   */
  getSize() {
    return this._keys.getSize();
  }
  // JSON要素の値
};
var Live2DCubismFramework9;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismJson = CubismJson;
  Live2DCubismFramework40.JsonArray = JsonArray;
  Live2DCubismFramework40.JsonBoolean = JsonBoolean;
  Live2DCubismFramework40.JsonError = JsonError;
  Live2DCubismFramework40.JsonFloat = JsonFloat;
  Live2DCubismFramework40.JsonMap = JsonMap;
  Live2DCubismFramework40.JsonNullvalue = JsonNullvalue;
  Live2DCubismFramework40.JsonString = JsonString;
  Live2DCubismFramework40.Value = Value;
})(Live2DCubismFramework9 || (Live2DCubismFramework9 = {}));

// miniprogram/pages/src1/live2dcubismframework.ts
function strtod(s, endPtr) {
  let index = 0;
  for (let i = 1; ; i++) {
    const testC = s.slice(i - 1, i);
    if (testC == "e" || testC == "-" || testC == "E") {
      continue;
    }
    const test = s.substring(0, i);
    const number = Number(test);
    if (isNaN(number)) {
      break;
    }
    index = i;
  }
  let d = parseFloat(s);
  if (isNaN(d)) {
    d = NaN;
  }
  endPtr[0] = s.slice(index);
  return d;
}
var s_isStarted = false;
var s_isInitialized = false;
var s_option = null;
var s_cubismIdManager = null;
var Constant = Object.freeze({
  vertexOffset: 0,
  // メッシュ頂点のオフセット値
  vertexStep: 2
  // メッシュ頂点のステップ値
});
function csmDelete(address) {
  if (!address) {
    return;
  }
  address = void 0;
}
var CubismFramework = class {
  /**
   * Cubism FrameworkのAPIを使用可能にする。
   *  APIを実行する前に必ずこの関数を実行すること。
   *  一度準備が完了して以降は、再び実行しても内部処理がスキップされます。
   *
   * @param    option      Optionクラスのインスタンス
   *
   * @return   準備処理が完了したらtrueが返ります。
   */
  static startUp(option = null) {
    if (s_isStarted) {
      CubismLogInfo("CubismFramework.startUp() is already done.");
      return s_isStarted;
    }
    s_option = option;
    if (s_option != null) {
      Live2DCubismCore.Logging.csmSetLogFunction(s_option.logFunction);
    }
    s_isStarted = true;
    if (s_isStarted) {
      const version = Live2DCubismCore.Version.csmGetVersion();
      const major = (version & 4278190080) >> 24;
      const minor = (version & 16711680) >> 16;
      const patch = version & 65535;
      const versionNumber = version;
      CubismLogInfo(
        `Live2D Cubism Core version: {0}.{1}.{2} ({3})`,
        ("00" + major).slice(-2),
        ("00" + minor).slice(-2),
        ("0000" + patch).slice(-4),
        versionNumber
      );
    }
    CubismLogInfo("CubismFramework.startUp() is complete.");
    return s_isStarted;
  }
  /**
   * StartUp()で初期化したCubismFrameworkの各パラメータをクリアします。
   * Dispose()したCubismFrameworkを再利用する際に利用してください。
   */
  static cleanUp() {
    s_isStarted = false;
    s_isInitialized = false;
    s_option = null;
    s_cubismIdManager = null;
  }
  /**
   * Cubism Framework内のリソースを初期化してモデルを表示可能な状態にします。<br>
   *     再度Initialize()するには先にDispose()を実行する必要があります。
   */
  static initialize() {
    CSM_ASSERT(s_isStarted);
    if (!s_isStarted) {
      CubismLogWarning("CubismFramework is not started.");
      return;
    }
    if (s_isInitialized) {
      CubismLogWarning(
        "CubismFramework.initialize() skipped, already initialized."
      );
      return;
    }
    Value.staticInitializeNotForClientCall();
    s_cubismIdManager = new CubismIdManager();
    s_isInitialized = true;
    CubismLogInfo("CubismFramework.initialize() is complete.");
  }
  /**
   * Cubism Framework内の全てのリソースを解放します。
   *      ただし、外部で確保されたリソースについては解放しません。
   *      外部で適切に破棄する必要があります。
   */
  static dispose() {
    CSM_ASSERT(s_isStarted);
    if (!s_isStarted) {
      CubismLogWarning("CubismFramework is not started.");
      return;
    }
    if (!s_isInitialized) {
      CubismLogWarning("CubismFramework.dispose() skipped, not initialized.");
      return;
    }
    Value.staticReleaseNotForClientCall();
    s_cubismIdManager.release();
    s_cubismIdManager = null;
    CubismRenderer.staticRelease();
    s_isInitialized = false;
    CubismLogInfo("CubismFramework.dispose() is complete.");
  }
  /**
   * Cubism FrameworkのAPIを使用する準備が完了したかどうか
   * @return APIを使用する準備が完了していればtrueが返ります。
   */
  static isStarted() {
    return s_isStarted;
  }
  /**
   * Cubism Frameworkのリソース初期化がすでに行われているかどうか
   * @return リソース確保が完了していればtrueが返ります
   */
  static isInitialized() {
    return s_isInitialized;
  }
  /**
   * Core APIにバインドしたログ関数を実行する
   *
   * @praram message ログメッセージ
   */
  static coreLogFunction(message) {
    if (!Live2DCubismCore.Logging.csmGetLogFunction()) {
      return;
    }
    Live2DCubismCore.Logging.csmGetLogFunction()(message);
  }
  /**
   * 現在のログ出力レベル設定の値を返す。
   *
   * @return  現在のログ出力レベル設定の値
   */
  static getLoggingLevel() {
    if (s_option != null) {
      return s_option.loggingLevel;
    }
    return 5 /* LogLevel_Off */;
  }
  /**
   * IDマネージャのインスタンスを取得する
   * @return CubismManagerクラスのインスタンス
   */
  static getIdManager() {
    return s_cubismIdManager;
  }
  /**
   * 静的クラスとして使用する
   * インスタンス化させない
   */
  constructor() {
  }
};
var Option = class {
  // ログ出力レベルの設定
};
var Live2DCubismFramework10;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.Constant = Constant;
  Live2DCubismFramework40.csmDelete = csmDelete;
  Live2DCubismFramework40.CubismFramework = CubismFramework;
})(Live2DCubismFramework10 || (Live2DCubismFramework10 = {}));

// miniprogram/pages/src/lappdefine.ts
var ModelDir = ["Haru"];
var scale1 = 1;
var translate1 = { x: -0, y: 0 };
var ModelDirSize = ModelDir.length;
var windowInfo = wx.getWindowInfo();
var CanvasSize = {
  width: windowInfo.screenWidth,
  height: windowInfo.screenHeight
};
var ViewScale = 1;
var ViewMaxScale = 2;
var ViewMinScale = 0.8;
var ViewLogicalLeft = -1;
var ViewLogicalRight = 1;
var ViewLogicalMaxLeft = -2;
var ViewLogicalMaxRight = 2;
var ViewLogicalMaxBottom = -2;
var ViewLogicalMaxTop = 2;
var ResourcesPath = "https://txcj.oss-cn-beijing.aliyuncs.com/live2d/";
var BackImageName = "";
var GearImageName = "";
var MotionGroupIdle = "Idle";
var MotionGroupTapBody = "TapBody";
var HitAreaNameHead = "Head";
var HitAreaNameBody = "Body";
var PriorityIdle = 1;
var PriorityNormal = 2;
var PriorityForce = 3;
var DebugLogEnable = true;
var DebugTouchLogEnable = false;
var CubismLoggingLevel = 0 /* LogLevel_Verbose */;

// miniprogram/pages/src1/cubismdefaultparameterid.ts
var CubismDefaultParameterId = Object.freeze({
  // パーツID
  HitAreaPrefix: "HitArea",
  HitAreaHead: "Head",
  HitAreaBody: "Body",
  PartsIdCore: "Parts01Core",
  PartsArmPrefix: "Parts01Arm_",
  PartsArmLPrefix: "Parts01ArmL_",
  PartsArmRPrefix: "Parts01ArmR_",
  // パラメータID
  ParamAngleX: "ParamAngleX",
  ParamAngleY: "ParamAngleY",
  ParamAngleZ: "ParamAngleZ",
  ParamEyeLOpen: "ParamEyeLOpen",
  ParamEyeLSmile: "ParamEyeLSmile",
  ParamEyeROpen: "ParamEyeROpen",
  ParamEyeRSmile: "ParamEyeRSmile",
  ParamEyeBallX: "ParamEyeBallX",
  ParamEyeBallY: "ParamEyeBallY",
  ParamEyeBallForm: "ParamEyeBallForm",
  ParamBrowLY: "ParamBrowLY",
  ParamBrowRY: "ParamBrowRY",
  ParamBrowLX: "ParamBrowLX",
  ParamBrowRX: "ParamBrowRX",
  ParamBrowLAngle: "ParamBrowLAngle",
  ParamBrowRAngle: "ParamBrowRAngle",
  ParamBrowLForm: "ParamBrowLForm",
  ParamBrowRForm: "ParamBrowRForm",
  ParamMouthForm: "ParamMouthForm",
  ParamMouthOpenY: "ParamMouthOpenY",
  ParamCheek: "ParamCheek",
  ParamBodyAngleX: "ParamBodyAngleX",
  ParamBodyAngleY: "ParamBodyAngleY",
  ParamBodyAngleZ: "ParamBodyAngleZ",
  ParamBreath: "ParamBreath",
  ParamArmLA: "ParamArmLA",
  ParamArmRA: "ParamArmRA",
  ParamArmLB: "ParamArmLB",
  ParamArmRB: "ParamArmRB",
  ParamHandL: "ParamHandL",
  ParamHandR: "ParamHandR",
  ParamHairFront: "ParamHairFront",
  ParamHairSide: "ParamHairSide",
  ParamHairBack: "ParamHairBack",
  ParamHairFluffy: "ParamHairFluffy",
  ParamShoulderY: "ParamShoulderY",
  ParamBustX: "ParamBustX",
  ParamBustY: "ParamBustY",
  ParamBaseX: "ParamBaseX",
  ParamBaseY: "ParamBaseY",
  ParamNONE: "NONE:"
});
var Live2DCubismFramework11;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.HitAreaBody = CubismDefaultParameterId.HitAreaBody;
  Live2DCubismFramework40.HitAreaHead = CubismDefaultParameterId.HitAreaHead;
  Live2DCubismFramework40.HitAreaPrefix = CubismDefaultParameterId.HitAreaPrefix;
  Live2DCubismFramework40.ParamAngleX = CubismDefaultParameterId.ParamAngleX;
  Live2DCubismFramework40.ParamAngleY = CubismDefaultParameterId.ParamAngleY;
  Live2DCubismFramework40.ParamAngleZ = CubismDefaultParameterId.ParamAngleZ;
  Live2DCubismFramework40.ParamArmLA = CubismDefaultParameterId.ParamArmLA;
  Live2DCubismFramework40.ParamArmLB = CubismDefaultParameterId.ParamArmLB;
  Live2DCubismFramework40.ParamArmRA = CubismDefaultParameterId.ParamArmRA;
  Live2DCubismFramework40.ParamArmRB = CubismDefaultParameterId.ParamArmRB;
  Live2DCubismFramework40.ParamBaseX = CubismDefaultParameterId.ParamBaseX;
  Live2DCubismFramework40.ParamBaseY = CubismDefaultParameterId.ParamBaseY;
  Live2DCubismFramework40.ParamBodyAngleX = CubismDefaultParameterId.ParamBodyAngleX;
  Live2DCubismFramework40.ParamBodyAngleY = CubismDefaultParameterId.ParamBodyAngleY;
  Live2DCubismFramework40.ParamBodyAngleZ = CubismDefaultParameterId.ParamBodyAngleZ;
  Live2DCubismFramework40.ParamBreath = CubismDefaultParameterId.ParamBreath;
  Live2DCubismFramework40.ParamBrowLAngle = CubismDefaultParameterId.ParamBrowLAngle;
  Live2DCubismFramework40.ParamBrowLForm = CubismDefaultParameterId.ParamBrowLForm;
  Live2DCubismFramework40.ParamBrowLX = CubismDefaultParameterId.ParamBrowLX;
  Live2DCubismFramework40.ParamBrowLY = CubismDefaultParameterId.ParamBrowLY;
  Live2DCubismFramework40.ParamBrowRAngle = CubismDefaultParameterId.ParamBrowRAngle;
  Live2DCubismFramework40.ParamBrowRForm = CubismDefaultParameterId.ParamBrowRForm;
  Live2DCubismFramework40.ParamBrowRX = CubismDefaultParameterId.ParamBrowRX;
  Live2DCubismFramework40.ParamBrowRY = CubismDefaultParameterId.ParamBrowRY;
  Live2DCubismFramework40.ParamBustX = CubismDefaultParameterId.ParamBustX;
  Live2DCubismFramework40.ParamBustY = CubismDefaultParameterId.ParamBustY;
  Live2DCubismFramework40.ParamCheek = CubismDefaultParameterId.ParamCheek;
  Live2DCubismFramework40.ParamEyeBallForm = CubismDefaultParameterId.ParamEyeBallForm;
  Live2DCubismFramework40.ParamEyeBallX = CubismDefaultParameterId.ParamEyeBallX;
  Live2DCubismFramework40.ParamEyeBallY = CubismDefaultParameterId.ParamEyeBallY;
  Live2DCubismFramework40.ParamEyeLOpen = CubismDefaultParameterId.ParamEyeLOpen;
  Live2DCubismFramework40.ParamEyeLSmile = CubismDefaultParameterId.ParamEyeLSmile;
  Live2DCubismFramework40.ParamEyeROpen = CubismDefaultParameterId.ParamEyeROpen;
  Live2DCubismFramework40.ParamEyeRSmile = CubismDefaultParameterId.ParamEyeRSmile;
  Live2DCubismFramework40.ParamHairBack = CubismDefaultParameterId.ParamHairBack;
  Live2DCubismFramework40.ParamHairFluffy = CubismDefaultParameterId.ParamHairFluffy;
  Live2DCubismFramework40.ParamHairFront = CubismDefaultParameterId.ParamHairFront;
  Live2DCubismFramework40.ParamHairSide = CubismDefaultParameterId.ParamHairSide;
  Live2DCubismFramework40.ParamHandL = CubismDefaultParameterId.ParamHandL;
  Live2DCubismFramework40.ParamHandR = CubismDefaultParameterId.ParamHandR;
  Live2DCubismFramework40.ParamMouthForm = CubismDefaultParameterId.ParamMouthForm;
  Live2DCubismFramework40.ParamMouthOpenY = CubismDefaultParameterId.ParamMouthOpenY;
  Live2DCubismFramework40.ParamNONE = CubismDefaultParameterId.ParamNONE;
  Live2DCubismFramework40.ParamShoulderY = CubismDefaultParameterId.ParamShoulderY;
  Live2DCubismFramework40.PartsArmLPrefix = CubismDefaultParameterId.PartsArmLPrefix;
  Live2DCubismFramework40.PartsArmPrefix = CubismDefaultParameterId.PartsArmPrefix;
  Live2DCubismFramework40.PartsArmRPrefix = CubismDefaultParameterId.PartsArmRPrefix;
  Live2DCubismFramework40.PartsIdCore = CubismDefaultParameterId.PartsIdCore;
})(Live2DCubismFramework11 || (Live2DCubismFramework11 = {}));

// miniprogram/pages/src1/icubismmodelsetting.ts
var ICubismModelSetting = class {
};
var Live2DCubismFramework12;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.ICubismModelSetting = ICubismModelSetting;
})(Live2DCubismFramework12 || (Live2DCubismFramework12 = {}));

// miniprogram/pages/src1/cubismmodelsettingjson.ts
var FileReferences = "FileReferences";
var Groups = "Groups";
var Layout = "Layout";
var HitAreas = "HitAreas";
var Moc = "Moc";
var Textures = "Textures";
var Physics = "Physics";
var Pose = "Pose";
var Expressions = "Expressions";
var Motions = "Motions";
var UserData = "UserData";
var Name = "Name";
var FilePath = "File";
var Id = "Id";
var Ids = "Ids";
var SoundPath = "Sound";
var FadeInTime = "FadeInTime";
var FadeOutTime = "FadeOutTime";
var LipSync = "LipSync";
var EyeBlink = "EyeBlink";
var CubismModelSettingJson = class extends ICubismModelSetting {
  /**
   * 引数付きコンストラクタ
   *
   * @param buffer    Model3Jsonをバイト配列として読み込んだデータバッファ
   * @param size      Model3Jsonのデータサイズ
   */
  constructor(buffer, size) {
    super();
    this._json = CubismJson.create(buffer, size);
    if (this._json) {
      this._jsonValue = new csmVector();
      this._jsonValue.pushBack(this._json.getRoot().getValueByString(Groups));
      this._jsonValue.pushBack(
        this._json.getRoot().getValueByString(FileReferences).getValueByString(Moc)
      );
      this._jsonValue.pushBack(
        this._json.getRoot().getValueByString(FileReferences).getValueByString(Motions)
      );
      this._jsonValue.pushBack(
        this._json.getRoot().getValueByString(FileReferences).getValueByString(Expressions)
      );
      this._jsonValue.pushBack(
        this._json.getRoot().getValueByString(FileReferences).getValueByString(Textures)
      );
      this._jsonValue.pushBack(
        this._json.getRoot().getValueByString(FileReferences).getValueByString(Physics)
      );
      this._jsonValue.pushBack(
        this._json.getRoot().getValueByString(FileReferences).getValueByString(Pose)
      );
      this._jsonValue.pushBack(this._json.getRoot().getValueByString(HitAreas));
    }
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    CubismJson.delete(this._json);
    this._jsonValue = null;
  }
  /**
   * CubismJsonオブジェクトを取得する
   *
   * @return CubismJson
   */
  GetJson() {
    return this._json;
  }
  /**
   * Mocファイルの名前を取得する
   * @return Mocファイルの名前
   */
  getModelFileName() {
    if (!this.isExistModelFile()) {
      return "";
    }
    return this._jsonValue.at(1 /* FrequestNode_Moc */).getRawString();
  }
  /**
   * モデルが使用するテクスチャの数を取得する
   * テクスチャの数
   */
  getTextureCount() {
    if (!this.isExistTextureFiles()) {
      return 0;
    }
    return this._jsonValue.at(4 /* FrequestNode_Textures */).getSize();
  }
  /**
   * テクスチャが配置されたディレクトリの名前を取得する
   * @return テクスチャが配置されたディレクトリの名前
   */
  getTextureDirectory() {
    const texturePath = this._jsonValue.at(4 /* FrequestNode_Textures */).getValueByIndex(0).getRawString();
    const pathArray = texturePath.split("/");
    const arrayLength = pathArray.length - 1;
    let textureDirectoryStr = "";
    for (let i = 0; i < arrayLength; i++) {
      textureDirectoryStr += pathArray[i];
      if (i < arrayLength - 1) {
        textureDirectoryStr += "/";
      }
    }
    return textureDirectoryStr;
  }
  /**
   * モデルが使用するテクスチャの名前を取得する
   * @param index 配列のインデックス値
   * @return テクスチャの名前
   */
  getTextureFileName(index) {
    return this._jsonValue.at(4 /* FrequestNode_Textures */).getValueByIndex(index).getRawString();
  }
  /**
   * モデルに設定された当たり判定の数を取得する
   * @return モデルに設定された当たり判定の数
   */
  getHitAreasCount() {
    if (!this.isExistHitAreas()) {
      return 0;
    }
    return this._jsonValue.at(7 /* FrequestNode_HitAreas */).getSize();
  }
  /**
   * 当たり判定に設定されたIDを取得する
   *
   * @param index 配列のindex
   * @return 当たり判定に設定されたID
   */
  getHitAreaId(index) {
    return CubismFramework.getIdManager().getId(
      this._jsonValue.at(7 /* FrequestNode_HitAreas */).getValueByIndex(index).getValueByString(Id).getRawString()
    );
  }
  /**
   * 当たり判定に設定された名前を取得する
   * @param index 配列のインデックス値
   * @return 当たり判定に設定された名前
   */
  getHitAreaName(index) {
    return this._jsonValue.at(7 /* FrequestNode_HitAreas */).getValueByIndex(index).getValueByString(Name).getRawString();
  }
  /**
   * 物理演算設定ファイルの名前を取得する
   * @return 物理演算設定ファイルの名前
   */
  getPhysicsFileName() {
    if (!this.isExistPhysicsFile()) {
      return "";
    }
    return this._jsonValue.at(5 /* FrequestNode_Physics */).getRawString();
  }
  /**
   * パーツ切り替え設定ファイルの名前を取得する
   * @return パーツ切り替え設定ファイルの名前
   */
  getPoseFileName() {
    if (!this.isExistPoseFile()) {
      return "";
    }
    return this._jsonValue.at(6 /* FrequestNode_Pose */).getRawString();
  }
  /**
   * 表情設定ファイルの数を取得する
   * @return 表情設定ファイルの数
   */
  getExpressionCount() {
    if (!this.isExistExpressionFile()) {
      return 0;
    }
    return this._jsonValue.at(3 /* FrequestNode_Expressions */).getSize();
  }
  /**
   * 表情設定ファイルを識別する名前（別名）を取得する
   * @param index 配列のインデックス値
   * @return 表情の名前
   */
  getExpressionName(index) {
    return this._jsonValue.at(3 /* FrequestNode_Expressions */).getValueByIndex(index).getValueByString(Name).getRawString();
  }
  /**
   * 表情設定ファイルの名前を取得する
   * @param index 配列のインデックス値
   * @return 表情設定ファイルの名前
   */
  getExpressionFileName(index) {
    return this._jsonValue.at(3 /* FrequestNode_Expressions */).getValueByIndex(index).getValueByString(FilePath).getRawString();
  }
  /**
   * モーショングループの数を取得する
   * @return モーショングループの数
   */
  getMotionGroupCount() {
    if (!this.isExistMotionGroups()) {
      return 0;
    }
    return this._jsonValue.at(2 /* FrequestNode_Motions */).getKeys().getSize();
  }
  /**
   * モーショングループの名前を取得する
   * @param index 配列のインデックス値
   * @return モーショングループの名前
   */
  getMotionGroupName(index) {
    if (!this.isExistMotionGroups()) {
      return null;
    }
    return this._jsonValue.at(2 /* FrequestNode_Motions */).getKeys().at(index);
  }
  /**
   * モーショングループに含まれるモーションの数を取得する
   * @param groupName モーショングループの名前
   * @return モーショングループの数
   */
  getMotionCount(groupName) {
    if (!this.isExistMotionGroupName(groupName)) {
      return 0;
    }
    return this._jsonValue.at(2 /* FrequestNode_Motions */).getValueByString(groupName).getSize();
  }
  /**
   * グループ名とインデックス値からモーションファイル名を取得する
   * @param groupName モーショングループの名前
   * @param index     配列のインデックス値
   * @return モーションファイルの名前
   */
  getMotionFileName(groupName, index) {
    if (!this.isExistMotionGroupName(groupName)) {
      return "";
    }
    return this._jsonValue.at(2 /* FrequestNode_Motions */).getValueByString(groupName).getValueByIndex(index).getValueByString(FilePath).getRawString();
  }
  /**
   * モーションに対応するサウンドファイルの名前を取得する
   * @param groupName モーショングループの名前
   * @param index 配列のインデックス値
   * @return サウンドファイルの名前
   */
  getMotionSoundFileName(groupName, index) {
    if (!this.isExistMotionSoundFile(groupName, index)) {
      return "";
    }
    return this._jsonValue.at(2 /* FrequestNode_Motions */).getValueByString(groupName).getValueByIndex(index).getValueByString(SoundPath).getRawString();
  }
  /**
   * モーション開始時のフェードイン処理時間を取得する
   * @param groupName モーショングループの名前
   * @param index 配列のインデックス値
   * @return フェードイン処理時間[秒]
   */
  getMotionFadeInTimeValue(groupName, index) {
    if (!this.isExistMotionFadeIn(groupName, index)) {
      return -1;
    }
    return this._jsonValue.at(2 /* FrequestNode_Motions */).getValueByString(groupName).getValueByIndex(index).getValueByString(FadeInTime).toFloat();
  }
  /**
   * モーション終了時のフェードアウト処理時間を取得する
   * @param groupName モーショングループの名前
   * @param index 配列のインデックス値
   * @return フェードアウト処理時間[秒]
   */
  getMotionFadeOutTimeValue(groupName, index) {
    if (!this.isExistMotionFadeOut(groupName, index)) {
      return -1;
    }
    return this._jsonValue.at(2 /* FrequestNode_Motions */).getValueByString(groupName).getValueByIndex(index).getValueByString(FadeOutTime).toFloat();
  }
  /**
   * ユーザーデータのファイル名を取得する
   * @return ユーザーデータのファイル名
   */
  getUserDataFile() {
    if (!this.isExistUserDataFile()) {
      return "";
    }
    return this._json.getRoot().getValueByString(FileReferences).getValueByString(UserData).getRawString();
  }
  /**
   * レイアウト情報を取得する
   * @param outLayoutMap csmMapクラスのインスタンス
   * @return true レイアウト情報が存在する
   * @return false レイアウト情報が存在しない
   */
  getLayoutMap(outLayoutMap) {
    const map = this._json.getRoot().getValueByString(Layout).getMap();
    if (map == null) {
      return false;
    }
    let ret = false;
    for (const ite = map.begin(); ite.notEqual(map.end()); ite.preIncrement()) {
      outLayoutMap.setValue(ite.ptr().first, ite.ptr().second.toFloat());
      ret = true;
    }
    return ret;
  }
  /**
   * 目パチに関連付けられたパラメータの数を取得する
   * @return 目パチに関連付けられたパラメータの数
   */
  getEyeBlinkParameterCount() {
    if (!this.isExistEyeBlinkParameters()) {
      return 0;
    }
    let num = 0;
    for (let i = 0; i < this._jsonValue.at(0 /* FrequestNode_Groups */).getSize(); i++) {
      const refI = this._jsonValue.at(0 /* FrequestNode_Groups */).getValueByIndex(i);
      if (refI.isNull() || refI.isError()) {
        continue;
      }
      if (refI.getValueByString(Name).getRawString() == EyeBlink) {
        num = refI.getValueByString(Ids).getVector().getSize();
        break;
      }
    }
    return num;
  }
  /**
   * 目パチに関連付けられたパラメータのIDを取得する
   * @param index 配列のインデックス値
   * @return パラメータID
   */
  getEyeBlinkParameterId(index) {
    if (!this.isExistEyeBlinkParameters()) {
      return null;
    }
    for (let i = 0; i < this._jsonValue.at(0 /* FrequestNode_Groups */).getSize(); i++) {
      const refI = this._jsonValue.at(0 /* FrequestNode_Groups */).getValueByIndex(i);
      if (refI.isNull() || refI.isError()) {
        continue;
      }
      if (refI.getValueByString(Name).getRawString() == EyeBlink) {
        return CubismFramework.getIdManager().getId(
          refI.getValueByString(Ids).getValueByIndex(index).getRawString()
        );
      }
    }
    return null;
  }
  /**
   * リップシンクに関連付けられたパラメータの数を取得する
   * @return リップシンクに関連付けられたパラメータの数
   */
  getLipSyncParameterCount() {
    if (!this.isExistLipSyncParameters()) {
      return 0;
    }
    let num = 0;
    for (let i = 0; i < this._jsonValue.at(0 /* FrequestNode_Groups */).getSize(); i++) {
      const refI = this._jsonValue.at(0 /* FrequestNode_Groups */).getValueByIndex(i);
      if (refI.isNull() || refI.isError()) {
        continue;
      }
      if (refI.getValueByString(Name).getRawString() == LipSync) {
        num = refI.getValueByString(Ids).getVector().getSize();
        break;
      }
    }
    return num;
  }
  /**
   * リップシンクに関連付けられたパラメータの数を取得する
   * @param index 配列のインデックス値
   * @return パラメータID
   */
  getLipSyncParameterId(index) {
    if (!this.isExistLipSyncParameters()) {
      return null;
    }
    for (let i = 0; i < this._jsonValue.at(0 /* FrequestNode_Groups */).getSize(); i++) {
      const refI = this._jsonValue.at(0 /* FrequestNode_Groups */).getValueByIndex(i);
      if (refI.isNull() || refI.isError()) {
        continue;
      }
      if (refI.getValueByString(Name).getRawString() == LipSync) {
        return CubismFramework.getIdManager().getId(
          refI.getValueByString(Ids).getValueByIndex(index).getRawString()
        );
      }
    }
    return null;
  }
  /**
   * モデルファイルのキーが存在するかどうかを確認する
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistModelFile() {
    const node = this._jsonValue.at(1 /* FrequestNode_Moc */);
    return !node.isNull() && !node.isError();
  }
  /**
   * テクスチャファイルのキーが存在するかどうかを確認する
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistTextureFiles() {
    const node = this._jsonValue.at(4 /* FrequestNode_Textures */);
    return !node.isNull() && !node.isError();
  }
  /**
   * 当たり判定のキーが存在するかどうかを確認する
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistHitAreas() {
    const node = this._jsonValue.at(7 /* FrequestNode_HitAreas */);
    return !node.isNull() && !node.isError();
  }
  /**
   * 物理演算ファイルのキーが存在するかどうかを確認する
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistPhysicsFile() {
    const node = this._jsonValue.at(5 /* FrequestNode_Physics */);
    return !node.isNull() && !node.isError();
  }
  /**
   * ポーズ設定ファイルのキーが存在するかどうかを確認する
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistPoseFile() {
    const node = this._jsonValue.at(6 /* FrequestNode_Pose */);
    return !node.isNull() && !node.isError();
  }
  /**
   * 表情設定ファイルのキーが存在するかどうかを確認する
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistExpressionFile() {
    const node = this._jsonValue.at(
      3 /* FrequestNode_Expressions */
    );
    return !node.isNull() && !node.isError();
  }
  /**
   * モーショングループのキーが存在するかどうかを確認する
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistMotionGroups() {
    const node = this._jsonValue.at(2 /* FrequestNode_Motions */);
    return !node.isNull() && !node.isError();
  }
  /**
   * 引数で指定したモーショングループのキーが存在するかどうかを確認する
   * @param groupName  グループ名
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistMotionGroupName(groupName) {
    const node = this._jsonValue.at(2 /* FrequestNode_Motions */).getValueByString(groupName);
    return !node.isNull() && !node.isError();
  }
  /**
   * 引数で指定したモーションに対応するサウンドファイルのキーが存在するかどうかを確認する
   * @param groupName  グループ名
   * @param index 配列のインデックス値
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistMotionSoundFile(groupName, index) {
    const node = this._jsonValue.at(2 /* FrequestNode_Motions */).getValueByString(groupName).getValueByIndex(index).getValueByString(SoundPath);
    return !node.isNull() && !node.isError();
  }
  /**
   * 引数で指定したモーションに対応するフェードイン時間のキーが存在するかどうかを確認する
   * @param groupName  グループ名
   * @param index 配列のインデックス値
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistMotionFadeIn(groupName, index) {
    const node = this._jsonValue.at(2 /* FrequestNode_Motions */).getValueByString(groupName).getValueByIndex(index).getValueByString(FadeInTime);
    return !node.isNull() && !node.isError();
  }
  /**
   * 引数で指定したモーションに対応するフェードアウト時間のキーが存在するかどうかを確認する
   * @param groupName  グループ名
   * @param index 配列のインデックス値
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistMotionFadeOut(groupName, index) {
    const node = this._jsonValue.at(2 /* FrequestNode_Motions */).getValueByString(groupName).getValueByIndex(index).getValueByString(FadeOutTime);
    return !node.isNull() && !node.isError();
  }
  /**
   * UserDataのファイル名が存在するかどうかを確認する
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistUserDataFile() {
    const node = this._json.getRoot().getValueByString(FileReferences).getValueByString(UserData);
    return !node.isNull() && !node.isError();
  }
  /**
   * 目ぱちに対応付けられたパラメータが存在するかどうかを確認する
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistEyeBlinkParameters() {
    if (this._jsonValue.at(0 /* FrequestNode_Groups */).isNull() || this._jsonValue.at(0 /* FrequestNode_Groups */).isError()) {
      return false;
    }
    for (let i = 0; i < this._jsonValue.at(0 /* FrequestNode_Groups */).getSize(); ++i) {
      if (this._jsonValue.at(0 /* FrequestNode_Groups */).getValueByIndex(i).getValueByString(Name).getRawString() == EyeBlink) {
        return true;
      }
    }
    return false;
  }
  /**
   * リップシンクに対応付けられたパラメータが存在するかどうかを確認する
   * @return true キーが存在する
   * @return false キーが存在しない
   */
  isExistLipSyncParameters() {
    if (this._jsonValue.at(0 /* FrequestNode_Groups */).isNull() || this._jsonValue.at(0 /* FrequestNode_Groups */).isError()) {
      return false;
    }
    for (let i = 0; i < this._jsonValue.at(0 /* FrequestNode_Groups */).getSize(); ++i) {
      if (this._jsonValue.at(0 /* FrequestNode_Groups */).getValueByIndex(i).getValueByString(Name).getRawString() == LipSync) {
        return true;
      }
    }
    return false;
  }
};
var Live2DCubismFramework13;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismModelSettingJson = CubismModelSettingJson;
})(Live2DCubismFramework13 || (Live2DCubismFramework13 = {}));

// miniprogram/pages/src1/effect/cubismbreath.ts
var CubismBreath = class _CubismBreath {
  /**
   * インスタンスの作成
   */
  static create() {
    return new _CubismBreath();
  }
  /**
   * インスタンスの破棄
   * @param instance 対象のCubismBreath
   */
  static delete(instance) {
    if (instance != null) {
      instance = null;
    }
  }
  /**
   * 呼吸のパラメータの紐づけ
   * @param breathParameters 呼吸を紐づけたいパラメータのリスト
   */
  setParameters(breathParameters) {
    this._breathParameters = breathParameters;
  }
  /**
   * 呼吸に紐づいているパラメータの取得
   * @return 呼吸に紐づいているパラメータのリスト
   */
  getParameters() {
    return this._breathParameters;
  }
  /**
   * モデルのパラメータの更新
   * @param model 対象のモデル
   * @param deltaTimeSeconds デルタ時間[秒]
   */
  updateParameters(model, deltaTimeSeconds) {
    this._currentTime += deltaTimeSeconds;
    const t = this._currentTime * 2 * 3.14159;
    for (let i = 0; i < this._breathParameters.getSize(); ++i) {
      const data = this._breathParameters.at(i);
      model.addParameterValueById(
        data.parameterId,
        data.offset + data.peak * Math.sin(t / data.cycle),
        data.weight
      );
    }
  }
  /**
   * コンストラクタ
   */
  constructor() {
    this._currentTime = 0;
  }
  // 積算時間[秒]
};
var BreathParameterData = class {
  /**
   * コンストラクタ
   * @param parameterId   呼吸をひもづけるパラメータID
   * @param offset        呼吸を正弦波としたときの、波のオフセット
   * @param peak          呼吸を正弦波としたときの、波の高さ
   * @param cycle         呼吸を正弦波としたときの、波の周期
   * @param weight        パラメータへの重み
   */
  constructor(parameterId, offset, peak, cycle, weight) {
    this.parameterId = parameterId == void 0 ? null : parameterId;
    this.offset = offset == void 0 ? 0 : offset;
    this.peak = peak == void 0 ? 0 : peak;
    this.cycle = cycle == void 0 ? 0 : cycle;
    this.weight = weight == void 0 ? 0 : weight;
  }
  // パラメータへの重み
};
var Live2DCubismFramework14;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.BreathParameterData = BreathParameterData;
  Live2DCubismFramework40.CubismBreath = CubismBreath;
})(Live2DCubismFramework14 || (Live2DCubismFramework14 = {}));

// miniprogram/pages/src1/effect/cubismeyeblink.ts
var CubismEyeBlink = class _CubismEyeBlink {
  /**
   * インスタンスを作成する
   * @param modelSetting モデルの設定情報
   * @return 作成されたインスタンス
   * @note 引数がNULLの場合、パラメータIDが設定されていない空のインスタンスを作成する。
   */
  static create(modelSetting = null) {
    return new _CubismEyeBlink(modelSetting);
  }
  /**
   * インスタンスの破棄
   * @param eyeBlink 対象のCubismEyeBlink
   */
  static delete(eyeBlink) {
    if (eyeBlink != null) {
      eyeBlink = null;
    }
  }
  /**
   * まばたきの間隔の設定
   * @param blinkingInterval まばたきの間隔の時間[秒]
   */
  setBlinkingInterval(blinkingInterval) {
    this._blinkingIntervalSeconds = blinkingInterval;
  }
  /**
   * まばたきのモーションの詳細設定
   * @param closing   まぶたを閉じる動作の所要時間[秒]
   * @param closed    まぶたを閉じている動作の所要時間[秒]
   * @param opening   まぶたを開く動作の所要時間[秒]
   */
  setBlinkingSetting(closing, closed, opening) {
    this._closingSeconds = closing;
    this._closedSeconds = closed;
    this._openingSeconds = opening;
  }
  /**
   * まばたきさせるパラメータIDのリストの設定
   * @param parameterIds パラメータのIDのリスト
   */
  setParameterIds(parameterIds) {
    this._parameterIds = parameterIds;
  }
  /**
   * まばたきさせるパラメータIDのリストの取得
   * @return パラメータIDのリスト
   */
  getParameterIds() {
    return this._parameterIds;
  }
  /**
   * モデルのパラメータの更新
   * @param model 対象のモデル
   * @param deltaTimeSeconds デルタ時間[秒]
   */
  updateParameters(model, deltaTimeSeconds) {
    this._userTimeSeconds += deltaTimeSeconds;
    let parameterValue;
    let t = 0;
    switch (this._blinkingState) {
      case 2 /* EyeState_Closing */:
        t = (this._userTimeSeconds - this._stateStartTimeSeconds) / this._closingSeconds;
        if (t >= 1) {
          t = 1;
          this._blinkingState = 3 /* EyeState_Closed */;
          this._stateStartTimeSeconds = this._userTimeSeconds;
        }
        parameterValue = 1 - t;
        break;
      case 3 /* EyeState_Closed */:
        t = (this._userTimeSeconds - this._stateStartTimeSeconds) / this._closedSeconds;
        if (t >= 1) {
          this._blinkingState = 4 /* EyeState_Opening */;
          this._stateStartTimeSeconds = this._userTimeSeconds;
        }
        parameterValue = 0;
        break;
      case 4 /* EyeState_Opening */:
        t = (this._userTimeSeconds - this._stateStartTimeSeconds) / this._openingSeconds;
        if (t >= 1) {
          t = 1;
          this._blinkingState = 1 /* EyeState_Interval */;
          this._nextBlinkingTime = this.determinNextBlinkingTiming();
        }
        parameterValue = t;
        break;
      case 1 /* EyeState_Interval */:
        if (this._nextBlinkingTime < this._userTimeSeconds) {
          this._blinkingState = 2 /* EyeState_Closing */;
          this._stateStartTimeSeconds = this._userTimeSeconds;
        }
        parameterValue = 1;
        break;
      case 0 /* EyeState_First */:
      default:
        this._blinkingState = 1 /* EyeState_Interval */;
        this._nextBlinkingTime = this.determinNextBlinkingTiming();
        parameterValue = 1;
        break;
    }
    if (!_CubismEyeBlink.CloseIfZero) {
      parameterValue = -parameterValue;
    }
    for (let i = 0; i < this._parameterIds.getSize(); ++i) {
      model.setParameterValueById(this._parameterIds.at(i), parameterValue);
    }
  }
  /**
   * コンストラクタ
   * @param modelSetting モデルの設定情報
   */
  constructor(modelSetting) {
    this._blinkingState = 0 /* EyeState_First */;
    this._nextBlinkingTime = 0;
    this._stateStartTimeSeconds = 0;
    this._blinkingIntervalSeconds = 4;
    this._closingSeconds = 0.1;
    this._closedSeconds = 0.05;
    this._openingSeconds = 0.15;
    this._userTimeSeconds = 0;
    this._parameterIds = new csmVector();
    if (modelSetting == null) {
      return;
    }
    for (let i = 0; i < modelSetting.getEyeBlinkParameterCount(); ++i) {
      this._parameterIds.pushBack(modelSetting.getEyeBlinkParameterId(i));
    }
  }
  /**
   * 次の瞬きのタイミングの決定
   *
   * @return 次のまばたきを行う時刻[秒]
   */
  determinNextBlinkingTiming() {
    const r = Math.random();
    return this._userTimeSeconds + r * (2 * this._blinkingIntervalSeconds - 1);
  }
  static {
    // デルタ時間の積算値[秒]
    /**
     * IDで指定された目のパラメータが、0のときに閉じるなら true 、1の時に閉じるなら false 。
     */
    this.CloseIfZero = true;
  }
};
var EyeState = /* @__PURE__ */ ((EyeState2) => {
  EyeState2[EyeState2["EyeState_First"] = 0] = "EyeState_First";
  EyeState2[EyeState2["EyeState_Interval"] = 1] = "EyeState_Interval";
  EyeState2[EyeState2["EyeState_Closing"] = 2] = "EyeState_Closing";
  EyeState2[EyeState2["EyeState_Closed"] = 3] = "EyeState_Closed";
  EyeState2[EyeState2["EyeState_Opening"] = 4] = "EyeState_Opening";
  return EyeState2;
})(EyeState || {});
var Live2DCubismFramework15;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismEyeBlink = CubismEyeBlink;
  Live2DCubismFramework40.EyeState = EyeState;
})(Live2DCubismFramework15 || (Live2DCubismFramework15 = {}));

// miniprogram/pages/src1/effect/cubismpose.ts
var Epsilon = 1e-3;
var DefaultFadeInSeconds = 0.5;
var FadeIn = "FadeInTime";
var Link = "Link";
var Groups2 = "Groups";
var Id2 = "Id";
var CubismPose = class _CubismPose {
  /**
   * インスタンスの作成
   * @param pose3json pose3.jsonのデータ
   * @param size pose3.jsonのデータのサイズ[byte]
   * @return 作成されたインスタンス
   */
  static create(pose3json, size) {
    const ret = new _CubismPose();
    const json = CubismJson.create(pose3json, size);
    const root = json.getRoot();
    if (!root.getValueByString(FadeIn).isNull()) {
      ret._fadeTimeSeconds = root.getValueByString(FadeIn).toFloat(DefaultFadeInSeconds);
      if (ret._fadeTimeSeconds <= 0) {
        ret._fadeTimeSeconds = DefaultFadeInSeconds;
      }
    }
    const poseListInfo = root.getValueByString(Groups2);
    const poseCount = poseListInfo.getSize();
    for (let poseIndex = 0; poseIndex < poseCount; ++poseIndex) {
      const idListInfo = poseListInfo.getValueByIndex(poseIndex);
      const idCount = idListInfo.getSize();
      let groupCount = 0;
      for (let groupIndex = 0; groupIndex < idCount; ++groupIndex) {
        const partInfo = idListInfo.getValueByIndex(groupIndex);
        const partData = new PartData();
        const parameterId = CubismFramework.getIdManager().getId(
          partInfo.getValueByString(Id2).getRawString()
        );
        partData.partId = parameterId;
        if (!partInfo.getValueByString(Link).isNull()) {
          const linkListInfo = partInfo.getValueByString(Link);
          const linkCount = linkListInfo.getSize();
          for (let linkIndex = 0; linkIndex < linkCount; ++linkIndex) {
            const linkPart = new PartData();
            const linkId = CubismFramework.getIdManager().getId(
              linkListInfo.getValueByIndex(linkIndex).getString()
            );
            linkPart.partId = linkId;
            partData.link.pushBack(linkPart);
          }
        }
        ret._partGroups.pushBack(partData.clone());
        ++groupCount;
      }
      ret._partGroupCounts.pushBack(groupCount);
    }
    CubismJson.delete(json);
    return ret;
  }
  /**
   * インスタンスを破棄する
   * @param pose 対象のCubismPose
   */
  static delete(pose) {
    if (pose != null) {
      pose = null;
    }
  }
  /**
   * モデルのパラメータの更新
   * @param model 対象のモデル
   * @param deltaTimeSeconds デルタ時間[秒]
   */
  updateParameters(model, deltaTimeSeconds) {
    if (model != this._lastModel) {
      this.reset(model);
    }
    this._lastModel = model;
    if (deltaTimeSeconds < 0) {
      deltaTimeSeconds = 0;
    }
    let beginIndex = 0;
    for (let i = 0; i < this._partGroupCounts.getSize(); i++) {
      const partGroupCount = this._partGroupCounts.at(i);
      this.doFade(model, deltaTimeSeconds, beginIndex, partGroupCount);
      beginIndex += partGroupCount;
    }
    this.copyPartOpacities(model);
  }
  /**
   * 表示を初期化
   * @param model 対象のモデル
   * @note 不透明度の初期値が0でないパラメータは、不透明度を１に設定する
   */
  reset(model) {
    let beginIndex = 0;
    for (let i = 0; i < this._partGroupCounts.getSize(); ++i) {
      const groupCount = this._partGroupCounts.at(i);
      for (let j = beginIndex; j < beginIndex + groupCount; ++j) {
        this._partGroups.at(j).initialize(model);
        const partsIndex = this._partGroups.at(j).partIndex;
        const paramIndex = this._partGroups.at(j).parameterIndex;
        if (partsIndex < 0) {
          continue;
        }
        model.setPartOpacityByIndex(partsIndex, j == beginIndex ? 1 : 0);
        model.setParameterValueByIndex(paramIndex, j == beginIndex ? 1 : 0);
        for (let k = 0; k < this._partGroups.at(j).link.getSize(); ++k) {
          this._partGroups.at(j).link.at(k).initialize(model);
        }
      }
      beginIndex += groupCount;
    }
  }
  /**
   * パーツの不透明度をコピー
   *
   * @param model 対象のモデル
   */
  copyPartOpacities(model) {
    for (let groupIndex = 0; groupIndex < this._partGroups.getSize(); ++groupIndex) {
      const partData = this._partGroups.at(groupIndex);
      if (partData.link.getSize() == 0) {
        continue;
      }
      const partIndex = this._partGroups.at(groupIndex).partIndex;
      const opacity = model.getPartOpacityByIndex(partIndex);
      for (let linkIndex = 0; linkIndex < partData.link.getSize(); ++linkIndex) {
        const linkPart = partData.link.at(linkIndex);
        const linkPartIndex = linkPart.partIndex;
        if (linkPartIndex < 0) {
          continue;
        }
        model.setPartOpacityByIndex(linkPartIndex, opacity);
      }
    }
  }
  /**
   * パーツのフェード操作を行う。
   * @param model 対象のモデル
   * @param deltaTimeSeconds デルタ時間[秒]
   * @param beginIndex フェード操作を行うパーツグループの先頭インデックス
   * @param partGroupCount フェード操作を行うパーツグループの個数
   */
  doFade(model, deltaTimeSeconds, beginIndex, partGroupCount) {
    let visiblePartIndex = -1;
    let newOpacity = 1;
    const phi = 0.5;
    const backOpacityThreshold = 0.15;
    for (let i = beginIndex; i < beginIndex + partGroupCount; ++i) {
      const partIndex = this._partGroups.at(i).partIndex;
      const paramIndex = this._partGroups.at(i).parameterIndex;
      if (model.getParameterValueByIndex(paramIndex) > Epsilon) {
        if (visiblePartIndex >= 0) {
          break;
        }
        visiblePartIndex = i;
        newOpacity = model.getPartOpacityByIndex(partIndex);
        newOpacity += deltaTimeSeconds / this._fadeTimeSeconds;
        if (newOpacity > 1) {
          newOpacity = 1;
        }
      }
    }
    if (visiblePartIndex < 0) {
      visiblePartIndex = 0;
      newOpacity = 1;
    }
    for (let i = beginIndex; i < beginIndex + partGroupCount; ++i) {
      const partsIndex = this._partGroups.at(i).partIndex;
      if (visiblePartIndex == i) {
        model.setPartOpacityByIndex(partsIndex, newOpacity);
      } else {
        let opacity = model.getPartOpacityByIndex(partsIndex);
        let a1;
        if (newOpacity < phi) {
          a1 = newOpacity * (phi - 1) / phi + 1;
        } else {
          a1 = (1 - newOpacity) * phi / (1 - phi);
        }
        const backOpacity = (1 - a1) * (1 - newOpacity);
        if (backOpacity > backOpacityThreshold) {
          a1 = 1 - backOpacityThreshold / (1 - newOpacity);
        }
        if (opacity > a1) {
          opacity = a1;
        }
        model.setPartOpacityByIndex(partsIndex, opacity);
      }
    }
  }
  /**
   * コンストラクタ
   */
  constructor() {
    this._fadeTimeSeconds = DefaultFadeInSeconds;
    this._lastModel = null;
    this._partGroups = new csmVector();
    this._partGroupCounts = new csmVector();
  }
  // 前回操作したモデル
};
var PartData = class _PartData {
  /**
   * コンストラクタ
   */
  constructor(v) {
    this.parameterIndex = 0;
    this.partIndex = 0;
    this.link = new csmVector();
    if (v != void 0) {
      this.partId = v.partId;
      for (const ite = v.link.begin(); ite.notEqual(v.link.end()); ite.preIncrement()) {
        this.link.pushBack(ite.ptr().clone());
      }
    }
  }
  /**
   * =演算子のオーバーロード
   */
  assignment(v) {
    this.partId = v.partId;
    for (const ite = v.link.begin(); ite.notEqual(v.link.end()); ite.preIncrement()) {
      this.link.pushBack(ite.ptr().clone());
    }
    return this;
  }
  /**
   * 初期化
   * @param model 初期化に使用するモデル
   */
  initialize(model) {
    this.parameterIndex = model.getParameterIndex(this.partId);
    this.partIndex = model.getPartIndex(this.partId);
    model.setParameterValueByIndex(this.parameterIndex, 1);
  }
  /**
   * オブジェクトのコピーを生成する
   */
  clone() {
    const clonePartData = new _PartData();
    clonePartData.partId = this.partId;
    clonePartData.parameterIndex = this.parameterIndex;
    clonePartData.partIndex = this.partIndex;
    clonePartData.link = new csmVector();
    for (let ite = this.link.begin(); ite.notEqual(this.link.end()); ite.increment()) {
      clonePartData.link.pushBack(ite.ptr().clone());
    }
    return clonePartData;
  }
  // 連動するパラメータ
};
var Live2DCubismFramework16;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismPose = CubismPose;
  Live2DCubismFramework40.PartData = PartData;
})(Live2DCubismFramework16 || (Live2DCubismFramework16 = {}));

// miniprogram/pages/src1/math/cubismmodelmatrix.ts
var CubismModelMatrix = class extends CubismMatrix44 {
  /**
   * コンストラクタ
   *
   * @param w 横幅
   * @param h 縦幅
   */
  constructor(w, h) {
    super();
    this._width = w !== void 0 ? w : 0;
    this._height = h !== void 0 ? h : 0;
    this.setHeight(2);
  }
  /**
   * 横幅を設定
   *
   * @param w 横幅
   */
  setWidth(w) {
    const scaleX = w / this._width;
    const scaleY = scaleX;
    this.scale(scaleX, scaleY);
  }
  /**
   * 縦幅を設定
   * @param h 縦幅
   */
  setHeight(h) {
    const scaleX = h / this._height;
    const scaleY = scaleX;
    this.scale(scaleX, scaleY);
  }
  /**
   * 位置を設定
   *
   * @param x X軸の位置
   * @param y Y軸の位置
   */
  setPosition(x, y) {
    this.translate(x, y);
  }
  /**
   * 中心位置を設定
   *
   * @param x X軸の中心位置
   * @param y Y軸の中心位置
   *
   * @note widthかheightを設定したあとでないと、拡大率が正しく取得できないためずれる。
   */
  setCenterPosition(x, y) {
    this.centerX(x);
    this.centerY(y);
  }
  /**
   * 上辺の位置を設定する
   *
   * @param y 上辺のY軸位置
   */
  top(y) {
    this.setY(y);
  }
  /**
   * 下辺の位置を設定する
   *
   * @param y 下辺のY軸位置
   */
  bottom(y) {
    const h = this._height * this.getScaleY();
    this.translateY(y - h);
  }
  /**
   * 左辺の位置を設定
   *
   * @param x 左辺のX軸位置
   */
  left(x) {
    this.setX(x);
  }
  /**
   * 右辺の位置を設定
   *
   * @param x 右辺のX軸位置
   */
  right(x) {
    const w = this._width * this.getScaleX();
    this.translateX(x - w);
  }
  /**
   * X軸の中心位置を設定
   *
   * @param x X軸の中心位置
   */
  centerX(x) {
    const w = this._width * this.getScaleX();
    this.translateX(x - w / 2);
  }
  /**
   * X軸の位置を設定
   *
   * @param x X軸の位置
   */
  setX(x) {
    this.translateX(x);
  }
  /**
   * Y軸の中心位置を設定
   *
   * @param y Y軸の中心位置
   */
  centerY(y) {
    const h = this._height * this.getScaleY();
    this.translateY(y - h / 2);
  }
  /**
   * Y軸の位置を設定する
   *
   * @param y Y軸の位置
   */
  setY(y) {
    this.translateY(y);
  }
  /**
   * レイアウト情報から位置を設定
   *
   * @param layout レイアウト情報
   */
  setupFromLayout(layout) {
    const keyWidth = "width";
    const keyHeight = "height";
    const keyX = "x";
    const keyY = "y";
    const keyCenterX = "center_x";
    const keyCenterY = "center_y";
    const keyTop = "top";
    const keyBottom = "bottom";
    const keyLeft = "left";
    const keyRight = "right";
    for (const ite = layout.begin(); ite.notEqual(layout.end()); ite.preIncrement()) {
      const key = ite.ptr().first;
      const value = ite.ptr().second;
      if (key == keyWidth) {
        this.setWidth(value);
      } else if (key == keyHeight) {
        this.setHeight(value);
      }
    }
    for (const ite = layout.begin(); ite.notEqual(layout.end()); ite.preIncrement()) {
      const key = ite.ptr().first;
      const value = ite.ptr().second;
      if (key == keyX) {
        this.setX(value);
      } else if (key == keyY) {
        this.setY(value);
      } else if (key == keyCenterX) {
        this.centerX(value);
      } else if (key == keyCenterY) {
        this.centerY(value);
      } else if (key == keyTop) {
        this.top(value);
      } else if (key == keyBottom) {
        this.bottom(value);
      } else if (key == keyLeft) {
        this.left(value);
      } else if (key == keyRight) {
        this.right(value);
      }
    }
  }
  // 縦幅
};
var Live2DCubismFramework17;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismModelMatrix = CubismModelMatrix;
})(Live2DCubismFramework17 || (Live2DCubismFramework17 = {}));

// miniprogram/pages/src1/math/cubismvector2.ts
var CubismVector2 = class _CubismVector2 {
  /**
   * コンストラクタ
   */
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.x = x == void 0 ? 0 : x;
    this.y = y == void 0 ? 0 : y;
  }
  /**
   * ベクトルの加算
   *
   * @param vector2 加算するベクトル値
   * @return 加算結果 ベクトル値
   */
  add(vector2) {
    const ret = new _CubismVector2(0, 0);
    ret.x = this.x + vector2.x;
    ret.y = this.y + vector2.y;
    return ret;
  }
  /**
   * ベクトルの減算
   *
   * @param vector2 減算するベクトル値
   * @return 減算結果 ベクトル値
   */
  substract(vector2) {
    const ret = new _CubismVector2(0, 0);
    ret.x = this.x - vector2.x;
    ret.y = this.y - vector2.y;
    return ret;
  }
  /**
   * ベクトルの乗算
   *
   * @param vector2 乗算するベクトル値
   * @return 乗算結果 ベクトル値
   */
  multiply(vector2) {
    const ret = new _CubismVector2(0, 0);
    ret.x = this.x * vector2.x;
    ret.y = this.y * vector2.y;
    return ret;
  }
  /**
   * ベクトルの乗算(スカラー)
   *
   * @param scalar 乗算するスカラー値
   * @return 乗算結果 ベクトル値
   */
  multiplyByScaler(scalar) {
    return this.multiply(new _CubismVector2(scalar, scalar));
  }
  /**
   * ベクトルの除算
   *
   * @param vector2 除算するベクトル値
   * @return 除算結果 ベクトル値
   */
  division(vector2) {
    const ret = new _CubismVector2(0, 0);
    ret.x = this.x / vector2.x;
    ret.y = this.y / vector2.y;
    return ret;
  }
  /**
   * ベクトルの除算(スカラー)
   *
   * @param scalar 除算するスカラー値
   * @return 除算結果 ベクトル値
   */
  divisionByScalar(scalar) {
    return this.division(new _CubismVector2(scalar, scalar));
  }
  /**
   * ベクトルの長さを取得する
   *
   * @return ベクトルの長さ
   */
  getLength() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  /**
   * ベクトルの距離の取得
   *
   * @param a 点
   * @return ベクトルの距離
   */
  getDistanceWith(a) {
    return Math.sqrt(
      (this.x - a.x) * (this.x - a.x) + (this.y - a.y) * (this.y - a.y)
    );
  }
  /**
   * ドット積の計算
   *
   * @param a 値
   * @return 結果
   */
  dot(a) {
    return this.x * a.x + this.y * a.y;
  }
  /**
   * 正規化の適用
   */
  normalize() {
    const length = Math.pow(this.x * this.x + this.y * this.y, 0.5);
    this.x = this.x / length;
    this.y = this.y / length;
  }
  /**
   * 等しさの確認（等しいか？）
   *
   * 値が等しいか？
   *
   * @param rhs 確認する値
   * @return true 値は等しい
   * @return false 値は等しくない
   */
  isEqual(rhs) {
    return this.x == rhs.x && this.y == rhs.y;
  }
  /**
   * 等しさの確認（等しくないか？）
   *
   * 値が等しくないか？
   *
   * @param rhs 確認する値
   * @return true 値は等しくない
   * @return false 値は等しい
   */
  isNotEqual(rhs) {
    return !this.isEqual(rhs);
  }
};
var Live2DCubismFramework18;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismVector2 = CubismVector2;
})(Live2DCubismFramework18 || (Live2DCubismFramework18 = {}));

// miniprogram/pages/src1/math/cubismmath.ts
var CubismMath = class _CubismMath {
  static {
    this.Epsilon = 1e-5;
  }
  /**
   * 第一引数の値を最小値と最大値の範囲に収めた値を返す
   *
   * @param value 収められる値
   * @param min   範囲の最小値
   * @param max   範囲の最大値
   * @return 最小値と最大値の範囲に収めた値
   */
  static range(value, min, max) {
    if (value < min) {
      value = min;
    } else if (value > max) {
      value = max;
    }
    return value;
  }
  /**
   * サイン関数の値を求める
   *
   * @param x 角度値（ラジアン）
   * @return サイン関数sin(x)の値
   */
  static sin(x) {
    return Math.sin(x);
  }
  /**
   * コサイン関数の値を求める
   *
   * @param x 角度値(ラジアン)
   * @return コサイン関数cos(x)の値
   */
  static cos(x) {
    return Math.cos(x);
  }
  /**
   * 値の絶対値を求める
   *
   * @param x 絶対値を求める値
   * @return 値の絶対値
   */
  static abs(x) {
    return Math.abs(x);
  }
  /**
   * 平方根(ルート)を求める
   * @param x -> 平方根を求める値
   * @return 値の平方根
   */
  static sqrt(x) {
    return Math.sqrt(x);
  }
  /**
   * 立方根を求める
   * @param x -> 立方根を求める値
   * @return 値の立方根
   */
  static cbrt(x) {
    if (x === 0) {
      return x;
    }
    let cx = x;
    const isNegativeNumber = cx < 0;
    if (isNegativeNumber) {
      cx = -cx;
    }
    let ret;
    if (cx === Infinity) {
      ret = Infinity;
    } else {
      ret = Math.exp(Math.log(cx) / 3);
      ret = (cx / (ret * ret) + 2 * ret) / 3;
    }
    return isNegativeNumber ? -ret : ret;
  }
  /**
   * イージング処理されたサインを求める
   * フェードイン・アウト時のイージングに利用できる
   *
   * @param value イージングを行う値
   * @return イージング処理されたサイン値
   */
  static getEasingSine(value) {
    if (value < 0) {
      return 0;
    } else if (value > 1) {
      return 1;
    }
    return 0.5 - 0.5 * this.cos(value * Math.PI);
  }
  /**
   * 大きい方の値を返す
   *
   * @param left 左辺の値
   * @param right 右辺の値
   * @return 大きい方の値
   */
  static max(left, right) {
    return left > right ? left : right;
  }
  /**
   * 小さい方の値を返す
   *
   * @param left  左辺の値
   * @param right 右辺の値
   * @return 小さい方の値
   */
  static min(left, right) {
    return left > right ? right : left;
  }
  /**
   * 角度値をラジアン値に変換する
   *
   * @param degrees   角度値
   * @return 角度値から変換したラジアン値
   */
  static degreesToRadian(degrees) {
    return degrees / 180 * Math.PI;
  }
  /**
   * ラジアン値を角度値に変換する
   *
   * @param radian    ラジアン値
   * @return ラジアン値から変換した角度値
   */
  static radianToDegrees(radian) {
    return radian * 180 / Math.PI;
  }
  /**
   * ２つのベクトルからラジアン値を求める
   *
   * @param from  始点ベクトル
   * @param to    終点ベクトル
   * @return ラジアン値から求めた方向ベクトル
   */
  static directionToRadian(from, to) {
    const q1 = Math.atan2(to.y, to.x);
    const q2 = Math.atan2(from.y, from.x);
    let ret = q1 - q2;
    while (ret < -Math.PI) {
      ret += Math.PI * 2;
    }
    while (ret > Math.PI) {
      ret -= Math.PI * 2;
    }
    return ret;
  }
  /**
   * ２つのベクトルから角度値を求める
   *
   * @param from  始点ベクトル
   * @param to    終点ベクトル
   * @return 角度値から求めた方向ベクトル
   */
  static directionToDegrees(from, to) {
    const radian = this.directionToRadian(from, to);
    let degree = this.radianToDegrees(radian);
    if (to.x - from.x > 0) {
      degree = -degree;
    }
    return degree;
  }
  /**
   * ラジアン値を方向ベクトルに変換する。
   *
   * @param totalAngle    ラジアン値
   * @return ラジアン値から変換した方向ベクトル
   */
  static radianToDirection(totalAngle) {
    const ret = new CubismVector2();
    ret.x = this.sin(totalAngle);
    ret.y = this.cos(totalAngle);
    return ret;
  }
  /**
   * 三次方程式の三次項の係数が0になったときに補欠的に二次方程式の解をもとめる。
   * a * x^2 + b * x + c = 0
   *
   * @param   a -> 二次項の係数値
   * @param   b -> 一次項の係数値
   * @param   c -> 定数項の値
   * @return  二次方程式の解
   */
  static quadraticEquation(a, b, c) {
    if (this.abs(a) < _CubismMath.Epsilon) {
      if (this.abs(b) < _CubismMath.Epsilon) {
        return -c;
      }
      return -c / b;
    }
    return -(b + this.sqrt(b * b - 4 * a * c)) / (2 * a);
  }
  /**
   * カルダノの公式によってベジェのt値に該当する３次方程式の解を求める。
   * 重解になったときには0.0～1.0の値になる解を返す。
   *
   * a * x^3 + b * x^2 + c * x + d = 0
   *
   * @param   a -> 三次項の係数値
   * @param   b -> 二次項の係数値
   * @param   c -> 一次項の係数値
   * @param   d -> 定数項の値
   * @return  0.0～1.0の間にある解
   */
  static cardanoAlgorithmForBezier(a, b, c, d) {
    if (this.sqrt(a) < _CubismMath.Epsilon) {
      return this.range(this.quadraticEquation(b, c, d), 0, 1);
    }
    const ba = b / a;
    const ca = c / a;
    const da = d / a;
    const p = (3 * ca - ba * ba) / 3;
    const p3 = p / 3;
    const q = (2 * ba * ba * ba - 9 * ba * ca + 27 * da) / 27;
    const q2 = q / 2;
    const discriminant = q2 * q2 + p3 * p3 * p3;
    const center = 0.5;
    const threshold = center + 0.01;
    if (discriminant < 0) {
      const mp3 = -p / 3;
      const mp33 = mp3 * mp3 * mp3;
      const r = this.sqrt(mp33);
      const t = -q / (2 * r);
      const cosphi = this.range(t, -1, 1);
      const phi = Math.acos(cosphi);
      const crtr = this.cbrt(r);
      const t1 = 2 * crtr;
      const root12 = t1 * this.cos(phi / 3) - ba / 3;
      if (this.abs(root12 - center) < threshold) {
        return this.range(root12, 0, 1);
      }
      const root2 = t1 * this.cos((phi + 2 * Math.PI) / 3) - ba / 3;
      if (this.abs(root2 - center) < threshold) {
        return this.range(root2, 0, 1);
      }
      const root3 = t1 * this.cos((phi + 4 * Math.PI) / 3) - ba / 3;
      return this.range(root3, 0, 1);
    }
    if (discriminant == 0) {
      let u12;
      if (q2 < 0) {
        u12 = this.cbrt(-q2);
      } else {
        u12 = -this.cbrt(q2);
      }
      const root12 = 2 * u12 - ba / 3;
      if (this.abs(root12 - center) < threshold) {
        return this.range(root12, 0, 1);
      }
      const root2 = -u12 - ba / 3;
      return this.range(root2, 0, 1);
    }
    const sd = this.sqrt(discriminant);
    const u1 = this.cbrt(sd - q2);
    const v1 = this.cbrt(sd + q2);
    const root1 = u1 - v1 - ba / 3;
    return this.range(root1, 0, 1);
  }
  /**
   * コンストラクタ
   */
  constructor() {
  }
};
var Live2DCubismFramework19;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismMath = CubismMath;
})(Live2DCubismFramework19 || (Live2DCubismFramework19 = {}));

// miniprogram/pages/src1/math/cubismtargetpoint.ts
var FrameRate = 30;
var Epsilon2 = 0.01;
var CubismTargetPoint = class {
  /**
   * コンストラクタ
   */
  constructor() {
    this._faceTargetX = 0;
    this._faceTargetY = 0;
    this._faceX = 0;
    this._faceY = 0;
    this._faceVX = 0;
    this._faceVY = 0;
    this._lastTimeSeconds = 0;
    this._userTimeSeconds = 0;
  }
  /**
   * 更新処理
   */
  update(deltaTimeSeconds) {
    this._userTimeSeconds += deltaTimeSeconds;
    const faceParamMaxV = 40 / 10;
    const maxV = faceParamMaxV * 1 / FrameRate;
    if (this._lastTimeSeconds == 0) {
      this._lastTimeSeconds = this._userTimeSeconds;
      return;
    }
    const deltaTimeWeight = (this._userTimeSeconds - this._lastTimeSeconds) * FrameRate;
    this._lastTimeSeconds = this._userTimeSeconds;
    const timeToMaxSpeed = 0.15;
    const frameToMaxSpeed = timeToMaxSpeed * FrameRate;
    const maxA = deltaTimeWeight * maxV / frameToMaxSpeed;
    const dx = this._faceTargetX - this._faceX;
    const dy = this._faceTargetY - this._faceY;
    if (CubismMath.abs(dx) <= Epsilon2 && CubismMath.abs(dy) <= Epsilon2) {
      return;
    }
    const d = CubismMath.sqrt(dx * dx + dy * dy);
    const vx = maxV * dx / d;
    const vy = maxV * dy / d;
    let ax = vx - this._faceVX;
    let ay = vy - this._faceVY;
    const a = CubismMath.sqrt(ax * ax + ay * ay);
    if (a < -maxA || a > maxA) {
      ax *= maxA / a;
      ay *= maxA / a;
    }
    this._faceVX += ax;
    this._faceVY += ay;
    {
      const maxV2 = 0.5 * (CubismMath.sqrt(maxA * maxA + 16 * maxA * d - 8 * maxA * d) - maxA);
      const curV = CubismMath.sqrt(
        this._faceVX * this._faceVX + this._faceVY * this._faceVY
      );
      if (curV > maxV2) {
        this._faceVX *= maxV2 / curV;
        this._faceVY *= maxV2 / curV;
      }
    }
    this._faceX += this._faceVX;
    this._faceY += this._faceVY;
  }
  /**
   * X軸の顔の向きの値を取得
   *
   * @return X軸の顔の向きの値（-1.0 ~ 1.0）
   */
  getX() {
    return this._faceX;
  }
  /**
   * Y軸の顔の向きの値を取得
   *
   * @return Y軸の顔の向きの値（-1.0 ~ 1.0）
   */
  getY() {
    return this._faceY;
  }
  /**
   * 顔の向きの目標値を設定
   *
   * @param x X軸の顔の向きの値（-1.0 ~ 1.0）
   * @param y Y軸の顔の向きの値（-1.0 ~ 1.0）
   */
  set(x, y) {
    this._faceTargetX = x;
    this._faceTargetY = y;
  }
  // デルタ時間の積算値[秒]
};
var Live2DCubismFramework20;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismTargetPoint = CubismTargetPoint;
})(Live2DCubismFramework20 || (Live2DCubismFramework20 = {}));

// miniprogram/pages/src1/motion/acubismmotion.ts
var ACubismMotion = class {
  /**
   * コンストラクタ
   */
  constructor() {
    /**
     * モーション再生終了コールバックの登録
     *
     * モーション再生終了コールバックを登録する。
     * isFinishedフラグを設定するタイミングで呼び出される。
     * 以下の状態の際には呼び出されない:
     *   1. 再生中のモーションが「ループ」として設定されているとき
     *   2. コールバックが登録されていない時
     *
     * @param onFinishedMotionHandler モーション再生終了コールバック関数
     */
    this.setFinishedMotionHandler = (onFinishedMotionHandler) => this._onFinishedMotion = onFinishedMotionHandler;
    /**
     * モーション再生終了コールバックの取得
     *
     * モーション再生終了コールバックを取得する。
     *
     * @return 登録されているモーション再生終了コールバック関数
     */
    this.getFinishedMotionHandler = () => this._onFinishedMotion;
    this._fadeInSeconds = -1;
    this._fadeOutSeconds = -1;
    this._weight = 1;
    this._offsetSeconds = 0;
    this._firedEventValues = new csmVector();
  }
  /**
   * インスタンスの破棄
   */
  static delete(motion) {
    motion.release();
    motion = null;
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    this._weight = 0;
  }
  /**
   * モデルのパラメータ
   * @param model 対象のモデル
   * @param motionQueueEntry CubismMotionQueueManagerで管理されているモーション
   * @param userTimeSeconds デルタ時間の積算値[秒]
   */
  updateParameters(model, motionQueueEntry, userTimeSeconds) {
    if (!motionQueueEntry.isAvailable() || motionQueueEntry.isFinished()) {
      return;
    }
    if (!motionQueueEntry.isStarted()) {
      motionQueueEntry.setIsStarted(true);
      motionQueueEntry.setStartTime(userTimeSeconds - this._offsetSeconds);
      motionQueueEntry.setFadeInStartTime(userTimeSeconds);
      const duration = this.getDuration();
      if (motionQueueEntry.getEndTime() < 0) {
        motionQueueEntry.setEndTime(
          duration <= 0 ? -1 : motionQueueEntry.getStartTime() + duration
        );
      }
    }
    let fadeWeight = this._weight;
    const fadeIn = this._fadeInSeconds == 0 ? 1 : CubismMath.getEasingSine(
      (userTimeSeconds - motionQueueEntry.getFadeInStartTime()) / this._fadeInSeconds
    );
    const fadeOut = this._fadeOutSeconds == 0 || motionQueueEntry.getEndTime() < 0 ? 1 : CubismMath.getEasingSine(
      (motionQueueEntry.getEndTime() - userTimeSeconds) / this._fadeOutSeconds
    );
    fadeWeight = fadeWeight * fadeIn * fadeOut;
    motionQueueEntry.setState(userTimeSeconds, fadeWeight);
    CSM_ASSERT(0 <= fadeWeight && fadeWeight <= 1);
    this.doUpdateParameters(
      model,
      userTimeSeconds,
      fadeWeight,
      motionQueueEntry
    );
    if (motionQueueEntry.getEndTime() > 0 && motionQueueEntry.getEndTime() < userTimeSeconds) {
      motionQueueEntry.setIsFinished(true);
    }
  }
  /**
   * フェードインの時間を設定する
   * @param fadeInSeconds フェードインにかかる時間[秒]
   */
  setFadeInTime(fadeInSeconds) {
    this._fadeInSeconds = fadeInSeconds;
  }
  /**
   * フェードアウトの時間を設定する
   * @param fadeOutSeconds フェードアウトにかかる時間[秒]
   */
  setFadeOutTime(fadeOutSeconds) {
    this._fadeOutSeconds = fadeOutSeconds;
  }
  /**
   * フェードアウトにかかる時間の取得
   * @return フェードアウトにかかる時間[秒]
   */
  getFadeOutTime() {
    return this._fadeOutSeconds;
  }
  /**
   * フェードインにかかる時間の取得
   * @return フェードインにかかる時間[秒]
   */
  getFadeInTime() {
    return this._fadeInSeconds;
  }
  /**
   * モーション適用の重みの設定
   * @param weight 重み（0.0 - 1.0）
   */
  setWeight(weight) {
    this._weight = weight;
  }
  /**
   * モーション適用の重みの取得
   * @return 重み（0.0 - 1.0）
   */
  getWeight() {
    return this._weight;
  }
  /**
   * モーションの長さの取得
   * @return モーションの長さ[秒]
   *
   * @note ループの時は「-1」。
   *       ループでない場合は、オーバーライドする。
   *       正の値の時は取得される時間で終了する。
   *       「-1」の時は外部から停止命令がない限り終わらない処理となる。
   */
  getDuration() {
    return -1;
  }
  /**
   * モーションのループ1回分の長さの取得
   * @return モーションのループ一回分の長さ[秒]
   *
   * @note ループしない場合は、getDuration()と同じ値を返す
   *       ループ一回分の長さが定義できない場合(プログラム的に動き続けるサブクラスなど)の場合は「-1」を返す
   */
  getLoopDuration() {
    return -1;
  }
  /**
   * モーション再生の開始時刻の設定
   * @param offsetSeconds モーション再生の開始時刻[秒]
   */
  setOffsetTime(offsetSeconds) {
    this._offsetSeconds = offsetSeconds;
  }
  /**
   * モデルのパラメータ更新
   *
   * イベント発火のチェック。
   * 入力する時間は呼ばれるモーションタイミングを０とした秒数で行う。
   *
   * @param beforeCheckTimeSeconds 前回のイベントチェック時間[秒]
   * @param motionTimeSeconds 今回の再生時間[秒]
   */
  getFiredEvent(beforeCheckTimeSeconds, motionTimeSeconds) {
    return this._firedEventValues;
  }
};
var Live2DCubismFramework21;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.ACubismMotion = ACubismMotion;
})(Live2DCubismFramework21 || (Live2DCubismFramework21 = {}));

// miniprogram/pages/src1/motion/cubismexpressionmotion.ts
var ExpressionKeyFadeIn = "FadeInTime";
var ExpressionKeyFadeOut = "FadeOutTime";
var ExpressionKeyParameters = "Parameters";
var ExpressionKeyId = "Id";
var ExpressionKeyValue = "Value";
var ExpressionKeyBlend = "Blend";
var BlendValueAdd = "Add";
var BlendValueMultiply = "Multiply";
var BlendValueOverwrite = "Overwrite";
var DefaultFadeTime = 1;
var CubismExpressionMotion = class _CubismExpressionMotion extends ACubismMotion {
  /**
   * インスタンスを作成する。
   * @param buffer expファイルが読み込まれているバッファ
   * @param size バッファのサイズ
   * @return 作成されたインスタンス
   */
  static create(buffer, size) {
    const expression = new _CubismExpressionMotion();
    const json = CubismJson.create(buffer, size);
    const root = json.getRoot();
    expression.setFadeInTime(
      root.getValueByString(ExpressionKeyFadeIn).toFloat(DefaultFadeTime)
    );
    expression.setFadeOutTime(
      root.getValueByString(ExpressionKeyFadeOut).toFloat(DefaultFadeTime)
    );
    const parameterCount = root.getValueByString(ExpressionKeyParameters).getSize();
    expression._parameters.prepareCapacity(parameterCount);
    for (let i = 0; i < parameterCount; ++i) {
      const param = root.getValueByString(ExpressionKeyParameters).getValueByIndex(i);
      const parameterId = CubismFramework.getIdManager().getId(
        param.getValueByString(ExpressionKeyId).getRawString()
      );
      const value = param.getValueByString(ExpressionKeyValue).toFloat();
      let blendType;
      if (param.getValueByString(ExpressionKeyBlend).isNull() || param.getValueByString(ExpressionKeyBlend).getString() == BlendValueAdd) {
        blendType = 0 /* ExpressionBlendType_Add */;
      } else if (param.getValueByString(ExpressionKeyBlend).getString() == BlendValueMultiply) {
        blendType = 1 /* ExpressionBlendType_Multiply */;
      } else if (param.getValueByString(ExpressionKeyBlend).getString() == BlendValueOverwrite) {
        blendType = 2 /* ExpressionBlendType_Overwrite */;
      } else {
        blendType = 0 /* ExpressionBlendType_Add */;
      }
      const item = new ExpressionParameter();
      item.parameterId = parameterId;
      item.blendType = blendType;
      item.value = value;
      expression._parameters.pushBack(item);
    }
    CubismJson.delete(json);
    return expression;
  }
  /**
   * モデルのパラメータの更新の実行
   * @param model 対象のモデル
   * @param userTimeSeconds デルタ時間の積算値[秒]
   * @param weight モーションの重み
   * @param motionQueueEntry CubismMotionQueueManagerで管理されているモーション
   */
  doUpdateParameters(model, userTimeSeconds, weight, motionQueueEntry) {
    for (let i = 0; i < this._parameters.getSize(); ++i) {
      const parameter = this._parameters.at(i);
      switch (parameter.blendType) {
        case 0 /* ExpressionBlendType_Add */: {
          model.addParameterValueById(
            parameter.parameterId,
            parameter.value,
            weight
          );
          break;
        }
        case 1 /* ExpressionBlendType_Multiply */: {
          model.multiplyParameterValueById(
            parameter.parameterId,
            parameter.value,
            weight
          );
          break;
        }
        case 2 /* ExpressionBlendType_Overwrite */: {
          model.setParameterValueById(
            parameter.parameterId,
            parameter.value,
            weight
          );
          break;
        }
        default:
          break;
      }
    }
  }
  /**
   * コンストラクタ
   */
  constructor() {
    super();
    this._parameters = new csmVector();
  }
  // 表情のパラメータ情報リスト
};
var ExpressionBlendType = /* @__PURE__ */ ((ExpressionBlendType2) => {
  ExpressionBlendType2[ExpressionBlendType2["ExpressionBlendType_Add"] = 0] = "ExpressionBlendType_Add";
  ExpressionBlendType2[ExpressionBlendType2["ExpressionBlendType_Multiply"] = 1] = "ExpressionBlendType_Multiply";
  ExpressionBlendType2[ExpressionBlendType2["ExpressionBlendType_Overwrite"] = 2] = "ExpressionBlendType_Overwrite";
  return ExpressionBlendType2;
})(ExpressionBlendType || {});
var ExpressionParameter = class {
  // 値
};
var Live2DCubismFramework22;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismExpressionMotion = CubismExpressionMotion;
  Live2DCubismFramework40.ExpressionBlendType = ExpressionBlendType;
  Live2DCubismFramework40.ExpressionParameter = ExpressionParameter;
})(Live2DCubismFramework22 || (Live2DCubismFramework22 = {}));

// miniprogram/pages/src1/motion/cubismmotioninternal.ts
var CubismMotionCurveTarget = /* @__PURE__ */ ((CubismMotionCurveTarget2) => {
  CubismMotionCurveTarget2[CubismMotionCurveTarget2["CubismMotionCurveTarget_Model"] = 0] = "CubismMotionCurveTarget_Model";
  CubismMotionCurveTarget2[CubismMotionCurveTarget2["CubismMotionCurveTarget_Parameter"] = 1] = "CubismMotionCurveTarget_Parameter";
  CubismMotionCurveTarget2[CubismMotionCurveTarget2["CubismMotionCurveTarget_PartOpacity"] = 2] = "CubismMotionCurveTarget_PartOpacity";
  return CubismMotionCurveTarget2;
})(CubismMotionCurveTarget || {});
var CubismMotionSegmentType = /* @__PURE__ */ ((CubismMotionSegmentType2) => {
  CubismMotionSegmentType2[CubismMotionSegmentType2["CubismMotionSegmentType_Linear"] = 0] = "CubismMotionSegmentType_Linear";
  CubismMotionSegmentType2[CubismMotionSegmentType2["CubismMotionSegmentType_Bezier"] = 1] = "CubismMotionSegmentType_Bezier";
  CubismMotionSegmentType2[CubismMotionSegmentType2["CubismMotionSegmentType_Stepped"] = 2] = "CubismMotionSegmentType_Stepped";
  CubismMotionSegmentType2[CubismMotionSegmentType2["CubismMotionSegmentType_InverseStepped"] = 3] = "CubismMotionSegmentType_InverseStepped";
  return CubismMotionSegmentType2;
})(CubismMotionSegmentType || {});
var CubismMotionPoint = class {
  constructor() {
    this.time = 0;
    // 時間[秒]
    this.value = 0;
  }
  // 値
};
var CubismMotionSegment = class {
  /**
   * @brief コンストラクタ
   *
   * コンストラクタ。
   */
  constructor() {
    this.evaluate = null;
    this.basePointIndex = 0;
    this.segmentType = 0;
  }
  // セグメントの種類
};
var CubismMotionCurve = class {
  constructor() {
    this.type = 0 /* CubismMotionCurveTarget_Model */;
    this.segmentCount = 0;
    this.baseSegmentIndex = 0;
    this.fadeInTime = 0;
    this.fadeOutTime = 0;
  }
  // フェードアウトにかかる時間[秒]
};
var CubismMotionEvent = class {
  constructor() {
    this.fireTime = 0;
  }
};
var CubismMotionData = class {
  constructor() {
    this.duration = 0;
    this.loop = false;
    this.curveCount = 0;
    this.eventCount = 0;
    this.fps = 0;
    this.curves = new csmVector();
    this.segments = new csmVector();
    this.points = new csmVector();
    this.events = new csmVector();
  }
  // イベントのリスト
};
var Live2DCubismFramework23;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismMotionCurve = CubismMotionCurve;
  Live2DCubismFramework40.CubismMotionCurveTarget = CubismMotionCurveTarget;
  Live2DCubismFramework40.CubismMotionData = CubismMotionData;
  Live2DCubismFramework40.CubismMotionEvent = CubismMotionEvent;
  Live2DCubismFramework40.CubismMotionPoint = CubismMotionPoint;
  Live2DCubismFramework40.CubismMotionSegment = CubismMotionSegment;
  Live2DCubismFramework40.CubismMotionSegmentType = CubismMotionSegmentType;
})(Live2DCubismFramework23 || (Live2DCubismFramework23 = {}));

// miniprogram/pages/src1/motion/cubismmotionjson.ts
var Meta = "Meta";
var Duration = "Duration";
var Loop = "Loop";
var AreBeziersRestricted = "AreBeziersRestricted";
var CurveCount = "CurveCount";
var Fps = "Fps";
var TotalSegmentCount = "TotalSegmentCount";
var TotalPointCount = "TotalPointCount";
var Curves = "Curves";
var Target = "Target";
var Id3 = "Id";
var FadeInTime2 = "FadeInTime";
var FadeOutTime2 = "FadeOutTime";
var Segments = "Segments";
var UserData2 = "UserData";
var UserDataCount = "UserDataCount";
var TotalUserDataSize = "TotalUserDataSize";
var Time = "Time";
var Value5 = "Value";
var CubismMotionJson = class {
  /**
   * コンストラクタ
   * @param buffer motion3.jsonが読み込まれているバッファ
   * @param size バッファのサイズ
   */
  constructor(buffer, size) {
    this._json = CubismJson.create(buffer, size);
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    CubismJson.delete(this._json);
  }
  /**
   * モーションの長さを取得する
   * @return モーションの長さ[秒]
   */
  getMotionDuration() {
    return this._json.getRoot().getValueByString(Meta).getValueByString(Duration).toFloat();
  }
  /**
   * モーションのループ情報の取得
   * @return true ループする
   * @return false ループしない
   */
  isMotionLoop() {
    return this._json.getRoot().getValueByString(Meta).getValueByString(Loop).toBoolean();
  }
  getEvaluationOptionFlag(flagType) {
    if (0 /* EvaluationOptionFlag_AreBeziersRistricted */ == flagType) {
      return this._json.getRoot().getValueByString(Meta).getValueByString(AreBeziersRestricted).toBoolean();
    }
    return false;
  }
  /**
   * モーションカーブの個数の取得
   * @return モーションカーブの個数
   */
  getMotionCurveCount() {
    return this._json.getRoot().getValueByString(Meta).getValueByString(CurveCount).toInt();
  }
  /**
   * モーションのフレームレートの取得
   * @return フレームレート[FPS]
   */
  getMotionFps() {
    return this._json.getRoot().getValueByString(Meta).getValueByString(Fps).toFloat();
  }
  /**
   * モーションのセグメントの総合計の取得
   * @return モーションのセグメントの取得
   */
  getMotionTotalSegmentCount() {
    return this._json.getRoot().getValueByString(Meta).getValueByString(TotalSegmentCount).toInt();
  }
  /**
   * モーションのカーブの制御店の総合計の取得
   * @return モーションのカーブの制御点の総合計
   */
  getMotionTotalPointCount() {
    return this._json.getRoot().getValueByString(Meta).getValueByString(TotalPointCount).toInt();
  }
  /**
   * モーションのフェードイン時間の存在
   * @return true 存在する
   * @return false 存在しない
   */
  isExistMotionFadeInTime() {
    return !this._json.getRoot().getValueByString(Meta).getValueByString(FadeInTime2).isNull();
  }
  /**
   * モーションのフェードアウト時間の存在
   * @return true 存在する
   * @return false 存在しない
   */
  isExistMotionFadeOutTime() {
    return !this._json.getRoot().getValueByString(Meta).getValueByString(FadeOutTime2).isNull();
  }
  /**
   * モーションのフェードイン時間の取得
   * @return フェードイン時間[秒]
   */
  getMotionFadeInTime() {
    return this._json.getRoot().getValueByString(Meta).getValueByString(FadeInTime2).toFloat();
  }
  /**
   * モーションのフェードアウト時間の取得
   * @return フェードアウト時間[秒]
   */
  getMotionFadeOutTime() {
    return this._json.getRoot().getValueByString(Meta).getValueByString(FadeOutTime2).toFloat();
  }
  /**
   * モーションのカーブの種類の取得
   * @param curveIndex カーブのインデックス
   * @return カーブの種類
   */
  getMotionCurveTarget(curveIndex) {
    return this._json.getRoot().getValueByString(Curves).getValueByIndex(curveIndex).getValueByString(Target).getRawString();
  }
  /**
   * モーションのカーブのIDの取得
   * @param curveIndex カーブのインデックス
   * @return カーブのID
   */
  getMotionCurveId(curveIndex) {
    return CubismFramework.getIdManager().getId(
      this._json.getRoot().getValueByString(Curves).getValueByIndex(curveIndex).getValueByString(Id3).getRawString()
    );
  }
  /**
   * モーションのカーブのフェードイン時間の存在
   * @param curveIndex カーブのインデックス
   * @return true 存在する
   * @return false 存在しない
   */
  isExistMotionCurveFadeInTime(curveIndex) {
    return !this._json.getRoot().getValueByString(Curves).getValueByIndex(curveIndex).getValueByString(FadeInTime2).isNull();
  }
  /**
   * モーションのカーブのフェードアウト時間の存在
   * @param curveIndex カーブのインデックス
   * @return true 存在する
   * @return false 存在しない
   */
  isExistMotionCurveFadeOutTime(curveIndex) {
    return !this._json.getRoot().getValueByString(Curves).getValueByIndex(curveIndex).getValueByString(FadeOutTime2).isNull();
  }
  /**
   * モーションのカーブのフェードイン時間の取得
   * @param curveIndex カーブのインデックス
   * @return フェードイン時間[秒]
   */
  getMotionCurveFadeInTime(curveIndex) {
    return this._json.getRoot().getValueByString(Curves).getValueByIndex(curveIndex).getValueByString(FadeInTime2).toFloat();
  }
  /**
   * モーションのカーブのフェードアウト時間の取得
   * @param curveIndex カーブのインデックス
   * @return フェードアウト時間[秒]
   */
  getMotionCurveFadeOutTime(curveIndex) {
    return this._json.getRoot().getValueByString(Curves).getValueByIndex(curveIndex).getValueByString(FadeOutTime2).toFloat();
  }
  /**
   * モーションのカーブのセグメントの個数を取得する
   * @param curveIndex カーブのインデックス
   * @return モーションのカーブのセグメントの個数
   */
  getMotionCurveSegmentCount(curveIndex) {
    return this._json.getRoot().getValueByString(Curves).getValueByIndex(curveIndex).getValueByString(Segments).getVector().getSize();
  }
  /**
   * モーションのカーブのセグメントの値の取得
   * @param curveIndex カーブのインデックス
   * @param segmentIndex セグメントのインデックス
   * @return セグメントの値
   */
  getMotionCurveSegment(curveIndex, segmentIndex) {
    return this._json.getRoot().getValueByString(Curves).getValueByIndex(curveIndex).getValueByString(Segments).getValueByIndex(segmentIndex).toFloat();
  }
  /**
   * イベントの個数の取得
   * @return イベントの個数
   */
  getEventCount() {
    return this._json.getRoot().getValueByString(Meta).getValueByString(UserDataCount).toInt();
  }
  /**
   *  イベントの総文字数の取得
   * @return イベントの総文字数
   */
  getTotalEventValueSize() {
    return this._json.getRoot().getValueByString(Meta).getValueByString(TotalUserDataSize).toInt();
  }
  /**
   * イベントの時間の取得
   * @param userDataIndex イベントのインデックス
   * @return イベントの時間[秒]
   */
  getEventTime(userDataIndex) {
    return this._json.getRoot().getValueByString(UserData2).getValueByIndex(userDataIndex).getValueByString(Time).toFloat();
  }
  /**
   * イベントの取得
   * @param userDataIndex イベントのインデックス
   * @return イベントの文字列
   */
  getEventValue(userDataIndex) {
    return new csmString(
      this._json.getRoot().getValueByString(UserData2).getValueByIndex(userDataIndex).getValueByString(Value5).getRawString()
    );
  }
  // motion3.jsonのデータ
};
var Live2DCubismFramework24;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismMotionJson = CubismMotionJson;
})(Live2DCubismFramework24 || (Live2DCubismFramework24 = {}));

// miniprogram/pages/src1/motion/cubismmotion.ts
var EffectNameEyeBlink = "EyeBlink";
var EffectNameLipSync = "LipSync";
var TargetNameModel = "Model";
var TargetNameParameter = "Parameter";
var TargetNamePartOpacity = "PartOpacity";
var UseOldBeziersCurveMotion = false;
function lerpPoints(a, b, t) {
  const result = new CubismMotionPoint();
  result.time = a.time + (b.time - a.time) * t;
  result.value = a.value + (b.value - a.value) * t;
  return result;
}
function linearEvaluate(points, time) {
  let t = (time - points[0].time) / (points[1].time - points[0].time);
  if (t < 0) {
    t = 0;
  }
  return points[0].value + (points[1].value - points[0].value) * t;
}
function bezierEvaluate(points, time) {
  let t = (time - points[0].time) / (points[3].time - points[0].time);
  if (t < 0) {
    t = 0;
  }
  const p01 = lerpPoints(points[0], points[1], t);
  const p12 = lerpPoints(points[1], points[2], t);
  const p23 = lerpPoints(points[2], points[3], t);
  const p012 = lerpPoints(p01, p12, t);
  const p123 = lerpPoints(p12, p23, t);
  return lerpPoints(p012, p123, t).value;
}
function bezierEvaluateCardanoInterpretation(points, time) {
  const x = time;
  const x1 = points[0].time;
  const x2 = points[3].time;
  const cx1 = points[1].time;
  const cx2 = points[2].time;
  const a = x2 - 3 * cx2 + 3 * cx1 - x1;
  const b = 3 * cx2 - 6 * cx1 + 3 * x1;
  const c = 3 * cx1 - 3 * x1;
  const d = x1 - x;
  const t = CubismMath.cardanoAlgorithmForBezier(a, b, c, d);
  const p01 = lerpPoints(points[0], points[1], t);
  const p12 = lerpPoints(points[1], points[2], t);
  const p23 = lerpPoints(points[2], points[3], t);
  const p012 = lerpPoints(p01, p12, t);
  const p123 = lerpPoints(p12, p23, t);
  return lerpPoints(p012, p123, t).value;
}
function steppedEvaluate(points, time) {
  return points[0].value;
}
function inverseSteppedEvaluate(points, time) {
  return points[1].value;
}
function evaluateCurve(motionData, index, time) {
  const curve = motionData.curves.at(index);
  let target = -1;
  const totalSegmentCount = curve.baseSegmentIndex + curve.segmentCount;
  let pointPosition = 0;
  for (let i = curve.baseSegmentIndex; i < totalSegmentCount; ++i) {
    pointPosition = motionData.segments.at(i).basePointIndex + (motionData.segments.at(i).segmentType == 1 /* CubismMotionSegmentType_Bezier */ ? 3 : 1);
    if (motionData.points.at(pointPosition).time > time) {
      target = i;
      break;
    }
  }
  if (target == -1) {
    return motionData.points.at(pointPosition).value;
  }
  const segment = motionData.segments.at(target);
  return segment.evaluate(motionData.points.get(segment.basePointIndex), time);
}
var CubismMotion = class _CubismMotion extends ACubismMotion {
  /**
   * インスタンスを作成する
   *
   * @param buffer motion3.jsonが読み込まれているバッファ
   * @param size バッファのサイズ
   * @param onFinishedMotionHandler モーション再生終了時に呼び出されるコールバック関数
   * @return 作成されたインスタンス
   */
  static create(buffer, size, onFinishedMotionHandler) {
    const ret = new _CubismMotion();
    ret.parse(buffer, size);
    ret._sourceFrameRate = ret._motionData.fps;
    ret._loopDurationSeconds = ret._motionData.duration;
    ret._onFinishedMotion = onFinishedMotionHandler;
    return ret;
  }
  /**
   * モデルのパラメータの更新の実行
   * @param model             対象のモデル
   * @param userTimeSeconds   現在の時刻[秒]
   * @param fadeWeight        モーションの重み
   * @param motionQueueEntry  CubismMotionQueueManagerで管理されているモーション
   */
  doUpdateParameters(model, userTimeSeconds, fadeWeight, motionQueueEntry) {
    if (this._modelCurveIdEyeBlink == null) {
      this._modelCurveIdEyeBlink = CubismFramework.getIdManager().getId(EffectNameEyeBlink);
    }
    if (this._modelCurveIdLipSync == null) {
      this._modelCurveIdLipSync = CubismFramework.getIdManager().getId(EffectNameLipSync);
    }
    let timeOffsetSeconds = userTimeSeconds - motionQueueEntry.getStartTime();
    if (timeOffsetSeconds < 0) {
      timeOffsetSeconds = 0;
    }
    let lipSyncValue = Number.MAX_VALUE;
    let eyeBlinkValue = Number.MAX_VALUE;
    const MaxTargetSize = 64;
    let lipSyncFlags = 0;
    let eyeBlinkFlags = 0;
    if (this._eyeBlinkParameterIds.getSize() > MaxTargetSize) {
      CubismLogDebug(
        "too many eye blink targets : {0}",
        this._eyeBlinkParameterIds.getSize()
      );
    }
    if (this._lipSyncParameterIds.getSize() > MaxTargetSize) {
      CubismLogDebug(
        "too many lip sync targets : {0}",
        this._lipSyncParameterIds.getSize()
      );
    }
    const tmpFadeIn = this._fadeInSeconds <= 0 ? 1 : CubismMath.getEasingSine(
      (userTimeSeconds - motionQueueEntry.getFadeInStartTime()) / this._fadeInSeconds
    );
    const tmpFadeOut = this._fadeOutSeconds <= 0 || motionQueueEntry.getEndTime() < 0 ? 1 : CubismMath.getEasingSine(
      (motionQueueEntry.getEndTime() - userTimeSeconds) / this._fadeOutSeconds
    );
    let value;
    let c, parameterIndex;
    let time = timeOffsetSeconds;
    if (this._isLoop) {
      while (time > this._motionData.duration) {
        time -= this._motionData.duration;
      }
    }
    const curves = this._motionData.curves;
    for (c = 0; c < this._motionData.curveCount && curves.at(c).type == 0 /* CubismMotionCurveTarget_Model */; ++c) {
      value = evaluateCurve(this._motionData, c, time);
      if (curves.at(c).id == this._modelCurveIdEyeBlink) {
        eyeBlinkValue = value;
      } else if (curves.at(c).id == this._modelCurveIdLipSync) {
        lipSyncValue = value;
      }
    }
    let parameterMotionCurveCount = 0;
    for (; c < this._motionData.curveCount && curves.at(c).type == 1 /* CubismMotionCurveTarget_Parameter */; ++c) {
      parameterMotionCurveCount++;
      parameterIndex = model.getParameterIndex(curves.at(c).id);
      if (parameterIndex == -1) {
        continue;
      }
      const sourceValue = model.getParameterValueByIndex(parameterIndex);
      value = evaluateCurve(this._motionData, c, time);
      if (eyeBlinkValue != Number.MAX_VALUE) {
        for (let i = 0; i < this._eyeBlinkParameterIds.getSize() && i < MaxTargetSize; ++i) {
          if (this._eyeBlinkParameterIds.at(i) == curves.at(c).id) {
            value *= eyeBlinkValue;
            eyeBlinkFlags |= 1 << i;
            break;
          }
        }
      }
      if (lipSyncValue != Number.MAX_VALUE) {
        for (let i = 0; i < this._lipSyncParameterIds.getSize() && i < MaxTargetSize; ++i) {
          if (this._lipSyncParameterIds.at(i) == curves.at(c).id) {
            value += lipSyncValue;
            lipSyncFlags |= 1 << i;
            break;
          }
        }
      }
      let v;
      if (curves.at(c).fadeInTime < 0 && curves.at(c).fadeOutTime < 0) {
        v = sourceValue + (value - sourceValue) * fadeWeight;
      } else {
        let fin;
        let fout;
        if (curves.at(c).fadeInTime < 0) {
          fin = tmpFadeIn;
        } else {
          fin = curves.at(c).fadeInTime == 0 ? 1 : CubismMath.getEasingSine(
            (userTimeSeconds - motionQueueEntry.getFadeInStartTime()) / curves.at(c).fadeInTime
          );
        }
        if (curves.at(c).fadeOutTime < 0) {
          fout = tmpFadeOut;
        } else {
          fout = curves.at(c).fadeOutTime == 0 || motionQueueEntry.getEndTime() < 0 ? 1 : CubismMath.getEasingSine(
            (motionQueueEntry.getEndTime() - userTimeSeconds) / curves.at(c).fadeOutTime
          );
        }
        const paramWeight = this._weight * fin * fout;
        v = sourceValue + (value - sourceValue) * paramWeight;
      }
      model.setParameterValueByIndex(parameterIndex, v, 1);
    }
    {
      if (eyeBlinkValue != Number.MAX_VALUE) {
        for (let i = 0; i < this._eyeBlinkParameterIds.getSize() && i < MaxTargetSize; ++i) {
          const sourceValue = model.getParameterValueById(
            this._eyeBlinkParameterIds.at(i)
          );
          if (eyeBlinkFlags >> i & 1) {
            continue;
          }
          const v = sourceValue + (eyeBlinkValue - sourceValue) * fadeWeight;
          model.setParameterValueById(this._eyeBlinkParameterIds.at(i), v);
        }
      }
      if (lipSyncValue != Number.MAX_VALUE) {
        for (let i = 0; i < this._lipSyncParameterIds.getSize() && i < MaxTargetSize; ++i) {
          const sourceValue = model.getParameterValueById(
            this._lipSyncParameterIds.at(i)
          );
          if (lipSyncFlags >> i & 1) {
            continue;
          }
          const v = sourceValue + (lipSyncValue - sourceValue) * fadeWeight;
          model.setParameterValueById(this._lipSyncParameterIds.at(i), v);
        }
      }
    }
    for (; c < this._motionData.curveCount && curves.at(c).type == 2 /* CubismMotionCurveTarget_PartOpacity */; ++c) {
      parameterIndex = model.getParameterIndex(curves.at(c).id);
      if (parameterIndex == -1) {
        continue;
      }
      value = evaluateCurve(this._motionData, c, time);
      model.setParameterValueByIndex(parameterIndex, value);
    }
    if (timeOffsetSeconds >= this._motionData.duration) {
      if (this._isLoop) {
        motionQueueEntry.setStartTime(userTimeSeconds);
        if (this._isLoopFadeIn) {
          motionQueueEntry.setFadeInStartTime(userTimeSeconds);
        }
      } else {
        if (this._onFinishedMotion) {
          this._onFinishedMotion(this);
        }
        motionQueueEntry.setIsFinished(true);
      }
    }
    this._lastWeight = fadeWeight;
  }
  /**
   * ループ情報の設定
   * @param loop ループ情報
   */
  setIsLoop(loop) {
    this._isLoop = loop;
  }
  /**
   * ループ情報の取得
   * @return true ループする
   * @return false ループしない
   */
  isLoop() {
    return this._isLoop;
  }
  /**
   * ループ時のフェードイン情報の設定
   * @param loopFadeIn  ループ時のフェードイン情報
   */
  setIsLoopFadeIn(loopFadeIn) {
    this._isLoopFadeIn = loopFadeIn;
  }
  /**
   * ループ時のフェードイン情報の取得
   *
   * @return  true    する
   * @return  false   しない
   */
  isLoopFadeIn() {
    return this._isLoopFadeIn;
  }
  /**
   * モーションの長さを取得する。
   *
   * @return  モーションの長さ[秒]
   */
  getDuration() {
    return this._isLoop ? -1 : this._loopDurationSeconds;
  }
  /**
   * モーションのループ時の長さを取得する。
   *
   * @return  モーションのループ時の長さ[秒]
   */
  getLoopDuration() {
    return this._loopDurationSeconds;
  }
  /**
   * パラメータに対するフェードインの時間を設定する。
   *
   * @param parameterId     パラメータID
   * @param value           フェードインにかかる時間[秒]
   */
  setParameterFadeInTime(parameterId, value) {
    const curves = this._motionData.curves;
    for (let i = 0; i < this._motionData.curveCount; ++i) {
      if (parameterId == curves.at(i).id) {
        curves.at(i).fadeInTime = value;
        return;
      }
    }
  }
  /**
   * パラメータに対するフェードアウトの時間の設定
   * @param parameterId     パラメータID
   * @param value           フェードアウトにかかる時間[秒]
   */
  setParameterFadeOutTime(parameterId, value) {
    const curves = this._motionData.curves;
    for (let i = 0; i < this._motionData.curveCount; ++i) {
      if (parameterId == curves.at(i).id) {
        curves.at(i).fadeOutTime = value;
        return;
      }
    }
  }
  /**
   * パラメータに対するフェードインの時間の取得
   * @param    parameterId     パラメータID
   * @return   フェードインにかかる時間[秒]
   */
  getParameterFadeInTime(parameterId) {
    const curves = this._motionData.curves;
    for (let i = 0; i < this._motionData.curveCount; ++i) {
      if (parameterId == curves.at(i).id) {
        return curves.at(i).fadeInTime;
      }
    }
    return -1;
  }
  /**
   * パラメータに対するフェードアウトの時間を取得
   *
   * @param   parameterId     パラメータID
   * @return   フェードアウトにかかる時間[秒]
   */
  getParameterFadeOutTime(parameterId) {
    const curves = this._motionData.curves;
    for (let i = 0; i < this._motionData.curveCount; ++i) {
      if (parameterId == curves.at(i).id) {
        return curves.at(i).fadeOutTime;
      }
    }
    return -1;
  }
  /**
   * 自動エフェクトがかかっているパラメータIDリストの設定
   * @param eyeBlinkParameterIds    自動まばたきがかかっているパラメータIDのリスト
   * @param lipSyncParameterIds     リップシンクがかかっているパラメータIDのリスト
   */
  setEffectIds(eyeBlinkParameterIds, lipSyncParameterIds) {
    this._eyeBlinkParameterIds = eyeBlinkParameterIds;
    this._lipSyncParameterIds = lipSyncParameterIds;
  }
  /**
   * コンストラクタ
   */
  constructor() {
    super();
    this._sourceFrameRate = 30;
    this._loopDurationSeconds = -1;
    this._isLoop = false;
    this._isLoopFadeIn = true;
    this._lastWeight = 0;
    this._motionData = null;
    this._modelCurveIdEyeBlink = null;
    this._modelCurveIdLipSync = null;
    this._eyeBlinkParameterIds = null;
    this._lipSyncParameterIds = null;
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    this._motionData = void 0;
    this._motionData = null;
  }
  /**
   * motion3.jsonをパースする。
   *
   * @param motionJson  motion3.jsonが読み込まれているバッファ
   * @param size        バッファのサイズ
   */
  parse(motionJson, size) {
    this._motionData = new CubismMotionData();
    let json = new CubismMotionJson(motionJson, size);
    this._motionData.duration = json.getMotionDuration();
    this._motionData.loop = json.isMotionLoop();
    this._motionData.curveCount = json.getMotionCurveCount();
    this._motionData.fps = json.getMotionFps();
    this._motionData.eventCount = json.getEventCount();
    const areBeziersRestructed = json.getEvaluationOptionFlag(
      0 /* EvaluationOptionFlag_AreBeziersRistricted */
    );
    if (json.isExistMotionFadeInTime()) {
      this._fadeInSeconds = json.getMotionFadeInTime() < 0 ? 1 : json.getMotionFadeInTime();
    } else {
      this._fadeInSeconds = 1;
    }
    if (json.isExistMotionFadeOutTime()) {
      this._fadeOutSeconds = json.getMotionFadeOutTime() < 0 ? 1 : json.getMotionFadeOutTime();
    } else {
      this._fadeOutSeconds = 1;
    }
    this._motionData.curves.updateSize(
      this._motionData.curveCount,
      CubismMotionCurve,
      true
    );
    this._motionData.segments.updateSize(
      json.getMotionTotalSegmentCount(),
      CubismMotionSegment,
      true
    );
    this._motionData.points.updateSize(
      json.getMotionTotalPointCount(),
      CubismMotionPoint,
      true
    );
    this._motionData.events.updateSize(
      this._motionData.eventCount,
      CubismMotionEvent,
      true
    );
    let totalPointCount = 0;
    let totalSegmentCount = 0;
    for (let curveCount = 0; curveCount < this._motionData.curveCount; ++curveCount) {
      if (json.getMotionCurveTarget(curveCount) == TargetNameModel) {
        this._motionData.curves.at(curveCount).type = 0 /* CubismMotionCurveTarget_Model */;
      } else if (json.getMotionCurveTarget(curveCount) == TargetNameParameter) {
        this._motionData.curves.at(curveCount).type = 1 /* CubismMotionCurveTarget_Parameter */;
      } else if (json.getMotionCurveTarget(curveCount) == TargetNamePartOpacity) {
        this._motionData.curves.at(curveCount).type = 2 /* CubismMotionCurveTarget_PartOpacity */;
      } else {
        CubismLogWarning(
          'Warning : Unable to get segment type from Curve! The number of "CurveCount" may be incorrect!'
        );
      }
      this._motionData.curves.at(curveCount).id = json.getMotionCurveId(curveCount);
      this._motionData.curves.at(curveCount).baseSegmentIndex = totalSegmentCount;
      this._motionData.curves.at(curveCount).fadeInTime = json.isExistMotionCurveFadeInTime(curveCount) ? json.getMotionCurveFadeInTime(curveCount) : -1;
      this._motionData.curves.at(curveCount).fadeOutTime = json.isExistMotionCurveFadeOutTime(curveCount) ? json.getMotionCurveFadeOutTime(curveCount) : -1;
      for (let segmentPosition = 0; segmentPosition < json.getMotionCurveSegmentCount(curveCount); ) {
        if (segmentPosition == 0) {
          this._motionData.segments.at(totalSegmentCount).basePointIndex = totalPointCount;
          this._motionData.points.at(totalPointCount).time = json.getMotionCurveSegment(curveCount, segmentPosition);
          this._motionData.points.at(totalPointCount).value = json.getMotionCurveSegment(curveCount, segmentPosition + 1);
          totalPointCount += 1;
          segmentPosition += 2;
        } else {
          this._motionData.segments.at(totalSegmentCount).basePointIndex = totalPointCount - 1;
        }
        const segment = json.getMotionCurveSegment(
          curveCount,
          segmentPosition
        );
        switch (segment) {
          case 0 /* CubismMotionSegmentType_Linear */: {
            this._motionData.segments.at(totalSegmentCount).segmentType = 0 /* CubismMotionSegmentType_Linear */;
            this._motionData.segments.at(totalSegmentCount).evaluate = linearEvaluate;
            this._motionData.points.at(totalPointCount).time = json.getMotionCurveSegment(curveCount, segmentPosition + 1);
            this._motionData.points.at(totalPointCount).value = json.getMotionCurveSegment(curveCount, segmentPosition + 2);
            totalPointCount += 1;
            segmentPosition += 3;
            break;
          }
          case 1 /* CubismMotionSegmentType_Bezier */: {
            this._motionData.segments.at(totalSegmentCount).segmentType = 1 /* CubismMotionSegmentType_Bezier */;
            if (areBeziersRestructed || UseOldBeziersCurveMotion) {
              this._motionData.segments.at(totalSegmentCount).evaluate = bezierEvaluate;
            } else {
              this._motionData.segments.at(totalSegmentCount).evaluate = bezierEvaluateCardanoInterpretation;
            }
            this._motionData.points.at(totalPointCount).time = json.getMotionCurveSegment(curveCount, segmentPosition + 1);
            this._motionData.points.at(totalPointCount).value = json.getMotionCurveSegment(curveCount, segmentPosition + 2);
            this._motionData.points.at(totalPointCount + 1).time = json.getMotionCurveSegment(curveCount, segmentPosition + 3);
            this._motionData.points.at(totalPointCount + 1).value = json.getMotionCurveSegment(curveCount, segmentPosition + 4);
            this._motionData.points.at(totalPointCount + 2).time = json.getMotionCurveSegment(curveCount, segmentPosition + 5);
            this._motionData.points.at(totalPointCount + 2).value = json.getMotionCurveSegment(curveCount, segmentPosition + 6);
            totalPointCount += 3;
            segmentPosition += 7;
            break;
          }
          case 2 /* CubismMotionSegmentType_Stepped */: {
            this._motionData.segments.at(totalSegmentCount).segmentType = 2 /* CubismMotionSegmentType_Stepped */;
            this._motionData.segments.at(totalSegmentCount).evaluate = steppedEvaluate;
            this._motionData.points.at(totalPointCount).time = json.getMotionCurveSegment(curveCount, segmentPosition + 1);
            this._motionData.points.at(totalPointCount).value = json.getMotionCurveSegment(curveCount, segmentPosition + 2);
            totalPointCount += 1;
            segmentPosition += 3;
            break;
          }
          case 3 /* CubismMotionSegmentType_InverseStepped */: {
            this._motionData.segments.at(totalSegmentCount).segmentType = 3 /* CubismMotionSegmentType_InverseStepped */;
            this._motionData.segments.at(totalSegmentCount).evaluate = inverseSteppedEvaluate;
            this._motionData.points.at(totalPointCount).time = json.getMotionCurveSegment(curveCount, segmentPosition + 1);
            this._motionData.points.at(totalPointCount).value = json.getMotionCurveSegment(curveCount, segmentPosition + 2);
            totalPointCount += 1;
            segmentPosition += 3;
            break;
          }
          default: {
            CSM_ASSERT(0);
            break;
          }
        }
        ++this._motionData.curves.at(curveCount).segmentCount;
        ++totalSegmentCount;
      }
    }
    for (let userdatacount = 0; userdatacount < json.getEventCount(); ++userdatacount) {
      this._motionData.events.at(userdatacount).fireTime = json.getEventTime(userdatacount);
      this._motionData.events.at(userdatacount).value = json.getEventValue(userdatacount);
    }
    json.release();
    json = void 0;
    json = null;
  }
  /**
   * モデルのパラメータ更新
   *
   * イベント発火のチェック。
   * 入力する時間は呼ばれるモーションタイミングを０とした秒数で行う。
   *
   * @param beforeCheckTimeSeconds   前回のイベントチェック時間[秒]
   * @param motionTimeSeconds        今回の再生時間[秒]
   */
  getFiredEvent(beforeCheckTimeSeconds, motionTimeSeconds) {
    this._firedEventValues.updateSize(0);
    for (let u = 0; u < this._motionData.eventCount; ++u) {
      if (this._motionData.events.at(u).fireTime > beforeCheckTimeSeconds && this._motionData.events.at(u).fireTime <= motionTimeSeconds) {
        this._firedEventValues.pushBack(
          new csmString(this._motionData.events.at(u).value.s)
        );
      }
    }
    return this._firedEventValues;
  }
  // モデルが持つリップシンク用パラメータIDのハンドル。  モデルとモーションを対応付ける。
};
var Live2DCubismFramework25;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismMotion = CubismMotion;
})(Live2DCubismFramework25 || (Live2DCubismFramework25 = {}));

// miniprogram/pages/src1/motion/cubismmotionqueueentry.ts
var CubismMotionQueueEntry = class {
  /**
   * コンストラクタ
   */
  constructor() {
    this._autoDelete = false;
    this._motion = null;
    this._available = true;
    this._finished = false;
    this._started = false;
    this._startTimeSeconds = -1;
    this._fadeInStartTimeSeconds = 0;
    this._endTimeSeconds = -1;
    this._stateTimeSeconds = 0;
    this._stateWeight = 0;
    this._lastEventCheckSeconds = 0;
    this._motionQueueEntryHandle = this;
    this._fadeOutSeconds = 0;
    this._isTriggeredFadeOut = false;
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    if (this._autoDelete && this._motion) {
      ACubismMotion.delete(this._motion);
    }
  }
  /**
   * フェードアウト時間と開始判定の設定
   * @param fadeOutSeconds フェードアウトにかかる時間[秒]
   */
  setFadeOut(fadeOutSeconds) {
    this._fadeOutSeconds = fadeOutSeconds;
    this._isTriggeredFadeOut = true;
  }
  /**
   * フェードアウトの開始
   * @param fadeOutSeconds フェードアウトにかかる時間[秒]
   * @param userTimeSeconds デルタ時間の積算値[秒]
   */
  startFadeOut(fadeOutSeconds, userTimeSeconds) {
    const newEndTimeSeconds = userTimeSeconds + fadeOutSeconds;
    this._isTriggeredFadeOut = true;
    if (this._endTimeSeconds < 0 || newEndTimeSeconds < this._endTimeSeconds) {
      this._endTimeSeconds = newEndTimeSeconds;
    }
  }
  /**
   * モーションの終了の確認
   *
   * @return true モーションが終了した
   * @return false 終了していない
   */
  isFinished() {
    return this._finished;
  }
  /**
   * モーションの開始の確認
   * @return true モーションが開始した
   * @return false 開始していない
   */
  isStarted() {
    return this._started;
  }
  /**
   * モーションの開始時刻の取得
   * @return モーションの開始時刻[秒]
   */
  getStartTime() {
    return this._startTimeSeconds;
  }
  /**
   * フェードインの開始時刻の取得
   * @return フェードインの開始時刻[秒]
   */
  getFadeInStartTime() {
    return this._fadeInStartTimeSeconds;
  }
  /**
   * フェードインの終了時刻の取得
   * @return フェードインの終了時刻の取得
   */
  getEndTime() {
    return this._endTimeSeconds;
  }
  /**
   * モーションの開始時刻の設定
   * @param startTime モーションの開始時刻
   */
  setStartTime(startTime) {
    this._startTimeSeconds = startTime;
  }
  /**
   * フェードインの開始時刻の設定
   * @param startTime フェードインの開始時刻[秒]
   */
  setFadeInStartTime(startTime) {
    this._fadeInStartTimeSeconds = startTime;
  }
  /**
   * フェードインの終了時刻の設定
   * @param endTime フェードインの終了時刻[秒]
   */
  setEndTime(endTime) {
    this._endTimeSeconds = endTime;
  }
  /**
   * モーションの終了の設定
   * @param f trueならモーションの終了
   */
  setIsFinished(f) {
    this._finished = f;
  }
  /**
   * モーション開始の設定
   * @param f trueならモーションの開始
   */
  setIsStarted(f) {
    this._started = f;
  }
  /**
   * モーションの有効性の確認
   * @return true モーションは有効
   * @return false モーションは無効
   */
  isAvailable() {
    return this._available;
  }
  /**
   * モーションの有効性の設定
   * @param v trueならモーションは有効
   */
  setIsAvailable(v) {
    this._available = v;
  }
  /**
   * モーションの状態の設定
   * @param timeSeconds 現在時刻[秒]
   * @param weight モーション尾重み
   */
  setState(timeSeconds, weight) {
    this._stateTimeSeconds = timeSeconds;
    this._stateWeight = weight;
  }
  /**
   * モーションの現在時刻の取得
   * @return モーションの現在時刻[秒]
   */
  getStateTime() {
    return this._stateTimeSeconds;
  }
  /**
   * モーションの重みの取得
   * @return モーションの重み
   */
  getStateWeight() {
    return this._stateWeight;
  }
  /**
   * 最後にイベントの発火をチェックした時間を取得
   *
   * @return 最後にイベントの発火をチェックした時間[秒]
   */
  getLastCheckEventSeconds() {
    return this._lastEventCheckSeconds;
  }
  /**
   * 最後にイベントをチェックした時間を設定
   * @param checkSeconds 最後にイベントをチェックした時間[秒]
   */
  setLastCheckEventSeconds(checkSeconds) {
    this._lastEventCheckSeconds = checkSeconds;
  }
  /**
   * フェードアウト開始判定の取得
   * @return フェードアウト開始するかどうか
   */
  isTriggeredFadeOut() {
    return this._isTriggeredFadeOut;
  }
  /**
   * フェードアウト時間の取得
   * @return フェードアウト時間[秒]
   */
  getFadeOutSeconds() {
    return this._fadeOutSeconds;
  }
  // インスタンスごとに一意の値を持つ識別番号
};
var Live2DCubismFramework26;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismMotionQueueEntry = CubismMotionQueueEntry;
})(Live2DCubismFramework26 || (Live2DCubismFramework26 = {}));

// miniprogram/pages/src1/motion/cubismmotionqueuemanager.ts
var CubismMotionQueueManager = class {
  /**
   * コンストラクタ
   */
  constructor() {
    this._userTimeSeconds = 0;
    this._eventCallBack = null;
    this._eventCustomData = null;
    this._motions = new csmVector();
  }
  /**
   * デストラクタ
   */
  release() {
    for (let i = 0; i < this._motions.getSize(); ++i) {
      if (this._motions.at(i)) {
        this._motions.at(i).release();
        this._motions.set(i, null);
      }
    }
    this._motions = null;
  }
  /**
   * 指定したモーションの開始
   *
   * 指定したモーションを開始する。同じタイプのモーションが既にある場合は、既存のモーションに終了フラグを立て、フェードアウトを開始させる。
   *
   * @param   motion          開始するモーション
   * @param   autoDelete      再生が終了したモーションのインスタンスを削除するなら true
   * @param   userTimeSeconds デルタ時間の積算値[秒]
   * @return                      開始したモーションの識別番号を返す。個別のモーションが終了したか否かを判定するIsFinished()の引数で使用する。開始できない時は「-1」
   */
  startMotion(motion, autoDelete, userTimeSeconds) {
    if (motion == null) {
      return InvalidMotionQueueEntryHandleValue;
    }
    let motionQueueEntry = null;
    for (let i = 0; i < this._motions.getSize(); ++i) {
      motionQueueEntry = this._motions.at(i);
      if (motionQueueEntry == null) {
        continue;
      }
      motionQueueEntry.setFadeOut(motionQueueEntry._motion.getFadeOutTime());
    }
    motionQueueEntry = new CubismMotionQueueEntry();
    motionQueueEntry._autoDelete = autoDelete;
    motionQueueEntry._motion = motion;
    this._motions.pushBack(motionQueueEntry);
    return motionQueueEntry._motionQueueEntryHandle;
  }
  /**
   * 全てのモーションの終了の確認
   * @return true 全て終了している
   * @return false 終了していない
   */
  isFinished() {
    for (let ite = this._motions.begin(); ite.notEqual(this._motions.end()); ) {
      let motionQueueEntry = ite.ptr();
      if (motionQueueEntry == null) {
        ite = this._motions.erase(ite);
        continue;
      }
      const motion = motionQueueEntry._motion;
      if (motion == null) {
        motionQueueEntry.release();
        motionQueueEntry = null;
        ite = this._motions.erase(ite);
        continue;
      }
      if (!motionQueueEntry.isFinished()) {
        return false;
      } else {
        ite.preIncrement();
      }
    }
    return true;
  }
  /**
   * 指定したモーションの終了の確認
   * @param motionQueueEntryNumber モーションの識別番号
   * @return true 全て終了している
   * @return false 終了していない
   */
  isFinishedByHandle(motionQueueEntryNumber) {
    for (let ite = this._motions.begin(); ite.notEqual(this._motions.end()); ite.increment()) {
      const motionQueueEntry = ite.ptr();
      if (motionQueueEntry == null) {
        continue;
      }
      if (motionQueueEntry._motionQueueEntryHandle == motionQueueEntryNumber && !motionQueueEntry.isFinished()) {
        return false;
      }
    }
    return true;
  }
  /**
   * 全てのモーションを停止する
   */
  stopAllMotions() {
    for (let ite = this._motions.begin(); ite.notEqual(this._motions.end()); ) {
      let motionQueueEntry = ite.ptr();
      if (motionQueueEntry == null) {
        ite = this._motions.erase(ite);
        continue;
      }
      motionQueueEntry.release();
      motionQueueEntry = null;
      ite = this._motions.erase(ite);
    }
  }
  /**
         * 指定したCubismMotionQueueEntryの取得
  
          * @param   motionQueueEntryNumber  モーションの識別番号
          * @return  指定したCubismMotionQueueEntry
          * @return  null   見つからなかった
          */
  getCubismMotionQueueEntry(motionQueueEntryNumber) {
    for (let ite = this._motions.begin(); ite.notEqual(this._motions.end()); ite.preIncrement()) {
      const motionQueueEntry = ite.ptr();
      if (motionQueueEntry == null) {
        continue;
      }
      if (motionQueueEntry._motionQueueEntryHandle == motionQueueEntryNumber) {
        return motionQueueEntry;
      }
    }
    return null;
  }
  /**
   * イベントを受け取るCallbackの登録
   *
   * @param callback コールバック関数
   * @param customData コールバックに返されるデータ
   */
  setEventCallback(callback, customData = null) {
    this._eventCallBack = callback;
    this._eventCustomData = customData;
  }
  /**
   * モーションを更新して、モデルにパラメータ値を反映する。
   *
   * @param   model   対象のモデル
   * @param   userTimeSeconds   デルタ時間の積算値[秒]
   * @return  true    モデルへパラメータ値の反映あり
   * @return  false   モデルへパラメータ値の反映なし(モーションの変化なし)
   */
  doUpdateMotion(model, userTimeSeconds) {
    let updated = false;
    for (let ite = this._motions.begin(); ite.notEqual(this._motions.end()); ) {
      let motionQueueEntry = ite.ptr();
      if (motionQueueEntry == null) {
        ite = this._motions.erase(ite);
        continue;
      }
      const motion = motionQueueEntry._motion;
      if (motion == null) {
        motionQueueEntry.release();
        motionQueueEntry = null;
        ite = this._motions.erase(ite);
        continue;
      }
      motion.updateParameters(model, motionQueueEntry, userTimeSeconds);
      updated = true;
      const firedList = motion.getFiredEvent(
        motionQueueEntry.getLastCheckEventSeconds() - motionQueueEntry.getStartTime(),
        userTimeSeconds - motionQueueEntry.getStartTime()
      );
      for (let i = 0; i < firedList.getSize(); ++i) {
        this._eventCallBack(this, firedList.at(i), this._eventCustomData);
      }
      motionQueueEntry.setLastCheckEventSeconds(userTimeSeconds);
      if (motionQueueEntry.isFinished()) {
        motionQueueEntry.release();
        motionQueueEntry = null;
        ite = this._motions.erase(ite);
      } else {
        if (motionQueueEntry.isTriggeredFadeOut()) {
          motionQueueEntry.startFadeOut(
            motionQueueEntry.getFadeOutSeconds(),
            userTimeSeconds
          );
        }
        ite.preIncrement();
      }
    }
    return updated;
  }
  // コールバックに戻されるデータ
};
var InvalidMotionQueueEntryHandleValue = -1;
var Live2DCubismFramework27;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismMotionQueueManager = CubismMotionQueueManager;
  Live2DCubismFramework40.InvalidMotionQueueEntryHandleValue = InvalidMotionQueueEntryHandleValue;
})(Live2DCubismFramework27 || (Live2DCubismFramework27 = {}));

// miniprogram/pages/src1/motion/cubismmotionmanager.ts
var CubismMotionManager = class extends CubismMotionQueueManager {
  /**
   * コンストラクタ
   */
  constructor() {
    super();
    this._currentPriority = 0;
    this._reservePriority = 0;
  }
  /**
   * 再生中のモーションの優先度の取得
   * @return  モーションの優先度
   */
  getCurrentPriority() {
    return this._currentPriority;
  }
  /**
   * 予約中のモーションの優先度を取得する。
   * @return  モーションの優先度
   */
  getReservePriority() {
    return this._reservePriority;
  }
  /**
   * 予約中のモーションの優先度を設定する。
   * @param   val     優先度
   */
  setReservePriority(val) {
    this._reservePriority = val;
  }
  /**
   * 優先度を設定してモーションを開始する。
   *
   * @param motion          モーション
   * @param autoDelete      再生が狩猟したモーションのインスタンスを削除するならtrue
   * @param priority        優先度
   * @return                開始したモーションの識別番号を返す。個別のモーションが終了したか否かを判定するIsFinished()の引数で使用する。開始できない時は「-1」
   */
  startMotionPriority(motion, autoDelete, priority) {
    if (priority == this._reservePriority) {
      this._reservePriority = 0;
    }
    this._currentPriority = priority;
    return super.startMotion(motion, autoDelete, this._userTimeSeconds);
  }
  /**
   * モーションを更新して、モデルにパラメータ値を反映する。
   *
   * @param model   対象のモデル
   * @param deltaTimeSeconds    デルタ時間[秒]
   * @return  true    更新されている
   * @return  false   更新されていない
   */
  updateMotion(model, deltaTimeSeconds) {
    this._userTimeSeconds += deltaTimeSeconds;
    const updated = super.doUpdateMotion(model, this._userTimeSeconds);
    if (this.isFinished()) {
      this._currentPriority = 0;
    }
    return updated;
  }
  /**
   * モーションを予約する。
   *
   * @param   priority    優先度
   * @return  true    予約できた
   * @return  false   予約できなかった
   */
  reserveMotion(priority) {
    if (priority <= this._reservePriority || priority <= this._currentPriority) {
      return false;
    }
    this._reservePriority = priority;
    return true;
  }
  // 再生予定のモーションの優先度。再生中は0になる。モーションファイルを別スレッドで読み込むときの機能。
};
var Live2DCubismFramework28;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismMotionManager = CubismMotionManager;
})(Live2DCubismFramework28 || (Live2DCubismFramework28 = {}));

// miniprogram/pages/src1/physics/cubismphysicsinternal.ts
var CubismPhysicsTargetType = /* @__PURE__ */ ((CubismPhysicsTargetType2) => {
  CubismPhysicsTargetType2[CubismPhysicsTargetType2["CubismPhysicsTargetType_Parameter"] = 0] = "CubismPhysicsTargetType_Parameter";
  return CubismPhysicsTargetType2;
})(CubismPhysicsTargetType || {});
var CubismPhysicsSource = /* @__PURE__ */ ((CubismPhysicsSource2) => {
  CubismPhysicsSource2[CubismPhysicsSource2["CubismPhysicsSource_X"] = 0] = "CubismPhysicsSource_X";
  CubismPhysicsSource2[CubismPhysicsSource2["CubismPhysicsSource_Y"] = 1] = "CubismPhysicsSource_Y";
  CubismPhysicsSource2[CubismPhysicsSource2["CubismPhysicsSource_Angle"] = 2] = "CubismPhysicsSource_Angle";
  return CubismPhysicsSource2;
})(CubismPhysicsSource || {});
var PhysicsJsonEffectiveForces = class {
  constructor() {
    this.gravity = new CubismVector2(0, 0);
    this.wind = new CubismVector2(0, 0);
  }
  // 風
};
var CubismPhysicsParameter = class {
  // 適用先の種類
};
var CubismPhysicsNormalization = class {
  // デフォルト値
};
var CubismPhysicsParticle = class {
  constructor() {
    this.initialPosition = new CubismVector2(0, 0);
    this.position = new CubismVector2(0, 0);
    this.lastPosition = new CubismVector2(0, 0);
    this.lastGravity = new CubismVector2(0, 0);
    this.force = new CubismVector2(0, 0);
    this.velocity = new CubismVector2(0, 0);
  }
  // 現在の速度
};
var CubismPhysicsSubRig = class {
  constructor() {
    this.normalizationPosition = new CubismPhysicsNormalization();
    this.normalizationAngle = new CubismPhysicsNormalization();
  }
  // 正規化された角度
};
var CubismPhysicsInput = class {
  constructor() {
    this.source = new CubismPhysicsParameter();
  }
  // 正規化されたパラメータ値の取得関数
};
var CubismPhysicsOutput = class {
  constructor() {
    this.destination = new CubismPhysicsParameter();
    this.translationScale = new CubismVector2(0, 0);
  }
  // 物理演算のスケール値の取得関数
};
var CubismPhysicsRig = class {
  constructor() {
    this.settings = new csmVector();
    this.inputs = new csmVector();
    this.outputs = new csmVector();
    this.particles = new csmVector();
    this.gravity = new CubismVector2(0, 0);
    this.wind = new CubismVector2(0, 0);
    this.fps = 0;
  }
  //物理演算動作FPS
};
var Live2DCubismFramework29;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismPhysicsInput = CubismPhysicsInput;
  Live2DCubismFramework40.CubismPhysicsNormalization = CubismPhysicsNormalization;
  Live2DCubismFramework40.CubismPhysicsOutput = CubismPhysicsOutput;
  Live2DCubismFramework40.CubismPhysicsParameter = CubismPhysicsParameter;
  Live2DCubismFramework40.CubismPhysicsParticle = CubismPhysicsParticle;
  Live2DCubismFramework40.CubismPhysicsRig = CubismPhysicsRig;
  Live2DCubismFramework40.CubismPhysicsSource = CubismPhysicsSource;
  Live2DCubismFramework40.CubismPhysicsSubRig = CubismPhysicsSubRig;
  Live2DCubismFramework40.CubismPhysicsTargetType = CubismPhysicsTargetType;
  Live2DCubismFramework40.PhysicsJsonEffectiveForces = PhysicsJsonEffectiveForces;
})(Live2DCubismFramework29 || (Live2DCubismFramework29 = {}));

// miniprogram/pages/src1/physics/cubismphysicsjson.ts
var Position = "Position";
var X = "X";
var Y = "Y";
var Angle = "Angle";
var Type = "Type";
var Id4 = "Id";
var Meta2 = "Meta";
var EffectiveForces = "EffectiveForces";
var TotalInputCount = "TotalInputCount";
var TotalOutputCount = "TotalOutputCount";
var PhysicsSettingCount = "PhysicsSettingCount";
var Gravity = "Gravity";
var Wind = "Wind";
var VertexCount = "VertexCount";
var Fps2 = "Fps";
var PhysicsSettings = "PhysicsSettings";
var Normalization = "Normalization";
var Minimum = "Minimum";
var Maximum = "Maximum";
var Default = "Default";
var Reflect2 = "Reflect";
var Weight = "Weight";
var Input = "Input";
var Source = "Source";
var Output = "Output";
var Scale = "Scale";
var VertexIndex = "VertexIndex";
var Destination = "Destination";
var Vertices = "Vertices";
var Mobility = "Mobility";
var Delay = "Delay";
var Radius = "Radius";
var Acceleration = "Acceleration";
var CubismPhysicsJson = class {
  /**
   * コンストラクタ
   * @param buffer physics3.jsonが読み込まれているバッファ
   * @param size バッファのサイズ
   */
  constructor(buffer, size) {
    this._json = CubismJson.create(buffer, size);
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    CubismJson.delete(this._json);
  }
  /**
   * 重力の取得
   * @return 重力
   */
  getGravity() {
    const ret = new CubismVector2(0, 0);
    ret.x = this._json.getRoot().getValueByString(Meta2).getValueByString(EffectiveForces).getValueByString(Gravity).getValueByString(X).toFloat();
    ret.y = this._json.getRoot().getValueByString(Meta2).getValueByString(EffectiveForces).getValueByString(Gravity).getValueByString(Y).toFloat();
    return ret;
  }
  /**
   * 風の取得
   * @return 風
   */
  getWind() {
    const ret = new CubismVector2(0, 0);
    ret.x = this._json.getRoot().getValueByString(Meta2).getValueByString(EffectiveForces).getValueByString(Wind).getValueByString(X).toFloat();
    ret.y = this._json.getRoot().getValueByString(Meta2).getValueByString(EffectiveForces).getValueByString(Wind).getValueByString(Y).toFloat();
    return ret;
  }
  /**
   * 物理演算設定FPSの取得
   * @return 物理演算設定FPS
   */
  getFps() {
    return this._json.getRoot().getValueByString(Meta2).getValueByString(Fps2).toFloat(0);
  }
  /**
   * 物理店の管理の個数の取得
   * @return 物理店の管理の個数
   */
  getSubRigCount() {
    return this._json.getRoot().getValueByString(Meta2).getValueByString(PhysicsSettingCount).toInt();
  }
  /**
   * 入力の総合計の取得
   * @return 入力の総合計
   */
  getTotalInputCount() {
    return this._json.getRoot().getValueByString(Meta2).getValueByString(TotalInputCount).toInt();
  }
  /**
   * 出力の総合計の取得
   * @return 出力の総合計
   */
  getTotalOutputCount() {
    return this._json.getRoot().getValueByString(Meta2).getValueByString(TotalOutputCount).toInt();
  }
  /**
   * 物理点の個数の取得
   * @return 物理点の個数
   */
  getVertexCount() {
    return this._json.getRoot().getValueByString(Meta2).getValueByString(VertexCount).toInt();
  }
  /**
   * 正規化された位置の最小値の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @return 正規化された位置の最小値
   */
  getNormalizationPositionMinimumValue(physicsSettingIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Normalization).getValueByString(Position).getValueByString(Minimum).toFloat();
  }
  /**
   * 正規化された位置の最大値の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @return 正規化された位置の最大値
   */
  getNormalizationPositionMaximumValue(physicsSettingIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Normalization).getValueByString(Position).getValueByString(Maximum).toFloat();
  }
  /**
   * 正規化された位置のデフォルト値の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @return 正規化された位置のデフォルト値
   */
  getNormalizationPositionDefaultValue(physicsSettingIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Normalization).getValueByString(Position).getValueByString(Default).toFloat();
  }
  /**
   * 正規化された角度の最小値の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @return 正規化された角度の最小値
   */
  getNormalizationAngleMinimumValue(physicsSettingIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Normalization).getValueByString(Angle).getValueByString(Minimum).toFloat();
  }
  /**
   * 正規化された角度の最大値の取得
   * @param physicsSettingIndex
   * @return 正規化された角度の最大値
   */
  getNormalizationAngleMaximumValue(physicsSettingIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Normalization).getValueByString(Angle).getValueByString(Maximum).toFloat();
  }
  /**
   * 正規化された角度のデフォルト値の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @return 正規化された角度のデフォルト値
   */
  getNormalizationAngleDefaultValue(physicsSettingIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Normalization).getValueByString(Angle).getValueByString(Default).toFloat();
  }
  /**
   * 入力の個数の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @return 入力の個数
   */
  getInputCount(physicsSettingIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Input).getVector().getSize();
  }
  /**
   * 入力の重みの取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param inputIndex 入力のインデックス
   * @return 入力の重み
   */
  getInputWeight(physicsSettingIndex, inputIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Input).getValueByIndex(inputIndex).getValueByString(Weight).toFloat();
  }
  /**
   * 入力の反転の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param inputIndex 入力のインデックス
   * @return 入力の反転
   */
  getInputReflect(physicsSettingIndex, inputIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Input).getValueByIndex(inputIndex).getValueByString(Reflect2).toBoolean();
  }
  /**
   * 入力の種類の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param inputIndex 入力のインデックス
   * @return 入力の種類
   */
  getInputType(physicsSettingIndex, inputIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Input).getValueByIndex(inputIndex).getValueByString(Type).getRawString();
  }
  /**
   * 入力元のIDの取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param inputIndex 入力のインデックス
   * @return 入力元のID
   */
  getInputSourceId(physicsSettingIndex, inputIndex) {
    return CubismFramework.getIdManager().getId(
      this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Input).getValueByIndex(inputIndex).getValueByString(Source).getValueByString(Id4).getRawString()
    );
  }
  /**
   * 出力の個数の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @return 出力の個数
   */
  getOutputCount(physicsSettingIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Output).getVector().getSize();
  }
  /**
   * 出力の物理点のインデックスの取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param outputIndex 出力のインデックス
   * @return 出力の物理点のインデックス
   */
  getOutputVertexIndex(physicsSettingIndex, outputIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Output).getValueByIndex(outputIndex).getValueByString(VertexIndex).toInt();
  }
  /**
   * 出力の角度のスケールを取得する
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param outputIndex 出力のインデックス
   * @return 出力の角度のスケール
   */
  getOutputAngleScale(physicsSettingIndex, outputIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Output).getValueByIndex(outputIndex).getValueByString(Scale).toFloat();
  }
  /**
   * 出力の重みの取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param outputIndex 出力のインデックス
   * @return 出力の重み
   */
  getOutputWeight(physicsSettingIndex, outputIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Output).getValueByIndex(outputIndex).getValueByString(Weight).toFloat();
  }
  /**
   * 出力先のIDの取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param outputIndex 出力のインデックス
   * @return 出力先のID
   */
  getOutputDestinationId(physicsSettingIndex, outputIndex) {
    return CubismFramework.getIdManager().getId(
      this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Output).getValueByIndex(outputIndex).getValueByString(Destination).getValueByString(Id4).getRawString()
    );
  }
  /**
   * 出力の種類の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param outputIndex 出力のインデックス
   * @return 出力の種類
   */
  getOutputType(physicsSettingIndex, outputIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Output).getValueByIndex(outputIndex).getValueByString(Type).getRawString();
  }
  /**
   * 出力の反転の取得
   * @param physicsSettingIndex 物理演算のインデックス
   * @param outputIndex 出力のインデックス
   * @return 出力の反転
   */
  getOutputReflect(physicsSettingIndex, outputIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Output).getValueByIndex(outputIndex).getValueByString(Reflect2).toBoolean();
  }
  /**
   * 物理点の個数の取得
   * @param physicsSettingIndex 物理演算男設定のインデックス
   * @return 物理点の個数
   */
  getParticleCount(physicsSettingIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Vertices).getVector().getSize();
  }
  /**
   * 物理点の動きやすさの取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param vertexIndex 物理点のインデックス
   * @return 物理点の動きやすさ
   */
  getParticleMobility(physicsSettingIndex, vertexIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Vertices).getValueByIndex(vertexIndex).getValueByString(Mobility).toFloat();
  }
  /**
   * 物理点の遅れの取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param vertexIndex 物理点のインデックス
   * @return 物理点の遅れ
   */
  getParticleDelay(physicsSettingIndex, vertexIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Vertices).getValueByIndex(vertexIndex).getValueByString(Delay).toFloat();
  }
  /**
   * 物理点の加速度の取得
   * @param physicsSettingIndex 物理演算の設定
   * @param vertexIndex 物理点のインデックス
   * @return 物理点の加速度
   */
  getParticleAcceleration(physicsSettingIndex, vertexIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Vertices).getValueByIndex(vertexIndex).getValueByString(Acceleration).toFloat();
  }
  /**
   * 物理点の距離の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param vertexIndex 物理点のインデックス
   * @return 物理点の距離
   */
  getParticleRadius(physicsSettingIndex, vertexIndex) {
    return this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Vertices).getValueByIndex(vertexIndex).getValueByString(Radius).toFloat();
  }
  /**
   * 物理点の位置の取得
   * @param physicsSettingIndex 物理演算の設定のインデックス
   * @param vertexInde 物理点のインデックス
   * @return 物理点の位置
   */
  getParticlePosition(physicsSettingIndex, vertexIndex) {
    const ret = new CubismVector2(0, 0);
    ret.x = this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Vertices).getValueByIndex(vertexIndex).getValueByString(Position).getValueByString(X).toFloat();
    ret.y = this._json.getRoot().getValueByString(PhysicsSettings).getValueByIndex(physicsSettingIndex).getValueByString(Vertices).getValueByIndex(vertexIndex).getValueByString(Position).getValueByString(Y).toFloat();
    return ret;
  }
  // physics3.jsonデータ
};
var Live2DCubismFramework30;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismPhysicsJson = CubismPhysicsJson;
})(Live2DCubismFramework30 || (Live2DCubismFramework30 = {}));

// miniprogram/pages/src1/physics/cubismphysics.ts
var PhysicsTypeTagX = "X";
var PhysicsTypeTagY = "Y";
var PhysicsTypeTagAngle = "Angle";
var AirResistance = 5;
var MaximumWeight = 100;
var MovementThreshold = 1e-3;
var MaxDeltaTime = 5;
var CubismPhysics = class _CubismPhysics {
  /**
   * インスタンスの作成
   * @param buffer    physics3.jsonが読み込まれているバッファ
   * @param size      バッファのサイズ
   * @return 作成されたインスタンス
   */
  static create(buffer, size) {
    const ret = new _CubismPhysics();
    ret.parse(buffer, size);
    ret._physicsRig.gravity.y = 0;
    return ret;
  }
  /**
   * インスタンスを破棄する
   * @param physics 破棄するインスタンス
   */
  static delete(physics) {
    if (physics != null) {
      physics.release();
      physics = null;
    }
  }
  /**
   * physics3.jsonをパースする。
   * @param physicsJson physics3.jsonが読み込まれているバッファ
   * @param size バッファのサイズ
   */
  parse(physicsJson, size) {
    this._physicsRig = new CubismPhysicsRig();
    let json = new CubismPhysicsJson(physicsJson, size);
    this._physicsRig.gravity = json.getGravity();
    this._physicsRig.wind = json.getWind();
    this._physicsRig.subRigCount = json.getSubRigCount();
    this._physicsRig.fps = json.getFps();
    this._physicsRig.settings.updateSize(
      this._physicsRig.subRigCount,
      CubismPhysicsSubRig,
      true
    );
    this._physicsRig.inputs.updateSize(
      json.getTotalInputCount(),
      CubismPhysicsInput,
      true
    );
    this._physicsRig.outputs.updateSize(
      json.getTotalOutputCount(),
      CubismPhysicsOutput,
      true
    );
    this._physicsRig.particles.updateSize(
      json.getVertexCount(),
      CubismPhysicsParticle,
      true
    );
    this._currentRigOutputs.clear();
    this._previousRigOutputs.clear();
    let inputIndex = 0, outputIndex = 0, particleIndex = 0;
    for (let i = 0; i < this._physicsRig.settings.getSize(); ++i) {
      this._physicsRig.settings.at(i).normalizationPosition.minimum = json.getNormalizationPositionMinimumValue(i);
      this._physicsRig.settings.at(i).normalizationPosition.maximum = json.getNormalizationPositionMaximumValue(i);
      this._physicsRig.settings.at(i).normalizationPosition.defalut = json.getNormalizationPositionDefaultValue(i);
      this._physicsRig.settings.at(i).normalizationAngle.minimum = json.getNormalizationAngleMinimumValue(i);
      this._physicsRig.settings.at(i).normalizationAngle.maximum = json.getNormalizationAngleMaximumValue(i);
      this._physicsRig.settings.at(i).normalizationAngle.defalut = json.getNormalizationAngleDefaultValue(i);
      this._physicsRig.settings.at(i).inputCount = json.getInputCount(i);
      this._physicsRig.settings.at(i).baseInputIndex = inputIndex;
      for (let j = 0; j < this._physicsRig.settings.at(i).inputCount; ++j) {
        this._physicsRig.inputs.at(inputIndex + j).sourceParameterIndex = -1;
        this._physicsRig.inputs.at(inputIndex + j).weight = json.getInputWeight(
          i,
          j
        );
        this._physicsRig.inputs.at(inputIndex + j).reflect = json.getInputReflect(i, j);
        if (json.getInputType(i, j) == PhysicsTypeTagX) {
          this._physicsRig.inputs.at(inputIndex + j).type = 0 /* CubismPhysicsSource_X */;
          this._physicsRig.inputs.at(
            inputIndex + j
          ).getNormalizedParameterValue = getInputTranslationXFromNormalizedParameterValue;
        } else if (json.getInputType(i, j) == PhysicsTypeTagY) {
          this._physicsRig.inputs.at(inputIndex + j).type = 1 /* CubismPhysicsSource_Y */;
          this._physicsRig.inputs.at(
            inputIndex + j
          ).getNormalizedParameterValue = getInputTranslationYFromNormalizedParamterValue;
        } else if (json.getInputType(i, j) == PhysicsTypeTagAngle) {
          this._physicsRig.inputs.at(inputIndex + j).type = 2 /* CubismPhysicsSource_Angle */;
          this._physicsRig.inputs.at(
            inputIndex + j
          ).getNormalizedParameterValue = getInputAngleFromNormalizedParameterValue;
        }
        this._physicsRig.inputs.at(inputIndex + j).source.targetType = 0 /* CubismPhysicsTargetType_Parameter */;
        this._physicsRig.inputs.at(inputIndex + j).source.id = json.getInputSourceId(i, j);
      }
      inputIndex += this._physicsRig.settings.at(i).inputCount;
      this._physicsRig.settings.at(i).outputCount = json.getOutputCount(i);
      this._physicsRig.settings.at(i).baseOutputIndex = outputIndex;
      let currentRigOutput = new PhysicsOutput();
      currentRigOutput.output.resize(
        this._physicsRig.settings.at(i).outputCount
      );
      let previousRigOutput = new PhysicsOutput();
      previousRigOutput.output.resize(
        this._physicsRig.settings.at(i).outputCount
      );
      for (let j = 0; j < this._physicsRig.settings.at(i).outputCount; ++j) {
        currentRigOutput.output[j] = 0;
        previousRigOutput.output[j] = 0;
        this._physicsRig.outputs.at(outputIndex + j).destinationParameterIndex = -1;
        this._physicsRig.outputs.at(outputIndex + j).vertexIndex = json.getOutputVertexIndex(i, j);
        this._physicsRig.outputs.at(outputIndex + j).angleScale = json.getOutputAngleScale(i, j);
        this._physicsRig.outputs.at(outputIndex + j).weight = json.getOutputWeight(i, j);
        this._physicsRig.outputs.at(outputIndex + j).destination.targetType = 0 /* CubismPhysicsTargetType_Parameter */;
        this._physicsRig.outputs.at(outputIndex + j).destination.id = json.getOutputDestinationId(i, j);
        if (json.getOutputType(i, j) == PhysicsTypeTagX) {
          this._physicsRig.outputs.at(outputIndex + j).type = 0 /* CubismPhysicsSource_X */;
          this._physicsRig.outputs.at(outputIndex + j).getValue = getOutputTranslationX;
          this._physicsRig.outputs.at(outputIndex + j).getScale = getOutputScaleTranslationX;
        } else if (json.getOutputType(i, j) == PhysicsTypeTagY) {
          this._physicsRig.outputs.at(outputIndex + j).type = 1 /* CubismPhysicsSource_Y */;
          this._physicsRig.outputs.at(outputIndex + j).getValue = getOutputTranslationY;
          this._physicsRig.outputs.at(outputIndex + j).getScale = getOutputScaleTranslationY;
        } else if (json.getOutputType(i, j) == PhysicsTypeTagAngle) {
          this._physicsRig.outputs.at(outputIndex + j).type = 2 /* CubismPhysicsSource_Angle */;
          this._physicsRig.outputs.at(outputIndex + j).getValue = getOutputAngle;
          this._physicsRig.outputs.at(outputIndex + j).getScale = getOutputScaleAngle;
        }
        this._physicsRig.outputs.at(outputIndex + j).reflect = json.getOutputReflect(i, j);
      }
      this._currentRigOutputs.pushBack(currentRigOutput);
      this._previousRigOutputs.pushBack(previousRigOutput);
      outputIndex += this._physicsRig.settings.at(i).outputCount;
      this._physicsRig.settings.at(i).particleCount = json.getParticleCount(i);
      this._physicsRig.settings.at(i).baseParticleIndex = particleIndex;
      for (let j = 0; j < this._physicsRig.settings.at(i).particleCount; ++j) {
        this._physicsRig.particles.at(particleIndex + j).mobility = json.getParticleMobility(i, j);
        this._physicsRig.particles.at(particleIndex + j).delay = json.getParticleDelay(i, j);
        this._physicsRig.particles.at(particleIndex + j).acceleration = json.getParticleAcceleration(i, j);
        this._physicsRig.particles.at(particleIndex + j).radius = json.getParticleRadius(i, j);
        this._physicsRig.particles.at(particleIndex + j).position = json.getParticlePosition(i, j);
      }
      particleIndex += this._physicsRig.settings.at(i).particleCount;
    }
    this.initialize();
    json.release();
    json = void 0;
    json = null;
  }
  /**
   * 物理演算の評価
   *
   * Pendulum interpolation weights
   *
   * 振り子の計算結果は保存され、パラメータへの出力は保存された前回の結果で補間されます。
   * The result of the pendulum calculation is saved and
   * the output to the parameters is interpolated with the saved previous result of the pendulum calculation.
   *
   * 図で示すと[1]と[2]で補間されます。
   * The figure shows the interpolation between [1] and [2].
   *
   * 補間の重みは最新の振り子計算タイミングと次回のタイミングの間で見た現在時間で決定する。
   * The weight of the interpolation are determined by the current time seen between
   * the latest pendulum calculation timing and the next timing.
   *
   * 図で示すと[2]と[4]の間でみた(3)の位置の重みになる。
   * Figure shows the weight of position (3) as seen between [2] and [4].
   *
   * 解釈として振り子計算のタイミングと重み計算のタイミングがズレる。
   * As an interpretation, the pendulum calculation and weights are misaligned.
   *
   * physics3.jsonにFPS情報が存在しない場合は常に前の振り子状態で設定される。
   * If there is no FPS information in physics3.json, it is always set in the previous pendulum state.
   *
   * この仕様は補間範囲を逸脱したことが原因の震えたような見た目を回避を目的にしている。
   * The purpose of this specification is to avoid the quivering appearance caused by deviations from the interpolation range.
   *
   * ------------ time -------------->
   *
   *                 |+++++|------| <- weight
   * ==[1]====#=====[2]---(3)----(4)
   *          ^ output contents
   *
   * 1:_previousRigOutputs
   * 2:_currentRigOutputs
   * 3:_currentRemainTime (now rendering)
   * 4:next particles timing
   * @param model 物理演算の結果を適用するモデル
   * @param deltaTimeSeconds デルタ時間[秒]
   */
  evaluate(model, deltaTimeSeconds) {
    let totalAngle;
    let weight;
    let radAngle;
    let outputValue;
    const totalTranslation = new CubismVector2();
    let currentSetting;
    let currentInput;
    let currentOutput;
    let currentParticles;
    if (0 >= deltaTimeSeconds) {
      return;
    }
    let parameterValue;
    let parameterMaximumValue;
    let parameterMinimumValue;
    let parameterDefaultValue;
    let physicsDeltaTime;
    this._currentRemainTime += deltaTimeSeconds;
    if (this._currentRemainTime > MaxDeltaTime) {
      this._currentRemainTime = 0;
    }
    parameterValue = model.getModel().parameters.values;
    parameterMaximumValue = model.getModel().parameters.maximumValues;
    parameterMinimumValue = model.getModel().parameters.minimumValues;
    parameterDefaultValue = model.getModel().parameters.defaultValues;
    if ((this._parameterCache?.length ?? 0) < model.getParameterCount()) {
      this._parameterCache = new Float32Array(model.getParameterCount());
    }
    if ((this._parameterInputCache?.length ?? 0) < model.getParameterCount()) {
      this._parameterInputCache = new Float32Array(model.getParameterCount());
      for (let j = 0; j < model.getParameterCount(); ++j) {
        this._parameterInputCache[j] = parameterValue[j];
      }
    }
    if (this._physicsRig.fps > 0) {
      physicsDeltaTime = 1 / this._physicsRig.fps;
    } else {
      physicsDeltaTime = deltaTimeSeconds;
    }
    while (this._currentRemainTime >= physicsDeltaTime) {
      for (let settingIndex = 0; settingIndex < this._physicsRig.subRigCount; ++settingIndex) {
        currentSetting = this._physicsRig.settings.at(settingIndex);
        currentOutput = this._physicsRig.outputs.get(
          currentSetting.baseOutputIndex
        );
        for (let i = 0; i < currentSetting.outputCount; ++i) {
          this._previousRigOutputs.at(settingIndex).output[i] = this._currentRigOutputs.at(settingIndex).output[i];
        }
      }
      const inputWeight = physicsDeltaTime / this._currentRemainTime;
      for (let j = 0; j < model.getParameterCount(); ++j) {
        this._parameterCache[j] = this._parameterInputCache[j] * (1 - inputWeight) + parameterValue[j] * inputWeight;
        this._parameterInputCache[j] = this._parameterCache[j];
      }
      for (let settingIndex = 0; settingIndex < this._physicsRig.subRigCount; ++settingIndex) {
        totalAngle = { angle: 0 };
        totalTranslation.x = 0;
        totalTranslation.y = 0;
        currentSetting = this._physicsRig.settings.at(settingIndex);
        currentInput = this._physicsRig.inputs.get(
          currentSetting.baseInputIndex
        );
        currentOutput = this._physicsRig.outputs.get(
          currentSetting.baseOutputIndex
        );
        currentParticles = this._physicsRig.particles.get(
          currentSetting.baseParticleIndex
        );
        for (let i = 0; i < currentSetting.inputCount; ++i) {
          weight = currentInput[i].weight / MaximumWeight;
          if (currentInput[i].sourceParameterIndex == -1) {
            currentInput[i].sourceParameterIndex = model.getParameterIndex(
              currentInput[i].source.id
            );
          }
          currentInput[i].getNormalizedParameterValue(
            totalTranslation,
            totalAngle,
            this._parameterCache[currentInput[i].sourceParameterIndex],
            parameterMinimumValue[currentInput[i].sourceParameterIndex],
            parameterMaximumValue[currentInput[i].sourceParameterIndex],
            parameterDefaultValue[currentInput[i].sourceParameterIndex],
            currentSetting.normalizationPosition,
            currentSetting.normalizationAngle,
            currentInput[i].reflect,
            weight
          );
        }
        radAngle = CubismMath.degreesToRadian(-totalAngle.angle);
        totalTranslation.x = totalTranslation.x * CubismMath.cos(radAngle) - totalTranslation.y * CubismMath.sin(radAngle);
        totalTranslation.y = totalTranslation.x * CubismMath.sin(radAngle) + totalTranslation.y * CubismMath.cos(radAngle);
        updateParticles(
          currentParticles,
          currentSetting.particleCount,
          totalTranslation,
          totalAngle.angle,
          this._options.wind,
          MovementThreshold * currentSetting.normalizationPosition.maximum,
          physicsDeltaTime,
          AirResistance
        );
        for (let i = 0; i < currentSetting.outputCount; ++i) {
          const particleIndex = currentOutput[i].vertexIndex;
          if (currentOutput[i].destinationParameterIndex == -1) {
            currentOutput[i].destinationParameterIndex = model.getParameterIndex(currentOutput[i].destination.id);
          }
          if (particleIndex < 1 || particleIndex >= currentSetting.particleCount) {
            continue;
          }
          const translation = new CubismVector2();
          translation.x = currentParticles[particleIndex].position.x - currentParticles[particleIndex - 1].position.x;
          translation.y = currentParticles[particleIndex].position.y - currentParticles[particleIndex - 1].position.y;
          outputValue = currentOutput[i].getValue(
            translation,
            currentParticles,
            particleIndex,
            currentOutput[i].reflect,
            this._options.gravity
          );
          this._currentRigOutputs.at(settingIndex).output[i] = outputValue;
          const destinationParameterIndex = currentOutput[i].destinationParameterIndex;
          const outParameterCache = !Float32Array.prototype.slice && "subarray" in Float32Array.prototype ? JSON.parse(
            JSON.stringify(
              this._parameterCache.subarray(destinationParameterIndex)
            )
          ) : this._parameterCache.slice(destinationParameterIndex);
          updateOutputParameterValue(
            outParameterCache,
            parameterMinimumValue[destinationParameterIndex],
            parameterMaximumValue[destinationParameterIndex],
            outputValue,
            currentOutput[i]
          );
          for (let offset = destinationParameterIndex, outParamIndex = 0; offset < this._parameterCache.length; offset++, outParamIndex++) {
            this._parameterCache[offset] = outParameterCache[outParamIndex];
          }
        }
      }
      this._currentRemainTime -= physicsDeltaTime;
    }
    const alpha = this._currentRemainTime / physicsDeltaTime;
    this.interpolate(model, alpha);
  }
  /**
   * 物理演算結果の適用
   * 振り子演算の最新の結果と一つ前の結果から指定した重みで適用する。
   * @param model 物理演算の結果を適用するモデル
   * @param weight 最新結果の重み
   */
  interpolate(model, weight) {
    let currentOutput;
    let currentSetting;
    let parameterValue;
    let parameterMaximumValue;
    let parameterMinimumValue;
    parameterValue = model.getModel().parameters.values;
    parameterMaximumValue = model.getModel().parameters.maximumValues;
    parameterMinimumValue = model.getModel().parameters.minimumValues;
    for (let settingIndex = 0; settingIndex < this._physicsRig.subRigCount; ++settingIndex) {
      currentSetting = this._physicsRig.settings.at(settingIndex);
      currentOutput = this._physicsRig.outputs.get(
        currentSetting.baseOutputIndex
      );
      for (let i = 0; i < currentSetting.outputCount; ++i) {
        if (currentOutput[i].destinationParameterIndex == -1) {
          continue;
        }
        const destinationParameterIndex = currentOutput[i].destinationParameterIndex;
        const outParameterValue = !Float32Array.prototype.slice && "subarray" in Float32Array.prototype ? JSON.parse(
          JSON.stringify(
            parameterValue.subarray(destinationParameterIndex)
          )
        ) : parameterValue.slice(destinationParameterIndex);
        updateOutputParameterValue(
          outParameterValue,
          parameterMinimumValue[destinationParameterIndex],
          parameterMaximumValue[destinationParameterIndex],
          this._previousRigOutputs.at(settingIndex).output[i] * (1 - weight) + this._currentRigOutputs.at(settingIndex).output[i] * weight,
          currentOutput[i]
        );
        for (let offset = destinationParameterIndex, outParamIndex = 0; offset < parameterValue.length; offset++, outParamIndex++) {
          parameterValue[offset] = outParameterValue[outParamIndex];
        }
      }
    }
  }
  /**
   * オプションの設定
   * @param options オプション
   */
  setOptions(options) {
    this._options = options;
  }
  /**
   * オプションの取得
   * @return オプション
   */
  getOption() {
    return this._options;
  }
  /**
   * コンストラクタ
   */
  constructor() {
    this._physicsRig = null;
    this._options = new Options();
    this._options.gravity.y = -1;
    this._options.gravity.x = 0;
    this._options.wind.x = 0;
    this._options.wind.y = 0;
    this._currentRigOutputs = new csmVector();
    this._previousRigOutputs = new csmVector();
    this._currentRemainTime = 0;
    this._parameterCache = null;
    this._parameterInputCache = null;
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    this._physicsRig = void 0;
    this._physicsRig = null;
  }
  /**
   * 初期化する
   */
  initialize() {
    let strand;
    let currentSetting;
    let radius;
    for (let settingIndex = 0; settingIndex < this._physicsRig.subRigCount; ++settingIndex) {
      currentSetting = this._physicsRig.settings.at(settingIndex);
      strand = this._physicsRig.particles.get(currentSetting.baseParticleIndex);
      strand[0].initialPosition = new CubismVector2(0, 0);
      strand[0].lastPosition = new CubismVector2(
        strand[0].initialPosition.x,
        strand[0].initialPosition.y
      );
      strand[0].lastGravity = new CubismVector2(0, -1);
      strand[0].lastGravity.y *= -1;
      strand[0].velocity = new CubismVector2(0, 0);
      strand[0].force = new CubismVector2(0, 0);
      for (let i = 1; i < currentSetting.particleCount; ++i) {
        radius = new CubismVector2(0, 0);
        radius.y = strand[i].radius;
        strand[i].initialPosition = new CubismVector2(
          strand[i - 1].initialPosition.x + radius.x,
          strand[i - 1].initialPosition.y + radius.y
        );
        strand[i].position = new CubismVector2(
          strand[i].initialPosition.x,
          strand[i].initialPosition.y
        );
        strand[i].lastPosition = new CubismVector2(
          strand[i].initialPosition.x,
          strand[i].initialPosition.y
        );
        strand[i].lastGravity = new CubismVector2(0, -1);
        strand[i].lastGravity.y *= -1;
        strand[i].velocity = new CubismVector2(0, 0);
        strand[i].force = new CubismVector2(0, 0);
      }
    }
  }
  ///< UpdateParticlesが動くときの入力をキャッシュ
};
var Options = class {
  constructor() {
    this.gravity = new CubismVector2(0, 0);
    this.wind = new CubismVector2(0, 0);
  }
  // 風の方向
};
var PhysicsOutput = class {
  constructor() {
    this.output = new csmVector(0);
  }
  // 物理演算出力結果
};
function sign(value) {
  let ret = 0;
  if (value > 0) {
    ret = 1;
  } else if (value < 0) {
    ret = -1;
  }
  return ret;
}
function getInputTranslationXFromNormalizedParameterValue(targetTranslation, targetAngle, value, parameterMinimumValue, parameterMaximumValue, parameterDefaultValue, normalizationPosition, normalizationAngle, isInverted, weight) {
  targetTranslation.x += normalizeParameterValue(
    value,
    parameterMinimumValue,
    parameterMaximumValue,
    parameterDefaultValue,
    normalizationPosition.minimum,
    normalizationPosition.maximum,
    normalizationPosition.defalut,
    isInverted
  ) * weight;
}
function getInputTranslationYFromNormalizedParamterValue(targetTranslation, targetAngle, value, parameterMinimumValue, parameterMaximumValue, parameterDefaultValue, normalizationPosition, normalizationAngle, isInverted, weight) {
  targetTranslation.y += normalizeParameterValue(
    value,
    parameterMinimumValue,
    parameterMaximumValue,
    parameterDefaultValue,
    normalizationPosition.minimum,
    normalizationPosition.maximum,
    normalizationPosition.defalut,
    isInverted
  ) * weight;
}
function getInputAngleFromNormalizedParameterValue(targetTranslation, targetAngle, value, parameterMinimumValue, parameterMaximumValue, parameterDefaultValue, normalizaitionPosition, normalizationAngle, isInverted, weight) {
  targetAngle.angle += normalizeParameterValue(
    value,
    parameterMinimumValue,
    parameterMaximumValue,
    parameterDefaultValue,
    normalizationAngle.minimum,
    normalizationAngle.maximum,
    normalizationAngle.defalut,
    isInverted
  ) * weight;
}
function getOutputTranslationX(translation, particles, particleIndex, isInverted, parentGravity) {
  let outputValue = translation.x;
  if (isInverted) {
    outputValue *= -1;
  }
  return outputValue;
}
function getOutputTranslationY(translation, particles, particleIndex, isInverted, parentGravity) {
  let outputValue = translation.y;
  if (isInverted) {
    outputValue *= -1;
  }
  return outputValue;
}
function getOutputAngle(translation, particles, particleIndex, isInverted, parentGravity) {
  let outputValue;
  if (particleIndex >= 2) {
    parentGravity = particles[particleIndex - 1].position.substract(
      particles[particleIndex - 2].position
    );
  } else {
    parentGravity = parentGravity.multiplyByScaler(-1);
  }
  outputValue = CubismMath.directionToRadian(parentGravity, translation);
  if (isInverted) {
    outputValue *= -1;
  }
  return outputValue;
}
function getRangeValue(min, max) {
  const maxValue = CubismMath.max(min, max);
  const minValue = CubismMath.min(min, max);
  return CubismMath.abs(maxValue - minValue);
}
function getDefaultValue(min, max) {
  const minValue = CubismMath.min(min, max);
  return minValue + getRangeValue(min, max) / 2;
}
function getOutputScaleTranslationX(translationScale, angleScale) {
  return JSON.parse(JSON.stringify(translationScale.x));
}
function getOutputScaleTranslationY(translationScale, angleScale) {
  return JSON.parse(JSON.stringify(translationScale.y));
}
function getOutputScaleAngle(translationScale, angleScale) {
  return JSON.parse(JSON.stringify(angleScale));
}
function updateParticles(strand, strandCount, totalTranslation, totalAngle, windDirection, thresholdValue, deltaTimeSeconds, airResistance) {
  let totalRadian;
  let delay;
  let radian;
  let currentGravity;
  let direction = new CubismVector2(0, 0);
  let velocity = new CubismVector2(0, 0);
  let force = new CubismVector2(0, 0);
  let newDirection = new CubismVector2(0, 0);
  strand[0].position = new CubismVector2(
    totalTranslation.x,
    totalTranslation.y
  );
  totalRadian = CubismMath.degreesToRadian(totalAngle);
  currentGravity = CubismMath.radianToDirection(totalRadian);
  currentGravity.normalize();
  for (let i = 1; i < strandCount; ++i) {
    strand[i].force = currentGravity.multiplyByScaler(strand[i].acceleration).add(windDirection);
    strand[i].lastPosition = new CubismVector2(
      strand[i].position.x,
      strand[i].position.y
    );
    delay = strand[i].delay * deltaTimeSeconds * 30;
    direction = strand[i].position.substract(strand[i - 1].position);
    radian = CubismMath.directionToRadian(strand[i].lastGravity, currentGravity) / airResistance;
    direction.x = CubismMath.cos(radian) * direction.x - direction.y * CubismMath.sin(radian);
    direction.y = CubismMath.sin(radian) * direction.x + direction.y * CubismMath.cos(radian);
    strand[i].position = strand[i - 1].position.add(direction);
    velocity = strand[i].velocity.multiplyByScaler(delay);
    force = strand[i].force.multiplyByScaler(delay).multiplyByScaler(delay);
    strand[i].position = strand[i].position.add(velocity).add(force);
    newDirection = strand[i].position.substract(strand[i - 1].position);
    newDirection.normalize();
    strand[i].position = strand[i - 1].position.add(
      newDirection.multiplyByScaler(strand[i].radius)
    );
    if (CubismMath.abs(strand[i].position.x) < thresholdValue) {
      strand[i].position.x = 0;
    }
    if (delay != 0) {
      strand[i].velocity = strand[i].position.substract(strand[i].lastPosition);
      strand[i].velocity = strand[i].velocity.divisionByScalar(delay);
      strand[i].velocity = strand[i].velocity.multiplyByScaler(
        strand[i].mobility
      );
    }
    strand[i].force = new CubismVector2(0, 0);
    strand[i].lastGravity = new CubismVector2(
      currentGravity.x,
      currentGravity.y
    );
  }
}
function updateOutputParameterValue(parameterValue, parameterValueMinimum, parameterValueMaximum, translation, output) {
  let outputScale;
  let value;
  let weight;
  outputScale = output.getScale(output.translationScale, output.angleScale);
  value = translation * outputScale;
  if (value < parameterValueMinimum) {
    if (value < output.valueBelowMinimum) {
      output.valueBelowMinimum = value;
    }
    value = parameterValueMinimum;
  } else if (value > parameterValueMaximum) {
    if (value > output.valueExceededMaximum) {
      output.valueExceededMaximum = value;
    }
    value = parameterValueMaximum;
  }
  weight = output.weight / MaximumWeight;
  if (weight >= 1) {
    parameterValue[0] = value;
  } else {
    value = parameterValue[0] * (1 - weight) + value * weight;
    parameterValue[0] = value;
  }
}
function normalizeParameterValue(value, parameterMinimum, parameterMaximum, parameterDefault, normalizedMinimum, normalizedMaximum, normalizedDefault, isInverted) {
  let result = 0;
  const maxValue = CubismMath.max(parameterMaximum, parameterMinimum);
  if (maxValue < value) {
    value = maxValue;
  }
  const minValue = CubismMath.min(parameterMaximum, parameterMinimum);
  if (minValue > value) {
    value = minValue;
  }
  const minNormValue = CubismMath.min(
    normalizedMinimum,
    normalizedMaximum
  );
  const maxNormValue = CubismMath.max(
    normalizedMinimum,
    normalizedMaximum
  );
  const middleNormValue = normalizedDefault;
  const middleValue = getDefaultValue(minValue, maxValue);
  const paramValue = value - middleValue;
  switch (sign(paramValue)) {
    case 1: {
      const nLength = maxNormValue - middleNormValue;
      const pLength = maxValue - middleValue;
      if (pLength != 0) {
        result = paramValue * (nLength / pLength);
        result += middleNormValue;
      }
      break;
    }
    case -1: {
      const nLength = minNormValue - middleNormValue;
      const pLength = minValue - middleValue;
      if (pLength != 0) {
        result = paramValue * (nLength / pLength);
        result += middleNormValue;
      }
      break;
    }
    case 0: {
      result = middleNormValue;
      break;
    }
    default: {
      break;
    }
  }
  return isInverted ? result : result * -1;
}
var Live2DCubismFramework31;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismPhysics = CubismPhysics;
  Live2DCubismFramework40.Options = Options;
})(Live2DCubismFramework31 || (Live2DCubismFramework31 = {}));

// miniprogram/pages/src1/type/csmrectf.ts
var csmRect = class {
  /**
   * コンストラクタ
   * @param x 左端X座標
   * @param y 上端Y座標
   * @param w 幅
   * @param h 高さ
   */
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.width = w;
    this.height = h;
  }
  /**
   * 矩形中央のX座標を取得する
   */
  getCenterX() {
    return this.x + 0.5 * this.width;
  }
  /**
   * 矩形中央のY座標を取得する
   */
  getCenterY() {
    return this.y + 0.5 * this.height;
  }
  /**
   * 右側のX座標を取得する
   */
  getRight() {
    return this.x + this.width;
  }
  /**
   * 下端のY座標を取得する
   */
  getBottom() {
    return this.y + this.height;
  }
  /**
   * 矩形に値をセットする
   * @param r 矩形のインスタンス
   */
  setRect(r) {
    this.x = r.x;
    this.y = r.y;
    this.width = r.width;
    this.height = r.height;
  }
  /**
   * 矩形中央を軸にして縦横を拡縮する
   * @param w 幅方向に拡縮する量
   * @param h 高さ方向に拡縮する量
   */
  expand(w, h) {
    this.x -= w;
    this.y -= h;
    this.width += w * 2;
    this.height += h * 2;
  }
  // 高さ
};
var Live2DCubismFramework32;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.csmRect = csmRect;
})(Live2DCubismFramework32 || (Live2DCubismFramework32 = {}));

// miniprogram/pages/src1/rendering/cubismrenderer_webgl.ts
var ColorChannelCount = 4;
var shaderCount = 10;
var s_instance;
var s_viewport;
var s_fbo;
var CubismClippingManager_WebGL = class {
  /**
   * カラーチャンネル（RGBA）のフラグを取得する
   * @param channelNo カラーチャンネル（RGBA）の番号（0:R, 1:G, 2:B, 3:A）
   */
  getChannelFlagAsColor(channelNo) {
    return this._channelColors.at(channelNo);
  }
  /**
   * テンポラリのレンダーテクスチャのアドレスを取得する
   * FrameBufferObjectが存在しない場合、新しく生成する
   *
   * @return レンダーテクスチャのアドレス
   */
  getMaskRenderTexture() {
    let ret = 0;
    if (this._maskTexture && this._maskTexture.texture != 0) {
      this._maskTexture.frameNo = this._currentFrameNo;
      ret = this._maskTexture.texture;
    }
    if (ret == 0) {
      const size = this._clippingMaskBufferSize;
      this._colorBuffer = this.gl.createTexture();
      this.gl.bindTexture(this.gl.TEXTURE_2D, this._colorBuffer);
      this.gl.texImage2D(
        this.gl.TEXTURE_2D,
        0,
        this.gl.RGBA,
        size,
        size,
        0,
        this.gl.RGBA,
        this.gl.UNSIGNED_BYTE,
        null
      );
      this.gl.texParameteri(
        this.gl.TEXTURE_2D,
        this.gl.TEXTURE_WRAP_S,
        this.gl.CLAMP_TO_EDGE
      );
      this.gl.texParameteri(
        this.gl.TEXTURE_2D,
        this.gl.TEXTURE_WRAP_T,
        this.gl.CLAMP_TO_EDGE
      );
      this.gl.texParameteri(
        this.gl.TEXTURE_2D,
        this.gl.TEXTURE_MIN_FILTER,
        this.gl.LINEAR
      );
      this.gl.texParameteri(
        this.gl.TEXTURE_2D,
        this.gl.TEXTURE_MAG_FILTER,
        this.gl.LINEAR
      );
      this.gl.bindTexture(this.gl.TEXTURE_2D, null);
      ret = this.gl.createFramebuffer();
      this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, ret);
      this.gl.framebufferTexture2D(
        this.gl.FRAMEBUFFER,
        this.gl.COLOR_ATTACHMENT0,
        this.gl.TEXTURE_2D,
        this._colorBuffer,
        0
      );
      this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, s_fbo);
      this._maskTexture = new CubismRenderTextureResource(
        this._currentFrameNo,
        ret
      );
    }
    return ret;
  }
  /**
   * WebGLレンダリングコンテキストを設定する
   * @param gl WebGLレンダリングコンテキスト
   */
  setGL(gl2) {
    this.gl = gl2;
  }
  /**
   * マスクされる描画オブジェクト群全体を囲む矩形（モデル座標系）を計算する
   * @param model モデルのインスタンス
   * @param clippingContext クリッピングマスクのコンテキスト
   */
  calcClippedDrawTotalBounds(model, clippingContext) {
    let clippedDrawTotalMinX = Number.MAX_VALUE;
    let clippedDrawTotalMinY = Number.MAX_VALUE;
    let clippedDrawTotalMaxX = Number.MIN_VALUE;
    let clippedDrawTotalMaxY = Number.MIN_VALUE;
    const clippedDrawCount = clippingContext._clippedDrawableIndexList.length;
    for (let clippedDrawableIndex = 0; clippedDrawableIndex < clippedDrawCount; clippedDrawableIndex++) {
      const drawableIndex = clippingContext._clippedDrawableIndexList[clippedDrawableIndex];
      const drawableVertexCount = model.getDrawableVertexCount(drawableIndex);
      const drawableVertexes = model.getDrawableVertices(drawableIndex);
      let minX = Number.MAX_VALUE;
      let minY = Number.MAX_VALUE;
      let maxX = Number.MIN_VALUE;
      let maxY = Number.MIN_VALUE;
      const loop = drawableVertexCount * Constant.vertexStep;
      for (let pi = Constant.vertexOffset; pi < loop; pi += Constant.vertexStep) {
        const x = drawableVertexes[pi];
        const y = drawableVertexes[pi + 1];
        if (x < minX) {
          minX = x;
        }
        if (x > maxX) {
          maxX = x;
        }
        if (y < minY) {
          minY = y;
        }
        if (y > maxY) {
          maxY = y;
        }
      }
      if (minX == Number.MAX_VALUE) {
        continue;
      }
      if (minX < clippedDrawTotalMinX) {
        clippedDrawTotalMinX = minX;
      }
      if (minY < clippedDrawTotalMinY) {
        clippedDrawTotalMinY = minY;
      }
      if (maxX > clippedDrawTotalMaxX) {
        clippedDrawTotalMaxX = maxX;
      }
      if (maxY > clippedDrawTotalMaxY) {
        clippedDrawTotalMaxY = maxY;
      }
      if (clippedDrawTotalMinX == Number.MAX_VALUE) {
        clippingContext._allClippedDrawRect.x = 0;
        clippingContext._allClippedDrawRect.y = 0;
        clippingContext._allClippedDrawRect.width = 0;
        clippingContext._allClippedDrawRect.height = 0;
        clippingContext._isUsing = false;
      } else {
        clippingContext._isUsing = true;
        const w = clippedDrawTotalMaxX - clippedDrawTotalMinX;
        const h = clippedDrawTotalMaxY - clippedDrawTotalMinY;
        clippingContext._allClippedDrawRect.x = clippedDrawTotalMinX;
        clippingContext._allClippedDrawRect.y = clippedDrawTotalMinY;
        clippingContext._allClippedDrawRect.width = w;
        clippingContext._allClippedDrawRect.height = h;
      }
    }
  }
  /**
   * コンストラクタ
   */
  constructor() {
    this._maskRenderTexture = null;
    this._colorBuffer = null;
    this._currentFrameNo = 0;
    this._clippingMaskBufferSize = 256;
    this._clippingContextListForMask = new csmVector();
    this._clippingContextListForDraw = new csmVector();
    this._channelColors = new csmVector();
    this._tmpBoundsOnModel = new csmRect();
    this._tmpMatrix = new CubismMatrix44();
    this._tmpMatrixForMask = new CubismMatrix44();
    this._tmpMatrixForDraw = new CubismMatrix44();
    this._maskTexture = null;
    let tmp = new CubismTextureColor();
    tmp.R = 1;
    tmp.G = 0;
    tmp.B = 0;
    tmp.A = 0;
    this._channelColors.pushBack(tmp);
    tmp = new CubismTextureColor();
    tmp.R = 0;
    tmp.G = 1;
    tmp.B = 0;
    tmp.A = 0;
    this._channelColors.pushBack(tmp);
    tmp = new CubismTextureColor();
    tmp.R = 0;
    tmp.G = 0;
    tmp.B = 1;
    tmp.A = 0;
    this._channelColors.pushBack(tmp);
    tmp = new CubismTextureColor();
    tmp.R = 0;
    tmp.G = 0;
    tmp.B = 0;
    tmp.A = 1;
    this._channelColors.pushBack(tmp);
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    for (let i = 0; i < this._clippingContextListForMask.getSize(); i++) {
      if (this._clippingContextListForMask.at(i)) {
        this._clippingContextListForMask.at(i).release();
        this._clippingContextListForMask.set(i, void 0);
      }
      this._clippingContextListForMask.set(i, null);
    }
    this._clippingContextListForMask = null;
    for (let i = 0; i < this._clippingContextListForDraw.getSize(); i++) {
      this._clippingContextListForDraw.set(i, null);
    }
    this._clippingContextListForDraw = null;
    if (this._maskTexture) {
      this.gl.deleteFramebuffer(this._maskTexture.texture);
      this._maskTexture = null;
    }
    for (let i = 0; i < this._channelColors.getSize(); i++) {
      this._channelColors.set(i, null);
    }
    this._channelColors = null;
    this.gl.deleteTexture(this._colorBuffer);
    this._colorBuffer = null;
  }
  /**
   * マネージャの初期化処理
   * クリッピングマスクを使う描画オブジェクトの登録を行う
   * @param model モデルのインスタンス
   * @param drawableCount 描画オブジェクトの数
   * @param drawableMasks 描画オブジェクトをマスクする描画オブジェクトのインデックスのリスト
   * @param drawableCounts 描画オブジェクトをマスクする描画オブジェクトの数
   */
  initialize(model, drawableCount, drawableMasks, drawableMaskCounts) {
    for (let i = 0; i < drawableCount; i++) {
      if (drawableMaskCounts[i] <= 0) {
        this._clippingContextListForDraw.pushBack(null);
        continue;
      }
      let clippingContext = this.findSameClip(
        drawableMasks[i],
        drawableMaskCounts[i]
      );
      if (clippingContext == null) {
        clippingContext = new CubismClippingContext(
          this,
          drawableMasks[i],
          drawableMaskCounts[i]
        );
        this._clippingContextListForMask.pushBack(clippingContext);
      }
      clippingContext.addClippedDrawable(i);
      this._clippingContextListForDraw.pushBack(clippingContext);
    }
  }
  /**
   * クリッピングコンテキストを作成する。モデル描画時に実行する。
   * @param model モデルのインスタンス
   * @param renderer レンダラのインスタンス
   */
  setupClippingContext(model, renderer) {
    this._currentFrameNo++;
    let usingClipCount = 0;
    for (let clipIndex = 0; clipIndex < this._clippingContextListForMask.getSize(); clipIndex++) {
      const cc = this._clippingContextListForMask.at(clipIndex);
      this.calcClippedDrawTotalBounds(model, cc);
      if (cc._isUsing) {
        usingClipCount++;
      }
    }
    if (usingClipCount > 0) {
      this.gl.viewport(
        0,
        0,
        this._clippingMaskBufferSize,
        this._clippingMaskBufferSize
      );
      this._maskRenderTexture = this.getMaskRenderTexture();
      const modelToWorldF = renderer.getMvpMatrix();
      renderer.preDraw();
      this.setupLayoutBounds(usingClipCount);
      this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this._maskRenderTexture);
      this.gl.clearColor(1, 1, 1, 1);
      this.gl.clear(this.gl.COLOR_BUFFER_BIT);
      for (let clipIndex = 0; clipIndex < this._clippingContextListForMask.getSize(); clipIndex++) {
        const clipContext = this._clippingContextListForMask.at(clipIndex);
        const allClipedDrawRect = clipContext._allClippedDrawRect;
        const layoutBoundsOnTex01 = clipContext._layoutBounds;
        const MARGIN = 0.05;
        this._tmpBoundsOnModel.setRect(allClipedDrawRect);
        this._tmpBoundsOnModel.expand(
          allClipedDrawRect.width * MARGIN,
          allClipedDrawRect.height * MARGIN
        );
        const scaleX = layoutBoundsOnTex01.width / this._tmpBoundsOnModel.width;
        const scaleY = layoutBoundsOnTex01.height / this._tmpBoundsOnModel.height;
        {
          this._tmpMatrix.loadIdentity();
          {
            this._tmpMatrix.translateRelative(-1, -1);
            this._tmpMatrix.scaleRelative(2, 2);
          }
          {
            this._tmpMatrix.translateRelative(
              layoutBoundsOnTex01.x,
              layoutBoundsOnTex01.y
            );
            this._tmpMatrix.scaleRelative(scaleX, scaleY);
            this._tmpMatrix.translateRelative(
              -this._tmpBoundsOnModel.x,
              -this._tmpBoundsOnModel.y
            );
          }
          this._tmpMatrixForMask.setMatrix(this._tmpMatrix.getArray());
        }
        {
          this._tmpMatrix.loadIdentity();
          {
            this._tmpMatrix.translateRelative(
              layoutBoundsOnTex01.x,
              layoutBoundsOnTex01.y
            );
            this._tmpMatrix.scaleRelative(scaleX, scaleY);
            this._tmpMatrix.translateRelative(
              -this._tmpBoundsOnModel.x,
              -this._tmpBoundsOnModel.y
            );
          }
          this._tmpMatrixForDraw.setMatrix(this._tmpMatrix.getArray());
        }
        clipContext._matrixForMask.setMatrix(this._tmpMatrixForMask.getArray());
        clipContext._matrixForDraw.setMatrix(this._tmpMatrixForDraw.getArray());
        const clipDrawCount = clipContext._clippingIdCount;
        for (let i = 0; i < clipDrawCount; i++) {
          const clipDrawIndex = clipContext._clippingIdList[i];
          if (!model.getDrawableDynamicFlagVertexPositionsDidChange(clipDrawIndex)) {
            continue;
          }
          renderer.setIsCulling(
            model.getDrawableCulling(clipDrawIndex) != false
          );
          renderer.setClippingContextBufferForMask(clipContext);
          renderer.drawMesh(
            model.getDrawableTextureIndex(clipDrawIndex),
            model.getDrawableVertexIndexCount(clipDrawIndex),
            model.getDrawableVertexCount(clipDrawIndex),
            model.getDrawableVertexIndices(clipDrawIndex),
            model.getDrawableVertices(clipDrawIndex),
            model.getDrawableVertexUvs(clipDrawIndex),
            model.getMultiplyColor(clipDrawIndex),
            model.getScreenColor(clipDrawIndex),
            model.getDrawableOpacity(clipDrawIndex),
            0 /* CubismBlendMode_Normal */,
            // クリッピングは通常描画を強制
            false
            // マスク生成時はクリッピングの反転使用は全く関係がない
          );
        }
      }
      this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, s_fbo);
      renderer.setClippingContextBufferForMask(null);
      this.gl.viewport(
        s_viewport[0],
        s_viewport[1],
        s_viewport[2],
        s_viewport[3]
      );
    }
  }
  /**
   * 既にマスクを作っているかを確認
   * 作っている様であれば該当するクリッピングマスクのインスタンスを返す
   * 作っていなければNULLを返す
   * @param drawableMasks 描画オブジェクトをマスクする描画オブジェクトのリスト
   * @param drawableMaskCounts 描画オブジェクトをマスクする描画オブジェクトの数
   * @return 該当するクリッピングマスクが存在すればインスタンスを返し、なければNULLを返す
   */
  findSameClip(drawableMasks, drawableMaskCounts) {
    for (let i = 0; i < this._clippingContextListForMask.getSize(); i++) {
      const clippingContext = this._clippingContextListForMask.at(i);
      const count = clippingContext._clippingIdCount;
      if (count != drawableMaskCounts) {
        continue;
      }
      let sameCount = 0;
      for (let j = 0; j < count; j++) {
        const clipId = clippingContext._clippingIdList[j];
        for (let k = 0; k < count; k++) {
          if (drawableMasks[k] == clipId) {
            sameCount++;
            break;
          }
        }
      }
      if (sameCount == count) {
        return clippingContext;
      }
    }
    return null;
  }
  /**
   * クリッピングコンテキストを配置するレイアウト
   * 一つのレンダーテクスチャを極力いっぱいに使ってマスクをレイアウトする
   * マスクグループの数が4以下ならRGBA各チャンネルに一つずつマスクを配置し、5以上6以下ならRGBAを2,2,1,1と配置する。
   *
   * @param usingClipCount 配置するクリッピングコンテキストの数
   */
  setupLayoutBounds(usingClipCount) {
    let div = usingClipCount / ColorChannelCount;
    let mod = usingClipCount % ColorChannelCount;
    div = ~~div;
    mod = ~~mod;
    let curClipIndex = 0;
    for (let channelNo = 0; channelNo < ColorChannelCount; channelNo++) {
      const layoutCount = div + (channelNo < mod ? 1 : 0);
      if (layoutCount == 0) {
      } else if (layoutCount == 1) {
        const clipContext = this._clippingContextListForMask.at(curClipIndex++);
        clipContext._layoutChannelNo = channelNo;
        clipContext._layoutBounds.x = 0;
        clipContext._layoutBounds.y = 0;
        clipContext._layoutBounds.width = 1;
        clipContext._layoutBounds.height = 1;
      } else if (layoutCount == 2) {
        for (let i = 0; i < layoutCount; i++) {
          let xpos = i % 2;
          xpos = ~~xpos;
          const cc = this._clippingContextListForMask.at(
            curClipIndex++
          );
          cc._layoutChannelNo = channelNo;
          cc._layoutBounds.x = xpos * 0.5;
          cc._layoutBounds.y = 0;
          cc._layoutBounds.width = 0.5;
          cc._layoutBounds.height = 1;
        }
      } else if (layoutCount <= 4) {
        for (let i = 0; i < layoutCount; i++) {
          let xpos = i % 2;
          let ypos = i / 2;
          xpos = ~~xpos;
          ypos = ~~ypos;
          const cc = this._clippingContextListForMask.at(curClipIndex++);
          cc._layoutChannelNo = channelNo;
          cc._layoutBounds.x = xpos * 0.5;
          cc._layoutBounds.y = ypos * 0.5;
          cc._layoutBounds.width = 0.5;
          cc._layoutBounds.height = 0.5;
        }
      } else if (layoutCount <= 9) {
        for (let i = 0; i < layoutCount; i++) {
          let xpos = i % 3;
          let ypos = i / 3;
          xpos = ~~xpos;
          ypos = ~~ypos;
          const cc = this._clippingContextListForMask.at(
            curClipIndex++
          );
          cc._layoutChannelNo = channelNo;
          cc._layoutBounds.x = xpos / 3;
          cc._layoutBounds.y = ypos / 3;
          cc._layoutBounds.width = 1 / 3;
          cc._layoutBounds.height = 1 / 3;
        }
      } else {
        CubismLogError("not supported mask count : {0}", layoutCount);
        for (let index = 0; index < layoutCount; index++) {
          const cc = this._clippingContextListForMask.at(
            curClipIndex++
          );
          cc._layoutChannelNo = 0;
          cc._layoutBounds.x = 0;
          cc._layoutBounds.y = 0;
          cc._layoutBounds.width = 1;
          cc._layoutBounds.height = 1;
        }
      }
    }
  }
  /**
   * カラーバッファを取得する
   * @return カラーバッファ
   */
  getColorBuffer() {
    return this._colorBuffer;
  }
  /**
   * 画面描画に使用するクリッピングマスクのリストを取得する
   * @return 画面描画に使用するクリッピングマスクのリスト
   */
  getClippingContextListForDraw() {
    return this._clippingContextListForDraw;
  }
  /**
   * クリッピングマスクバッファのサイズを設定する
   * @param size クリッピングマスクバッファのサイズ
   */
  setClippingMaskBufferSize(size) {
    this._clippingMaskBufferSize = size;
  }
  /**
   * クリッピングマスクバッファのサイズを取得する
   * @return クリッピングマスクバッファのサイズ
   */
  getClippingMaskBufferSize() {
    return this._clippingMaskBufferSize;
  }
  // WebGLレンダリングコンテキスト
};
var CubismRenderTextureResource = class {
  /**
   * 引数付きコンストラクタ
   * @param frameNo レンダラーのフレーム番号
   * @param texture テクスチャのアドレス
   */
  constructor(frameNo, texture) {
    this.frameNo = frameNo;
    this.texture = texture;
  }
  // テクスチャのアドレス
};
var CubismClippingContext = class {
  /**
   * 引数付きコンストラクタ
   */
  constructor(manager, clippingDrawableIndices, clipCount) {
    this._owner = manager;
    this._clippingIdList = clippingDrawableIndices;
    this._clippingIdCount = clipCount;
    this._allClippedDrawRect = new csmRect();
    this._layoutBounds = new csmRect();
    this._clippedDrawableIndexList = [];
    this._matrixForMask = new CubismMatrix44();
    this._matrixForDraw = new CubismMatrix44();
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    if (this._layoutBounds != null) {
      this._layoutBounds = null;
    }
    if (this._allClippedDrawRect != null) {
      this._allClippedDrawRect = null;
    }
    if (this._clippedDrawableIndexList != null) {
      this._clippedDrawableIndexList = null;
    }
  }
  /**
   * このマスクにクリップされる描画オブジェクトを追加する
   *
   * @param drawableIndex クリッピング対象に追加する描画オブジェクトのインデックス
   */
  addClippedDrawable(drawableIndex) {
    this._clippedDrawableIndexList.push(drawableIndex);
  }
  /**
   * このマスクを管理するマネージャのインスタンスを取得する
   * @return クリッピングマネージャのインスタンス
   */
  getClippingManager() {
    return this._owner;
  }
  setGl(gl2) {
    this._owner.setGL(gl2);
  }
  // このマスクを管理しているマネージャのインスタンス
};
var CubismShader_WebGL = class _CubismShader_WebGL {
  /**
   * インスタンスを取得する（シングルトン）
   * @return インスタンス
   */
  static getInstance() {
    if (s_instance == null) {
      s_instance = new _CubismShader_WebGL();
      return s_instance;
    }
    return s_instance;
  }
  /**
   * インスタンスを開放する（シングルトン）
   */
  static deleteInstance() {
    if (s_instance) {
      s_instance.release();
      s_instance = null;
    }
  }
  /**
   * privateなコンストラクタ
   */
  constructor() {
    this._shaderSets = new csmVector();
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    this.releaseShaderProgram();
  }
  /**
   * シェーダープログラムの一連のセットアップを実行する
   * @param renderer レンダラのインスタンス
   * @param textureId GPUのテクスチャID
   * @param vertexCount ポリゴンメッシュの頂点数
   * @param vertexArray ポリゴンメッシュの頂点配列
   * @param indexArray インデックスバッファの頂点配列
   * @param uvArray uv配列
   * @param opacity 不透明度
   * @param colorBlendMode カラーブレンディングのタイプ
   * @param baseColor ベースカラー
   * @param isPremultipliedAlpha 乗算済みアルファかどうか
   * @param matrix4x4 Model-View-Projection行列
   * @param invertedMask マスクを反転して使用するフラグ
   */
  setupShaderProgram(renderer, textureId, vertexCount, vertexArray, indexArray, uvArray, bufferData, opacity, colorBlendMode, baseColor, multiplyColor, screenColor, isPremultipliedAlpha, matrix4x4, invertedMask) {
    if (!isPremultipliedAlpha) {
      CubismLogError("NoPremultipliedAlpha is not allowed");
    }
    if (this._shaderSets.getSize() == 0) {
      this.generateShaders();
    }
    let SRC_COLOR;
    let DST_COLOR;
    let SRC_ALPHA;
    let DST_ALPHA;
    if (renderer.getClippingContextBufferForMask() != null) {
      const shaderSet = this._shaderSets.at(
        0 /* ShaderNames_SetupMask */
      );
      this.gl.useProgram(shaderSet.shaderProgram);
      this.gl.activeTexture(this.gl.TEXTURE0);
      this.gl.bindTexture(this.gl.TEXTURE_2D, textureId);
      this.gl.uniform1i(shaderSet.samplerTexture0Location, 0);
      if (bufferData.vertex == null) {
        bufferData.vertex = this.gl.createBuffer();
      }
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, bufferData.vertex);
      this.gl.bufferData(
        this.gl.ARRAY_BUFFER,
        vertexArray,
        this.gl.DYNAMIC_DRAW
      );
      this.gl.enableVertexAttribArray(shaderSet.attributePositionLocation);
      this.gl.vertexAttribPointer(
        shaderSet.attributePositionLocation,
        2,
        this.gl.FLOAT,
        false,
        0,
        0
      );
      if (bufferData.uv == null) {
        bufferData.uv = this.gl.createBuffer();
      }
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, bufferData.uv);
      this.gl.bufferData(this.gl.ARRAY_BUFFER, uvArray, this.gl.DYNAMIC_DRAW);
      this.gl.enableVertexAttribArray(shaderSet.attributeTexCoordLocation);
      this.gl.vertexAttribPointer(
        shaderSet.attributeTexCoordLocation,
        2,
        this.gl.FLOAT,
        false,
        0,
        0
      );
      const channelNo = renderer.getClippingContextBufferForMask()._layoutChannelNo;
      const colorChannel = renderer.getClippingContextBufferForMask().getClippingManager().getChannelFlagAsColor(channelNo);
      this.gl.uniform4f(
        shaderSet.uniformChannelFlagLocation,
        colorChannel.R,
        colorChannel.G,
        colorChannel.B,
        colorChannel.A
      );
      this.gl.uniformMatrix4fv(
        shaderSet.uniformClipMatrixLocation,
        false,
        renderer.getClippingContextBufferForMask()._matrixForMask.getArray()
      );
      const rect = renderer.getClippingContextBufferForMask()._layoutBounds;
      this.gl.uniform4f(
        shaderSet.uniformBaseColorLocation,
        rect.x * 2 - 1,
        rect.y * 2 - 1,
        rect.getRight() * 2 - 1,
        rect.getBottom() * 2 - 1
      );
      this.gl.uniform4f(
        shaderSet.uniformMultiplyColorLocation,
        multiplyColor.R,
        multiplyColor.G,
        multiplyColor.B,
        multiplyColor.A
      );
      this.gl.uniform4f(
        shaderSet.uniformScreenColorLocation,
        screenColor.R,
        screenColor.G,
        screenColor.B,
        screenColor.A
      );
      SRC_COLOR = this.gl.ZERO;
      DST_COLOR = this.gl.ONE_MINUS_SRC_COLOR;
      SRC_ALPHA = this.gl.ZERO;
      DST_ALPHA = this.gl.ONE_MINUS_SRC_ALPHA;
    } else {
      const masked = renderer.getClippingContextBufferForDraw() != null;
      const offset = masked ? invertedMask ? 2 : 1 : 0;
      let shaderSet = new CubismShaderSet();
      switch (colorBlendMode) {
        case 0 /* CubismBlendMode_Normal */:
        default:
          shaderSet = this._shaderSets.at(
            1 /* ShaderNames_NormalPremultipliedAlpha */ + offset
          );
          SRC_COLOR = this.gl.ONE;
          DST_COLOR = this.gl.ONE_MINUS_SRC_ALPHA;
          SRC_ALPHA = this.gl.ONE;
          DST_ALPHA = this.gl.ONE_MINUS_SRC_ALPHA;
          break;
        case 1 /* CubismBlendMode_Additive */:
          shaderSet = this._shaderSets.at(
            4 /* ShaderNames_AddPremultipliedAlpha */ + offset
          );
          SRC_COLOR = this.gl.ONE;
          DST_COLOR = this.gl.ONE;
          SRC_ALPHA = this.gl.ZERO;
          DST_ALPHA = this.gl.ONE;
          break;
        case 2 /* CubismBlendMode_Multiplicative */:
          shaderSet = this._shaderSets.at(
            7 /* ShaderNames_MultPremultipliedAlpha */ + offset
          );
          SRC_COLOR = this.gl.DST_COLOR;
          DST_COLOR = this.gl.ONE_MINUS_SRC_ALPHA;
          SRC_ALPHA = this.gl.ZERO;
          DST_ALPHA = this.gl.ONE;
          break;
      }
      this.gl.useProgram(shaderSet.shaderProgram);
      if (bufferData.vertex == null) {
        bufferData.vertex = this.gl.createBuffer();
      }
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, bufferData.vertex);
      this.gl.bufferData(
        this.gl.ARRAY_BUFFER,
        vertexArray,
        this.gl.DYNAMIC_DRAW
      );
      this.gl.enableVertexAttribArray(shaderSet.attributePositionLocation);
      this.gl.vertexAttribPointer(
        shaderSet.attributePositionLocation,
        2,
        this.gl.FLOAT,
        false,
        0,
        0
      );
      if (bufferData.uv == null) {
        bufferData.uv = this.gl.createBuffer();
      }
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, bufferData.uv);
      this.gl.bufferData(this.gl.ARRAY_BUFFER, uvArray, this.gl.DYNAMIC_DRAW);
      this.gl.enableVertexAttribArray(shaderSet.attributeTexCoordLocation);
      this.gl.vertexAttribPointer(
        shaderSet.attributeTexCoordLocation,
        2,
        this.gl.FLOAT,
        false,
        0,
        0
      );
      if (masked) {
        this.gl.activeTexture(this.gl.TEXTURE1);
        const tex = renderer.getClippingContextBufferForDraw().getClippingManager().getColorBuffer();
        this.gl.bindTexture(this.gl.TEXTURE_2D, tex);
        this.gl.uniform1i(shaderSet.samplerTexture1Location, 1);
        this.gl.uniformMatrix4fv(
          shaderSet.uniformClipMatrixLocation,
          false,
          renderer.getClippingContextBufferForDraw()._matrixForDraw.getArray()
        );
        const channelNo = renderer.getClippingContextBufferForDraw()._layoutChannelNo;
        const colorChannel = renderer.getClippingContextBufferForDraw().getClippingManager().getChannelFlagAsColor(channelNo);
        this.gl.uniform4f(
          shaderSet.uniformChannelFlagLocation,
          colorChannel.R,
          colorChannel.G,
          colorChannel.B,
          colorChannel.A
        );
      }
      this.gl.activeTexture(this.gl.TEXTURE0);
      this.gl.bindTexture(this.gl.TEXTURE_2D, textureId);
      this.gl.uniform1i(shaderSet.samplerTexture0Location, 0);
      this.gl.uniformMatrix4fv(
        shaderSet.uniformMatrixLocation,
        false,
        matrix4x4.getArray()
      );
      this.gl.uniform4f(
        shaderSet.uniformBaseColorLocation,
        baseColor.R,
        baseColor.G,
        baseColor.B,
        baseColor.A
      );
      this.gl.uniform4f(
        shaderSet.uniformMultiplyColorLocation,
        multiplyColor.R,
        multiplyColor.G,
        multiplyColor.B,
        multiplyColor.A
      );
      this.gl.uniform4f(
        shaderSet.uniformScreenColorLocation,
        screenColor.R,
        screenColor.G,
        screenColor.B,
        screenColor.A
      );
    }
    if (bufferData.index == null) {
      bufferData.index = this.gl.createBuffer();
    }
    this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, bufferData.index);
    this.gl.bufferData(
      this.gl.ELEMENT_ARRAY_BUFFER,
      indexArray,
      this.gl.DYNAMIC_DRAW
    );
    this.gl.blendFuncSeparate(SRC_COLOR, DST_COLOR, SRC_ALPHA, DST_ALPHA);
  }
  /**
   * シェーダープログラムを解放する
   */
  releaseShaderProgram() {
    for (let i = 0; i < this._shaderSets.getSize(); i++) {
      this.gl.deleteProgram(this._shaderSets.at(i).shaderProgram);
      this._shaderSets.at(i).shaderProgram = 0;
      this._shaderSets.set(i, void 0);
      this._shaderSets.set(i, null);
    }
  }
  /**
   * シェーダープログラムを初期化する
   * @param vertShaderSrc 頂点シェーダのソース
   * @param fragShaderSrc フラグメントシェーダのソース
   */
  generateShaders() {
    for (let i = 0; i < shaderCount; i++) {
      this._shaderSets.pushBack(new CubismShaderSet());
    }
    this._shaderSets.at(0).shaderProgram = this.loadShaderProgram(
      vertexShaderSrcSetupMask,
      fragmentShaderSrcsetupMask
    );
    this._shaderSets.at(1).shaderProgram = this.loadShaderProgram(
      vertexShaderSrc,
      fragmentShaderSrcPremultipliedAlpha
    );
    this._shaderSets.at(2).shaderProgram = this.loadShaderProgram(
      vertexShaderSrcMasked,
      fragmentShaderSrcMaskPremultipliedAlpha
    );
    this._shaderSets.at(3).shaderProgram = this.loadShaderProgram(
      vertexShaderSrcMasked,
      fragmentShaderSrcMaskInvertedPremultipliedAlpha
    );
    this._shaderSets.at(4).shaderProgram = this._shaderSets.at(1).shaderProgram;
    this._shaderSets.at(5).shaderProgram = this._shaderSets.at(2).shaderProgram;
    this._shaderSets.at(6).shaderProgram = this._shaderSets.at(3).shaderProgram;
    this._shaderSets.at(7).shaderProgram = this._shaderSets.at(1).shaderProgram;
    this._shaderSets.at(8).shaderProgram = this._shaderSets.at(2).shaderProgram;
    this._shaderSets.at(9).shaderProgram = this._shaderSets.at(3).shaderProgram;
    this._shaderSets.at(0).attributePositionLocation = this.gl.getAttribLocation(
      this._shaderSets.at(0).shaderProgram,
      "a_position"
    );
    this._shaderSets.at(0).attributeTexCoordLocation = this.gl.getAttribLocation(
      this._shaderSets.at(0).shaderProgram,
      "a_texCoord"
    );
    this._shaderSets.at(0).samplerTexture0Location = this.gl.getUniformLocation(
      this._shaderSets.at(0).shaderProgram,
      "s_texture0"
    );
    this._shaderSets.at(0).uniformClipMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(0).shaderProgram,
      "u_clipMatrix"
    );
    this._shaderSets.at(0).uniformChannelFlagLocation = this.gl.getUniformLocation(
      this._shaderSets.at(0).shaderProgram,
      "u_channelFlag"
    );
    this._shaderSets.at(0).uniformBaseColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(0).shaderProgram,
      "u_baseColor"
    );
    this._shaderSets.at(0).uniformMultiplyColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(0).shaderProgram,
      "u_multiplyColor"
    );
    this._shaderSets.at(0).uniformScreenColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(0).shaderProgram,
      "u_screenColor"
    );
    this._shaderSets.at(1).attributePositionLocation = this.gl.getAttribLocation(
      this._shaderSets.at(1).shaderProgram,
      "a_position"
    );
    this._shaderSets.at(1).attributeTexCoordLocation = this.gl.getAttribLocation(
      this._shaderSets.at(1).shaderProgram,
      "a_texCoord"
    );
    this._shaderSets.at(1).samplerTexture0Location = this.gl.getUniformLocation(
      this._shaderSets.at(1).shaderProgram,
      "s_texture0"
    );
    this._shaderSets.at(1).uniformMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(1).shaderProgram,
      "u_matrix"
    );
    this._shaderSets.at(1).uniformBaseColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(1).shaderProgram,
      "u_baseColor"
    );
    this._shaderSets.at(1).uniformMultiplyColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(1).shaderProgram,
      "u_multiplyColor"
    );
    this._shaderSets.at(1).uniformScreenColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(1).shaderProgram,
      "u_screenColor"
    );
    this._shaderSets.at(2).attributePositionLocation = this.gl.getAttribLocation(
      this._shaderSets.at(2).shaderProgram,
      "a_position"
    );
    this._shaderSets.at(2).attributeTexCoordLocation = this.gl.getAttribLocation(
      this._shaderSets.at(2).shaderProgram,
      "a_texCoord"
    );
    this._shaderSets.at(2).samplerTexture0Location = this.gl.getUniformLocation(
      this._shaderSets.at(2).shaderProgram,
      "s_texture0"
    );
    this._shaderSets.at(2).samplerTexture1Location = this.gl.getUniformLocation(
      this._shaderSets.at(2).shaderProgram,
      "s_texture1"
    );
    this._shaderSets.at(2).uniformMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(2).shaderProgram,
      "u_matrix"
    );
    this._shaderSets.at(2).uniformClipMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(2).shaderProgram,
      "u_clipMatrix"
    );
    this._shaderSets.at(2).uniformChannelFlagLocation = this.gl.getUniformLocation(
      this._shaderSets.at(2).shaderProgram,
      "u_channelFlag"
    );
    this._shaderSets.at(2).uniformBaseColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(2).shaderProgram,
      "u_baseColor"
    );
    this._shaderSets.at(2).uniformMultiplyColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(2).shaderProgram,
      "u_multiplyColor"
    );
    this._shaderSets.at(2).uniformScreenColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(2).shaderProgram,
      "u_screenColor"
    );
    this._shaderSets.at(3).attributePositionLocation = this.gl.getAttribLocation(
      this._shaderSets.at(3).shaderProgram,
      "a_position"
    );
    this._shaderSets.at(3).attributeTexCoordLocation = this.gl.getAttribLocation(
      this._shaderSets.at(3).shaderProgram,
      "a_texCoord"
    );
    this._shaderSets.at(3).samplerTexture0Location = this.gl.getUniformLocation(
      this._shaderSets.at(3).shaderProgram,
      "s_texture0"
    );
    this._shaderSets.at(3).samplerTexture1Location = this.gl.getUniformLocation(
      this._shaderSets.at(3).shaderProgram,
      "s_texture1"
    );
    this._shaderSets.at(3).uniformMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(3).shaderProgram,
      "u_matrix"
    );
    this._shaderSets.at(3).uniformClipMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(3).shaderProgram,
      "u_clipMatrix"
    );
    this._shaderSets.at(3).uniformChannelFlagLocation = this.gl.getUniformLocation(
      this._shaderSets.at(3).shaderProgram,
      "u_channelFlag"
    );
    this._shaderSets.at(3).uniformBaseColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(3).shaderProgram,
      "u_baseColor"
    );
    this._shaderSets.at(3).uniformMultiplyColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(3).shaderProgram,
      "u_multiplyColor"
    );
    this._shaderSets.at(3).uniformScreenColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(3).shaderProgram,
      "u_screenColor"
    );
    this._shaderSets.at(4).attributePositionLocation = this.gl.getAttribLocation(
      this._shaderSets.at(4).shaderProgram,
      "a_position"
    );
    this._shaderSets.at(4).attributeTexCoordLocation = this.gl.getAttribLocation(
      this._shaderSets.at(4).shaderProgram,
      "a_texCoord"
    );
    this._shaderSets.at(4).samplerTexture0Location = this.gl.getUniformLocation(
      this._shaderSets.at(4).shaderProgram,
      "s_texture0"
    );
    this._shaderSets.at(4).uniformMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(4).shaderProgram,
      "u_matrix"
    );
    this._shaderSets.at(4).uniformBaseColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(4).shaderProgram,
      "u_baseColor"
    );
    this._shaderSets.at(4).uniformMultiplyColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(4).shaderProgram,
      "u_multiplyColor"
    );
    this._shaderSets.at(4).uniformScreenColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(4).shaderProgram,
      "u_screenColor"
    );
    this._shaderSets.at(5).attributePositionLocation = this.gl.getAttribLocation(
      this._shaderSets.at(5).shaderProgram,
      "a_position"
    );
    this._shaderSets.at(5).attributeTexCoordLocation = this.gl.getAttribLocation(
      this._shaderSets.at(5).shaderProgram,
      "a_texCoord"
    );
    this._shaderSets.at(5).samplerTexture0Location = this.gl.getUniformLocation(
      this._shaderSets.at(5).shaderProgram,
      "s_texture0"
    );
    this._shaderSets.at(5).samplerTexture1Location = this.gl.getUniformLocation(
      this._shaderSets.at(5).shaderProgram,
      "s_texture1"
    );
    this._shaderSets.at(5).uniformMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(5).shaderProgram,
      "u_matrix"
    );
    this._shaderSets.at(5).uniformClipMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(5).shaderProgram,
      "u_clipMatrix"
    );
    this._shaderSets.at(5).uniformChannelFlagLocation = this.gl.getUniformLocation(
      this._shaderSets.at(5).shaderProgram,
      "u_channelFlag"
    );
    this._shaderSets.at(5).uniformBaseColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(5).shaderProgram,
      "u_baseColor"
    );
    this._shaderSets.at(5).uniformMultiplyColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(5).shaderProgram,
      "u_multiplyColor"
    );
    this._shaderSets.at(5).uniformScreenColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(5).shaderProgram,
      "u_screenColor"
    );
    this._shaderSets.at(6).attributePositionLocation = this.gl.getAttribLocation(
      this._shaderSets.at(6).shaderProgram,
      "a_position"
    );
    this._shaderSets.at(6).attributeTexCoordLocation = this.gl.getAttribLocation(
      this._shaderSets.at(6).shaderProgram,
      "a_texCoord"
    );
    this._shaderSets.at(6).samplerTexture0Location = this.gl.getUniformLocation(
      this._shaderSets.at(6).shaderProgram,
      "s_texture0"
    );
    this._shaderSets.at(6).samplerTexture1Location = this.gl.getUniformLocation(
      this._shaderSets.at(6).shaderProgram,
      "s_texture1"
    );
    this._shaderSets.at(6).uniformMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(6).shaderProgram,
      "u_matrix"
    );
    this._shaderSets.at(6).uniformClipMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(6).shaderProgram,
      "u_clipMatrix"
    );
    this._shaderSets.at(6).uniformChannelFlagLocation = this.gl.getUniformLocation(
      this._shaderSets.at(6).shaderProgram,
      "u_channelFlag"
    );
    this._shaderSets.at(6).uniformBaseColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(6).shaderProgram,
      "u_baseColor"
    );
    this._shaderSets.at(6).uniformMultiplyColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(6).shaderProgram,
      "u_multiplyColor"
    );
    this._shaderSets.at(6).uniformScreenColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(6).shaderProgram,
      "u_screenColor"
    );
    this._shaderSets.at(7).attributePositionLocation = this.gl.getAttribLocation(
      this._shaderSets.at(7).shaderProgram,
      "a_position"
    );
    this._shaderSets.at(7).attributeTexCoordLocation = this.gl.getAttribLocation(
      this._shaderSets.at(7).shaderProgram,
      "a_texCoord"
    );
    this._shaderSets.at(7).samplerTexture0Location = this.gl.getUniformLocation(
      this._shaderSets.at(7).shaderProgram,
      "s_texture0"
    );
    this._shaderSets.at(7).uniformMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(7).shaderProgram,
      "u_matrix"
    );
    this._shaderSets.at(7).uniformBaseColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(7).shaderProgram,
      "u_baseColor"
    );
    this._shaderSets.at(7).uniformMultiplyColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(7).shaderProgram,
      "u_multiplyColor"
    );
    this._shaderSets.at(7).uniformScreenColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(7).shaderProgram,
      "u_screenColor"
    );
    this._shaderSets.at(8).attributePositionLocation = this.gl.getAttribLocation(
      this._shaderSets.at(8).shaderProgram,
      "a_position"
    );
    this._shaderSets.at(8).attributeTexCoordLocation = this.gl.getAttribLocation(
      this._shaderSets.at(8).shaderProgram,
      "a_texCoord"
    );
    this._shaderSets.at(8).samplerTexture0Location = this.gl.getUniformLocation(
      this._shaderSets.at(8).shaderProgram,
      "s_texture0"
    );
    this._shaderSets.at(8).samplerTexture1Location = this.gl.getUniformLocation(
      this._shaderSets.at(8).shaderProgram,
      "s_texture1"
    );
    this._shaderSets.at(8).uniformMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(8).shaderProgram,
      "u_matrix"
    );
    this._shaderSets.at(8).uniformClipMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(8).shaderProgram,
      "u_clipMatrix"
    );
    this._shaderSets.at(8).uniformChannelFlagLocation = this.gl.getUniformLocation(
      this._shaderSets.at(8).shaderProgram,
      "u_channelFlag"
    );
    this._shaderSets.at(8).uniformBaseColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(8).shaderProgram,
      "u_baseColor"
    );
    this._shaderSets.at(8).uniformMultiplyColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(8).shaderProgram,
      "u_multiplyColor"
    );
    this._shaderSets.at(8).uniformScreenColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(8).shaderProgram,
      "u_screenColor"
    );
    this._shaderSets.at(9).attributePositionLocation = this.gl.getAttribLocation(
      this._shaderSets.at(9).shaderProgram,
      "a_position"
    );
    this._shaderSets.at(9).attributeTexCoordLocation = this.gl.getAttribLocation(
      this._shaderSets.at(9).shaderProgram,
      "a_texCoord"
    );
    this._shaderSets.at(9).samplerTexture0Location = this.gl.getUniformLocation(
      this._shaderSets.at(9).shaderProgram,
      "s_texture0"
    );
    this._shaderSets.at(9).samplerTexture1Location = this.gl.getUniformLocation(
      this._shaderSets.at(9).shaderProgram,
      "s_texture1"
    );
    this._shaderSets.at(9).uniformMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(9).shaderProgram,
      "u_matrix"
    );
    this._shaderSets.at(9).uniformClipMatrixLocation = this.gl.getUniformLocation(
      this._shaderSets.at(9).shaderProgram,
      "u_clipMatrix"
    );
    this._shaderSets.at(9).uniformChannelFlagLocation = this.gl.getUniformLocation(
      this._shaderSets.at(9).shaderProgram,
      "u_channelFlag"
    );
    this._shaderSets.at(9).uniformBaseColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(9).shaderProgram,
      "u_baseColor"
    );
    this._shaderSets.at(9).uniformMultiplyColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(9).shaderProgram,
      "u_multiplyColor"
    );
    this._shaderSets.at(9).uniformScreenColorLocation = this.gl.getUniformLocation(
      this._shaderSets.at(9).shaderProgram,
      "u_screenColor"
    );
  }
  /**
   * シェーダプログラムをロードしてアドレスを返す
   * @param vertexShaderSource    頂点シェーダのソース
   * @param fragmentShaderSource  フラグメントシェーダのソース
   * @return シェーダプログラムのアドレス
   */
  loadShaderProgram(vertexShaderSource, fragmentShaderSource) {
    let shaderProgram = this.gl.createProgram();
    let vertShader = this.compileShaderSource(
      this.gl.VERTEX_SHADER,
      vertexShaderSource
    );
    if (!vertShader) {
      CubismLogError("Vertex shader compile error!");
      return 0;
    }
    let fragShader = this.compileShaderSource(
      this.gl.FRAGMENT_SHADER,
      fragmentShaderSource
    );
    if (!fragShader) {
      CubismLogError("Vertex shader compile error!");
      return 0;
    }
    this.gl.attachShader(shaderProgram, vertShader);
    this.gl.attachShader(shaderProgram, fragShader);
    this.gl.linkProgram(shaderProgram);
    const linkStatus = this.gl.getProgramParameter(
      shaderProgram,
      this.gl.LINK_STATUS
    );
    if (!linkStatus) {
      CubismLogError("Failed to link program: {0}", shaderProgram);
      this.gl.deleteShader(vertShader);
      vertShader = 0;
      this.gl.deleteShader(fragShader);
      fragShader = 0;
      if (shaderProgram) {
        this.gl.deleteProgram(shaderProgram);
        shaderProgram = 0;
      }
      return 0;
    }
    this.gl.deleteShader(vertShader);
    this.gl.deleteShader(fragShader);
    return shaderProgram;
  }
  /**
   * シェーダープログラムをコンパイルする
   * @param shaderType シェーダタイプ(Vertex/Fragment)
   * @param shaderSource シェーダソースコード
   *
   * @return コンパイルされたシェーダープログラム
   */
  compileShaderSource(shaderType, shaderSource) {
    const source = shaderSource;
    const shader = this.gl.createShader(shaderType);
    this.gl.shaderSource(shader, source);
    this.gl.compileShader(shader);
    if (!shader) {
      const log = this.gl.getShaderInfoLog(shader);
      CubismLogError("Shader compile log: {0} ", log);
    }
    const status = this.gl.getShaderParameter(
      shader,
      this.gl.COMPILE_STATUS
    );
    if (!status) {
      this.gl.deleteShader(shader);
      return null;
    }
    return shader;
  }
  setGl(gl2) {
    this.gl = gl2;
  }
  // webglコンテキスト
};
var CubismShaderSet = class {
  // シェーダープログラムに渡す変数のアドレス（ScreenColor）
};
var ShaderNames = /* @__PURE__ */ ((ShaderNames2) => {
  ShaderNames2[ShaderNames2["ShaderNames_SetupMask"] = 0] = "ShaderNames_SetupMask";
  ShaderNames2[ShaderNames2["ShaderNames_NormalPremultipliedAlpha"] = 1] = "ShaderNames_NormalPremultipliedAlpha";
  ShaderNames2[ShaderNames2["ShaderNames_NormalMaskedPremultipliedAlpha"] = 2] = "ShaderNames_NormalMaskedPremultipliedAlpha";
  ShaderNames2[ShaderNames2["ShaderNames_NomralMaskedInvertedPremultipliedAlpha"] = 3] = "ShaderNames_NomralMaskedInvertedPremultipliedAlpha";
  ShaderNames2[ShaderNames2["ShaderNames_AddPremultipliedAlpha"] = 4] = "ShaderNames_AddPremultipliedAlpha";
  ShaderNames2[ShaderNames2["ShaderNames_AddMaskedPremultipliedAlpha"] = 5] = "ShaderNames_AddMaskedPremultipliedAlpha";
  ShaderNames2[ShaderNames2["ShaderNames_AddMaskedPremultipliedAlphaInverted"] = 6] = "ShaderNames_AddMaskedPremultipliedAlphaInverted";
  ShaderNames2[ShaderNames2["ShaderNames_MultPremultipliedAlpha"] = 7] = "ShaderNames_MultPremultipliedAlpha";
  ShaderNames2[ShaderNames2["ShaderNames_MultMaskedPremultipliedAlpha"] = 8] = "ShaderNames_MultMaskedPremultipliedAlpha";
  ShaderNames2[ShaderNames2["ShaderNames_MultMaskedPremultipliedAlphaInverted"] = 9] = "ShaderNames_MultMaskedPremultipliedAlphaInverted";
  return ShaderNames2;
})(ShaderNames || {});
var vertexShaderSrcSetupMask = "attribute vec4     a_position;attribute vec2     a_texCoord;varying vec2       v_texCoord;varying vec4       v_myPos;uniform mat4       u_clipMatrix;void main(){   gl_Position = u_clipMatrix * a_position;   v_myPos = u_clipMatrix * a_position;   v_texCoord = a_texCoord;   v_texCoord.y = 1.0 - v_texCoord.y;}";
var fragmentShaderSrcsetupMask = "precision mediump float;varying vec2       v_texCoord;varying vec4       v_myPos;uniform vec4       u_baseColor;uniform vec4       u_channelFlag;uniform sampler2D  s_texture0;void main(){   float isInside =        step(u_baseColor.x, v_myPos.x/v_myPos.w)       * step(u_baseColor.y, v_myPos.y/v_myPos.w)       * step(v_myPos.x/v_myPos.w, u_baseColor.z)       * step(v_myPos.y/v_myPos.w, u_baseColor.w);   gl_FragColor = u_channelFlag * texture2D(s_texture0, v_texCoord).a * isInside;}";
var vertexShaderSrc = "attribute vec4     a_position;attribute vec2     a_texCoord;varying vec2       v_texCoord;uniform mat4       u_matrix;void main(){   gl_Position = u_matrix * a_position;   v_texCoord = a_texCoord;   v_texCoord.y = 1.0 - v_texCoord.y;}";
var vertexShaderSrcMasked = "attribute vec4     a_position;attribute vec2     a_texCoord;varying vec2       v_texCoord;varying vec4       v_clipPos;uniform mat4       u_matrix;uniform mat4       u_clipMatrix;void main(){   gl_Position = u_matrix * a_position;   v_clipPos = u_clipMatrix * a_position;   v_texCoord = a_texCoord;   v_texCoord.y = 1.0 - v_texCoord.y;}";
var fragmentShaderSrcPremultipliedAlpha = "precision mediump float;varying vec2       v_texCoord;uniform vec4       u_baseColor;uniform sampler2D  s_texture0;uniform vec4       u_multiplyColor;uniform vec4       u_screenColor;void main(){   vec4 texColor = texture2D(s_texture0, v_texCoord);   texColor.rgb = texColor.rgb * u_multiplyColor.rgb;   texColor.rgb = (texColor.rgb + u_screenColor.rgb * texColor.a) - (texColor.rgb * u_screenColor.rgb);   vec4 color = texColor * u_baseColor;   gl_FragColor = vec4(color.rgb, color.a);}";
var fragmentShaderSrcMaskPremultipliedAlpha = "precision mediump float;varying vec2       v_texCoord;varying vec4       v_clipPos;uniform vec4       u_baseColor;uniform vec4       u_channelFlag;uniform sampler2D  s_texture0;uniform sampler2D  s_texture1;uniform vec4       u_multiplyColor;uniform vec4       u_screenColor;void main(){   vec4 texColor = texture2D(s_texture0, v_texCoord);   texColor.rgb = texColor.rgb * u_multiplyColor.rgb;   texColor.rgb = (texColor.rgb + u_screenColor.rgb * texColor.a) - (texColor.rgb * u_screenColor.rgb);   vec4 col_formask = texColor * u_baseColor;   vec4 clipMask = (1.0 - texture2D(s_texture1, v_clipPos.xy / v_clipPos.w)) * u_channelFlag;   float maskVal = clipMask.r + clipMask.g + clipMask.b + clipMask.a;   col_formask = col_formask * maskVal;   gl_FragColor = col_formask;}";
var fragmentShaderSrcMaskInvertedPremultipliedAlpha = "precision mediump float;varying vec2      v_texCoord;varying vec4      v_clipPos;uniform sampler2D s_texture0;uniform sampler2D s_texture1;uniform vec4      u_channelFlag;uniform vec4      u_baseColor;uniform vec4      u_multiplyColor;uniform vec4      u_screenColor;void main(){   vec4 texColor = texture2D(s_texture0, v_texCoord);   texColor.rgb = texColor.rgb * u_multiplyColor.rgb;   texColor.rgb = (texColor.rgb + u_screenColor.rgb * texColor.a) - (texColor.rgb * u_screenColor.rgb);   vec4 col_formask = texColor * u_baseColor;   vec4 clipMask = (1.0 - texture2D(s_texture1, v_clipPos.xy / v_clipPos.w)) * u_channelFlag;   float maskVal = clipMask.r + clipMask.g + clipMask.b + clipMask.a;   col_formask = col_formask * (1.0 - maskVal);   gl_FragColor = col_formask;}";
var CubismRenderer_WebGL = class extends CubismRenderer {
  /**
   * レンダラの初期化処理を実行する
   * 引数に渡したモデルからレンダラの初期化処理に必要な情報を取り出すことができる
   *
   * @param model モデルのインスタンス
   */
  initialize(model) {
    if (model.isUsingMasking()) {
      this._clippingManager = new CubismClippingManager_WebGL();
      this._clippingManager.initialize(
        model,
        model.getDrawableCount(),
        model.getDrawableMasks(),
        model.getDrawableMaskCounts()
      );
    }
    this._sortedDrawableIndexList.resize(model.getDrawableCount(), 0);
    super.initialize(model);
  }
  /**
   * WebGLテクスチャのバインド処理
   * CubismRendererにテクスチャを設定し、CubismRenderer内でその画像を参照するためのIndex値を戻り値とする
   * @param modelTextureNo セットするモデルテクスチャの番号
   * @param glTextureNo WebGLテクスチャの番号
   */
  bindTexture(modelTextureNo, glTexture) {
    this._textures.setValue(modelTextureNo, glTexture);
  }
  /**
   * WebGLにバインドされたテクスチャのリストを取得する
   * @return テクスチャのリスト
   */
  getBindedTextures() {
    return this._textures;
  }
  /**
   * クリッピングマスクバッファのサイズを設定する
   * マスク用のFrameBufferを破棄、再作成する為処理コストは高い
   * @param size クリッピングマスクバッファのサイズ
   */
  setClippingMaskBufferSize(size) {
    this._clippingManager.release();
    this._clippingManager = void 0;
    this._clippingManager = null;
    this._clippingManager = new CubismClippingManager_WebGL();
    this._clippingManager.setClippingMaskBufferSize(size);
    this._clippingManager.initialize(
      this.getModel(),
      this.getModel().getDrawableCount(),
      this.getModel().getDrawableMasks(),
      this.getModel().getDrawableMaskCounts()
    );
  }
  /**
   * クリッピングマスクバッファのサイズを取得する
   * @return クリッピングマスクバッファのサイズ
   */
  getClippingMaskBufferSize() {
    return this._clippingManager.getClippingMaskBufferSize();
  }
  /**
   * コンストラクタ
   */
  constructor() {
    super();
    this._clippingContextBufferForMask = null;
    this._clippingContextBufferForDraw = null;
    this._clippingManager = new CubismClippingManager_WebGL();
    this.firstDraw = true;
    this._textures = new csmMap();
    this._sortedDrawableIndexList = new csmVector();
    this._bufferData = {
      vertex: null,
      uv: null,
      index: null
    };
    this._textures.prepareCapacity(32, true);
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    this._clippingManager.release();
    this._clippingManager = void 0;
    this._clippingManager = null;
    this.gl.deleteBuffer(this._bufferData.vertex);
    this._bufferData.vertex = null;
    this.gl.deleteBuffer(this._bufferData.uv);
    this._bufferData.uv = null;
    this.gl.deleteBuffer(this._bufferData.index);
    this._bufferData.index = null;
    this._bufferData = null;
    this._textures = null;
  }
  /**
   * モデルを描画する実際の処理
   */
  doDrawModel() {
    if (this._clippingManager != null) {
      this.preDraw();
      this._clippingManager.setupClippingContext(this.getModel(), this);
    }
    this.preDraw();
    const drawableCount = this.getModel().getDrawableCount();
    const renderOrder = this.getModel().getDrawableRenderOrders();
    for (let i = 0; i < drawableCount; ++i) {
      const order = renderOrder[i];
      this._sortedDrawableIndexList.set(order, i);
    }
    for (let i = 0; i < drawableCount; ++i) {
      const drawableIndex = this._sortedDrawableIndexList.at(i);
      if (!this.getModel().getDrawableDynamicFlagIsVisible(drawableIndex)) {
        continue;
      }
      this.setClippingContextBufferForDraw(
        this._clippingManager != null ? this._clippingManager.getClippingContextListForDraw().at(drawableIndex) : null
      );
      this.setIsCulling(this.getModel().getDrawableCulling(drawableIndex));
      this.drawMesh(
        this.getModel().getDrawableTextureIndex(drawableIndex),
        this.getModel().getDrawableVertexIndexCount(drawableIndex),
        this.getModel().getDrawableVertexCount(drawableIndex),
        this.getModel().getDrawableVertexIndices(drawableIndex),
        this.getModel().getDrawableVertices(drawableIndex),
        this.getModel().getDrawableVertexUvs(drawableIndex),
        this.getModel().getMultiplyColor(drawableIndex),
        this.getModel().getScreenColor(drawableIndex),
        this.getModel().getDrawableOpacity(drawableIndex),
        this.getModel().getDrawableBlendMode(drawableIndex),
        this.getModel().getDrawableInvertedMaskBit(drawableIndex)
      );
    }
  }
  /**
   * [オーバーライド]
   * 描画オブジェクト（アートメッシュ）を描画する。
   * ポリゴンメッシュとテクスチャ番号をセットで渡す。
   * @param textureNo 描画するテクスチャ番号
   * @param indexCount 描画オブジェクトのインデックス値
   * @param vertexCount ポリゴンメッシュの頂点数
   * @param indexArray ポリゴンメッシュのインデックス配列
   * @param vertexArray ポリゴンメッシュの頂点配列
   * @param uvArray uv配列
   * @param opacity 不透明度
   * @param colorBlendMode カラー合成タイプ
   * @param invertedMask マスク使用時のマスクの反転使用
   */
  drawMesh(textureNo, indexCount, vertexCount, indexArray, vertexArray, uvArray, multiplyColor, screenColor, opacity, colorBlendMode, invertedMask) {
    if (this.isCulling()) {
      this.gl.enable(this.gl.CULL_FACE);
    } else {
      this.gl.disable(this.gl.CULL_FACE);
    }
    this.gl.frontFace(this.gl.CCW);
    const modelColorRGBA = this.getModelColor();
    if (this.getClippingContextBufferForMask() == null) {
      modelColorRGBA.A *= opacity;
      if (this.isPremultipliedAlpha()) {
        modelColorRGBA.R *= modelColorRGBA.A;
        modelColorRGBA.G *= modelColorRGBA.A;
        modelColorRGBA.B *= modelColorRGBA.A;
      }
    }
    let drawtexture;
    if (this._textures.getValue(textureNo) != null) {
      drawtexture = this._textures.getValue(textureNo);
    } else {
      drawtexture = null;
    }
    CubismShader_WebGL.getInstance().setupShaderProgram(
      this,
      drawtexture,
      vertexCount,
      vertexArray,
      indexArray,
      uvArray,
      this._bufferData,
      opacity,
      colorBlendMode,
      modelColorRGBA,
      multiplyColor,
      screenColor,
      this.isPremultipliedAlpha(),
      this.getMvpMatrix(),
      invertedMask
    );
    this.gl.drawElements(
      this.gl.TRIANGLES,
      indexCount,
      this.gl.UNSIGNED_SHORT,
      0
    );
    this.gl.useProgram(null);
    this.setClippingContextBufferForDraw(null);
    this.setClippingContextBufferForMask(null);
  }
  /**
   * レンダラが保持する静的なリソースを解放する
   * WebGLの静的なシェーダープログラムを解放する
   */
  static doStaticRelease() {
    CubismShader_WebGL.deleteInstance();
  }
  /**
   * レンダーステートを設定する
   * @param fbo アプリケーション側で指定しているフレームバッファ
   * @param viewport ビューポート
   */
  setRenderState(fbo, viewport) {
    s_fbo = fbo;
    s_viewport = viewport;
  }
  /**
   * 描画開始時の追加処理
   * モデルを描画する前にクリッピングマスクに必要な処理を実装している
   */
  preDraw() {
    if (this.firstDraw) {
      this.firstDraw = false;
    }
    this.gl.disable(this.gl.SCISSOR_TEST);
    this.gl.disable(this.gl.STENCIL_TEST);
    this.gl.disable(this.gl.DEPTH_TEST);
    this.gl.frontFace(this.gl.CW);
    this.gl.enable(this.gl.BLEND);
    this.gl.colorMask(true, true, true, true);
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, null);
    this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, null);
    if (this.getAnisotropy() > 0 && this._extension) {
      for (let i = 0; i < this._textures.getSize(); ++i) {
        this.gl.bindTexture(this.gl.TEXTURE_2D, this._textures.getValue(i));
        this.gl.texParameterf(
          this.gl.TEXTURE_2D,
          this._extension.TEXTURE_MAX_ANISOTROPY_EXT,
          this.getAnisotropy()
        );
      }
    }
  }
  /**
   * マスクテクスチャに描画するクリッピングコンテキストをセットする
   */
  setClippingContextBufferForMask(clip) {
    this._clippingContextBufferForMask = clip;
  }
  /**
   * マスクテクスチャに描画するクリッピングコンテキストを取得する
   * @return マスクテクスチャに描画するクリッピングコンテキスト
   */
  getClippingContextBufferForMask() {
    return this._clippingContextBufferForMask;
  }
  /**
   * 画面上に描画するクリッピングコンテキストをセットする
   */
  setClippingContextBufferForDraw(clip) {
    this._clippingContextBufferForDraw = clip;
  }
  /**
   * 画面上に描画するクリッピングコンテキストを取得する
   * @return 画面上に描画するクリッピングコンテキスト
   */
  getClippingContextBufferForDraw() {
    return this._clippingContextBufferForDraw;
  }
  /**
   * glの設定
   */
  startUp(gl2) {
    this.gl = gl2;
    this._clippingManager.setGL(gl2);
    CubismShader_WebGL.getInstance().setGl(gl2);
    this._extension = this.gl.getExtension("EXT_texture_filter_anisotropic") || this.gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic") || this.gl.getExtension("MOZ_EXT_texture_filter_anisotropic");
  }
  // webglコンテキスト
};
CubismRenderer.staticRelease = () => {
  CubismRenderer_WebGL.doStaticRelease();
};
var Live2DCubismFramework33;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismClippingContext = CubismClippingContext;
  Live2DCubismFramework40.CubismClippingManager_WebGL = CubismClippingManager_WebGL;
  Live2DCubismFramework40.CubismRenderTextureResource = CubismRenderTextureResource;
  Live2DCubismFramework40.CubismRenderer_WebGL = CubismRenderer_WebGL;
  Live2DCubismFramework40.CubismShaderSet = CubismShaderSet;
  Live2DCubismFramework40.CubismShader_WebGL = CubismShader_WebGL;
  Live2DCubismFramework40.ShaderNames = ShaderNames;
})(Live2DCubismFramework33 || (Live2DCubismFramework33 = {}));

// miniprogram/pages/src1/model/cubismmodel.ts
var DrawableColorData = class {
  constructor() {
    this.isOverwritten = false;
    this.Color = new CubismTextureColor();
  }
};
var CubismModel = class {
  /**
   * モデルのパラメータの更新
   */
  update() {
    this._model.update();
    this._model.drawables.resetDynamicFlags();
  }
  /**
   * キャンバスの幅を取得する
   */
  getCanvasWidth() {
    if (this._model == null) {
      return 0;
    }
    return this._model.canvasinfo.CanvasWidth / this._model.canvasinfo.PixelsPerUnit;
  }
  /**
   * キャンバスの高さを取得する
   */
  getCanvasHeight() {
    if (this._model == null) {
      return 0;
    }
    return this._model.canvasinfo.CanvasHeight / this._model.canvasinfo.PixelsPerUnit;
  }
  /**
   * パラメータを保存する
   */
  saveParameters() {
    const parameterCount = this._model.parameters.count;
    const savedParameterCount = this._savedParameters.getSize();
    for (let i = 0; i < parameterCount; ++i) {
      if (i < savedParameterCount) {
        this._savedParameters.set(i, this._parameterValues[i]);
      } else {
        this._savedParameters.pushBack(this._parameterValues[i]);
      }
    }
  }
  /**
   * 乗算色を取得する
   * @param index Drawablesのインデックス
   * @returns 指定したdrawableの乗算色(RGBA)
   */
  getMultiplyColor(index) {
    if (this.getOverwriteFlagForModelMultiplyColors() || this.getOverwriteFlagForDrawableMultiplyColors(index)) {
      return this._userMultiplyColors.at(index).Color;
    }
    const color = this.getDrawableMultiplyColor(index);
    return color;
  }
  /**
   * スクリーン色を取得する
   * @param index Drawablesのインデックス
   * @returns 指定したdrawableのスクリーン色(RGBA)
   */
  getScreenColor(index) {
    if (this.getOverwriteFlagForModelScreenColors() || this.getOverwriteFlagForDrawableScreenColors(index)) {
      return this._userScreenColors.at(index).Color;
    }
    const color = this.getDrawableScreenColor(index);
    return color;
  }
  /**
   * 乗算色をセットする
   * @param index Drawablesのインデックス
   * @param color 設定する乗算色(CubismTextureColor)
   */
  setMultiplyColorByTextureColor(index, color) {
    this.setMultiplyColorByRGBA(index, color.R, color.G, color.B, color.A);
  }
  /**
   * 乗算色をセットする
   * @param index Drawablesのインデックス
   * @param r 設定する乗算色のR値
   * @param g 設定する乗算色のG値
   * @param b 設定する乗算色のB値
   * @param a 設定する乗算色のA値
   */
  setMultiplyColorByRGBA(index, r, g, b, a = 1) {
    this._userMultiplyColors.at(index).Color.R = r;
    this._userMultiplyColors.at(index).Color.G = g;
    this._userMultiplyColors.at(index).Color.B = b;
    this._userMultiplyColors.at(index).Color.A = a;
  }
  /**
   * スクリーン色をセットする
   * @param index Drawablesのインデックス
   * @param color 設定するスクリーン色(CubismTextureColor)
   */
  setScreenColorByTextureColor(index, color) {
    this.setScreenColorByRGBA(index, color.R, color.G, color.B, color.A);
  }
  /**
   * スクリーン色をセットする
   * @param index Drawablesのインデックス
   * @param r 設定するスクリーン色のR値
   * @param g 設定するスクリーン色のG値
   * @param b 設定するスクリーン色のB値
   * @param a 設定するスクリーン色のA値
   */
  setScreenColorByRGBA(index, r, g, b, a = 1) {
    this._userScreenColors.at(index).Color.R = r;
    this._userScreenColors.at(index).Color.G = g;
    this._userScreenColors.at(index).Color.B = b;
    this._userScreenColors.at(index).Color.A = a;
  }
  /**
   * SDKから指定したモデルの乗算色を上書きするか
   * @returns true -> SDKからの情報を優先する
   *          false -> モデルに設定されている色情報を使用
   */
  getOverwriteFlagForModelMultiplyColors() {
    return this._isOverwrittenModelMultiplyColors;
  }
  /**
   * SDKから指定したモデルのスクリーン色を上書きするか
   * @returns true -> SDKからの情報を優先する
   *          false -> モデルに設定されている色情報を使用
   */
  getOverwriteFlagForModelScreenColors() {
    return this._isOverwrittenModelScreenColors;
  }
  /**
   * SDKから指定したモデルの乗算色を上書きするかセットする
   * @param value true -> SDKからの情報を優先する
   *              false -> モデルに設定されている色情報を使用
   */
  setOverwriteFlagForModelMultiplyColors(value) {
    this._isOverwrittenModelMultiplyColors = value;
  }
  /**
   * SDKから指定したモデルのスクリーン色を上書きするかセットする
   * @param value true -> SDKからの情報を優先する
   *              false -> モデルに設定されている色情報を使用
   */
  setOverwriteFlagForModelScreenColors(value) {
    this._isOverwrittenModelScreenColors = value;
  }
  /**
   * SDKから指定したDrawableIndexの乗算色を上書きするか
   * @returns true -> SDKからの情報を優先する
   *          false -> モデルに設定されている色情報を使用
   */
  getOverwriteFlagForDrawableMultiplyColors(drawableindex) {
    return this._userMultiplyColors.at(drawableindex).isOverwritten;
  }
  /**
   * SDKから指定したDrawableIndexのスクリーン色を上書きするか
   * @returns true -> SDKからの情報を優先する
   *          false -> モデルに設定されている色情報を使用
   */
  getOverwriteFlagForDrawableScreenColors(drawableindex) {
    return this._userMultiplyColors.at(drawableindex).isOverwritten;
  }
  /**
   * SDKから指定したDrawableIndexの乗算色を上書きするかセットする
   * @param value true -> SDKからの情報を優先する
   *              false -> モデルに設定されている色情報を使用
   */
  setOverwriteFlagForDrawableMultiplyColors(drawableindex, value) {
    this._userMultiplyColors.at(drawableindex).isOverwritten = value;
  }
  /**
   * SDKから指定したDrawableIndexのスクリーン色を上書きするかセットする
   * @param value true -> SDKからの情報を優先する
   *              false -> モデルに設定されている色情報を使用
   */
  setOverwriteFlagForDrawableScreenColors(drawableindex, value) {
    this._userScreenColors.at(drawableindex).isOverwritten = value;
  }
  /**
   * モデルを取得
   */
  getModel() {
    return this._model;
  }
  /**
   * パーツのインデックスを取得
   * @param partId パーツのID
   * @return パーツのインデックス
   */
  getPartIndex(partId) {
    let partIndex;
    const partCount = this._model.parts.count;
    for (partIndex = 0; partIndex < partCount; ++partIndex) {
      if (partId == this._partIds.at(partIndex)) {
        return partIndex;
      }
    }
    if (this._notExistPartId.isExist(partId)) {
      return this._notExistPartId.getValue(partId);
    }
    partIndex = partCount + this._notExistPartId.getSize();
    this._notExistPartId.setValue(partId, partIndex);
    this._notExistPartOpacities.appendKey(partIndex);
    return partIndex;
  }
  /**
   * パーツの個数の取得
   * @return パーツの個数
   */
  getPartCount() {
    const partCount = this._model.parts.count;
    return partCount;
  }
  /**
   * パーツの不透明度の設定(Index)
   * @param partIndex パーツのインデックス
   * @param opacity 不透明度
   */
  setPartOpacityByIndex(partIndex, opacity) {
    if (this._notExistPartOpacities.isExist(partIndex)) {
      this._notExistPartOpacities.setValue(partIndex, opacity);
      return;
    }
    CSM_ASSERT(0 <= partIndex && partIndex < this.getPartCount());
    this._partOpacities[partIndex] = opacity;
  }
  /**
   * パーツの不透明度の設定(Id)
   * @param partId パーツのID
   * @param opacity パーツの不透明度
   */
  setPartOpacityById(partId, opacity) {
    const index = this.getPartIndex(partId);
    if (index < 0) {
      return;
    }
    this.setPartOpacityByIndex(index, opacity);
  }
  /**
   * パーツの不透明度の取得(index)
   * @param partIndex パーツのインデックス
   * @return パーツの不透明度
   */
  getPartOpacityByIndex(partIndex) {
    if (this._notExistPartOpacities.isExist(partIndex)) {
      return this._notExistPartOpacities.getValue(partIndex);
    }
    CSM_ASSERT(0 <= partIndex && partIndex < this.getPartCount());
    return this._partOpacities[partIndex];
  }
  /**
   * パーツの不透明度の取得(id)
   * @param partId パーツのＩｄ
   * @return パーツの不透明度
   */
  getPartOpacityById(partId) {
    const index = this.getPartIndex(partId);
    if (index < 0) {
      return 0;
    }
    return this.getPartOpacityByIndex(index);
  }
  /**
   * パラメータのインデックスの取得
   * @param パラメータID
   * @return パラメータのインデックス
   */
  getParameterIndex(parameterId) {
    let parameterIndex;
    const idCount = this._model.parameters.count;
    for (parameterIndex = 0; parameterIndex < idCount; ++parameterIndex) {
      if (parameterId != this._parameterIds.at(parameterIndex)) {
        continue;
      }
      return parameterIndex;
    }
    if (this._notExistParameterId.isExist(parameterId)) {
      return this._notExistParameterId.getValue(parameterId);
    }
    parameterIndex = this._model.parameters.count + this._notExistParameterId.getSize();
    this._notExistParameterId.setValue(parameterId, parameterIndex);
    this._notExistParameterValues.appendKey(parameterIndex);
    return parameterIndex;
  }
  /**
   * パラメータの個数の取得
   * @return パラメータの個数
   */
  getParameterCount() {
    return this._model.parameters.count;
  }
  /**
   * パラメータの種類の取得
   * @param parameterIndex パラメータのインデックス
   * @return csmParameterType_Normal -> 通常のパラメータ
   *          csmParameterType_BlendShape -> ブレンドシェイプパラメータ
   */
  getParameterType(parameterIndex) {
    return this._model.parameters.types[parameterIndex];
  }
  /**
   * パラメータの最大値の取得
   * @param parameterIndex パラメータのインデックス
   * @return パラメータの最大値
   */
  getParameterMaximumValue(parameterIndex) {
    return this._model.parameters.maximumValues[parameterIndex];
  }
  /**
   * パラメータの最小値の取得
   * @param parameterIndex パラメータのインデックス
   * @return パラメータの最小値
   */
  getParameterMinimumValue(parameterIndex) {
    return this._model.parameters.minimumValues[parameterIndex];
  }
  /**
   * パラメータのデフォルト値の取得
   * @param parameterIndex パラメータのインデックス
   * @return パラメータのデフォルト値
   */
  getParameterDefaultValue(parameterIndex) {
    return this._model.parameters.defaultValues[parameterIndex];
  }
  /**
   * パラメータの値の取得
   * @param parameterIndex    パラメータのインデックス
   * @return パラメータの値
   */
  getParameterValueByIndex(parameterIndex) {
    if (this._notExistParameterValues.isExist(parameterIndex)) {
      return this._notExistParameterValues.getValue(parameterIndex);
    }
    CSM_ASSERT(
      0 <= parameterIndex && parameterIndex < this.getParameterCount()
    );
    return this._parameterValues[parameterIndex];
  }
  /**
   * パラメータの値の取得
   * @param parameterId    パラメータのID
   * @return パラメータの値
   */
  getParameterValueById(parameterId) {
    const parameterIndex = this.getParameterIndex(parameterId);
    return this.getParameterValueByIndex(parameterIndex);
  }
  /**
   * パラメータの値の設定
   * @param parameterIndex パラメータのインデックス
   * @param value パラメータの値
   * @param weight 重み
   */
  setParameterValueByIndex(parameterIndex, value, weight = 1) {
    if (this._notExistParameterValues.isExist(parameterIndex)) {
      this._notExistParameterValues.setValue(
        parameterIndex,
        weight == 1 ? value : this._notExistParameterValues.getValue(parameterIndex) * (1 - weight) + value * weight
      );
      return;
    }
    CSM_ASSERT(
      0 <= parameterIndex && parameterIndex < this.getParameterCount()
    );
    if (this._model.parameters.maximumValues[parameterIndex] < value) {
      value = this._model.parameters.maximumValues[parameterIndex];
    }
    if (this._model.parameters.minimumValues[parameterIndex] > value) {
      value = this._model.parameters.minimumValues[parameterIndex];
    }
    this._parameterValues[parameterIndex] = weight == 1 ? value : this._parameterValues[parameterIndex] = this._parameterValues[parameterIndex] * (1 - weight) + value * weight;
  }
  /**
   * パラメータの値の設定
   * @param parameterId パラメータのID
   * @param value パラメータの値
   * @param weight 重み
   */
  setParameterValueById(parameterId, value, weight = 1) {
    const index = this.getParameterIndex(parameterId);
    this.setParameterValueByIndex(index, value, weight);
  }
  /**
   * パラメータの値の加算(index)
   * @param parameterIndex パラメータインデックス
   * @param value 加算する値
   * @param weight 重み
   */
  addParameterValueByIndex(parameterIndex, value, weight = 1) {
    this.setParameterValueByIndex(
      parameterIndex,
      this.getParameterValueByIndex(parameterIndex) + value * weight
    );
  }
  /**
   * パラメータの値の加算(id)
   * @param parameterId パラメータＩＤ
   * @param value 加算する値
   * @param weight 重み
   */
  addParameterValueById(parameterId, value, weight = 1) {
    const index = this.getParameterIndex(parameterId);
    this.addParameterValueByIndex(index, value, weight);
  }
  /**
   * パラメータの値の乗算
   * @param parameterId パラメータのID
   * @param value 乗算する値
   * @param weight 重み
   */
  multiplyParameterValueById(parameterId, value, weight = 1) {
    const index = this.getParameterIndex(parameterId);
    this.multiplyParameterValueByIndex(index, value, weight);
  }
  /**
   * パラメータの値の乗算
   * @param parameterIndex パラメータのインデックス
   * @param value 乗算する値
   * @param weight 重み
   */
  multiplyParameterValueByIndex(parameterIndex, value, weight = 1) {
    this.setParameterValueByIndex(
      parameterIndex,
      this.getParameterValueByIndex(parameterIndex) * (1 + (value - 1) * weight)
    );
  }
  /**
   * Drawableのインデックスの取得
   * @param drawableId DrawableのID
   * @return Drawableのインデックス
   */
  getDrawableIndex(drawableId) {
    const drawableCount = this._model.drawables.count;
    for (let drawableIndex = 0; drawableIndex < drawableCount; ++drawableIndex) {
      if (this._drawableIds.at(drawableIndex) == drawableId) {
        return drawableIndex;
      }
    }
    return -1;
  }
  /**
   * Drawableの個数の取得
   * @return drawableの個数
   */
  getDrawableCount() {
    const drawableCount = this._model.drawables.count;
    return drawableCount;
  }
  /**
   * DrawableのIDを取得する
   * @param drawableIndex Drawableのインデックス
   * @return drawableのID
   */
  getDrawableId(drawableIndex) {
    const parameterIds = this._model.drawables.ids;
    return CubismFramework.getIdManager().getId(parameterIds[drawableIndex]);
  }
  /**
   * Drawableの描画順リストの取得
   * @return Drawableの描画順リスト
   */
  getDrawableRenderOrders() {
    const renderOrders = this._model.drawables.renderOrders;
    return renderOrders;
  }
  /**
   * @deprecated
   * 関数名が誤っていたため、代替となる getDrawableTextureIndex を追加し、この関数は非推奨となりました。
   *
   * Drawableのテクスチャインデックスリストの取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableのテクスチャインデックスリスト
   */
  getDrawableTextureIndices(drawableIndex) {
    return this.getDrawableTextureIndex(drawableIndex);
  }
  /**
   * Drawableのテクスチャインデックスの取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableのテクスチャインデックス
   */
  getDrawableTextureIndex(drawableIndex) {
    const textureIndices = this._model.drawables.textureIndices;
    return textureIndices[drawableIndex];
  }
  /**
   * DrawableのVertexPositionsの変化情報の取得
   *
   * 直近のCubismModel.update関数でDrawableの頂点情報が変化したかを取得する。
   *
   * @param   drawableIndex   Drawableのインデックス
   * @retval  true    Drawableの頂点情報が直近のCubismModel.update関数で変化した
   * @retval  false   Drawableの頂点情報が直近のCubismModel.update関数で変化していない
   */
  getDrawableDynamicFlagVertexPositionsDidChange(drawableIndex) {
    const dynamicFlags = this._model.drawables.dynamicFlags;
    return Live2DCubismCore.Utils.hasVertexPositionsDidChangeBit(
      dynamicFlags[drawableIndex]
    );
  }
  /**
   * Drawableの頂点インデックスの個数の取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableの頂点インデックスの個数
   */
  getDrawableVertexIndexCount(drawableIndex) {
    const indexCounts = this._model.drawables.indexCounts;
    return indexCounts[drawableIndex];
  }
  /**
   * Drawableの頂点の個数の取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableの頂点の個数
   */
  getDrawableVertexCount(drawableIndex) {
    const vertexCounts = this._model.drawables.vertexCounts;
    return vertexCounts[drawableIndex];
  }
  /**
   * Drawableの頂点リストの取得
   * @param drawableIndex drawableのインデックス
   * @return drawableの頂点リスト
   */
  getDrawableVertices(drawableIndex) {
    return this.getDrawableVertexPositions(drawableIndex);
  }
  /**
   * Drawableの頂点インデックスリストの取得
   * @param drarableIndex Drawableのインデックス
   * @return drawableの頂点インデックスリスト
   */
  getDrawableVertexIndices(drawableIndex) {
    const indicesArray = this._model.drawables.indices;
    return indicesArray[drawableIndex];
  }
  /**
   * Drawableの頂点リストの取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableの頂点リスト
   */
  getDrawableVertexPositions(drawableIndex) {
    const verticesArray = this._model.drawables.vertexPositions;
    return verticesArray[drawableIndex];
  }
  /**
   * Drawableの頂点のUVリストの取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableの頂点UVリスト
   */
  getDrawableVertexUvs(drawableIndex) {
    const uvsArray = this._model.drawables.vertexUvs;
    return uvsArray[drawableIndex];
  }
  /**
   * Drawableの不透明度の取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableの不透明度
   */
  getDrawableOpacity(drawableIndex) {
    const opacities = this._model.drawables.opacities;
    return opacities[drawableIndex];
  }
  /**
   * Drawableの乗算色の取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableの乗算色(RGBA)
   * スクリーン色はRGBAで取得されるが、Aは必ず0
   */
  getDrawableMultiplyColor(drawableIndex) {
    const multiplyColors = this._model.drawables.multiplyColors;
    const index = drawableIndex * 4;
    const multiplyColor = new CubismTextureColor();
    multiplyColor.R = multiplyColors[index];
    multiplyColor.G = multiplyColors[index + 1];
    multiplyColor.B = multiplyColors[index + 2];
    multiplyColor.A = multiplyColors[index + 3];
    return multiplyColor;
  }
  /**
   * Drawableのスクリーン色の取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableのスクリーン色(RGBA)
   * スクリーン色はRGBAで取得されるが、Aは必ず0
   */
  getDrawableScreenColor(drawableIndex) {
    const screenColors = this._model.drawables.screenColors;
    const index = drawableIndex * 4;
    const screenColor = new CubismTextureColor();
    screenColor.R = screenColors[index];
    screenColor.G = screenColors[index + 1];
    screenColor.B = screenColors[index + 2];
    screenColor.A = screenColors[index + 3];
    return screenColor;
  }
  /**
   * Drawableの親パーツのインデックスの取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableの親パーツのインデックス
   */
  getDrawableParentPartIndex(drawableIndex) {
    return this._model.drawables.parentPartIndices[drawableIndex];
  }
  /**
   * Drawableのカリング情報の取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableのカリング情報
   */
  getDrawableCulling(drawableIndex) {
    const constantFlags = this._model.drawables.constantFlags;
    return !Live2DCubismCore.Utils.hasIsDoubleSidedBit(
      constantFlags[drawableIndex]
    );
  }
  /**
   * Drawableのブレンドモードを取得
   * @param drawableIndex Drawableのインデックス
   * @return drawableのブレンドモード
   */
  getDrawableBlendMode(drawableIndex) {
    const constantFlags = this._model.drawables.constantFlags;
    return Live2DCubismCore.Utils.hasBlendAdditiveBit(
      constantFlags[drawableIndex]
    ) ? 1 /* CubismBlendMode_Additive */ : Live2DCubismCore.Utils.hasBlendMultiplicativeBit(
      constantFlags[drawableIndex]
    ) ? 2 /* CubismBlendMode_Multiplicative */ : 0 /* CubismBlendMode_Normal */;
  }
  /**
   * Drawableのマスクの反転使用の取得
   *
   * Drawableのマスク使用時の反転設定を取得する。
   * マスクを使用しない場合は無視される。
   *
   * @param drawableIndex Drawableのインデックス
   * @return Drawableの反転設定
   */
  getDrawableInvertedMaskBit(drawableIndex) {
    const constantFlags = this._model.drawables.constantFlags;
    return Live2DCubismCore.Utils.hasIsInvertedMaskBit(
      constantFlags[drawableIndex]
    );
  }
  /**
   * Drawableのクリッピングマスクリストの取得
   * @return Drawableのクリッピングマスクリスト
   */
  getDrawableMasks() {
    const masks = this._model.drawables.masks;
    return masks;
  }
  /**
   * Drawableのクリッピングマスクの個数リストの取得
   * @return Drawableのクリッピングマスクの個数リスト
   */
  getDrawableMaskCounts() {
    const maskCounts = this._model.drawables.maskCounts;
    return maskCounts;
  }
  /**
   * クリッピングマスクの使用状態
   *
   * @return true クリッピングマスクを使用している
   * @return false クリッピングマスクを使用していない
   */
  isUsingMasking() {
    for (let d = 0; d < this._model.drawables.count; ++d) {
      if (this._model.drawables.maskCounts[d] <= 0) {
        continue;
      }
      return true;
    }
    return false;
  }
  /**
   * Drawableの表示情報を取得する
   *
   * @param drawableIndex Drawableのインデックス
   * @return true Drawableが表示
   * @return false Drawableが非表示
   */
  getDrawableDynamicFlagIsVisible(drawableIndex) {
    const dynamicFlags = this._model.drawables.dynamicFlags;
    return Live2DCubismCore.Utils.hasIsVisibleBit(dynamicFlags[drawableIndex]);
  }
  /**
   * DrawableのDrawOrderの変化情報の取得
   *
   * 直近のCubismModel.update関数でdrawableのdrawOrderが変化したかを取得する。
   * drawOrderはartMesh上で指定する0から1000の情報
   * @param drawableIndex drawableのインデックス
   * @return true drawableの不透明度が直近のCubismModel.update関数で変化した
   * @return false drawableの不透明度が直近のCubismModel.update関数で変化している
   */
  getDrawableDynamicFlagVisibilityDidChange(drawableIndex) {
    const dynamicFlags = this._model.drawables.dynamicFlags;
    return Live2DCubismCore.Utils.hasVisibilityDidChangeBit(
      dynamicFlags[drawableIndex]
    );
  }
  /**
   * Drawableの不透明度の変化情報の取得
   *
   * 直近のCubismModel.update関数でdrawableの不透明度が変化したかを取得する。
   *
   * @param drawableIndex drawableのインデックス
   * @return true Drawableの不透明度が直近のCubismModel.update関数で変化した
   * @return false Drawableの不透明度が直近のCubismModel.update関数で変化してない
   */
  getDrawableDynamicFlagOpacityDidChange(drawableIndex) {
    const dynamicFlags = this._model.drawables.dynamicFlags;
    return Live2DCubismCore.Utils.hasOpacityDidChangeBit(
      dynamicFlags[drawableIndex]
    );
  }
  /**
   * Drawableの描画順序の変化情報の取得
   *
   * 直近のCubismModel.update関数でDrawableの描画の順序が変化したかを取得する。
   *
   * @param drawableIndex Drawableのインデックス
   * @return true Drawableの描画の順序が直近のCubismModel.update関数で変化した
   * @return false Drawableの描画の順序が直近のCubismModel.update関数で変化してない
   */
  getDrawableDynamicFlagRenderOrderDidChange(drawableIndex) {
    const dynamicFlags = this._model.drawables.dynamicFlags;
    return Live2DCubismCore.Utils.hasRenderOrderDidChangeBit(
      dynamicFlags[drawableIndex]
    );
  }
  /**
   * Drawableの乗算色・スクリーン色の変化情報の取得
   *
   * 直近のCubismModel.update関数でDrawableの乗算色・スクリーン色が変化したかを取得する。
   *
   * @param drawableIndex Drawableのインデックス
   * @return true Drawableの乗算色・スクリーン色が直近のCubismModel.update関数で変化した
   * @return false Drawableの乗算色・スクリーン色が直近のCubismModel.update関数で変化してない
   */
  getDrawableDynamicFlagBlendColorDidChange(drawableIndex) {
    const dynamicFlags = this._model.drawables.dynamicFlags;
    return Live2DCubismCore.Utils.hasBlendColorDidChangeBit(
      dynamicFlags[drawableIndex]
    );
  }
  /**
   * 保存されたパラメータの読み込み
   */
  loadParameters() {
    let parameterCount = this._model.parameters.count;
    const savedParameterCount = this._savedParameters.getSize();
    if (parameterCount > savedParameterCount) {
      parameterCount = savedParameterCount;
    }
    for (let i = 0; i < parameterCount; ++i) {
      this._parameterValues[i] = this._savedParameters.at(i);
    }
  }
  /**
   * 初期化する
   */
  initialize() {
    CSM_ASSERT(this._model);
    this._parameterValues = this._model.parameters.values;
    this._partOpacities = this._model.parts.opacities;
    this._parameterMaximumValues = this._model.parameters.maximumValues;
    this._parameterMinimumValues = this._model.parameters.minimumValues;
    {
      const parameterIds = this._model.parameters.ids;
      const parameterCount = this._model.parameters.count;
      this._parameterIds.prepareCapacity(parameterCount);
      for (let i = 0; i < parameterCount; ++i) {
        this._parameterIds.pushBack(
          CubismFramework.getIdManager().getId(parameterIds[i])
        );
      }
    }
    {
      const partIds = this._model.parts.ids;
      const partCount = this._model.parts.count;
      this._partIds.prepareCapacity(partCount);
      for (let i = 0; i < partCount; ++i) {
        this._partIds.pushBack(
          CubismFramework.getIdManager().getId(partIds[i])
        );
      }
    }
    {
      const drawableIds = this._model.drawables.ids;
      const drawableCount = this._model.drawables.count;
      this._userMultiplyColors = new csmVector();
      this._userMultiplyColors.updateSize(
        drawableCount,
        DrawableColorData,
        true
      );
      this._userScreenColors = new csmVector();
      this._userScreenColors.updateSize(drawableCount, DrawableColorData, true);
      this._drawableIds.prepareCapacity(drawableCount);
      for (let i = 0; i < drawableCount; ++i) {
        this._drawableIds.pushBack(
          CubismFramework.getIdManager().getId(drawableIds[i])
        );
        this.setMultiplyColorByRGBA(i, 1, 1, 1, 1);
        this.setScreenColorByRGBA(i, 0, 0, 0, 1);
      }
    }
  }
  /**
   * コンストラクタ
   * @param model モデル
   */
  constructor(model) {
    this._model = model;
    this._parameterValues = null;
    this._parameterMaximumValues = null;
    this._parameterMinimumValues = null;
    this._partOpacities = null;
    this._savedParameters = new csmVector();
    this._parameterIds = new csmVector();
    this._drawableIds = new csmVector();
    this._partIds = new csmVector();
    this._isOverwrittenModelMultiplyColors = false;
    this._isOverwrittenModelScreenColors = false;
    this._userMultiplyColors = null;
    this._userScreenColors = null;
    this._notExistPartId = new csmMap();
    this._notExistParameterId = new csmMap();
    this._notExistParameterValues = new csmMap();
    this._notExistPartOpacities = new csmMap();
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    this._model.release();
    this._model = null;
  }
};
var Live2DCubismFramework34;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismModel = CubismModel;
})(Live2DCubismFramework34 || (Live2DCubismFramework34 = {}));

// miniprogram/pages/src1/model/cubismmoc.ts
var CubismMoc = class _CubismMoc {
  /**
   * Mocデータの作成
   */
  static create(mocBytes) {
    let cubismMoc = null;
    const moc = Live2DCubismCore.Moc.fromArrayBuffer(mocBytes);
    if (moc) {
      cubismMoc = new _CubismMoc(moc);
      cubismMoc._mocVersion = Live2DCubismCore.Version.csmGetMocVersion(
        moc,
        mocBytes
      );
    }
    return cubismMoc;
  }
  /**
   * Mocデータを削除
   *
   * Mocデータを削除する
   */
  static delete(moc) {
    moc._moc._release();
    moc._moc = null;
    moc = null;
  }
  /**
   * モデルを作成する
   *
   * @return Mocデータから作成されたモデル
   */
  createModel() {
    let cubismModel = null;
    const model = Live2DCubismCore.Model.fromMoc(
      this._moc
    );
    if (model) {
      cubismModel = new CubismModel(model);
      cubismModel.initialize();
      ++this._modelCount;
    }
    return cubismModel;
  }
  /**
   * モデルを削除する
   */
  deleteModel(model) {
    if (model != null) {
      model.release();
      model = null;
      --this._modelCount;
    }
  }
  /**
   * コンストラクタ
   */
  constructor(moc) {
    this._moc = moc;
    this._modelCount = 0;
    this._mocVersion = 0;
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    CSM_ASSERT(this._modelCount == 0);
    this._moc._release();
    this._moc = null;
  }
  /**
   * 最新の.moc3 Versionを取得
   */
  getLatestMocVersion() {
    return Live2DCubismCore.Version.csmGetLatestMocVersion();
  }
  /**
   * 読み込んだモデルの.moc3 Versionを取得
   */
  getMocVersion() {
    return this._mocVersion;
  }
  // 読み込んだモデルの.moc3 Version
};
var Live2DCubismFramework35;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismMoc = CubismMoc;
})(Live2DCubismFramework35 || (Live2DCubismFramework35 = {}));

// miniprogram/pages/src1/model/cubismmodeluserdatajson.ts
var Meta3 = "Meta";
var UserDataCount2 = "UserDataCount";
var TotalUserDataSize2 = "TotalUserDataSize";
var UserData3 = "UserData";
var Target2 = "Target";
var Id5 = "Id";
var Value6 = "Value";
var CubismModelUserDataJson = class {
  /**
   * コンストラクタ
   * @param buffer    userdata3.jsonが読み込まれているバッファ
   * @param size      バッファのサイズ
   */
  constructor(buffer, size) {
    this._json = CubismJson.create(buffer, size);
  }
  /**
   * デストラクタ相当の処理
   */
  release() {
    CubismJson.delete(this._json);
  }
  /**
   * ユーザーデータ個数の取得
   * @return ユーザーデータの個数
   */
  getUserDataCount() {
    return this._json.getRoot().getValueByString(Meta3).getValueByString(UserDataCount2).toInt();
  }
  /**
   * ユーザーデータ総文字列数の取得
   *
   * @return ユーザーデータ総文字列数
   */
  getTotalUserDataSize() {
    return this._json.getRoot().getValueByString(Meta3).getValueByString(TotalUserDataSize2).toInt();
  }
  /**
   * ユーザーデータのタイプの取得
   *
   * @return ユーザーデータのタイプ
   */
  getUserDataTargetType(i) {
    return this._json.getRoot().getValueByString(UserData3).getValueByIndex(i).getValueByString(Target2).getRawString();
  }
  /**
   * ユーザーデータのターゲットIDの取得
   *
   * @param i インデックス
   * @return ユーザーデータターゲットID
   */
  getUserDataId(i) {
    return CubismFramework.getIdManager().getId(
      this._json.getRoot().getValueByString(UserData3).getValueByIndex(i).getValueByString(Id5).getRawString()
    );
  }
  /**
   * ユーザーデータの文字列の取得
   *
   * @param i インデックス
   * @return ユーザーデータ
   */
  getUserDataValue(i) {
    return this._json.getRoot().getValueByString(UserData3).getValueByIndex(i).getValueByString(Value6).getRawString();
  }
};
var Live2DCubismFramework36;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismModelUserDataJson = CubismModelUserDataJson;
})(Live2DCubismFramework36 || (Live2DCubismFramework36 = {}));

// miniprogram/pages/src1/model/cubismmodeluserdata.ts
var ArtMesh = "ArtMesh";
var CubismModelUserDataNode = class {
  // ユーザーデータ
};
var CubismModelUserData = class _CubismModelUserData {
  /**
   * インスタンスの作成
   *
   * @param buffer    userdata3.jsonが読み込まれているバッファ
   * @param size      バッファのサイズ
   * @return 作成されたインスタンス
   */
  static create(buffer, size) {
    const ret = new _CubismModelUserData();
    ret.parseUserData(buffer, size);
    return ret;
  }
  /**
   * インスタンスを破棄する
   *
   * @param modelUserData 破棄するインスタンス
   */
  static delete(modelUserData) {
    if (modelUserData != null) {
      modelUserData.release();
      modelUserData = null;
    }
  }
  /**
   * ArtMeshのユーザーデータのリストの取得
   *
   * @return ユーザーデータリスト
   */
  getArtMeshUserDatas() {
    return this._artMeshUserDataNode;
  }
  /**
   * userdata3.jsonのパース
   *
   * @param buffer    userdata3.jsonが読み込まれているバッファ
   * @param size      バッファのサイズ
   */
  parseUserData(buffer, size) {
    let json = new CubismModelUserDataJson(
      buffer,
      size
    );
    const typeOfArtMesh = CubismFramework.getIdManager().getId(ArtMesh);
    const nodeCount = json.getUserDataCount();
    for (let i = 0; i < nodeCount; i++) {
      const addNode = new CubismModelUserDataNode();
      addNode.targetId = json.getUserDataId(i);
      addNode.targetType = CubismFramework.getIdManager().getId(
        json.getUserDataTargetType(i)
      );
      addNode.value = new csmString(json.getUserDataValue(i));
      this._userDataNodes.pushBack(addNode);
      if (addNode.targetType == typeOfArtMesh) {
        this._artMeshUserDataNode.pushBack(addNode);
      }
    }
    json.release();
    json = void 0;
  }
  /**
   * コンストラクタ
   */
  constructor() {
    this._userDataNodes = new csmVector();
    this._artMeshUserDataNode = new csmVector();
  }
  /**
   * デストラクタ相当の処理
   *
   * ユーザーデータ構造体配列を解放する
   */
  release() {
    for (let i = 0; i < this._userDataNodes.getSize(); ++i) {
      this._userDataNodes.set(i, null);
    }
    this._userDataNodes = null;
  }
  // 閲覧リストの保持
};
var Live2DCubismFramework37;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismModelUserData = CubismModelUserData;
  Live2DCubismFramework40.CubismModelUserDataNode = CubismModelUserDataNode;
})(Live2DCubismFramework37 || (Live2DCubismFramework37 = {}));

// miniprogram/pages/src1/model/cubismusermodel.ts
var CubismUserModel = class _CubismUserModel {
  /**
   * コンストラクタ
   */
  constructor() {
    /**
     * モーションデータを読み込む
     * @param buffer motion3.jsonファイルが読み込まれているバッファ
     * @param size バッファのサイズ
     * @param name モーションの名前
     * @param onFinishedMotionHandler モーション再生終了時に呼び出されるコールバック関数
     * @return モーションクラス
     */
    this.loadMotion = (buffer, size, name, onFinishedMotionHandler) => CubismMotion.create(buffer, size, onFinishedMotionHandler);
    this._moc = null;
    this._model = null;
    this._motionManager = null;
    this._expressionManager = null;
    this._eyeBlink = null;
    this._breath = null;
    this._modelMatrix = null;
    this._pose = null;
    this._dragManager = null;
    this._physics = null;
    this._modelUserData = null;
    this._initialized = false;
    this._updating = false;
    this._opacity = 1;
    this._lipsync = true;
    this._lastLipSyncValue = 0;
    this._dragX = 0;
    this._dragY = 0;
    this._accelerationX = 0;
    this._accelerationY = 0;
    this._accelerationZ = 0;
    this._debugMode = false;
    this._renderer = null;
    this._motionManager = new CubismMotionManager();
    this._motionManager.setEventCallback(
      _CubismUserModel.cubismDefaultMotionEventCallback,
      this
    );
    this._expressionManager = new CubismMotionManager();
    this._dragManager = new CubismTargetPoint();
  }
  /**
   * 初期化状態の取得
   *
   * 初期化されている状態か？
   *
   * @return true     初期化されている
   * @return false    初期化されていない
   */
  isInitialized() {
    return this._initialized;
  }
  /**
   * 初期化状態の設定
   *
   * 初期化状態を設定する。
   *
   * @param v 初期化状態
   */
  setInitialized(v) {
    this._initialized = v;
  }
  /**
   * 更新状態の取得
   *
   * 更新されている状態か？
   *
   * @return true     更新されている
   * @return false    更新されていない
   */
  isUpdating() {
    return this._updating;
  }
  /**
   * 更新状態の設定
   *
   * 更新状態を設定する
   *
   * @param v 更新状態
   */
  setUpdating(v) {
    this._updating = v;
  }
  /**
   * マウスドラッグ情報の設定
   * @param ドラッグしているカーソルのX位置
   * @param ドラッグしているカーソルのY位置
   */
  setDragging(x, y) {
    this._dragManager.set(x, y);
  }
  /**
   * 加速度の情報を設定する
   * @param x X軸方向の加速度
   * @param y Y軸方向の加速度
   * @param z Z軸方向の加速度
   */
  setAcceleration(x, y, z) {
    this._accelerationX = x;
    this._accelerationY = y;
    this._accelerationZ = z;
  }
  /**
   * モデル行列を取得する
   * @return モデル行列
   */
  getModelMatrix() {
    return this._modelMatrix;
  }
  /**
   * 不透明度の設定
   * @param a 不透明度
   */
  setOpacity(a) {
    this._opacity = a;
  }
  /**
   * 不透明度の取得
   * @return 不透明度
   */
  getOpacity() {
    return this._opacity;
  }
  /**
   * モデルデータを読み込む
   *
   * @param buffer    moc3ファイルが読み込まれているバッファ
   */
  loadModel(buffer) {
    this._moc = CubismMoc.create(buffer);
    if (this._moc == null) {
      CubismLogError("Failed to CubismMoc.create().");
      return;
    }
    this._model = this._moc.createModel();
    if (this._model == null) {
      CubismLogError("Failed to CreateModel().");
      return;
    }
    this._model.saveParameters();
    this._modelMatrix = new CubismModelMatrix(
      this._model.getCanvasWidth(),
      this._model.getCanvasHeight()
    );
  }
  /**
   * 表情データの読み込み
   * @param buffer expファイルが読み込まれているバッファ
   * @param size バッファのサイズ
   * @param name 表情の名前
   */
  loadExpression(buffer, size, name) {
    return CubismExpressionMotion.create(buffer, size);
  }
  /**
   * ポーズデータの読み込み
   * @param buffer pose3.jsonが読み込まれているバッファ
   * @param size バッファのサイズ
   */
  loadPose(buffer, size) {
    this._pose = CubismPose.create(buffer, size);
  }
  /**
   * モデルに付属するユーザーデータを読み込む
   * @param buffer userdata3.jsonが読み込まれているバッファ
   * @param size バッファのサイズ
   */
  loadUserData(buffer, size) {
    this._modelUserData = CubismModelUserData.create(buffer, size);
  }
  /**
   * 物理演算データの読み込み
   * @param buffer  physics3.jsonが読み込まれているバッファ
   * @param size    バッファのサイズ
   */
  loadPhysics(buffer, size) {
    this._physics = CubismPhysics.create(buffer, size);
  }
  /**
   * 当たり判定の取得
   * @param drawableId 検証したいDrawableのID
   * @param pointX X位置
   * @param pointY Y位置
   * @return true ヒットしている
   * @return false ヒットしていない
   */
  isHit(drawableId, pointX, pointY) {
    const drawIndex = this._model.getDrawableIndex(drawableId);
    if (drawIndex < 0) {
      return false;
    }
    const count = this._model.getDrawableVertexCount(drawIndex);
    const vertices = this._model.getDrawableVertices(drawIndex);
    let left = vertices[0];
    let right = vertices[0];
    let top = vertices[1];
    let bottom = vertices[1];
    for (let j = 1; j < count; ++j) {
      const x = vertices[Constant.vertexOffset + j * Constant.vertexStep];
      const y = vertices[Constant.vertexOffset + j * Constant.vertexStep + 1];
      if (x < left) {
        left = x;
      }
      if (x > right) {
        right = x;
      }
      if (y < top) {
        top = y;
      }
      if (y > bottom) {
        bottom = y;
      }
    }
    const tx = this._modelMatrix.invertTransformX(pointX);
    const ty = this._modelMatrix.invertTransformY(pointY);
    return left <= tx && tx <= right && top <= ty && ty <= bottom;
  }
  /**
   * モデルの取得
   * @return モデル
   */
  getModel() {
    return this._model;
  }
  /**
   * レンダラの取得
   * @return レンダラ
   */
  getRenderer() {
    return this._renderer;
  }
  /**
   * レンダラを作成して初期化を実行する
   */
  createRenderer() {
    if (this._renderer) {
      this.deleteRenderer();
    }
    this._renderer = new CubismRenderer_WebGL();
    this._renderer.initialize(this._model);
  }
  /**
   * レンダラの解放
   */
  deleteRenderer() {
    if (this._renderer != null) {
      this._renderer.release();
      this._renderer = null;
    }
  }
  /**
   * イベント発火時の標準処理
   *
   * Eventが再生処理時にあった場合の処理をする。
   * 継承で上書きすることを想定している。
   * 上書きしない場合はログ出力をする。
   *
   * @param eventValue 発火したイベントの文字列データ
   */
  motionEventFired(eventValue) {
    CubismLogInfo("{0}", eventValue.s);
  }
  /**
   * イベント用のコールバック
   *
   * CubismMotionQueueManagerにイベント用に登録するためのCallback。
   * CubismUserModelの継承先のEventFiredを呼ぶ。
   *
   * @param caller 発火したイベントを管理していたモーションマネージャー、比較用
   * @param eventValue 発火したイベントの文字列データ
   * @param customData CubismUserModelを継承したインスタンスを想定
   */
  static cubismDefaultMotionEventCallback(caller, eventValue, customData) {
    const model = customData;
    if (model != null) {
      model.motionEventFired(eventValue);
    }
  }
  /**
   * デストラクタに相当する処理
   */
  release() {
    if (this._motionManager != null) {
      this._motionManager.release();
      this._motionManager = null;
    }
    if (this._expressionManager != null) {
      this._expressionManager.release();
      this._expressionManager = null;
    }
    if (this._moc != null) {
      this._moc.deleteModel(this._model);
      this._moc.release();
      this._moc = null;
    }
    this._modelMatrix = null;
    CubismPose.delete(this._pose);
    CubismEyeBlink.delete(this._eyeBlink);
    CubismBreath.delete(this._breath);
    this._dragManager = null;
    CubismPhysics.delete(this._physics);
    CubismModelUserData.delete(this._modelUserData);
    this.deleteRenderer();
  }
  // レンダラ
};
var Live2DCubismFramework38;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismUserModel = CubismUserModel;
})(Live2DCubismFramework38 || (Live2DCubismFramework38 = {}));

// miniprogram/pages/src/lapppal.ts
var LAppPal = class {
  /**
   * ファイルをバイトデータとして読みこむ
   *
   * @param filePath 読み込み対象ファイルのパス
   * @return
   * {
   *      buffer,   読み込んだバイトデータ
   *      size        ファイルサイズ
   * }
   */
  static loadFileAsBytes(filePath, callback) {
    fetch(filePath).then((response) => response.arrayBuffer()).then((arrayBuffer) => callback(arrayBuffer, arrayBuffer.byteLength));
  }
  /**
   * デルタ時間（前回フレームとの差分）を取得する
   * @return デルタ時間[ms]
   */
  static getDeltaTime() {
    return this.s_deltaTime;
  }
  static updateTime() {
    this.s_currentFrame = Date.now();
    this.s_deltaTime = (this.s_currentFrame - this.s_lastFrame) / 1e3;
    this.s_lastFrame = this.s_currentFrame;
  }
  /**
   * メッセージを出力する
   * @param message 文字列
   */
  static printMessage(message) {
    console.log(message);
  }
  static {
    this.lastUpdate = Date.now();
  }
  static {
    this.s_currentFrame = 0;
  }
  static {
    this.s_lastFrame = 0;
  }
  static {
    this.s_deltaTime = 0;
  }
};

// miniprogram/pages/src/lappwavfilehandler.ts
var s_instance2 = null;
var LAppWavFileHandler = class _LAppWavFileHandler {
  constructor() {
    this._loadFiletoBytes = (arrayBuffer, length) => {
      this._byteReader._fileByte = arrayBuffer;
      this._byteReader._fileDataView = new DataView(this._byteReader._fileByte);
      this._byteReader._fileSize = length;
    };
    this._pcmData = null;
    this._userTimeSeconds = 0;
    this._lastRms = 0;
    this._sampleOffset = 0;
    this._wavFileInfo = new WavFileInfo();
    this._byteReader = new ByteReader();
  }
  resolveAssetPath(filePath) {
    if (/^https?:\/\//.test(filePath)) {
      return filePath;
    }
    return filePath.replace(/^\/+/, "");
  }
  /**
   * クラスのインスタンス（シングルトン）を返す。
   * インスタンスが生成されていない場合は内部でインスタンスを生成する。
   *
   * @return クラスのインスタンス
   */
  static getInstance() {
    if (s_instance2 == null) {
      s_instance2 = new _LAppWavFileHandler();
    }
    return s_instance2;
  }
  /**
   * クラスのインスタンス（シングルトン）を解放する。
   */
  static releaseInstance() {
    if (s_instance2 != null) {
      s_instance2 = void 0;
    }
    s_instance2 = null;
  }
  update(deltaTimeSeconds) {
    let goalOffset;
    let rms;
    if (this._pcmData == null || this._sampleOffset >= this._wavFileInfo._samplesPerChannel) {
      this._lastRms = 0;
      return false;
    }
    this._userTimeSeconds += deltaTimeSeconds;
    goalOffset = Math.floor(
      this._userTimeSeconds * this._wavFileInfo._samplingRate
    );
    if (goalOffset > this._wavFileInfo._samplesPerChannel) {
      goalOffset = this._wavFileInfo._samplesPerChannel;
    }
    rms = 0;
    for (let channelCount = 0; channelCount < this._wavFileInfo._numberOfChannels; channelCount++) {
      for (let sampleCount = this._sampleOffset; sampleCount < goalOffset; sampleCount++) {
        const pcm = this._pcmData[channelCount][sampleCount];
        rms += pcm * pcm;
      }
    }
    rms = Math.sqrt(
      rms / (this._wavFileInfo._numberOfChannels * (goalOffset - this._sampleOffset))
    );
    this._lastRms = rms;
    this._sampleOffset = goalOffset;
    return true;
  }
  start(filePath) {
    this._sampleOffset = 0;
    this._userTimeSeconds = 0;
    this._lastRms = 0;
    if (!this.loadWavFile(filePath)) {
      return;
    }
  }
  getRms() {
    return this._lastRms;
  }
  loadWavFile(filePath) {
    let ret = false;
    if (this._pcmData != null) {
      this.releasePcmData();
    }
    const asyncFileLoad = () => {
      return new Promise((resolve) => {
        const resolvedPath = this.resolveAssetPath(filePath);
        const fs = wx.getFileSystemManager();
        if (/^https?:\/\//.test(resolvedPath)) {
          wx.downloadFile({
            url: resolvedPath,
            success(res) {
              if (res.statusCode === 200) {
                const arrayBuffer = fs.readFileSync(res.tempFilePath);
                resolve(arrayBuffer);
              }
            }
          });
          return;
        }
        resolve(fs.readFileSync(resolvedPath));
      });
    };
    const asyncWavFileManager = (async () => {
      this._byteReader._fileByte = await asyncFileLoad();
      this._byteReader._fileDataView = new DataView(this._byteReader._fileByte);
      this._byteReader._fileSize = this._byteReader._fileByte.byteLength;
      this._byteReader._readOffset = 0;
      if (this._byteReader._fileByte == null || this._byteReader._fileSize < 4) {
        return false;
      }
      this._wavFileInfo._fileName = filePath;
      try {
        if (!this._byteReader.getCheckSignature("RIFF")) {
          ret = false;
          throw new Error('Cannot find Signeture "RIFF".');
        }
        this._byteReader.get32LittleEndian();
        if (!this._byteReader.getCheckSignature("WAVE")) {
          ret = false;
          throw new Error('Cannot find Signeture "WAVE".');
        }
        if (!this._byteReader.getCheckSignature("fmt ")) {
          ret = false;
          throw new Error('Cannot find Signeture "fmt".');
        }
        const fmtChunkSize = this._byteReader.get32LittleEndian();
        if (this._byteReader.get16LittleEndian() != 1) {
          ret = false;
          throw new Error("File is not linear PCM.");
        }
        this._wavFileInfo._numberOfChannels = this._byteReader.get16LittleEndian();
        this._wavFileInfo._samplingRate = this._byteReader.get32LittleEndian();
        this._byteReader.get32LittleEndian();
        this._byteReader.get16LittleEndian();
        this._wavFileInfo._bitsPerSample = this._byteReader.get16LittleEndian();
        if (fmtChunkSize > 16) {
          this._byteReader._readOffset += fmtChunkSize - 16;
        }
        while (!this._byteReader.getCheckSignature("data") && this._byteReader._readOffset < this._byteReader._fileSize) {
          this._byteReader._readOffset += this._byteReader.get32LittleEndian() + 4;
        }
        if (this._byteReader._readOffset >= this._byteReader._fileSize) {
          ret = false;
          throw new Error('Cannot find "data" Chunk.');
        }
        {
          const dataChunkSize = this._byteReader.get32LittleEndian();
          this._wavFileInfo._samplesPerChannel = dataChunkSize * 8 / (this._wavFileInfo._bitsPerSample * this._wavFileInfo._numberOfChannels);
        }
        this._pcmData = new Array(this._wavFileInfo._numberOfChannels);
        for (let channelCount = 0; channelCount < this._wavFileInfo._numberOfChannels; channelCount++) {
          this._pcmData[channelCount] = new Float32Array(
            this._wavFileInfo._samplesPerChannel
          );
        }
        for (let sampleCount = 0; sampleCount < this._wavFileInfo._samplesPerChannel; sampleCount++) {
          for (let channelCount = 0; channelCount < this._wavFileInfo._numberOfChannels; channelCount++) {
            this._pcmData[channelCount][sampleCount] = this.getPcmSample();
          }
        }
        ret = true;
      } catch (e) {
        console.log(e);
      }
    })();
    return ret;
  }
  getPcmSample() {
    let pcm32;
    switch (this._wavFileInfo._bitsPerSample) {
      case 8:
        pcm32 = this._byteReader.get8() - 128;
        pcm32 <<= 24;
        break;
      case 16:
        pcm32 = this._byteReader.get16LittleEndian() << 16;
        break;
      case 24:
        pcm32 = this._byteReader.get24LittleEndian() << 8;
        break;
      default:
        pcm32 = 0;
        break;
    }
    return pcm32 / 2147483647;
  }
  releasePcmData() {
    for (let channelCount = 0; channelCount < this._wavFileInfo._numberOfChannels; channelCount++) {
      delete this._pcmData[channelCount];
    }
    delete this._pcmData;
    this._pcmData = null;
  }
};
var WavFileInfo = class {
  constructor() {
    this._fileName = "";
    this._numberOfChannels = 0;
    this._bitsPerSample = 0;
    this._samplingRate = 0;
    this._samplesPerChannel = 0;
  }
  ///< 1チャンネルあたり総サンプル数
};
var ByteReader = class {
  constructor() {
    this._fileByte = null;
    this._fileDataView = null;
    this._fileSize = 0;
    this._readOffset = 0;
  }
  /**
   * @brief 8ビット読み込み
   * @return Csm::csmUint8 読み取った8ビット値
   */
  get8() {
    const ret = this._fileDataView.getUint8(this._readOffset);
    this._readOffset++;
    return ret;
  }
  /**
   * @brief 16ビット読み込み（リトルエンディアン）
   * @return Csm::csmUint16 読み取った16ビット値
   */
  get16LittleEndian() {
    const ret = this._fileDataView.getUint8(this._readOffset + 1) << 8 | this._fileDataView.getUint8(this._readOffset);
    this._readOffset += 2;
    return ret;
  }
  /**
   * @brief 24ビット読み込み（リトルエンディアン）
   * @return Csm::csmUint32 読み取った24ビット値（下位24ビットに設定）
   */
  get24LittleEndian() {
    const ret = this._fileDataView.getUint8(this._readOffset + 2) << 16 | this._fileDataView.getUint8(this._readOffset + 1) << 8 | this._fileDataView.getUint8(this._readOffset);
    this._readOffset += 3;
    return ret;
  }
  /**
   * @brief 32ビット読み込み（リトルエンディアン）
   * @return Csm::csmUint32 読み取った32ビット値
   */
  get32LittleEndian() {
    const ret = this._fileDataView.getUint8(this._readOffset + 3) << 24 | this._fileDataView.getUint8(this._readOffset + 2) << 16 | this._fileDataView.getUint8(this._readOffset + 1) << 8 | this._fileDataView.getUint8(this._readOffset);
    this._readOffset += 4;
    return ret;
  }
  /**
   * @brief シグネチャの取得と参照文字列との一致チェック
   * @param[in] reference 検査対象のシグネチャ文字列
   * @retval  true    一致している
   * @retval  false   一致していない
   */
  getCheckSignature(reference) {
    const getSignature = new Uint8Array(4);
    const referenceString = new TextEncoder().encode(reference);
    if (reference.length != 4) {
      return false;
    }
    for (let signatureOffset = 0; signatureOffset < 4; signatureOffset++) {
      getSignature[signatureOffset] = this.get8();
    }
    return getSignature[0] == referenceString[0] && getSignature[1] == referenceString[1] && getSignature[2] == referenceString[2] && getSignature[3] == referenceString[3];
  }
  ///< ファイル参照位置
};

// miniprogram/pages/src/lappmodel.ts
var LAppModel = class extends CubismUserModel {
  resolveAssetPath(filePath) {
    if (/^https?:\/\//.test(filePath)) {
      return filePath;
    }
    return filePath.replace(/^\/+/, "");
  }
  loadArrayBuffer(filePath, onLoad) {
    const resolvedPath = this.resolveAssetPath(filePath);
    const fs = wx.getFileSystemManager();
    if (/^https?:\/\//.test(resolvedPath)) {
      wx.downloadFile({
        url: resolvedPath,
        success(res) {
          if (res.statusCode === 200) {
            const arrayBuffer2 = fs.readFileSync(res.tempFilePath);
            onLoad(arrayBuffer2);
          }
        }
      });
      return;
    }
    const arrayBuffer = fs.readFileSync(resolvedPath);
    onLoad(arrayBuffer);
  }
  /**
   * model3.jsonが置かれたディレクトリとファイルパスからモデルを生成する
   * @param dir
   * @param fileName
   */
  loadAssets(dir, fileName) {
    this._modelHomeDir = dir;
    this.loadArrayBuffer(`${this._modelHomeDir}${fileName}`, (arrayBuffer) => {
      const setting = new CubismModelSettingJson(
        arrayBuffer,
        arrayBuffer.byteLength
      );
      this._state = 1 /* LoadModel */;
      this.setupModel(setting);
    });
  }
  /**
   * model3.jsonからモデルを生成する。
   * model3.jsonの記述に従ってモデル生成、モーション、物理演算などのコンポーネント生成を行う。
   *
   * @param setting ICubismModelSettingのインスタンス
   */
  setupModel(setting) {
    this._updating = true;
    this._initialized = false;
    this._modelSetting = setting;
    if (this._modelSetting.getModelFileName() != "") {
      const modelFileName = this._modelSetting.getModelFileName();
      this.loadArrayBuffer(`${this._modelHomeDir}${modelFileName}`, (arrayBuffer) => {
        this.loadModel(arrayBuffer);
        this._state = 3 /* LoadExpression */;
        loadCubismExpression();
      });
      this._state = 2 /* WaitLoadModel */;
    } else {
      LAppPal.printMessage("Model data does not exist.");
    }
    const loadCubismExpression = () => {
      if (this._modelSetting.getExpressionCount() > 0) {
        const count = this._modelSetting.getExpressionCount();
        for (let i = 0; i < count; i++) {
          const expressionName = this._modelSetting.getExpressionName(i);
          const expressionFileName = this._modelSetting.getExpressionFileName(i);
          this.loadArrayBuffer(`${this._modelHomeDir}${expressionFileName}`, (arrayBuffer) => {
            const motion = this.loadExpression(
              arrayBuffer,
              arrayBuffer.byteLength,
              expressionName
            );
            if (this._expressions.getValue(expressionName) != null) {
              ACubismMotion.delete(this._expressions.getValue(expressionName));
              this._expressions.setValue(expressionName, null);
            }
            this._expressions.setValue(expressionName, motion);
            this._expressionCount++;
            if (this._expressionCount >= count) {
              this._state = 5 /* LoadPhysics */;
              loadCubismPhysics();
            }
          });
        }
        this._state = 4 /* WaitLoadExpression */;
      } else {
        this._state = 5 /* LoadPhysics */;
        loadCubismPhysics();
      }
    };
    const loadCubismPhysics = () => {
      if (this._modelSetting.getPhysicsFileName() != "") {
        const physicsFileName = this._modelSetting.getPhysicsFileName();
        this.loadArrayBuffer(`${this._modelHomeDir}${physicsFileName}`, (arrayBuffer) => {
          this.loadPhysics(arrayBuffer, arrayBuffer.byteLength);
          this._state = 7 /* LoadPose */;
          loadCubismPose();
        });
        this._state = 6 /* WaitLoadPhysics */;
      } else {
        this._state = 7 /* LoadPose */;
        loadCubismPose();
      }
    };
    const loadCubismPose = () => {
      if (this._modelSetting.getPoseFileName() != "") {
        const poseFileName = this._modelSetting.getPoseFileName();
        this.loadArrayBuffer(`${this._modelHomeDir}${poseFileName}`, (arrayBuffer) => {
          this.loadPose(arrayBuffer, arrayBuffer.byteLength);
          this._state = 9 /* SetupEyeBlink */;
          setupEyeBlink();
        });
        this._state = 8 /* WaitLoadPose */;
      } else {
        this._state = 9 /* SetupEyeBlink */;
        setupEyeBlink();
      }
    };
    const setupEyeBlink = () => {
      if (this._modelSetting.getEyeBlinkParameterCount() > 0) {
        this._eyeBlink = CubismEyeBlink.create(this._modelSetting);
        this._state = 10 /* SetupBreath */;
      }
      setupBreath();
    };
    const setupBreath = () => {
      this._breath = CubismBreath.create();
      const breathParameters = new csmVector();
      breathParameters.pushBack(
        new BreathParameterData(this._idParamAngleX, 0, 15, 6.5345, 0.5)
      );
      breathParameters.pushBack(
        new BreathParameterData(this._idParamAngleY, 0, 8, 3.5345, 0.5)
      );
      breathParameters.pushBack(
        new BreathParameterData(this._idParamAngleZ, 0, 10, 5.5345, 0.5)
      );
      breathParameters.pushBack(
        new BreathParameterData(this._idParamBodyAngleX, 0, 4, 15.5345, 0.5)
      );
      breathParameters.pushBack(
        new BreathParameterData(
          CubismFramework.getIdManager().getId(
            CubismDefaultParameterId.ParamBreath
          ),
          0.5,
          0.5,
          3.2345,
          1
        )
      );
      this._breath.setParameters(breathParameters);
      this._state = 11 /* LoadUserData */;
      loadUserData();
    };
    const loadUserData = () => {
      if (this._modelSetting.getUserDataFile() != "") {
        const userDataFile = this._modelSetting.getUserDataFile();
        this.loadArrayBuffer(`${this._modelHomeDir}${userDataFile}`, (arrayBuffer) => {
          this.loadUserData(arrayBuffer, arrayBuffer.byteLength);
          this._state = 13 /* SetupEyeBlinkIds */;
          setupEyeBlinkIds();
        });
        this._state = 12 /* WaitLoadUserData */;
      } else {
        this._state = 13 /* SetupEyeBlinkIds */;
        setupEyeBlinkIds();
      }
    };
    const setupEyeBlinkIds = () => {
      const eyeBlinkIdCount = this._modelSetting.getEyeBlinkParameterCount();
      for (let i = 0; i < eyeBlinkIdCount; ++i) {
        this._eyeBlinkIds.pushBack(
          this._modelSetting.getEyeBlinkParameterId(i)
        );
      }
      this._state = 14 /* SetupLipSyncIds */;
      setupLipSyncIds();
    };
    const setupLipSyncIds = () => {
      const lipSyncIdCount = this._modelSetting.getLipSyncParameterCount();
      for (let i = 0; i < lipSyncIdCount; ++i) {
        this._lipSyncIds.pushBack(this._modelSetting.getLipSyncParameterId(i));
      }
      this._state = 15 /* SetupLayout */;
      setupLayout();
    };
    const setupLayout = () => {
      const layout = new csmMap();
      this._modelSetting.getLayoutMap(layout);
      this._modelMatrix.setupFromLayout(layout);
      this._state = 16 /* LoadMotion */;
      loadCubismMotion();
    };
    const loadCubismMotion = () => {
      this._state = 17 /* WaitLoadMotion */;
      this._model.saveParameters();
      this._allMotionCount = 0;
      this._motionCount = 0;
      const group = [];
      const motionGroupCount = this._modelSetting.getMotionGroupCount();
      for (let i = 0; i < motionGroupCount; i++) {
        group[i] = this._modelSetting.getMotionGroupName(i);
        this._allMotionCount += this._modelSetting.getMotionCount(group[i]);
      }
      for (let i = 0; i < motionGroupCount; i++) {
        this.preLoadMotionGroup(group[i]);
      }
      if (motionGroupCount == 0) {
        this._state = 20 /* LoadTexture */;
        this._motionManager.stopAllMotions();
        this._updating = false;
        this._initialized = true;
        this.createRenderer();
        this.setupTextures();
        this.getRenderer().startUp(gl);
      }
    };
  }
  /**
   * テクスチャユニットにテクスチャをロードする
   */
  setupTextures() {
    const usePremultiply = true;
    if (this._state == 20 /* LoadTexture */) {
      const textureCount = this._modelSetting.getTextureCount();
      for (let modelTextureNumber = 0; modelTextureNumber < textureCount; modelTextureNumber++) {
        if (this._modelSetting.getTextureFileName(modelTextureNumber) == "") {
          console.log("getTextureFileName null");
          continue;
        }
        let texturePath = this._modelSetting.getTextureFileName(modelTextureNumber);
        texturePath = this._modelHomeDir + texturePath;
        const onLoad = (textureInfo) => {
          this.getRenderer().bindTexture(modelTextureNumber, textureInfo.id);
          this._textureCount++;
          if (this._textureCount >= textureCount) {
            this._state = 22 /* CompleteSetup */;
          }
        };
        LAppDelegate.getInstance().getTextureManager().createTextureFromPngFile(texturePath, usePremultiply, onLoad);
        this.getRenderer().setIsPremultipliedAlpha(usePremultiply);
      }
      this._state = 21 /* WaitLoadTexture */;
    }
  }
  /**
   * レンダラを再構築する
   */
  reloadRenderer() {
    this.deleteRenderer();
    this.createRenderer();
    this.setupTextures();
  }
  /**
   * 更新
   */
  drag(x, y) {
    this._dragX = x;
    this._dragY = y;
    console.log(this._dragX);
  }
  update() {
    if (this._state != 22 /* CompleteSetup */) return;
    const deltaTimeSeconds = LAppPal.getDeltaTime();
    this._userTimeSeconds += deltaTimeSeconds;
    this._dragManager.update(deltaTimeSeconds);
    this._dragX = this._dragManager.getX();
    this._dragY = this._dragManager.getY();
    let motionUpdated = false;
    this._model.loadParameters();
    if (this._motionManager.isFinished()) {
      this.startRandomMotion(
        MotionGroupIdle,
        PriorityIdle
      );
    } else {
      motionUpdated = this._motionManager.updateMotion(
        this._model,
        deltaTimeSeconds
      );
    }
    this._model.saveParameters();
    if (!motionUpdated) {
      if (this._eyeBlink != null) {
        this._eyeBlink.updateParameters(this._model, deltaTimeSeconds);
      }
    }
    if (this._expressionManager != null) {
      this._expressionManager.updateMotion(this._model, deltaTimeSeconds);
    }
    this._model.addParameterValueById(this._idParamAngleX, this._dragX * 30);
    this._model.addParameterValueById(this._idParamAngleY, this._dragY * 30);
    this._model.addParameterValueById(
      this._idParamAngleZ,
      this._dragX * this._dragY * -30
    );
    this._model.addParameterValueById(
      this._idParamBodyAngleX,
      this._dragX * 10
    );
    this._model.addParameterValueById(this._idParamEyeBallX, this._dragX);
    this._model.addParameterValueById(this._idParamEyeBallY, this._dragY);
    if (this._breath != null) {
      this._breath.updateParameters(this._model, deltaTimeSeconds);
    }
    if (this._physics != null) {
      this._physics.evaluate(this._model, deltaTimeSeconds);
    }
    if (this._lipsync) {
      let value = 0;
      this._wavFileHandler.update(deltaTimeSeconds);
      value = this._wavFileHandler.getRms();
      for (let i = 0; i < this._lipSyncIds.getSize(); ++i) {
        this._model.addParameterValueById(this._lipSyncIds.at(i), value, 0.8);
      }
    }
    if (this._pose != null) {
      this._pose.updateParameters(this._model, deltaTimeSeconds);
    }
    this._model.update();
  }
  /**
   * 引数で指定したモーションの再生を開始する
   * @param group モーショングループ名
   * @param no グループ内の番号
   * @param priority 優先度
   * @param onFinishedMotionHandler モーション再生終了時に呼び出されるコールバック関数
   * @return 開始したモーションの識別番号を返す。個別のモーションが終了したか否かを判定するisFinished()の引数で使用する。開始できない時は[-1]
   */
  startMotion(group, no, priority, onFinishedMotionHandler) {
    if (priority == PriorityForce) {
      this._motionManager.setReservePriority(priority);
    } else if (!this._motionManager.reserveMotion(priority)) {
      if (this._debugMode) {
        LAppPal.printMessage("[APP]can't start motion.");
      }
      return InvalidMotionQueueEntryHandleValue;
    }
    const motionFileName = this._modelSetting.getMotionFileName(group, no);
    const name = `${group}_${no}`;
    let motion = this._motions.getValue(name);
    let autoDelete = false;
    if (motion == null) {
      this.loadArrayBuffer(`${this._modelHomeDir}${motionFileName}`, (arrayBuffer) => {
        motion = this.loadMotion(
          arrayBuffer,
          arrayBuffer.byteLength,
          null,
          onFinishedMotionHandler
        );
        let fadeTime = this._modelSetting.getMotionFadeInTimeValue(
          group,
          no
        );
        if (fadeTime >= 0) {
          motion.setFadeInTime(fadeTime);
        }
        fadeTime = this._modelSetting.getMotionFadeOutTimeValue(group, no);
        if (fadeTime >= 0) {
          motion.setFadeOutTime(fadeTime);
        }
        motion.setEffectIds(this._eyeBlinkIds, this._lipSyncIds);
        autoDelete = true;
      });
    } else {
      motion.setFinishedMotionHandler(onFinishedMotionHandler);
    }
    const voice = this._modelSetting.getMotionSoundFileName(group, no);
    if (voice.localeCompare("") != 0) {
      let path = voice;
      path = this._modelHomeDir + path;
      this._wavFileHandler.start(path);
    }
    if (this._debugMode) {
      LAppPal.printMessage(`[APP]start motion: [${group}_${no}`);
    }
    return this._motionManager.startMotionPriority(
      motion,
      autoDelete,
      priority
    );
  }
  /**
   * ランダムに選ばれたモーションの再生を開始する。
   * @param group モーショングループ名
   * @param priority 優先度
   * @param onFinishedMotionHandler モーション再生終了時に呼び出されるコールバック関数
   * @return 開始したモーションの識別番号を返す。個別のモーションが終了したか否かを判定するisFinished()の引数で使用する。開始できない時は[-1]
   */
  startRandomMotion(group, priority, onFinishedMotionHandler) {
    if (this._modelSetting.getMotionCount(group) == 0) {
      return InvalidMotionQueueEntryHandleValue;
    }
    const no = Math.floor(
      Math.random() * this._modelSetting.getMotionCount(group)
    );
    return this.startMotion(group, no, priority, onFinishedMotionHandler);
  }
  /**
   * 引数で指定した表情モーションをセットする
   *
   * @param expressionId 表情モーションのID
   */
  setExpression(expressionId) {
    const motion = this._expressions.getValue(expressionId);
    if (this._debugMode) {
      LAppPal.printMessage(`[APP]expression: [${expressionId}]`);
    }
    if (motion != null) {
      this._expressionManager.startMotionPriority(
        motion,
        false,
        PriorityForce
      );
    } else {
      if (this._debugMode) {
        LAppPal.printMessage(`[APP]expression[${expressionId}] is null`);
      }
    }
  }
  //  usercode
  setExpression1(no) {
    const name = this._expressions._keyValues[no].first;
    console.log(name);
    this.setExpression(name);
  }
  /**
   * ランダムに選ばれた表情モーションをセットする
   */
  setRandomExpression() {
    if (this._expressions.getSize() == 0) {
      return;
    }
    const no = Math.floor(Math.random() * this._expressions.getSize());
    for (let i = 0; i < this._expressions.getSize(); i++) {
      if (i == no) {
        const name = this._expressions._keyValues[i].first;
        this.setExpression(name);
        return;
      }
    }
  }
  /**
   * イベントの発火を受け取る
   */
  motionEventFired(eventValue) {
    CubismLogInfo("{0} is fired on LAppModel!!", eventValue.s);
  }
  /**
   * 当たり判定テスト
   * 指定ＩＤの頂点リストから矩形を計算し、座標をが矩形範囲内か判定する。
   *
   * @param hitArenaName  当たり判定をテストする対象のID
   * @param x             判定を行うX座標
   * @param y             判定を行うY座標
   */
  hitTest(hitArenaName, x, y) {
    if (this._opacity < 1) {
      return false;
    }
    const count = this._modelSetting.getHitAreasCount();
    for (let i = 0; i < count; i++) {
      if (this._modelSetting.getHitAreaName(i) == hitArenaName) {
        const drawId = this._modelSetting.getHitAreaId(i);
        return this.isHit(drawId, x, y);
      }
    }
    return false;
  }
  /**
   * モーションデータをグループ名から一括でロードする。
   * モーションデータの名前は内部でModelSettingから取得する。
   *
   * @param group モーションデータのグループ名
   */
  preLoadMotionGroup(group) {
    for (let i = 0; i < this._modelSetting.getMotionCount(group); i++) {
      const motionFileName = this._modelSetting.getMotionFileName(group, i);
      const name = `${group}_${i}`;
      if (this._debugMode) {
        LAppPal.printMessage(
          `[APP]load motion: ${motionFileName} => [${name}]`
        );
      }
      this.loadArrayBuffer(`${this._modelHomeDir}${motionFileName}`, (arrayBuffer) => {
        const tmpMotion = this.loadMotion(
          arrayBuffer,
          arrayBuffer.byteLength,
          name
        );
        let fadeTime = this._modelSetting.getMotionFadeInTimeValue(group, i);
        if (fadeTime >= 0) {
          tmpMotion.setFadeInTime(fadeTime);
        }
        fadeTime = this._modelSetting.getMotionFadeOutTimeValue(group, i);
        if (fadeTime >= 0) {
          tmpMotion.setFadeOutTime(fadeTime);
        }
        tmpMotion.setEffectIds(this._eyeBlinkIds, this._lipSyncIds);
        if (this._motions.getValue(name) != null) {
          ACubismMotion.delete(this._motions.getValue(name));
        }
        this._motions.setValue(name, tmpMotion);
        this._motionCount++;
        if (this._motionCount >= this._allMotionCount) {
          this._state = 20 /* LoadTexture */;
          this._motionManager.stopAllMotions();
          this._updating = false;
          this._initialized = true;
          this.createRenderer();
          this.setupTextures();
          this.getRenderer().startUp(gl);
        }
      });
    }
  }
  /**
   * すべてのモーションデータを解放する。
   */
  releaseMotions() {
    this._motions.clear();
  }
  /**
   * 全ての表情データを解放する。
   */
  releaseExpressions() {
    this._expressions.clear();
  }
  /**
   * モデルを描画する処理。モデルを描画する空間のView-Projection行列を渡す。
   */
  doDraw() {
    if (this._model == null) return;
    const viewport = [0, 0, canvas.width, canvas.height];
    this.getRenderer().setRenderState(frameBuffer, viewport);
    this.getRenderer().drawModel();
  }
  /**
   * モデルを描画する処理。モデルを描画する空間のView-Projection行列を渡す。
   */
  draw(matrix) {
    if (this._model == null) {
      return;
    }
    if (this._state == 22 /* CompleteSetup */) {
      matrix.multiplyByMatrix(this._modelMatrix);
      this.getRenderer().setMvpMatrix(matrix);
      this.doDraw();
    }
  }
  /**
   * コンストラクタ
   */
  constructor() {
    super();
    this._modelSetting = null;
    this._modelHomeDir = null;
    this._userTimeSeconds = 0;
    this._eyeBlinkIds = new csmVector();
    this._lipSyncIds = new csmVector();
    this._motions = new csmMap();
    this._expressions = new csmMap();
    this._hitArea = new csmVector();
    this._userArea = new csmVector();
    console.log(CubismFramework.getIdManager());
    this._idParamAngleX = CubismFramework.getIdManager().getId(
      CubismDefaultParameterId.ParamAngleX
    );
    this._idParamAngleY = CubismFramework.getIdManager().getId(
      CubismDefaultParameterId.ParamAngleY
    );
    this._idParamAngleZ = CubismFramework.getIdManager().getId(
      CubismDefaultParameterId.ParamAngleZ
    );
    this._idParamEyeBallX = CubismFramework.getIdManager().getId(
      CubismDefaultParameterId.ParamEyeBallX
    );
    this._idParamEyeBallY = CubismFramework.getIdManager().getId(
      CubismDefaultParameterId.ParamEyeBallY
    );
    this._idParamBodyAngleX = CubismFramework.getIdManager().getId(
      CubismDefaultParameterId.ParamBodyAngleX
    );
    this._state = 0 /* LoadAssets */;
    this._expressionCount = 0;
    this._textureCount = 0;
    this._motionCount = 0;
    this._allMotionCount = 0;
    this._wavFileHandler = new LAppWavFileHandler();
  }
  //wavファイルハンドラ
};

// miniprogram/pages/src/lapplive2dmanager.ts
var s_instance3 = null;
var LAppLive2DManager = class _LAppLive2DManager {
  /**
   * コンストラクタ
   */
  constructor() {
    // 表示するシーンのインデックス値
    // モーション再生終了のコールバック関数
    this._finishedMotion = (self2) => {
    };
    this._viewMatrix = new CubismMatrix44();
    this._models = new csmVector();
    this._sceneIndex = 0;
    this.changeScene(this._sceneIndex);
  }
  /**
   * クラスのインスタンス（シングルトン）を返す。
   * インスタンスが生成されていない場合は内部でインスタンスを生成する。
   *
   * @return クラスのインスタンス
   */
  static getInstance() {
    if (s_instance3 == null) {
      s_instance3 = new _LAppLive2DManager();
    }
    return s_instance3;
  }
  /**
   * クラスのインスタンス（シングルトン）を解放する。
   */
  static releaseInstance() {
    if (s_instance3 != null) {
      s_instance3 = void 0;
    }
    s_instance3 = null;
  }
  /**
   * 現在のシーンで保持しているモデルを返す。
   *
   * @param no モデルリストのインデックス値
   * @return モデルのインスタンスを返す。インデックス値が範囲外の場合はNULLを返す。
   */
  getModel(no) {
    if (no < this._models.getSize()) {
      return this._models.at(no);
    }
    return null;
  }
  /**
   * 現在のシーンで保持しているすべてのモデルを解放する
   */
  releaseAllModel() {
    for (let i = 0; i < this._models.getSize(); i++) {
      this._models.at(i).release();
      this._models.set(i, null);
    }
    this._models.clear();
  }
  /**
   * 画面をドラッグした時の処理
   *
   * @param x 画面のX座標
   * @param y 画面のY座標
   */
  onDrag(x, y) {
    for (let i = 0; i < this._models.getSize(); i++) {
      const model = this.getModel(i);
      if (model) {
        model.setDragging(x, y);
      }
    }
  }
  motioneexpression(motione, expression, Finished) {
    this._models.at(0).setExpression(expression);
    this._models.at(0).startMotion(
      MotionGroupTapBody,
      motione,
      PriorityNormal,
      Finished
    );
  }
  lip1(no) {
  }
  drag(x, y) {
    this._models.at(0).drag(x, y);
  }
  motion1(motione, priority, Finished) {
    this._models.at(0).startMotion(
      MotionGroupTapBody,
      motione,
      priority,
      Finished
    );
  }
  expression1(expression) {
    this._models.at(0).setExpression1(expression);
  }
  expression2(expression) {
    this._models.at(0).setExpression(expression);
  }
  getmodel1() {
    let model = { expression: this._models.at(0)._expressions._keyValues, motion: this._models.at(0)._motions._keyValues };
    return model;
  }
  /**
   * 画面をタップした時の処理
   *
   * @param x 画面のX座標
   * @param y 画面のY座標
   */
  onTap(x, y) {
    return;
    if (DebugLogEnable) {
      LAppPal.printMessage(
        `[APP]tap point: {x: ${x.toFixed(2)} y: ${y.toFixed(2)}}`
      );
    }
    for (let i = 0; i < this._models.getSize(); i++) {
      if (this._models.at(i).hitTest(HitAreaNameHead, x, y)) {
        if (DebugLogEnable) {
          LAppPal.printMessage(
            `[APP]hit area: [${HitAreaNameHead}]`
          );
        }
        this._models.at(i).setRandomExpression();
      } else if (this._models.at(i).hitTest(HitAreaNameBody, x, y)) {
        if (DebugLogEnable) {
          LAppPal.printMessage(
            `[APP]hit area: [${HitAreaNameBody}]`
          );
        }
        this._models.at(i).startRandomMotion(
          MotionGroupTapBody,
          PriorityNormal,
          this._finishedMotion
        );
      }
    }
  }
  /**
   * 画面を更新するときの処理
   * モデルの更新処理及び描画処理を行う
   */
  onUpdate() {
    const { width, height } = canvas;
    const modelCount = this._models.getSize();
    for (let i = 0; i < modelCount; ++i) {
      const projection = new CubismMatrix44();
      const model = this.getModel(i);
      if (model.getModel()) {
        projection.scale(
          height * scale1 / width,
          scale1
        );
        projection.translate(translate1.x, translate1.y);
        if (this._viewMatrix != null) {
          projection.multiplyByMatrix(this._viewMatrix);
        }
      }
      model.update();
      model.draw(projection);
    }
  }
  /**
   * 次のシーンに切りかえる
   * サンプルアプリケーションではモデルセットの切り替えを行う。
   */
  nextScene() {
    const no = (this._sceneIndex + 1) % ModelDirSize;
    this.changeScene(no);
  }
  /**
   * シーンを切り替える
   * サンプルアプリケーションではモデルセットの切り替えを行う。
   */
  changeScene(index) {
    this._sceneIndex = index;
    if (DebugLogEnable) {
      LAppPal.printMessage(`[APP]model index: ${this._sceneIndex}`);
    }
    const model = ModelDir[index];
    const modelPath = ResourcesPath + model + "/";
    let modelJsonName = ModelDir[index];
    modelJsonName += ".model3.json";
    this.releaseAllModel();
    this._models.pushBack(new LAppModel());
    this._models.at(0).loadAssets(modelPath, modelJsonName);
  }
  setViewMatrix(m) {
    for (let i = 0; i < 16; i++) {
      this._viewMatrix.getArray()[i] = m.getArray()[i];
    }
  }
};

// miniprogram/pages/src/lapptexturemanager.ts
var LAppTextureManager = class {
  /**
   * コンストラクタ
   */
  constructor() {
    this._textures = new csmVector();
  }
  /**
   * 解放する。
   */
  release() {
    for (let ite = this._textures.begin(); ite.notEqual(this._textures.end()); ite.preIncrement()) {
      gl.deleteTexture(ite.ptr().id);
    }
    this._textures = null;
  }
  /**
   * 画像読み込み
   *
   * @param fileName 読み込む画像ファイルパス名
   * @param usePremultiply Premult処理を有効にするか
   * @return 画像情報、読み込み失敗時はnullを返す
   */
  createTextureFromPngFile(fileName, usePremultiply, callback) {
    const normalizedFileName = /^https?:\/\//.test(fileName) || fileName.startsWith("/") ? fileName : `/${fileName.replace(/^\/+/, "")}`;
    const applyImageSource = (img, source) => {
      if (/^https?:\/\//.test(source)) {
        wx.downloadFile({
          url: source,
          success: (res) => {
            if (res.statusCode === 200) {
              img.src = res.tempFilePath;
              return;
            }
            console.error("Live2D texture download failed", source, res.statusCode);
          },
          fail: (error) => {
            console.error("Live2D texture download failed", source, error);
          }
        });
        return;
      }
      img.src = source;
    };
    for (let ite = this._textures.begin(); ite.notEqual(this._textures.end()); ite.preIncrement()) {
      if (ite.ptr().fileName == normalizedFileName && ite.ptr().usePremultply == usePremultiply) {
        const query2 = wx.createSelectorQuery();
        query2.select("#img").node().exec((res) => {
          const canvas2 = res[0].node;
          ite.ptr().img = canvas2.createImage();
          ite.ptr().img.onload = () => callback(ite.ptr());
          ite.ptr().img.onerror = (error) => console.error("Live2D texture reload failed", normalizedFileName, error);
          applyImageSource(ite.ptr().img, normalizedFileName);
          return;
        });
      }
    }
    const query = wx.createSelectorQuery();
    query.select("#img").node().exec((res) => {
      const canvas2 = res[0].node;
      const img = canvas2.createImage();
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(
          gl.TEXTURE_2D,
          gl.TEXTURE_MIN_FILTER,
          gl.LINEAR_MIPMAP_LINEAR
        );
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        if (usePremultiply) {
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
        }
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.bindTexture(gl.TEXTURE_2D, null);
        const textureInfo = new TextureInfo();
        if (textureInfo != null) {
          textureInfo.fileName = normalizedFileName;
          textureInfo.width = img.width;
          textureInfo.height = img.height;
          textureInfo.id = tex;
          textureInfo.img = img;
          textureInfo.usePremultply = usePremultiply;
          this._textures.pushBack(textureInfo);
        }
        callback(textureInfo);
      };
      img.onerror = (error) => console.error("Live2D texture load failed", normalizedFileName, error);
      applyImageSource(img, normalizedFileName);
    });
  }
  /**
   * 画像の解放
   *
   * 配列に存在する画像全てを解放する。
   */
  releaseTextures() {
    for (let i = 0; i < this._textures.getSize(); i++) {
      this._textures.set(i, null);
    }
    this._textures.clear();
  }
  /**
   * 画像の解放
   *
   * 指定したテクスチャの画像を解放する。
   * @param texture 解放するテクスチャ
   */
  releaseTextureByTexture(texture) {
    for (let i = 0; i < this._textures.getSize(); i++) {
      if (this._textures.at(i).id != texture) {
        continue;
      }
      this._textures.set(i, null);
      this._textures.remove(i);
      break;
    }
  }
  /**
   * 画像の解放
   *
   * 指定した名前の画像を解放する。
   * @param fileName 解放する画像ファイルパス名
   */
  releaseTextureByFilePath(fileName) {
    for (let i = 0; i < this._textures.getSize(); i++) {
      if (this._textures.at(i).fileName == fileName) {
        this._textures.set(i, null);
        this._textures.remove(i);
        break;
      }
    }
  }
};
var TextureInfo = class {
  constructor() {
    // 画像
    this.id = null;
    // テクスチャ
    this.width = 0;
    // 横幅
    this.height = 0;
  }
  // ファイル名
};

// miniprogram/pages/src1/math/cubismviewmatrix.ts
var CubismViewMatrix = class extends CubismMatrix44 {
  /**
   * コンストラクタ
   */
  constructor() {
    super();
    this._screenLeft = 0;
    this._screenRight = 0;
    this._screenTop = 0;
    this._screenBottom = 0;
    this._maxLeft = 0;
    this._maxRight = 0;
    this._maxTop = 0;
    this._maxBottom = 0;
    this._maxScale = 0;
    this._minScale = 0;
  }
  /**
   * 移動を調整
   *
   * @param x X軸の移動量
   * @param y Y軸の移動量
   */
  adjustTranslate(x, y) {
    if (this._tr[0] * this._maxLeft + (this._tr[12] + x) > this._screenLeft) {
      x = this._screenLeft - this._tr[0] * this._maxLeft - this._tr[12];
    }
    if (this._tr[0] * this._maxRight + (this._tr[12] + x) < this._screenRight) {
      x = this._screenRight - this._tr[0] * this._maxRight - this._tr[12];
    }
    if (this._tr[5] * this._maxTop + (this._tr[13] + y) < this._screenTop) {
      y = this._screenTop - this._tr[5] * this._maxTop - this._tr[13];
    }
    if (this._tr[5] * this._maxBottom + (this._tr[13] + y) > this._screenBottom) {
      y = this._screenBottom - this._tr[5] * this._maxBottom - this._tr[13];
    }
    const tr1 = new Float32Array([
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      x,
      y,
      0,
      1
    ]);
    CubismMatrix44.multiply(tr1, this._tr, this._tr);
  }
  /**
   * 拡大率を調整
   *
   * @param cx 拡大を行うX軸の中心位置
   * @param cy 拡大を行うY軸の中心位置
   * @param scale 拡大率
   */
  adjustScale(cx, cy, scale) {
    const maxScale = this.getMaxScale();
    const minScale = this.getMinScale();
    const targetScale = scale * this._tr[0];
    if (targetScale < minScale) {
      if (this._tr[0] > 0) {
        scale = minScale / this._tr[0];
      }
    } else if (targetScale > maxScale) {
      if (this._tr[0] > 0) {
        scale = maxScale / this._tr[0];
      }
    }
    const tr1 = new Float32Array([
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      cx,
      cy,
      0,
      1
    ]);
    const tr2 = new Float32Array([
      scale,
      0,
      0,
      0,
      0,
      scale,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ]);
    const tr3 = new Float32Array([
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      -cx,
      -cy,
      0,
      1
    ]);
    CubismMatrix44.multiply(tr3, this._tr, this._tr);
    CubismMatrix44.multiply(tr2, this._tr, this._tr);
    CubismMatrix44.multiply(tr1, this._tr, this._tr);
  }
  /**
   * デバイスに対応する論理座養生の範囲の設定
   *
   * @param left      左辺のX軸の位置
   * @param right     右辺のX軸の位置
   * @param bottom    下辺のY軸の位置
   * @param top       上辺のY軸の位置
   */
  setScreenRect(left, right, bottom, top) {
    this._screenLeft = left;
    this._screenRight = right;
    this._screenBottom = bottom;
    this._screenTop = top;
  }
  /**
   * デバイスに対応する論理座標上の移動可能範囲の設定
   * @param left      左辺のX軸の位置
   * @param right     右辺のX軸の位置
   * @param bottom    下辺のY軸の位置
   * @param top       上辺のY軸の位置
   */
  setMaxScreenRect(left, right, bottom, top) {
    this._maxLeft = left;
    this._maxRight = right;
    this._maxTop = top;
    this._maxBottom = bottom;
  }
  /**
   * 最大拡大率の設定
   * @param maxScale 最大拡大率
   */
  setMaxScale(maxScale) {
    this._maxScale = maxScale;
  }
  /**
   * 最小拡大率の設定
   * @param minScale 最小拡大率
   */
  setMinScale(minScale) {
    this._minScale = minScale;
  }
  /**
   * 最大拡大率の取得
   * @return 最大拡大率
   */
  getMaxScale() {
    return this._maxScale;
  }
  /**
   * 最小拡大率の取得
   * @return 最小拡大率
   */
  getMinScale() {
    return this._minScale;
  }
  /**
   * 拡大率が最大になっているかを確認する
   *
   * @return true 拡大率は最大
   * @return false 拡大率は最大ではない
   */
  isMaxScale() {
    return this.getScaleX() >= this._maxScale;
  }
  /**
   * 拡大率が最小になっているかを確認する
   *
   * @return true 拡大率は最小
   * @return false 拡大率は最小ではない
   */
  isMinScale() {
    return this.getScaleX() <= this._minScale;
  }
  /**
   * デバイスに対応する論理座標の左辺のＸ軸位置を取得する
   * @return デバイスに対応する論理座標の左辺のX軸位置
   */
  getScreenLeft() {
    return this._screenLeft;
  }
  /**
   * デバイスに対応する論理座標の右辺のＸ軸位置を取得する
   * @return デバイスに対応する論理座標の右辺のX軸位置
   */
  getScreenRight() {
    return this._screenRight;
  }
  /**
   * デバイスに対応する論理座標の下辺のY軸位置を取得する
   * @return デバイスに対応する論理座標の下辺のY軸位置
   */
  getScreenBottom() {
    return this._screenBottom;
  }
  /**
   * デバイスに対応する論理座標の上辺のY軸位置を取得する
   * @return デバイスに対応する論理座標の上辺のY軸位置
   */
  getScreenTop() {
    return this._screenTop;
  }
  /**
   * 左辺のX軸位置の最大値の取得
   * @return 左辺のX軸位置の最大値
   */
  getMaxLeft() {
    return this._maxLeft;
  }
  /**
   * 右辺のX軸位置の最大値の取得
   * @return 右辺のX軸位置の最大値
   */
  getMaxRight() {
    return this._maxRight;
  }
  /**
   * 下辺のY軸位置の最大値の取得
   * @return 下辺のY軸位置の最大値
   */
  getMaxBottom() {
    return this._maxBottom;
  }
  /**
   * 上辺のY軸位置の最大値の取得
   * @return 上辺のY軸位置の最大値
   */
  getMaxTop() {
    return this._maxTop;
  }
  // 拡大率の最小値
};
var Live2DCubismFramework39;
((Live2DCubismFramework40) => {
  Live2DCubismFramework40.CubismViewMatrix = CubismViewMatrix;
})(Live2DCubismFramework39 || (Live2DCubismFramework39 = {}));

// miniprogram/pages/src/lappsprite.ts
var LAppSprite = class {
  /**
   * コンストラクタ
   * @param x            x座標
   * @param y            y座標
   * @param width        横幅
   * @param height       高さ
   * @param textureId    テクスチャ
   */
  constructor(x, y, width, height, textureId) {
    this._rect = new Rect();
    this._rect.left = x - width * 0.5;
    this._rect.right = x + width * 0.5;
    this._rect.up = y + height * 0.5;
    this._rect.down = y - height * 0.5;
    this._texture = textureId;
    this._vertexBuffer = null;
    this._uvBuffer = null;
    this._indexBuffer = null;
    this._positionLocation = null;
    this._uvLocation = null;
    this._textureLocation = null;
    this._positionArray = null;
    this._uvArray = null;
    this._indexArray = null;
    this._firstDraw = true;
  }
  /**
   * 解放する。
   */
  release() {
    this._rect = null;
    gl.deleteTexture(this._texture);
    this._texture = null;
    gl.deleteBuffer(this._uvBuffer);
    this._uvBuffer = null;
    gl.deleteBuffer(this._vertexBuffer);
    this._vertexBuffer = null;
    gl.deleteBuffer(this._indexBuffer);
    this._indexBuffer = null;
  }
  /**
   * テクスチャを返す
   */
  getTexture() {
    return this._texture;
  }
  /**
   * 描画する。
   * @param programId シェーダープログラム
   * @param canvas 描画するキャンパス情報
   */
  render(programId) {
    if (this._texture == null) {
      return;
    }
    if (this._firstDraw) {
      this._positionLocation = gl.getAttribLocation(programId, "position");
      gl.enableVertexAttribArray(this._positionLocation);
      this._uvLocation = gl.getAttribLocation(programId, "uv");
      gl.enableVertexAttribArray(this._uvLocation);
      this._textureLocation = gl.getUniformLocation(programId, "texture");
      gl.uniform1i(this._textureLocation, 0);
      {
        this._uvArray = new Float32Array([
          1,
          0,
          0,
          0,
          0,
          1,
          1,
          1
        ]);
        this._uvBuffer = gl.createBuffer();
      }
      {
        const maxWidth = canvas.width;
        const maxHeight = canvas.height;
        this._positionArray = new Float32Array([
          (this._rect.right - maxWidth * 0.5) / (maxWidth * 0.5),
          (this._rect.up - maxHeight * 0.5) / (maxHeight * 0.5),
          (this._rect.left - maxWidth * 0.5) / (maxWidth * 0.5),
          (this._rect.up - maxHeight * 0.5) / (maxHeight * 0.5),
          (this._rect.left - maxWidth * 0.5) / (maxWidth * 0.5),
          (this._rect.down - maxHeight * 0.5) / (maxHeight * 0.5),
          (this._rect.right - maxWidth * 0.5) / (maxWidth * 0.5),
          (this._rect.down - maxHeight * 0.5) / (maxHeight * 0.5)
        ]);
        this._vertexBuffer = gl.createBuffer();
      }
      {
        this._indexArray = new Uint16Array([0, 1, 2, 3, 2, 0]);
        this._indexBuffer = gl.createBuffer();
      }
      this._firstDraw = false;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, this._uvBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, this._uvArray, gl.STATIC_DRAW);
    gl.vertexAttribPointer(this._uvLocation, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this._vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, this._positionArray, gl.STATIC_DRAW);
    gl.vertexAttribPointer(this._positionLocation, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this._indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, this._indexArray, gl.DYNAMIC_DRAW);
    gl.bindTexture(gl.TEXTURE_2D, this._texture);
    gl.drawElements(
      gl.TRIANGLES,
      this._indexArray.length,
      gl.UNSIGNED_SHORT,
      0
    );
  }
  /**
   * 当たり判定
   * @param pointX x座標
   * @param pointY y座標
   */
  isHit(pointX, pointY) {
    const { height } = canvas;
    const y = height - pointY;
    return pointX >= this._rect.left && pointX <= this._rect.right && y <= this._rect.up && y >= this._rect.down;
  }
};
var Rect = class {
  // 下辺
};

// miniprogram/pages/src/touchmanager.ts
var TouchManager = class {
  /**
   * コンストラクタ
   */
  constructor() {
    this._startX = 0;
    this._startY = 0;
    this._lastX = 0;
    this._lastY = 0;
    this._lastX1 = 0;
    this._lastY1 = 0;
    this._lastX2 = 0;
    this._lastY2 = 0;
    this._lastTouchDistance = 0;
    this._deltaX = 0;
    this._deltaY = 0;
    this._scale = 1;
    this._touchSingle = false;
    this._flipAvailable = false;
  }
  getCenterX() {
    return this._lastX;
  }
  getCenterY() {
    return this._lastY;
  }
  getDeltaX() {
    return this._deltaX;
  }
  getDeltaY() {
    return this._deltaY;
  }
  getStartX() {
    return this._startX;
  }
  getStartY() {
    return this._startY;
  }
  getScale() {
    return this._scale;
  }
  getX() {
    return this._lastX;
  }
  getY() {
    return this._lastY;
  }
  getX1() {
    return this._lastX1;
  }
  getY1() {
    return this._lastY1;
  }
  getX2() {
    return this._lastX2;
  }
  getY2() {
    return this._lastY2;
  }
  isSingleTouch() {
    return this._touchSingle;
  }
  isFlickAvailable() {
    return this._flipAvailable;
  }
  disableFlick() {
    this._flipAvailable = false;
  }
  /**
   * タッチ開始時イベント
   * @param deviceX タッチした画面のxの値
   * @param deviceY タッチした画面のyの値
   */
  touchesBegan(deviceX, deviceY) {
    this._lastX = deviceX;
    this._lastY = deviceY;
    this._startX = deviceX;
    this._startY = deviceY;
    this._lastTouchDistance = -1;
    this._flipAvailable = true;
    this._touchSingle = true;
  }
  /**
   * ドラッグ時のイベント
   * @param deviceX タッチした画面のxの値
   * @param deviceY タッチした画面のyの値
   */
  touchesMoved(deviceX, deviceY) {
    this._lastX = deviceX;
    this._lastY = deviceY;
    this._lastTouchDistance = -1;
    this._touchSingle = true;
  }
  /**
   * フリックの距離測定
   * @return フリック距離
   */
  getFlickDistance() {
    return this.calculateDistance(
      this._startX,
      this._startY,
      this._lastX,
      this._lastY
    );
  }
  /**
   * 点１から点２への距離を求める
   *
   * @param x1 １つ目のタッチした画面のxの値
   * @param y1 １つ目のタッチした画面のyの値
   * @param x2 ２つ目のタッチした画面のxの値
   * @param y2 ２つ目のタッチした画面のyの値
   */
  calculateDistance(x1, y1, x2, y2) {
    return Math.sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2));
  }
  /**
   * ２つ目の値から、移動量を求める。
   * 違う方向の場合は移動量０。同じ方向の場合は、絶対値が小さい方の値を参照する。
   *
   * @param v1 １つ目の移動量
   * @param v2 ２つ目の移動量
   *
   * @return 小さい方の移動量
   */
  calculateMovingAmount(v1, v2) {
    if (v1 > 0 != v2 > 0) {
      return 0;
    }
    const sign2 = v1 > 0 ? 1 : -1;
    const absoluteValue1 = Math.abs(v1);
    const absoluteValue2 = Math.abs(v2);
    return sign2 * (absoluteValue1 < absoluteValue2 ? absoluteValue1 : absoluteValue2);
  }
  // フリップが有効かどうか
};

// miniprogram/pages/src/lappview.ts
var LAppView = class {
  /**
   * コンストラクタ
   */
  constructor() {
    this._programId = null;
    this._back = null;
    this._gear = null;
    this._touchManager = new TouchManager();
    this._deviceToScreen = new CubismMatrix44();
    this._viewMatrix = new CubismViewMatrix();
  }
  /**
   * 初期化する。
   */
  initialize() {
    const { width, height } = canvas;
    const ratio = width / height;
    const left = -ratio;
    const right = ratio;
    const bottom = ViewLogicalLeft;
    const top = ViewLogicalRight;
    this._viewMatrix.setScreenRect(left, right, bottom, top);
    this._viewMatrix.scale(ViewScale, ViewScale);
    this._deviceToScreen.loadIdentity();
    if (width > height) {
      const screenW = Math.abs(right - left);
      this._deviceToScreen.scaleRelative(screenW / width, -screenW / width);
    } else {
      const screenH = Math.abs(top - bottom);
      this._deviceToScreen.scaleRelative(screenH / height, -screenH / height);
    }
    this._deviceToScreen.translateRelative(-width * 0.5, -height * 0.5);
    this._viewMatrix.setMaxScale(ViewMaxScale);
    this._viewMatrix.setMinScale(ViewMinScale);
    this._viewMatrix.setMaxScreenRect(
      ViewLogicalMaxLeft,
      ViewLogicalMaxRight,
      ViewLogicalMaxBottom,
      ViewLogicalMaxTop
    );
  }
  /**
   * 解放する
   */
  release() {
    this._viewMatrix = null;
    this._touchManager = null;
    this._deviceToScreen = null;
    if (this._gear) {
      this._gear.release();
      this._gear = null;
    }
    this._back.release();
    this._back = null;
    gl.deleteProgram(this._programId);
    this._programId = null;
  }
  /**
   * 描画する。
   */
  render() {
    gl.useProgram(this._programId);
    if (this._back) {
      this._back.render(this._programId);
    }
    if (this._gear) {
      this._gear.render(this._programId);
    }
    gl.flush();
    const live2DManager = LAppLive2DManager.getInstance();
    live2DManager.setViewMatrix(this._viewMatrix);
    live2DManager.onUpdate();
  }
  /**
   * 画像の初期化を行う。
   */
  initializeSprite() {
    const width = canvas.width;
    const height = canvas.height;
    const textureManager = LAppDelegate.getInstance().getTextureManager();
    const resourcesPath = ResourcesPath;
    let imageName = "";
    imageName = BackImageName;
    const windowInfo2 = wx.getWindowInfo();
    const initBackGroundTexture = (textureInfo) => {
      const x = width * 0.5;
      const y = height * 0.5;
      const fwidth = textureInfo.width * 2;
      const fheight = height * 0.95;
      this._back = new LAppSprite(x, y, windowInfo2.screenWidth, windowInfo2.screenHeight, textureInfo.id);
    };
    if (imageName) {
      textureManager.createTextureFromPngFile(
        resourcesPath + imageName,
        false,
        initBackGroundTexture
      );
    }
    imageName = GearImageName;
    if (imageName) {
      const initGearTexture = (textureInfo) => {
        const x = width - textureInfo.width * 0.5;
        const y = height - textureInfo.height * 0.5;
        const fwidth = textureInfo.width;
        const fheight = textureInfo.height;
        this._gear = new LAppSprite(x, y, fwidth, fheight, textureInfo.id);
      };
      textureManager.createTextureFromPngFile(
        resourcesPath + imageName,
        false,
        initGearTexture
      );
    }
    if (this._programId == null) {
      this._programId = LAppDelegate.getInstance().createShader();
    }
  }
  /**
   * タッチされた時に呼ばれる。
   *
   * @param pointX スクリーンX座標
   * @param pointY スクリーンY座標
   */
  onTouchesBegan(pointX, pointY) {
    this._touchManager.touchesBegan(pointX, pointY);
  }
  /**
   * タッチしているときにポインタが動いたら呼ばれる。
   *
   * @param pointX スクリーンX座標
   * @param pointY スクリーンY座標
   */
  onTouchesMoved(pointX, pointY) {
    const viewX = this.transformViewX(this._touchManager.getX());
    const viewY = this.transformViewY(this._touchManager.getY());
    this._touchManager.touchesMoved(pointX, pointY);
    const live2DManager = LAppLive2DManager.getInstance();
    live2DManager.onDrag(viewX, viewY);
  }
  /**
   * タッチが終了したら呼ばれる。
   *
   * @param pointX スクリーンX座標
   * @param pointY スクリーンY座標
   */
  onTouchesEnded(pointX, pointY) {
    const live2DManager = LAppLive2DManager.getInstance();
    live2DManager.onDrag(0, 0);
    {
      const x = this._deviceToScreen.transformX(
        this._touchManager.getX()
      );
      const y = this._deviceToScreen.transformY(
        this._touchManager.getY()
      );
      if (DebugTouchLogEnable) {
        LAppPal.printMessage(`[APP]touchesEnded x: ${x} y: ${y}`);
      }
      live2DManager.onTap(x, y);
      if (this._gear && this._gear.isHit(pointX, pointY)) {
        live2DManager.nextScene();
      }
    }
  }
  /**
   * X座標をView座標に変換する。
   *
   * @param deviceX デバイスX座標
   */
  transformViewX(deviceX) {
    const screenX = this._deviceToScreen.transformX(deviceX);
    return this._viewMatrix.invertTransformX(screenX);
  }
  /**
   * Y座標をView座標に変換する。
   *
   * @param deviceY デバイスY座標
   */
  transformViewY(deviceY) {
    const screenY = this._deviceToScreen.transformY(deviceY);
    return this._viewMatrix.invertTransformY(screenY);
  }
  /**
   * X座標をScreen座標に変換する。
   * @param deviceX デバイスX座標
   */
  transformScreenX(deviceX) {
    return this._deviceToScreen.transformX(deviceX);
  }
  /**
   * Y座標をScreen座標に変換する。
   *
   * @param deviceY デバイスY座標
   */
  transformScreenY(deviceY) {
    return this._deviceToScreen.transformY(deviceY);
  }
  // クリック中
};

// miniprogram/pages/src/lappdelegate.ts
var canvas;
var s_instance4;
var gl;
var frameBuffer;
var LAppDelegate = class _LAppDelegate {
  /**
   * クラスのインスタンス（シングルトン）を返す。
   * インスタンスが生成されていない場合は内部でインスタンスを生成する。
   *
   * @return クラスのインスタンス
   */
  static getInstance() {
    if (s_instance4 == null) {
      s_instance4 = new _LAppDelegate();
    }
    return s_instance4;
  }
  /**
   * クラスのインスタンス（シングルトン）を解放する。
   */
  static releaseInstance() {
  }
  /**
   * APPに必要な物を初期化する。
   */
  initialize(onReady) {
    wx.createSelectorQuery().select("#myCanvas").fields({ node: true, size: true }, (res) => {
      if (!res || !res.node || !res.width || !res.height) {
        console.error("Live2D canvas init failed: canvas node not ready");
        return;
      }
      const systemInfo = wx.getWindowInfo();
      const pixelRatio = systemInfo.pixelRatio || 1;
      canvas = res.node;
      canvas.width = Math.max(1, res.width * pixelRatio);
      canvas.height = Math.max(1, res.height * pixelRatio);
      gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        premultipliedAlpha: false
      });
      if (!gl) {
        console.error("Live2D canvas init failed: webgl context unavailable");
        return;
      }
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      this._view.initialize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      this.initializeCubism();
      if (onReady) {
        onReady();
      }
    }).exec();
    return true;
  }
  /**
   * Resize canvas and re-initialize view.
   */
  onResize() {
    this._resizeCanvas();
    this._view.initialize();
    this._view.initializeSprite();
    const viewport = [0, 0, canvas.width, canvas.height];
    gl.viewport(viewport[0], viewport[1], viewport[2], viewport[3]);
  }
  /**
   * 解放する。
   */
  release() {
  }
  /**
   * 実行処理。
   */
  run() {
    if (s_instance4 == null) {
      return;
    }
    LAppPal.updateTime();
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.clearDepth(1);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    this._view.render();
  }
  /**
   * シェーダーを登録する。
   */
  createShader() {
    const vertexShaderId = gl.createShader(gl.VERTEX_SHADER);
    if (vertexShaderId == null) {
      LAppPal.printMessage("failed to create vertexShader");
      return null;
    }
    const vertexShader = "precision mediump float;attribute vec3 position;attribute vec2 uv;varying vec2 vuv;void main(void){   gl_Position = vec4(position, 1.0);   vuv = uv;}";
    gl.shaderSource(vertexShaderId, vertexShader);
    gl.compileShader(vertexShaderId);
    const fragmentShaderId = gl.createShader(gl.FRAGMENT_SHADER);
    if (fragmentShaderId == null) {
      LAppPal.printMessage("failed to create fragmentShader");
      return null;
    }
    const fragmentShader = "precision mediump float;varying vec2 vuv;uniform sampler2D texture;void main(void){   gl_FragColor = texture2D(texture, vuv);}";
    gl.shaderSource(fragmentShaderId, fragmentShader);
    gl.compileShader(fragmentShaderId);
    const programId = gl.createProgram();
    gl.attachShader(programId, vertexShaderId);
    gl.attachShader(programId, fragmentShaderId);
    gl.deleteShader(vertexShaderId);
    gl.deleteShader(fragmentShaderId);
    gl.linkProgram(programId);
    gl.useProgram(programId);
    return programId;
  }
  /**
   * View情報を取得する。
   */
  getView() {
    return this._view;
  }
  getTextureManager() {
    return this._textureManager;
  }
  /**
   * コンストラクタ
   */
  constructor() {
    this._captured = false;
    this._mouseX = 0;
    this._mouseY = 0;
    this._isEnd = false;
    this._cubismOption = new Option();
    this._view = new LAppView();
    this._textureManager = new LAppTextureManager();
  }
  /**
   * Cubism SDKの初期化
   */
  initializeCubism() {
    this._cubismOption.logFunction = LAppPal.printMessage;
    this._cubismOption.loggingLevel = CubismLoggingLevel;
    CubismFramework.startUp(this._cubismOption);
    CubismFramework.initialize();
    LAppLive2DManager.getInstance();
    LAppPal.updateTime();
    this._view.initializeSprite();
  }
  /**
   * Resize the canvas to fill the screen.
   */
  _resizeCanvas() {
  }
  // テクスチャマネージャー
};
