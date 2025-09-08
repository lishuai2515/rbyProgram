(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["packageUser/pages/task/conversation"],{

/***/ 332:
/*!***************************************************************************************!*\
  !*** D:/前端项目/rbyProgram/main.js?{"page":"packageUser%2Fpages%2Ftask%2Fconversation"} ***!
  \***************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 3);
__webpack_require__(/*! uni-pages */ 25);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 24));
var _conversation = _interopRequireDefault(__webpack_require__(/*! ./packageUser/pages/task/conversation.vue */ 333));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_conversation.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-toutiao/dist/index.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-toutiao/dist/index.js */ 1)["createPage"]))

/***/ }),

/***/ 333:
/*!******************************************************************!*\
  !*** D:/前端项目/rbyProgram/packageUser/pages/task/conversation.vue ***!
  \******************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _conversation_vue_vue_type_template_id_0beeaf74_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./conversation.vue?vue&type=template&id=0beeaf74&scoped=true& */ 334);
/* harmony import */ var _conversation_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./conversation.vue?vue&type=script&lang=js& */ 336);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _conversation_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _conversation_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _conversation_vue_vue_type_style_index_0_id_0beeaf74_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./conversation.vue?vue&type=style&index=0&id=0beeaf74&lang=scss&scoped=true& */ 340);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 33);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _conversation_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _conversation_vue_vue_type_template_id_0beeaf74_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _conversation_vue_vue_type_template_id_0beeaf74_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "0beeaf74",
  null,
  false,
  _conversation_vue_vue_type_template_id_0beeaf74_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "packageUser/pages/task/conversation.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 334:
/*!*************************************************************************************************************!*\
  !*** D:/前端项目/rbyProgram/packageUser/pages/task/conversation.vue?vue&type=template&id=0beeaf74&scoped=true& ***!
  \*************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_template_id_0beeaf74_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./conversation.vue?vue&type=template&id=0beeaf74&scoped=true& */ 335);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_template_id_0beeaf74_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_template_id_0beeaf74_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_template_id_0beeaf74_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_template_id_0beeaf74_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 335:
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/前端项目/rbyProgram/packageUser/pages/task/conversation.vue?vue&type=template&id=0beeaf74&scoped=true& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    uIcon: function () {
      return Promise.all(/*! import() | uni_modules/uview-ui/components/u-icon/u-icon */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uview-ui/components/u-icon/u-icon")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uview-ui/components/u-icon/u-icon.vue */ 459))
    },
    uButton: function () {
      return Promise.all(/*! import() | uni_modules/uview-ui/components/u-button/u-button */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uview-ui/components/u-button/u-button")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uview-ui/components/u-button/u-button.vue */ 398))
    },
    "u-Input": function () {
      return Promise.all(/*! import() | uni_modules/uview-ui/components/u--input/u--input */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uview-ui/components/u--input/u--input")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uview-ui/components/u--input/u--input.vue */ 445))
    },
    uPopup: function () {
      return Promise.all(/*! import() | uni_modules/uview-ui/components/u-popup/u-popup */[__webpack_require__.e("common/vendor"), __webpack_require__.e("uni_modules/uview-ui/components/u-popup/u-popup")]).then(__webpack_require__.bind(null, /*! @/uni_modules/uview-ui/components/u-popup/u-popup.vue */ 408))
    },
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  if (!_vm._isMounted) {
    _vm.e0 = function ($event) {
      _vm.show = false
    }
  }
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 336:
/*!*******************************************************************************************!*\
  !*** D:/前端项目/rbyProgram/packageUser/pages/task/conversation.vue?vue&type=script&lang=js& ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./conversation.vue?vue&type=script&lang=js& */ 337);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 337:
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/前端项目/rbyProgram/packageUser/pages/task/conversation.vue?vue&type=script&lang=js& ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 3);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _regenerator = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/regenerator */ 58));
var _slicedToArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/slicedToArray */ 4));
var _asyncToGenerator2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ 60));
var _api = __webpack_require__(/*! @/js/request/api.js */ 167);
var _coze = __webpack_require__(/*! @/js/utils/coze.js */ 338);
var _coze2 = __webpack_require__(/*! @/js/utils/coze1.js */ 339);
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }
var tricolor = function tricolor() {
  __webpack_require__.e(/*! require.ensure | components/tricolor/index */ "components/tricolor/index").then((function () {
    return resolve(__webpack_require__(/*! @/components/tricolor/index.vue */ 416));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var _default = {
  components: {
    tricolor: tricolor
  },
  data: function data() {
    return {
      state: 0,
      officialName: "",
      petName: "",
      robotId: "",
      orderNumber: "",
      stage: "",
      subjectName: "",
      stageName: "",
      day: "",
      workId: "",
      workId1: "7530144793817595914",
      sessionId: "",
      cozeToken: '',
      buttonTop: 0,
      navHeight: 0,
      navHeight1: 0,
      bottomSafeHeight: 0,
      bottomSafeHeight1: 0,
      list: [],
      listIndex: 0,
      timestamp: Date.now(),
      imageUrl: '',
      askText: '',
      inputText: '',
      disabled: false,
      resume_data: '',
      previewText: "",
      bottomType: 0,
      returnState: false,
      show: false,
      show1: false,
      show2: false,
      show3: false,
      showTitleState: 0,
      previewState: 0,
      saveState: 0,
      keepState: 0,
      sendState: false,
      momentState: false,
      event_id: "",
      interrupt_type: "",
      scrollTop: 0,
      oldScrollTop: 0,
      isScrolling: false,
      scrollIntoId: 'bottom-anchor',
      sentences: [],
      // 分割后的句子数组
      audioUrls: [],
      // 音频路径数组
      audioCtx: null,
      // 音频实例数组
      retryCount: 3,
      errorText: '',
      tricolorState: false,
      loading: false,
      upLoadState: false,
      chooseState: true,
      timeInterval: null,
      setTime: 0,
      videoHtml: "",
      inputBottom: '0',
      keyboardHeight: 0
    };
  },
  onLoad: function onLoad(option) {
    var _systemInfo$safeAreaI;
    var systemInfo = uni.getSystemInfoSync();
    var menuButtonInfo = uni.getMenuButtonBoundingClientRect();
    var statusBarHeight = systemInfo.statusBarHeight;
    var titleBarHeight = (menuButtonInfo.top - statusBarHeight) * 2 + menuButtonInfo.height;
    var navBarHeight = statusBarHeight + titleBarHeight;
    var bottomSafeHeight = ((_systemInfo$safeAreaI = systemInfo.safeAreaInsets) === null || _systemInfo$safeAreaI === void 0 ? void 0 : _systemInfo$safeAreaI.bottom) || systemInfo.windowBottom || 0;
    this.bottomSafeHeight = bottomSafeHeight + 'px';
    this.navHeight = 'calc(100vh - ' + (bottomSafeHeight * 2 + 520) + 'rpx)';
    this.navHeight1 = 'calc(100vh - ' + (bottomSafeHeight * 2 + 620) + 'rpx)';
    this.buttonTop = statusBarHeight + (titleBarHeight - this.rpxToPx(40, systemInfo.windowWidth) / systemInfo.pixelRatio) / 2 + 'px';
    if (option.workId != undefined) {
      this.workId = option.workId;
    }
    // if (option.robotId != undefined) {
    // 	this.robotId = option.robotId
    // }
    // if (option.orderNumber != undefined) {
    // 	this.orderNumber = option.orderNumber
    // }
    if (uni.getStorageSync('userOrderNumber') != '') {
      this.orderNumber = uni.getStorageSync('userOrderNumber');
    }
    if (uni.getStorageSync('userRobotId') != '') {
      this.robotId = uni.getStorageSync('userRobotId');
    }
    if (option.stage != undefined) {
      this.stage = option.stage;
    }
    if (option.subjectName != undefined) {
      this.subjectName = option.subjectName;
    }
    if (option.stageName != undefined) {
      this.stageName = option.stageName;
    }
    if (option.day != undefined) {
      this.day = option.day;
    }
    if (option.state != undefined) {
      this.state = option.state;
    }
    if (option.officialName != undefined) {
      this.officialName = option.officialName;
    }
    if (option.petName != undefined) {
      this.petName = option.petName;
    }
    if (uni.getStorageSync('previewState') == '') {
      this.previewState = 0;
    } else {
      this.previewState = uni.getStorageSync('previewState');
    }
    if (this.state == 0) {
      var savedTimestamp = uni.getStorageSync('myTimestamp');
      var currentTime = new Date().getTime();
      var twentyHoursInMs = 23 * 60 * 60 * 1000;
      if (currentTime - savedTimestamp > twentyHoursInMs) {
        uni.removeStorageSync('myTimestamp');
        uni.removeStorageSync('day');
        uni.removeStorageSync('historyProcess');
        this.isLoading();
        this.generateDeductionKey(0);
      } else {
        if (uni.getStorageSync('historyProcess') != '') {
          if (uni.getStorageSync('day') == this.day) {
            var list = JSON.parse(uni.getStorageSync('historyProcess'));
            this.getHistory(list);
          } else {
            this.isLoading();
            this.generateDeductionKey(0);
          }
        } else {
          this.isLoading();
          this.generateDeductionKey(0);
        }
      }
    } else if (this.state == 1) {
      this.getDialogueInfo();
    }
    this.tricolorState = true;
  },
  onReady: function onReady() {
    var _this = this;
    this.keyboardHeight = '0px';
    uni.onKeyboardHeightChange(function (res) {
      var systemInfo = uni.getSystemInfoSync();
      var virtualKeyHeight = systemInfo.screenHeight - systemInfo.windowHeight; // 计算虚拟按键栏高度
      var actualKeyboardHeight = res.height - virtualKeyHeight; // 计算实际键盘高度
      actualKeyboardHeight = actualKeyboardHeight > 0 ? actualKeyboardHeight : 0; // 避免负值
      _this.keyboardHeight = actualKeyboardHeight + 'px';
    });
  },
  onHide: function onHide() {
    clearInterval(this.timeInterval);
    this.timeInterval = null;
    this.setTime = 0;
    if (this.keepState == 0) {
      if (this.list.length > 1) {
        var timestamp = new Date().getTime();
        uni.setStorageSync('myTimestamp', timestamp);
        uni.setStorageSync('historyProcess', JSON.stringify(this.list));
        uni.setStorageSync('day', this.day);
      }
    }
  },
  onUnload: function onUnload() {
    if (this.audioCtx) {
      this.audioCtx.destroy();
    }
    if (this.keepState == 0) {
      if (this.list.length > 1) {
        var timestamp = new Date().getTime();
        uni.setStorageSync('myTimestamp', timestamp);
        uni.setStorageSync('historyProcess', JSON.stringify(this.list));
        uni.setStorageSync('day', this.day);
      }
    }
  },
  methods: {
    streamRun: function streamRun(e) {
      var _this2 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee() {
        var data, inputText, reply, datas, i, containsFrontendOperation, matchResult, extractedContent, arr, text, text1, parts, optionList, _text;
        return _regenerator.default.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                data = {
                  parameters: {
                    conversation_id: "",
                    robot_no: _this2.orderNumber,
                    prompt: "",
                    image_url: "",
                    resume_data: ""
                  },
                  // cozeToken: this.cozeToken,
                  cozeToken: 'pat_EVRhvNb5LOLEhyC6ZA67JDUM6K14crUWKcngiwyfHF8bxXaMWqCOXELAc531UM0Q',
                  workflow_id: e == 0 ? _this2.workId : _this2.workId1
                };
                inputText = String(JSON.stringify({
                  'input': _this2.resume_data
                }));
                if (e == 1) {
                  _this2.isLoading();
                  data.parameters.image_url = _this2.imageUrl;
                  data.parameters.resume_data = inputText;
                } else {
                  data.parameters.conversation_id = _this2.sessionId;
                }
                _context.next = 5;
                return (0, _coze.callCozeAPI)(data);
              case 5:
                reply = _context.sent;
                if (!reply.success) {
                  _context.next = 44;
                  break;
                }
                _this2.loading = false;
                datas = _this2.analysis(reply.data.data);
                console.log(2222, datas);
                if (!(datas[datas.length - 1].event == 'Done' || datas[datas.length - 1].event == 'event:Done')) {
                  _context.next = 28;
                  break;
                }
                i = 0;
              case 12:
                if (!(i < datas.length)) {
                  _context.next = 26;
                  break;
                }
                if (!(datas[i].data.content == '流程异常')) {
                  _context.next = 18;
                  break;
                }
                _this2.disabled = true;
                if (datas[datas.length - 1].data.interrupt_data == undefined) {
                  _this2.list.push({
                    rby: datas[0].data.content,
                    option: '',
                    user: "",
                    btnType: 15,
                    event_id: '',
                    times: 0,
                    audioUrl: [],
                    states: 1
                  });
                  _this2.returnState = true;
                }
                _context.next = 23;
                break;
              case 18:
                _this2.inputText = JSON.parse(datas[0].data.content).output;
                _this2.list.push({
                  rby: '',
                  option: [],
                  user: "",
                  image: _this2.imageUrl,
                  btnType: 8,
                  event_id: '',
                  states: 2
                });
                _this2.streamResume(2, 0);
                _this2.scrollToBottom();
                return _context.abrupt("return");
              case 23:
                i++;
                _context.next = 12;
                break;
              case 26:
                _context.next = 42;
                break;
              case 28:
                i = 0;
              case 29:
                if (!(i < datas.length)) {
                  _context.next = 42;
                  break;
                }
                if (!(datas[i].event == 'Error' || datas[i].event == 'event:Error')) {
                  _context.next = 37;
                  break;
                }
                if (!(datas[i].data.error_code == 4000)) {
                  _context.next = 36;
                  break;
                }
                _this2.errorText = datas[i].data.error_message;
                return _context.abrupt("return");
              case 36:
                if (datas[i].data.error_code == 5000) {
                  _this2.errorText = datas[i].data.debug_url;
                  _this2.addErrorInfo();
                  _this2.show1 = true;
                }
              case 37:
                if (datas[i].event == 'Message' || datas[i].event == "event:Message") {
                  containsFrontendOperation = datas[i].data.content.includes("前端操作：") || datas[i].data.content.includes("前端操作:");
                  if (containsFrontendOperation) {
                    matchResult = datas[i].data.content.match(/[:：]([^\n]*)/);
                    extractedContent = matchResult ? matchResult[1].trim() : "未找到匹配内容";
                    if (extractedContent != '未找到匹配内容') {
                      if (extractedContent == "图像解析") {
                        _this2.bottomType = 8;
                        _this2.sendState = false;
                      }
                    }
                  } else {
                    if (datas[i].data.node_type != "<UNSET>") {
                      _this2.list.push({
                        rby: _this2.processText(datas[i].data.content),
                        user: "",
                        btnType: 5,
                        event_id: datas[datas.length - 1].data.interrupt_data.event_id,
                        times: 0,
                        audioUrl: [],
                        states: 0
                      });
                      _this2.processAndPlay(_this2.processText(datas[i].data.content));
                      _this2.scrollToBottom();
                      _this2.sendState = false;
                    }
                  }
                }
                if (datas[i].event == "Interrupt" || datas[i].event == "event:Interrupt") {
                  _this2.bottomType = datas[datas.length - 1].data.interrupt_data.type;
                  _this2.event_id = datas[datas.length - 1].data.interrupt_data.event_id;
                  if (datas[i].data.interrupt_data.type == 2) {
                    if (JSON.parse(datas[datas.length - 1].data.interrupt_data.data).content.includes('\n- ')) {
                      arr = [];
                      text = JSON.parse(datas[datas.length - 1].data.interrupt_data.data).content.replace(/^[\s\S]*?\n- /, "");
                      text1 = JSON.parse(datas[datas.length - 1].data.interrupt_data.data).content.split("\n- ")[0];
                      parts = text.split("\n- "); // 2. 去除可能的空字符串（如果有）
                      optionList = parts.filter(function (item) {
                        return item.trim() !== "";
                      });
                      for (i = 0; i < optionList.length; i++) {
                        arr.push({
                          text: optionList[i],
                          isChecked: false
                        });
                      }
                      _this2.list.push({
                        rby: _this2.processText(text1),
                        option: arr,
                        user: "",
                        btnType: datas[datas.length - 1].data.interrupt_data.type,
                        event_id: datas[datas.length - 1].data.interrupt_data.event_id,
                        times: 0,
                        audioUrl: [],
                        states: 0
                      });
                      _this2.listIndex = _this2.list.length - 1;
                      _this2.chooseState = true;
                      _this2.sendState = false;
                      _this2.processAndPlay(_this2.processText(text1));
                      _this2.scrollToBottom();
                    } else {
                      _text = JSON.parse(datas[i].data.interrupt_data.data).content;
                      _this2.list.push({
                        rby: _this2.processText(_text),
                        user: "",
                        btnType: 5,
                        event_id: datas[i].data.interrupt_data.event_id,
                        states: 0
                      });
                      _this2.bottomType = 5;
                      _this2.sendState = false;
                      _this2.processAndPlay(_this2.processText(_text));
                      _this2.scrollToBottom();
                    }
                  } else if (datas[i].data.interrupt_data.type == 5) {
                    // this.list.push({
                    // 	rby: this.processText(datas[i].data.content),
                    // 	option: [],
                    // 	user: "",
                    // 	btnType: datas[i].data.interrupt_data.type,
                    // 	event_id: datas[i].data.interrupt_data.event_id,
                    // 	times: 0,
                    // 	audioUrl: [],
                    // 	states: 0
                    // })
                    // this.processAndPlay(this.processText(datas[i].data.content))
                    // this.scrollToBottom()
                    // this.sendState = false
                  }
                }
              case 39:
                i++;
                _context.next = 29;
                break;
              case 42:
                _context.next = 45;
                break;
              case 44:
                _this2.show1 = true;
              case 45:
              case "end":
                return _context.stop();
            }
          }
        }, _callee);
      }))();
    },
    streamResume: function streamResume(e, e1) {
      var _this3 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee2() {
        var that, inputText, data, reply, content, data1, filteredData, datas, i, containsFrontendOperation, matchResult, extractedContent, _parts$, parts, _content, _parts$2, _parts, _content2, num, _containsFrontendOperation, _matchResult, _extractedContent, _parts2$, _parts2, _content3, arr, text, text1, _parts3, optionList, _text2;
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                that = _this3;
                _this3.timeInterval = setInterval(function () {
                  that.setTime += 1;
                  if (that.setTime == 15) {
                    that.show3 = true;
                    that.loading = false;
                  }
                }, 1000);
                _this3.sendState = true;
                inputText = '';
                if (e1 == 0) {
                  inputText = String(JSON.stringify({
                    'image_info': _this3.inputText
                  }));
                } else {
                  inputText = String(JSON.stringify({
                    'input': _this3.inputText
                  }));
                }
                data = {
                  // cozeToken: this.cozeToken,
                  cozeToken: 'pat_EVRhvNb5LOLEhyC6ZA67JDUM6K14crUWKcngiwyfHF8bxXaMWqCOXELAc531UM0Q',
                  conversation_id: _this3.sessionId,
                  workflow_id: _this3.workId,
                  event_id: e == 0 ? _this3.list[_this3.listIndex].event_id : _this3.event_id,
                  interrupt_type: e == 0 ? _this3.list[_this3.listIndex].btnType : 5,
                  resume_data: e == 2 ? inputText : _this3.resume_data
                };
                _this3.inputText = '';
                _context2.next = 9;
                return (0, _coze2.callCozeAPI1)(data);
              case 9:
                reply = _context2.sent;
                content = '';
                if (!reply.success) {
                  _context2.next = 89;
                  break;
                }
                clearInterval(_this3.timeInterval);
                _this3.timeInterval = null;
                _this3.setTime = 0;
                _this3.show3 = false;
                _this3.loading = false;
                if (!(JSON.stringify(reply.data.data) == "{}")) {
                  _context2.next = 23;
                  break;
                }
                _this3.show1 = true;
                _this3.keepState = 3;
                _this3.loading = false;
                _context2.next = 87;
                break;
              case 23:
                _this3.loading = false;
                data1 = _this3.analysis(reply.data.data);
                filteredData = data1.filter(function (item) {
                  return item.event !== "PING" || item.event !== "event:PING";
                });
                datas = filteredData;
                console.log(2222, datas);
                i = 0;
              case 29:
                if (!(i < datas.length)) {
                  _context2.next = 40;
                  break;
                }
                if (!(datas[i].event == 'Error')) {
                  _context2.next = 37;
                  break;
                }
                if (!(datas[i].data.error_code == 4000)) {
                  _context2.next = 36;
                  break;
                }
                _this3.errorText = datas[i].data.error_message;
                return _context2.abrupt("return");
              case 36:
                if (datas[i].data.error_code == 5000) {
                  _this3.errorText = datas[i].data.debug_url;
                  _this3.addErrorInfo();
                  _this3.show1 = true;
                }
              case 37:
                i++;
                _context2.next = 29;
                break;
              case 40:
                if (!(datas[datas.length - 1].event == "Done" || datas[datas.length - 1].event == "event:Done")) {
                  _context2.next = 62;
                  break;
                }
                i = 0;
              case 42:
                if (!(i < datas.length)) {
                  _context2.next = 60;
                  break;
                }
                if (!(datas[i].data.node_type != 'End')) {
                  _context2.next = 48;
                  break;
                }
                containsFrontendOperation = datas[i].data.content.includes("前端操作：") || datas[i].data.content.includes("前端操作:");
                if (containsFrontendOperation) {
                  matchResult = datas[i].data.content.match(/[:：]([^\n]*)/);
                  extractedContent = matchResult ? matchResult[1].trim() : "未找到匹配内容";
                  if (extractedContent != '未找到匹配内容') {
                    if (extractedContent == "生成明日预告") {
                      parts = datas[i].data.content.split("内容："); // 2. 取第二部分（索引 1），并去除可能的换行符
                      _content = (_parts$ = parts[1]) === null || _parts$ === void 0 ? void 0 : _parts$.trim();
                      _this3.list.push({
                        rby: "",
                        option: [],
                        user: "",
                        circleOfFriends: "",
                        tomorrow: _this3.processText(_content),
                        btnType: 12,
                        event_id: "",
                        states: 0
                      });
                      _this3.bottomType = 10;
                      _this3.scrollToBottom();
                    } else if (extractedContent == "生成朋友圈") {
                      _parts = datas[i].data.content.split("内容：");
                      _content2 = (_parts$2 = _parts[1]) === null || _parts$2 === void 0 ? void 0 : _parts$2.trim();
                      _this3.list.push({
                        rby: _this3.processText(_content2),
                        option: [],
                        user: "",
                        momentState: true,
                        circleOfFriends: _this3.processText(datas[0].data.content),
                        btnType: 13,
                        event_id: "",
                        states: 0
                      });
                      _this3.scrollToBottom();
                    }
                  }
                } else {
                  if (datas[i].data.content == '流程结束') {
                    _this3.list.push({
                      rby: _this3.processText(datas[0].data.content),
                      option: [],
                      user: "",
                      // circleOfFriends: this.processText(datas[i].data.content),
                      btnType: 5,
                      event_id: "",
                      states: 0
                    });
                    _this3.scrollToBottom();
                  } else {
                    _this3.list.push({
                      rby: _this3.processText(datas[i].data.content),
                      option: [],
                      user: "",
                      moments: '',
                      circleOfFriends: '123',
                      btnType: 5,
                      event_id: "",
                      states: 1
                    });
                    _this3.scrollToBottom();
                  }
                }
                _context2.next = 57;
                break;
              case 48:
                if (!(datas[i].data.content == '流程结束')) {
                  _context2.next = 56;
                  break;
                }
                num = 0;
                for (i = 0; i < _this3.list.length; i++) {
                  if (_this3.list[i].btnType == 12) {
                    num += 1;
                  }
                }
                if (num == 0) {
                  _this3.returnState = true;
                }
                that.addDialogueInfo();
                return _context2.abrupt("return");
              case 56:
                if (datas[i].data.content == '流程异常') {
                  _this3.disabled = true;
                  _this3.returnState = true;
                }
              case 57:
                i++;
                _context2.next = 42;
                break;
              case 60:
                _context2.next = 87;
                break;
              case 62:
                i = 0;
              case 63:
                if (!(i < datas.length)) {
                  _context2.next = 87;
                  break;
                }
                if (!(datas[i].event == "Message" || datas[i].event == "event:Message")) {
                  _context2.next = 83;
                  break;
                }
                _containsFrontendOperation = datas[i].data.content.includes("前端操作：") || datas[i].data.content.includes("前端操作:");
                if (!_containsFrontendOperation) {
                  _context2.next = 82;
                  break;
                }
                _matchResult = datas[i].data.content.match(/[:：]([^\n]*)/);
                _extractedContent = _matchResult ? _matchResult[1].trim() : "未找到匹配内容"; // console.log(123,extractedContent);
                if (!(_extractedContent != '未找到匹配内容')) {
                  _context2.next = 80;
                  break;
                }
                if (!(_extractedContent == "图像理解")) {
                  _context2.next = 80;
                  break;
                }
                _parts2 = datas[i].data.content.split("内容：");
                _content3 = (_parts2$ = _parts2[1]) === null || _parts2$ === void 0 ? void 0 : _parts2$.trim();
                _this3.resume_data = _this3.processText(_content3);
                _this3.bottomType = datas[datas.length - 1].data.interrupt_data.type;
                _this3.event_id = datas[datas.length - 1].data.interrupt_data.event_id;
                _this3.bottomType = 8;
                _this3.sendState = false;
                _this3.list.push({
                  rby: '',
                  user: "",
                  event_id: datas[datas.length - 1].data.interrupt_data.event_id,
                  times: 0,
                  bottomType: 8,
                  image_url: _this3.imageUrl,
                  resume_data: _this3.processText(_content3),
                  audioUrl: [],
                  states: 0
                });
                return _context2.abrupt("return");
              case 80:
                _context2.next = 83;
                break;
              case 82:
                if (datas[i].data.node_type != "<UNSET>") {
                  _this3.list.push({
                    rby: _this3.processText(datas[i].data.content),
                    user: "",
                    btnType: 5,
                    event_id: datas[datas.length - 1].data.interrupt_data.event_id,
                    times: 0,
                    audioUrl: [],
                    states: 0
                  });
                  _this3.processAndPlay(_this3.processText(datas[i].data.content));
                  _this3.scrollToBottom();
                  _this3.sendState = false;
                }
              case 83:
                if (datas[i].event == "Interrupt" || datas[i].event == "event:Interrupt") {
                  _this3.bottomType = datas[datas.length - 1].data.interrupt_data.type;
                  _this3.event_id = datas[datas.length - 1].data.interrupt_data.event_id;
                  if (datas[i].data.interrupt_data.type == 2) {
                    if (JSON.parse(datas[datas.length - 1].data.interrupt_data.data).content.includes('\n- ')) {
                      arr = [];
                      text = JSON.parse(datas[datas.length - 1].data.interrupt_data.data).content.replace(/^[\s\S]*?\n- /, "");
                      text1 = JSON.parse(datas[datas.length - 1].data.interrupt_data.data).content.split("\n- ")[0];
                      _parts3 = text.split("\n- "); // 2. 去除可能的空字符串（如果有）
                      optionList = _parts3.filter(function (item) {
                        return item.trim() !== "";
                      });
                      for (i = 0; i < optionList.length; i++) {
                        arr.push({
                          text: optionList[i],
                          isChecked: false
                        });
                      }
                      _this3.list.push({
                        rby: _this3.processText(text1),
                        option: arr,
                        user: "",
                        btnType: datas[datas.length - 1].data.interrupt_data.type,
                        event_id: datas[datas.length - 1].data.interrupt_data.event_id,
                        states: 0
                      });
                      _this3.listIndex = _this3.list.length - 1;
                      _this3.chooseState = true;
                      _this3.sendState = false;
                      _this3.processAndPlay(text1);
                      _this3.scrollToBottom();
                    } else {
                      _text2 = JSON.parse(datas[datas.length - 1].data.interrupt_data.data).content;
                      _this3.list.push({
                        rby: _this3.processText(_text2),
                        user: "",
                        btnType: 5,
                        event_id: datas[datas.length - 1].data.interrupt_data.event_id,
                        states: 0
                      });
                      _this3.bottomType = 5;
                      _this3.sendState = false;
                      _this3.processAndPlay(_text2);
                      _this3.scrollToBottom();
                    }
                  } else if (datas[datas.length - 1].data.interrupt_data.type == 5) {
                    // this.list.push({
                    // 	rby: this.processText(datas[0].data.content),
                    // 	option: [],
                    // 	user: "",
                    // 	btnType: datas[datas.length - 1].data
                    // 		.interrupt_data.type,
                    // 	event_id: datas[datas.length - 1].data
                    // 		.interrupt_data
                    // 		.event_id,
                    // 	states: 0
                    // })
                    // this.processAndPlay(this.processText(datas[i].data.content))
                    _this3.scrollToBottom();
                    _this3.sendState = false;
                  }
                }
              case 84:
                i++;
                _context2.next = 63;
                break;
              case 87:
                _context2.next = 95;
                break;
              case 89:
                clearInterval(_this3.timeInterval);
                _this3.timeInterval = null;
                _this3.setTime = 0;
                _this3.show3 = false;
                _this3.loading = false;
                _this3.show1 = true;
              case 95:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2);
      }))();
    },
    isLoading: function isLoading() {
      this.loading = true;
    },
    // async callCozeAPI2() {
    // 	let data = {
    // 		cozeToken: this.cozeToken,
    // 		workflow_id: '7534933412533796914',
    // 		execute_id: "7534966864250781705",
    // 		node_execute_uuid: "3299552d-26a7-4862-963a-4b6f0dde301c"
    // 	}
    // 	const reply = await callCozeAPI2(data);
    // 	console.log(reply);
    // },
    // async callCozeAPI3() {
    // 	let data = {
    // 		cozeToken: this.cozeToken,
    // 		workflow_id: '7534933412533796914',
    // 		execute_id: "7534966864250781705",
    // 	}
    // 	const reply = await callCozeAPI3(data);
    // 	console.log(reply);
    // },
    getHistory: function getHistory(list) {
      if (list[list.length - 1].states == 0) {
        this.bottomType = list[list.length - 1].btnType;
        this.event_id = list[list.length - 1].event_id;
        if (list[list.length - 1].bottomType == 8) {
          this.bottomType = list[list.length - 1].bottomType;
          this.resume_data = list[list.length - 1].resume_data;
          this.imageUrl = list[list.length - 1].imageUrl;
        }
        this.list = list;
        this.generateDeductionKey(1);
      } else {
        if (list[list.length - 1].states == 2) {
          this.isLoading();
          this.list = [];
          this.generateDeductionKey(0);
        } else if (list[list.length - 1].states == 1) {
          this.isLoading();
          this.list = [];
          this.generateDeductionKey(0);
        }
      }
      uni.removeStorageSync('myTimestamp');
      uni.removeStorageSync('day');
      uni.removeStorageSync('historyProcess');
    },
    generateDeductionKey: function generateDeductionKey(e) {
      var _this4 = this;
      (0, _api.generateDeductionKey)().then(function (res) {
        if (res.code == 200) {
          _this4.cozeToken = res.data;
          // this.callCozeAPI2()
          _this4.getRobotSession(e);
        }
      }).catch(function (err) {
        console.log(err);
        _this4.show1 = true;
      });
    },
    getRobotSession: function getRobotSession(e) {
      var _this5 = this;
      var data = {
        robotId: this.robotId
      };
      (0, _api.getRobotSession)(data).then(function (res) {
        _this5.sessionId = res.data[0].sessionId;
        if (e == 0) {
          _this5.streamRun(0);
        }
      }).catch(function (err) {
        console.log(err);
        _this5.show1 = true;
      });
    },
    addDialogueInfo: function addDialogueInfo() {
      var _this6 = this;
      clearInterval(this.timeInterval);
      this.timeInterval = null;
      this.setTime = 0;
      this.show2 = true;
      this.saveState = 0;
      this.keepState = 0;
      var text = '';
      for (var i = 0; i < this.list.length; i++) {
        if (this.list[i].btnType == 13 && this.list[i].momentState) {
          text = this.list[i].rby;
          for (var a = 0; a < this.list.length; a++) {
            if (this.list[a].moments == '') {
              this.list.splice(a, 1);
            }
          }
        }
      }
      var data = {
        dialogueContent: JSON.stringify(this.list),
        dialogueDay: this.day,
        dialogueSubject: this.subjectName,
        orderNumber: this.orderNumber,
        popUpPreview: this.list[this.list.length - 1].moments,
        robotId: this.robotId,
        stageName: this.stage,
        stageTrain: this.stageName
      };
      (0, _api.addDialogueInfo)(data).then(function (res) {
        if (res.code == 200) {
          _this6.keepState = 1;
          uni.removeStorageSync('myTimestamp');
          uni.removeStorageSync('day');
          uni.removeStorageSync('historyProcess');
          for (var i = 0; i < _this6.list.length; i++) {
            if (_this6.list[i].momentState) {
              _this6.saveFriendCircleInfo();
            } else {
              _this6.saveState = 2;
            }
          }
          _this6.scrollToBottom();
        } else {
          _this6.saveState = 1;
        }
      }).catch(function (err) {
        console.log(err);
        _this6.saveState = 1;
      });
    },
    saveFriendCircleInfo: function saveFriendCircleInfo() {
      var _this7 = this;
      var circleOfFriends = {
        text: "",
        image: this.imageUrl
      };
      for (var i = 0; i < this.list.length; i++) {
        if (this.list[i].btnType == 13 && this.list[i].momentState) {
          circleOfFriends.text = this.list[i].rby;
        }
      }
      var data = {
        circleOfFriends: JSON.stringify(circleOfFriends),
        dialogueDay: this.day,
        friendshipCircleTime: String(this.getTime()),
        robotId: this.robotId
      };
      (0, _api.saveFriendCircleInfo)(data).then(function (res) {
        if (res.code == 200) {
          _this7.saveState = 2;
          _this7.keepState = 2;
          for (var i = 0; i < _this7.list.length; i++) {
            if (_this7.list[i].momentState) {
              _this7.momentState = true;
              uni.setStorageSync('previewState', 0);
              _this7.previewState = 0;
            }
          }
          _this7.scrollToBottom();
        } else {
          _this7.saveState = 1;
        }
      }).catch(function (err) {
        console.log(err);
        _this7.saveState = 1;
      });
    },
    tryAgain: function tryAgain() {
      if (this.keepState == 0) {
        this.addDialogueInfo();
      } else if (this.keepState == 1) {
        this.saveFriendCircleInfo();
      }
    },
    getDialogueInfo: function getDialogueInfo() {
      var _this8 = this;
      var data = {
        orderNumber: this.orderNumber,
        robotId: this.robotId
      };
      (0, _api.getDialogueInfo)(data).then(function (res) {
        if (res.code == 200) {
          if (res.data.length != 0) {
            _this8.keepState = 2;
            for (var i = 0; i < res.data.length; i++) {
              if (res.data[i].dialogueDay == _this8.day) {
                _this8.list = JSON.parse(JSON.parse(res.data[i].dialogueContent));
              }
            }
            for (var i = 0; i < _this8.list.length; i++) {
              if (_this8.list[i].btnType == 2) {
                _this8.chooseState = false;
              }
              if (_this8.list[i].btnType == 13) {
                _this8.momentState = true;
              }
            }
            _this8.returnState = true;
          }
          console.log(_this8.list);
          if (_this8.list.length == 0) {
            _this8.generateDeductionKey();
          }
        }
      }).catch(function (err) {
        console.log(err);
      });
    },
    getTime: function getTime() {
      var timestamp = Date.now();
      var date = new Date(timestamp);
      var year = date.getFullYear();
      var month = String(date.getMonth() + 1).padStart(2, '0'); // 月份从0开始，所以要加1
      var day = String(date.getDate()).padStart(2, '0');
      var hours = String(date.getHours()).padStart(2, '0');
      var minutes = String(date.getMinutes()).padStart(2, '0');
      var seconds = String(date.getSeconds()).padStart(2, '0');
      var formattedTime = "".concat(year, "-").concat(month, "-").concat(day, " ").concat(hours, ":").concat(minutes, ":").concat(seconds);
      return formattedTime;
    },
    iKnow: function iKnow() {
      this.show2 = false;
      this.scrollToBottom();
    },
    send: function send() {
      if (this.inputText != "") {
        if (this.audioCtx != null) {
          this.audioCtx.stop();
        }
        this.list.push({
          rby: '',
          option: [],
          user: this.inputText,
          circleOfFriends: '123',
          btnType: 5,
          event_id: "",
          states: 2
        });
        this.inputBottom = '0';
        this.sendState = true;
        this.isLoading();
        this.streamResume(2, 1);
        this.scrollToBottom();
        this.bottomSafeHeight1 = 0;
      } else {
        this.$msg("请先输入");
      }
    },
    analysis: function analysis(data) {
      var eventBlocks = data.trim().split('\n\n');

      // 2. 解析每个事件块
      var parsedEvents = eventBlocks.map(function (block) {
        var lines = block.split('\n');
        var eventObj = {};
        lines.forEach(function (line) {
          if (line.startsWith('id:')) {
            eventObj.id = parseInt(line.replace('id: ', ''));
          } else if (line.startsWith('event:')) {
            eventObj.event = line.replace('event: ', '');
          } else if (line.startsWith('data:')) {
            var jsonString = line.replace('data: ', '');
            var parsedData = '';
            try {
              eventObj.data = JSON.parse(jsonString); // 核心转换 [2,7](@ref)
            } catch (e) {
              // this.errorText = 'JSON 解析失败:'+JSON.stringify(data)
              // this.addErrorInfo()
              // this.show1 = true
              var startIndex = jsonString.indexOf('{');
              var endIndex = jsonString.lastIndexOf('}') + 1; // 加1是为了包含右花括号本身

              if (startIndex === -1 || endIndex === -1 || startIndex >= endIndex) {
                console.error("无法在字符串中找到有效的JSON对象结构");
              } else {
                var jsonString1 = jsonString.substring(startIndex, endIndex);

                // 2. 使用 JSON.parse() 解析提取出的字符串
                try {
                  parsedData = JSON.parse(jsonString1);
                } catch (error) {}
              }
              eventObj.data = parsedData; // 保留原始数据
            }
          }
        });

        return eventObj;
      });
      return parsedEvents;
    },
    processText: function processText(text) {
      // 第一步：移除所有括号及其内部内容（包括中文/英文圆括号、方括号）
      var result = text.replace(/\([^)]*\)|（[^）]*）|\[[^\]]*\]/g, '');

      // 第二步：处理特殊情况 - 若结果为空，说明原文本仅包含括号内容
      if (result.trim() === '') {
        // 移除所有括号但保留内部文本，并添加换行符
        result = text.replace(/[()（）[\]]/g, ''); // 删除所有括号符号
        return result ? "\n".concat(result) : result; // 非空时添加换行符
      }

      // 常规处理流程
      result = result.replace(/【([^】]*)】/g, '\n($1)'); // 替换中文方括号为换行+英文括号
      result = result.replace(/\n{2,}/g, '\n'); // 合并连续换行符
      return result;
    },
    chooseOption: function chooseOption(index, ind) {
      if (!this.chooseState) {
        return;
      }
      if (this.listIndex != index) {
        return;
      }
      if (this.list[index].option[ind].isChecked) {
        this.list[index].option[ind].isChecked = false;
        this.resume_data = '';
      } else {
        for (var i = 0; i < this.list[index].option.length; i++) {
          this.list[index].option[i].isChecked = false;
        }
        this.list[index].option[ind].isChecked = true;
        this.resume_data = this.list[index].option[ind].text;
      }
    },
    chooseRequire: function chooseRequire() {
      if (this.bottomType == 5) {} else if (this.bottomType == 2) {
        var num = 0;
        for (var i = 0; i < this.list[this.listIndex].option.length; i++) {
          if (this.list[this.listIndex].option[i].isChecked) {
            num += 1;
          }
        }
        if (num == 0) {
          this.$msg('请先选择');
        } else {
          this.isLoading();
          this.chooseState = false;
          this.streamResume(0, 1);
          // this.chooseavatar()
        }
      }
    },
    jumpToRbyMoments: function jumpToRbyMoments() {
      uni.navigateTo({
        url: "/packageUser/pages/task/rbyMoments?userState=1&userDay=".concat(this.day)
      });
    },
    checkText: function checkText(value) {
      var _this9 = this;
      if (value.length > 30) {
        this.$msg('最多30个字');
        this.$nextTick(function () {
          _this9.inputText = value.substring(0, 30);
        });
      } else {
        this.inputText = value;
      }
    },
    closeShow: function closeShow() {
      this.show = false;
      uni.setStorageSync('previewState', 1);
    },
    chooseavatar: function chooseavatar() {
      var _this10 = this;
      var that = this;
      this.sendState = true;
      uni.chooseImage({
        count: 1,
        // 只能选择一张图片
        sizeType: ['compressed'],
        // 可以指定是原图还是压缩图，默认二者都有
        sourceType: ['album', 'camera'],
        // 可以指定来源是相册还是相机，默认二者都有
        success: function success(res) {
          var tempFilePaths = res.tempFilePaths;
          uni.getFileInfo({
            filePath: tempFilePaths[0],
            success: function success(res) {
              var maxSize = 5 * 1024 * 1024;
              console.log(res.size);
              if (res.size > maxSize) {
                uni.showToast({
                  title: '图片大小不能超过5MB',
                  icon: 'none'
                });
                _this10.sendState = false;
                return;
              }
              // 文件大小符合要求，继续上传
              uni.uploadFile({
                url: 'https://shop.robot-by.com/api/api/file/upload',
                //仅为示例，非真实的接口地址
                filePath: tempFilePaths[0],
                name: 'file',
                header: {
                  'Content-Type': 'Content-Type: multipart/form-data;'
                },
                success: function success(uploadFileRes) {
                  that.$msg('图片上传成功');
                  that.imageUrl = JSON.parse(uploadFileRes.data).data.fileUrl;
                  setTimeout(function () {
                    if (that.audioCtx != null) {
                      that.audioCtx.stop();
                    }
                    that.streamRun(1);
                    that.upLoadState = true;
                  }, 2000);
                },
                fail: function fail(err) {
                  _this10.$msg("图片上传失败");
                  _this10.sendState = false;
                }
              });
            },
            fail: function fail(err) {
              _this10.sendState = false;
            }
          });
        },
        fail: function fail(err) {
          _this10.$msg("取消选择");
          _this10.sendState = false;
        }
      });
    },
    clickPreview: function clickPreview() {
      for (var i = 0; i < this.list.length; i++) {
        if (this.list[i].btnType == 12) {
          this.previewText = this.list[i].tomorrow;
        }
      }
      this.show = true;
    },
    rpxToPx: function rpxToPx(rpx, windowWidth) {
      return rpx / 750 * windowWidth;
    },
    restart: function restart() {
      this.list = [];
      this.saveState = 0;
      this.show2 = false;
      this.streamRun(0);
    },
    returnPage: function returnPage() {
      uni.redirectTo({
        url: '/pages/tabbar/rbyPage'
      });
    },
    scrollToBottom: function scrollToBottom() {
      var _this11 = this;
      this.scrollIntoId = 'bottom-anchor';
      setTimeout(function () {
        _this11.scrollIntoId = '';
      }, 300);
    },
    handleScroll: function handleScroll(e) {
      // this.oldScrollTop = e.detail.scrollTop
    },
    whait: function whait() {
      this.show3 = false;
      this.isLoading();
      clearInterval(this.timeInterval);
      this.timeInterval = null;
      this.setTime = 0;
    },
    addErrorInfo: function addErrorInfo() {
      var data = {
        orderNumber: this.orderNumber,
        robotId: this.robotId,
        errorUrl: this.errorText
      };
      (0, _api.addErrorInfo)(data).then(function (res) {}).catch(function (err) {});
    },
    bofang: function bofang(e) {
      this.audioUrls = this.list[e].audioUrl;
    },
    splitText: function splitText(text) {
      var result = text.replace(/（[^）]*）|\([^)]*\)/g, '');
      var result1 = result.replace(/\n/g, '');
      var result2 = result1.replace(/[\s\u3000]+/g, '，');
      var segments = result2.split(/([，。！？])/).filter(function (seg) {
        return seg.trim();
      });
      this.sentences = [];
      for (var i = 0; i < segments.length; i += 2) {
        this.sentences.push(segments[i] + (segments[i + 1] || ''));
      }
    },
    fetchAudioUrls: function fetchAudioUrls() {
      var _this12 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee3() {
        var _iterator, _step, _step$value, index, sentence, time, yinpinInfo, url;
        return _regenerator.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                _this12.audioUrls = [];
                _iterator = _createForOfIteratorHelper(_this12.sentences.entries());
                _context3.prev = 2;
                _iterator.s();
              case 4:
                if ((_step = _iterator.n()).done) {
                  _context3.next = 25;
                  break;
                }
                _step$value = (0, _slicedToArray2.default)(_step.value, 2), index = _step$value[0], sentence = _step$value[1];
                _context3.prev = 6;
                time = 0;
                _context3.next = 10;
                return _this12.getYinpin(sentence);
              case 10:
                yinpinInfo = _context3.sent;
                url = yinpinInfo[0].audioLink; // 调用接口
                if (yinpinInfo[0].voiceLength != null) {
                  _this12.list[_this12.list.length - 1].times = Math.ceil(Number(_this12.list[_this12.list.length - 1].times) + Number(yinpinInfo[0].voiceLength));
                }
                _this12.audioUrls.push(url);
                _this12.list[_this12.list.length - 1].audioUrl = _this12.audioUrls;
                _this12.list[_this12.list.length - 1].timeState = false;
                if (index == _this12.sentences.length - 1) {
                  _this12.list[_this12.list.length - 1].timeState = true;
                }
                _context3.next = 23;
                break;
              case 19:
                _context3.prev = 19;
                _context3.t0 = _context3["catch"](6);
                console.error('获取音频失败:', _context3.t0);
                _this12.audioUrls.push(''); // 失败时用空路径占位
              case 23:
                _context3.next = 4;
                break;
              case 25:
                _context3.next = 30;
                break;
              case 27:
                _context3.prev = 27;
                _context3.t1 = _context3["catch"](2);
                _iterator.e(_context3.t1);
              case 30:
                _context3.prev = 30;
                _iterator.f();
                return _context3.finish(30);
              case 33:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, null, [[2, 27, 30, 33], [6, 19]]);
      }))();
    },
    // 模拟接口请求
    getYinpin: function getYinpin(sentence) {
      var _this13 = this;
      return new Promise(function (resolve) {
        var data = {
          informant: 1,
          orderNumber: _this13.orderNumber,
          textContent: sentence
        };
        (0, _api.generateAudio)(data).then(function (res) {
          resolve(res.data);
        }).catch(function (err) {
          resolve('');
        });
      });
    },
    initAndCheckAudio: function initAndCheckAudio() {
      var _this14 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee4() {
        var that;
        return _regenerator.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                that = _this14; // if (this.audioCtx == null) {
                _this14.audioCtx = uni.createInnerAudioContext();
                // }
                // this.audioCtx.seek(0)
                _this14.audioCtx.src = _this14.audioUrls[0];
                _this14.audioCtx.autoplay = false;
                // this.audioCtx.play()
                _this14.audioCtx.onCanplay(function () {
                  _this14.audioCtx.play();
                });
                _this14.audioCtx.onEnded(function () {
                  if (that.audioUrls.length != 1) {
                    that.audioUrls.shift();
                    that.audioCtx.src = that.audioUrls[0];
                    that.audioCtx.play();
                  }
                });
              case 6:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4);
      }))();
    },
    processAndPlay: function processAndPlay(text) {
      var _this15 = this;
      return (0, _asyncToGenerator2.default)( /*#__PURE__*/_regenerator.default.mark(function _callee5() {
        return _regenerator.default.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                _this15.audioUrls = [];
                _this15.splitText(text);
                _context5.next = 4;
                return _this15.fetchAudioUrls();
              case 4:
                _context5.next = 6;
                return _this15.initAndCheckAudio();
              case 6:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5);
      }))();
    },
    fuzhi: function fuzhi() {
      var _this16 = this;
      uni.setClipboardData({
        data: this.errorText,
        // 要复制的文本
        success: function success() {
          _this16.$msg('复制成功');
        },
        fail: function fail(err) {
          _this16.$msg('复制失败');
        }
      });
    },
    inputFocus: function inputFocus(e) {
      var _this17 = this;
      setTimeout(function () {
        _this17.bottomSafeHeight1 = _this17.keyboardHeight > 0 ? _this17.keyboardHeight + 'px' : '300px';
      }, 200);
    },
    inputBlur: function inputBlur() {
      this.bottomSafeHeight1 = 0;
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-toutiao/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 340:
/*!****************************************************************************************************************************!*\
  !*** D:/前端项目/rbyProgram/packageUser/pages/task/conversation.vue?vue&type=style&index=0&id=0beeaf74&lang=scss&scoped=true& ***!
  \****************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_style_index_0_id_0beeaf74_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--8-oneOf-1-3!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./conversation.vue?vue&type=style&index=0&id=0beeaf74&lang=scss&scoped=true& */ 341);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_style_index_0_id_0beeaf74_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_style_index_0_id_0beeaf74_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_style_index_0_id_0beeaf74_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_style_index_0_id_0beeaf74_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_conversation_vue_vue_type_style_index_0_id_0beeaf74_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 341:
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/前端项目/rbyProgram/packageUser/pages/task/conversation.vue?vue&type=style&index=0&id=0beeaf74&lang=scss&scoped=true& ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[332,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../../.sourcemap/mp-toutiao/packageUser/pages/task/conversation.js.map