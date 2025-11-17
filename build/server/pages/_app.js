/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "./context/ProjectContext.js":
/*!***********************************!*\
  !*** ./context/ProjectContext.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   ProjectProvider: () => (/* binding */ ProjectProvider),\n/* harmony export */   useProjects: () => (/* binding */ useProjects)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var uuid__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! uuid */ \"uuid\");\n/* harmony import */ var uuid__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(uuid__WEBPACK_IMPORTED_MODULE_2__);\n// file: context/ProjectContext.js\n\n\n\nconst ProjectContext = /*#__PURE__*/ (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)(null);\nconst STORAGE_KEY = \"arcanum-projects-v1\";\nconst DEFAULT_PROJECTS = [\n    {\n        id: (0,uuid__WEBPACK_IMPORTED_MODULE_2__.v4)(),\n        name: \"Fortuna\",\n        type: \"externo\",\n        createdAt: Date.now()\n    },\n    {\n        id: (0,uuid__WEBPACK_IMPORTED_MODULE_2__.v4)(),\n        name: \"Dragon Code\",\n        type: \"externo\",\n        createdAt: Date.now()\n    },\n    {\n        id: (0,uuid__WEBPACK_IMPORTED_MODULE_2__.v4)(),\n        name: \"Infinity\",\n        type: \"externo\",\n        createdAt: Date.now()\n    }\n];\nfunction ProjectProvider({ children }) {\n    const [projects, setProjects] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]);\n    const [currentProjectId, setCurrentProjectId] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        if (true) return;\n        try {\n            const raw = window.localStorage.getItem(STORAGE_KEY);\n            if (raw) {\n                const parsed = JSON.parse(raw);\n                setProjects(parsed);\n            } else {\n                setProjects(DEFAULT_PROJECTS);\n            }\n        } catch  {\n            setProjects(DEFAULT_PROJECTS);\n        }\n    }, []);\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        if (true) return;\n        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));\n    }, [\n        projects\n    ]);\n    const createProject = (name)=>{\n        const project = {\n            id: (0,uuid__WEBPACK_IMPORTED_MODULE_2__.v4)(),\n            name: name || \"Proyecto sin nombre\",\n            type: \"externo\",\n            createdAt: Date.now()\n        };\n        setProjects((prev)=>[\n                ...prev,\n                project\n            ]);\n        setCurrentProjectId(project.id);\n        return project;\n    };\n    const updateProject = (id, patch)=>{\n        setProjects((prev)=>prev.map((p)=>p.id === id ? {\n                    ...p,\n                    ...patch\n                } : p));\n    };\n    const value = {\n        projects,\n        currentProjectId,\n        setCurrentProjectId,\n        createProject,\n        updateProject\n    };\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(ProjectContext.Provider, {\n        value: value,\n        children: children\n    }, void 0, false, {\n        fileName: \"C:\\\\Dev\\\\solyon-arcanum-ui\\\\context\\\\ProjectContext.js\",\n        lineNumber: 63,\n        columnNumber: 10\n    }, this);\n}\nfunction useProjects() {\n    const ctx = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(ProjectContext);\n    if (!ctx) throw new Error(\"useProjects must be used within ProjectProvider\");\n    return ctx;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9jb250ZXh0L1Byb2plY3RDb250ZXh0LmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7O0FBQUEsa0NBQWtDOztBQUNxQztBQUNyQztBQUVsQyxNQUFNTSwrQkFBaUJOLG9EQUFhQSxDQUFDO0FBRXJDLE1BQU1PLGNBQWM7QUFFcEIsTUFBTUMsbUJBQW1CO0lBQ3ZCO1FBQUVDLElBQUlKLHdDQUFJQTtRQUFJSyxNQUFNO1FBQVdDLE1BQU07UUFBV0MsV0FBV0MsS0FBS0MsR0FBRztJQUFHO0lBQ3RFO1FBQUVMLElBQUlKLHdDQUFJQTtRQUFJSyxNQUFNO1FBQWVDLE1BQU07UUFBV0MsV0FBV0MsS0FBS0MsR0FBRztJQUFHO0lBQzFFO1FBQUVMLElBQUlKLHdDQUFJQTtRQUFJSyxNQUFNO1FBQVlDLE1BQU07UUFBV0MsV0FBV0MsS0FBS0MsR0FBRztJQUFHO0NBQ3hFO0FBRU0sU0FBU0MsZ0JBQWdCLEVBQUVDLFFBQVEsRUFBRTtJQUMxQyxNQUFNLENBQUNDLFVBQVVDLFlBQVksR0FBR2YsK0NBQVFBLENBQUMsRUFBRTtJQUMzQyxNQUFNLENBQUNnQixrQkFBa0JDLG9CQUFvQixHQUFHakIsK0NBQVFBLENBQUM7SUFFekRELGdEQUFTQSxDQUFDO1FBQ1IsSUFBSSxJQUE2QixFQUFFO1FBQ25DLElBQUk7WUFDRixNQUFNbUIsTUFBTUMsT0FBT0MsWUFBWSxDQUFDQyxPQUFPLENBQUNqQjtZQUN4QyxJQUFJYyxLQUFLO2dCQUNQLE1BQU1JLFNBQVNDLEtBQUtDLEtBQUssQ0FBQ047Z0JBQzFCSCxZQUFZTztZQUNkLE9BQU87Z0JBQ0xQLFlBQVlWO1lBQ2Q7UUFDRixFQUFFLE9BQU07WUFDTlUsWUFBWVY7UUFDZDtJQUNGLEdBQUcsRUFBRTtJQUVMTixnREFBU0EsQ0FBQztRQUNSLElBQUksSUFBNkIsRUFBRTtRQUNuQ29CLE9BQU9DLFlBQVksQ0FBQ0ssT0FBTyxDQUFDckIsYUFBYW1CLEtBQUtHLFNBQVMsQ0FBQ1o7SUFDMUQsR0FBRztRQUFDQTtLQUFTO0lBRWIsTUFBTWEsZ0JBQWdCLENBQUNwQjtRQUNyQixNQUFNcUIsVUFBVTtZQUNkdEIsSUFBSUosd0NBQUlBO1lBQ1JLLE1BQU1BLFFBQVE7WUFDZEMsTUFBTTtZQUNOQyxXQUFXQyxLQUFLQyxHQUFHO1FBQ3JCO1FBQ0FJLFlBQVksQ0FBQ2MsT0FBUzttQkFBSUE7Z0JBQU1EO2FBQVE7UUFDeENYLG9CQUFvQlcsUUFBUXRCLEVBQUU7UUFDOUIsT0FBT3NCO0lBQ1Q7SUFFQSxNQUFNRSxnQkFBZ0IsQ0FBQ3hCLElBQUl5QjtRQUN6QmhCLFlBQVksQ0FBQ2MsT0FBU0EsS0FBS0csR0FBRyxDQUFDLENBQUNDLElBQU9BLEVBQUUzQixFQUFFLEtBQUtBLEtBQUs7b0JBQUUsR0FBRzJCLENBQUM7b0JBQUUsR0FBR0YsS0FBSztnQkFBQyxJQUFJRTtJQUM1RTtJQUVBLE1BQU1DLFFBQVE7UUFDWnBCO1FBQ0FFO1FBQ0FDO1FBQ0FVO1FBQ0FHO0lBQ0Y7SUFFQSxxQkFBTyw4REFBQzNCLGVBQWVnQyxRQUFRO1FBQUNELE9BQU9BO2tCQUFRckI7Ozs7OztBQUNqRDtBQUVPLFNBQVN1QjtJQUNkLE1BQU1DLE1BQU12QyxpREFBVUEsQ0FBQ0s7SUFDdkIsSUFBSSxDQUFDa0MsS0FBSyxNQUFNLElBQUlDLE1BQU07SUFDMUIsT0FBT0Q7QUFDVCIsInNvdXJjZXMiOlsid2VicGFjazovL3NvbHlvbi1hcmNhbnVtLXVpLy4vY29udGV4dC9Qcm9qZWN0Q29udGV4dC5qcz82OThmIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGZpbGU6IGNvbnRleHQvUHJvamVjdENvbnRleHQuanNcclxuaW1wb3J0IHsgY3JlYXRlQ29udGV4dCwgdXNlQ29udGV4dCwgdXNlRWZmZWN0LCB1c2VTdGF0ZSB9IGZyb20gXCJyZWFjdFwiO1xyXG5pbXBvcnQgeyB2NCBhcyB1dWlkIH0gZnJvbSBcInV1aWRcIjtcclxuXHJcbmNvbnN0IFByb2plY3RDb250ZXh0ID0gY3JlYXRlQ29udGV4dChudWxsKTtcclxuXHJcbmNvbnN0IFNUT1JBR0VfS0VZID0gXCJhcmNhbnVtLXByb2plY3RzLXYxXCI7XHJcblxyXG5jb25zdCBERUZBVUxUX1BST0pFQ1RTID0gW1xyXG4gIHsgaWQ6IHV1aWQoKSwgbmFtZTogXCJGb3J0dW5hXCIsIHR5cGU6IFwiZXh0ZXJub1wiLCBjcmVhdGVkQXQ6IERhdGUubm93KCkgfSxcclxuICB7IGlkOiB1dWlkKCksIG5hbWU6IFwiRHJhZ29uIENvZGVcIiwgdHlwZTogXCJleHRlcm5vXCIsIGNyZWF0ZWRBdDogRGF0ZS5ub3coKSB9LFxyXG4gIHsgaWQ6IHV1aWQoKSwgbmFtZTogXCJJbmZpbml0eVwiLCB0eXBlOiBcImV4dGVybm9cIiwgY3JlYXRlZEF0OiBEYXRlLm5vdygpIH1cclxuXTtcclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBQcm9qZWN0UHJvdmlkZXIoeyBjaGlsZHJlbiB9KSB7XHJcbiAgY29uc3QgW3Byb2plY3RzLCBzZXRQcm9qZWN0c10gPSB1c2VTdGF0ZShbXSk7XHJcbiAgY29uc3QgW2N1cnJlbnRQcm9qZWN0SWQsIHNldEN1cnJlbnRQcm9qZWN0SWRdID0gdXNlU3RhdGUobnVsbCk7XHJcblxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBpZiAodHlwZW9mIHdpbmRvdyA9PT0gXCJ1bmRlZmluZWRcIikgcmV0dXJuO1xyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgcmF3ID0gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKFNUT1JBR0VfS0VZKTtcclxuICAgICAgaWYgKHJhdykge1xyXG4gICAgICAgIGNvbnN0IHBhcnNlZCA9IEpTT04ucGFyc2UocmF3KTtcclxuICAgICAgICBzZXRQcm9qZWN0cyhwYXJzZWQpO1xyXG4gICAgICB9IGVsc2Uge1xyXG4gICAgICAgIHNldFByb2plY3RzKERFRkFVTFRfUFJPSkVDVFMpO1xyXG4gICAgICB9XHJcbiAgICB9IGNhdGNoIHtcclxuICAgICAgc2V0UHJvamVjdHMoREVGQVVMVF9QUk9KRUNUUyk7XHJcbiAgICB9XHJcbiAgfSwgW10pO1xyXG5cclxuICB1c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIpIHJldHVybjtcclxuICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShTVE9SQUdFX0tFWSwgSlNPTi5zdHJpbmdpZnkocHJvamVjdHMpKTtcclxuICB9LCBbcHJvamVjdHNdKTtcclxuXHJcbiAgY29uc3QgY3JlYXRlUHJvamVjdCA9IChuYW1lKSA9PiB7XHJcbiAgICBjb25zdCBwcm9qZWN0ID0ge1xyXG4gICAgICBpZDogdXVpZCgpLFxyXG4gICAgICBuYW1lOiBuYW1lIHx8IFwiUHJveWVjdG8gc2luIG5vbWJyZVwiLFxyXG4gICAgICB0eXBlOiBcImV4dGVybm9cIixcclxuICAgICAgY3JlYXRlZEF0OiBEYXRlLm5vdygpXHJcbiAgICB9O1xyXG4gICAgc2V0UHJvamVjdHMoKHByZXYpID0+IFsuLi5wcmV2LCBwcm9qZWN0XSk7XHJcbiAgICBzZXRDdXJyZW50UHJvamVjdElkKHByb2plY3QuaWQpO1xyXG4gICAgcmV0dXJuIHByb2plY3Q7XHJcbiAgfTtcclxuXHJcbiAgY29uc3QgdXBkYXRlUHJvamVjdCA9IChpZCwgcGF0Y2gpID0+IHtcclxuICAgIHNldFByb2plY3RzKChwcmV2KSA9PiBwcmV2Lm1hcCgocCkgPT4gKHAuaWQgPT09IGlkID8geyAuLi5wLCAuLi5wYXRjaCB9IDogcCkpKTtcclxuICB9O1xyXG5cclxuICBjb25zdCB2YWx1ZSA9IHtcclxuICAgIHByb2plY3RzLFxyXG4gICAgY3VycmVudFByb2plY3RJZCxcclxuICAgIHNldEN1cnJlbnRQcm9qZWN0SWQsXHJcbiAgICBjcmVhdGVQcm9qZWN0LFxyXG4gICAgdXBkYXRlUHJvamVjdFxyXG4gIH07XHJcblxyXG4gIHJldHVybiA8UHJvamVjdENvbnRleHQuUHJvdmlkZXIgdmFsdWU9e3ZhbHVlfT57Y2hpbGRyZW59PC9Qcm9qZWN0Q29udGV4dC5Qcm92aWRlcj47XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiB1c2VQcm9qZWN0cygpIHtcclxuICBjb25zdCBjdHggPSB1c2VDb250ZXh0KFByb2plY3RDb250ZXh0KTtcclxuICBpZiAoIWN0eCkgdGhyb3cgbmV3IEVycm9yKFwidXNlUHJvamVjdHMgbXVzdCBiZSB1c2VkIHdpdGhpbiBQcm9qZWN0UHJvdmlkZXJcIik7XHJcbiAgcmV0dXJuIGN0eDtcclxufVxyXG4iXSwibmFtZXMiOlsiY3JlYXRlQ29udGV4dCIsInVzZUNvbnRleHQiLCJ1c2VFZmZlY3QiLCJ1c2VTdGF0ZSIsInY0IiwidXVpZCIsIlByb2plY3RDb250ZXh0IiwiU1RPUkFHRV9LRVkiLCJERUZBVUxUX1BST0pFQ1RTIiwiaWQiLCJuYW1lIiwidHlwZSIsImNyZWF0ZWRBdCIsIkRhdGUiLCJub3ciLCJQcm9qZWN0UHJvdmlkZXIiLCJjaGlsZHJlbiIsInByb2plY3RzIiwic2V0UHJvamVjdHMiLCJjdXJyZW50UHJvamVjdElkIiwic2V0Q3VycmVudFByb2plY3RJZCIsInJhdyIsIndpbmRvdyIsImxvY2FsU3RvcmFnZSIsImdldEl0ZW0iLCJwYXJzZWQiLCJKU09OIiwicGFyc2UiLCJzZXRJdGVtIiwic3RyaW5naWZ5IiwiY3JlYXRlUHJvamVjdCIsInByb2plY3QiLCJwcmV2IiwidXBkYXRlUHJvamVjdCIsInBhdGNoIiwibWFwIiwicCIsInZhbHVlIiwiUHJvdmlkZXIiLCJ1c2VQcm9qZWN0cyIsImN0eCIsIkVycm9yIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./context/ProjectContext.js\n");

/***/ }),

/***/ "./pages/_app.js":
/*!***********************!*\
  !*** ./pages/_app.js ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../styles/globals.css */ \"./styles/globals.css\");\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_styles_globals_css__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _context_ProjectContext__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../context/ProjectContext */ \"./context/ProjectContext.js\");\n// file: pages/_app.js\n\n\n\nfunction MyApp({ Component, pageProps }) {\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(_context_ProjectContext__WEBPACK_IMPORTED_MODULE_2__.ProjectProvider, {\n        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Component, {\n            ...pageProps\n        }, void 0, false, {\n            fileName: \"C:\\\\Dev\\\\solyon-arcanum-ui\\\\pages\\\\_app.js\",\n            lineNumber: 8,\n            columnNumber: 7\n        }, this)\n    }, void 0, false, {\n        fileName: \"C:\\\\Dev\\\\solyon-arcanum-ui\\\\pages\\\\_app.js\",\n        lineNumber: 7,\n        columnNumber: 5\n    }, this);\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (MyApp);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlcy9fYXBwLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQUFBLHNCQUFzQjs7QUFDUztBQUM2QjtBQUU1RCxTQUFTQyxNQUFNLEVBQUVDLFNBQVMsRUFBRUMsU0FBUyxFQUFFO0lBQ3JDLHFCQUNFLDhEQUFDSCxvRUFBZUE7a0JBQ2QsNEVBQUNFO1lBQVcsR0FBR0MsU0FBUzs7Ozs7Ozs7Ozs7QUFHOUI7QUFFQSxpRUFBZUYsS0FBS0EsRUFBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3NvbHlvbi1hcmNhbnVtLXVpLy4vcGFnZXMvX2FwcC5qcz9lMGFkIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGZpbGU6IHBhZ2VzL19hcHAuanNcclxuaW1wb3J0IFwiLi4vc3R5bGVzL2dsb2JhbHMuY3NzXCI7XHJcbmltcG9ydCB7IFByb2plY3RQcm92aWRlciB9IGZyb20gXCIuLi9jb250ZXh0L1Byb2plY3RDb250ZXh0XCI7XHJcblxyXG5mdW5jdGlvbiBNeUFwcCh7IENvbXBvbmVudCwgcGFnZVByb3BzIH0pIHtcclxuICByZXR1cm4gKFxyXG4gICAgPFByb2plY3RQcm92aWRlcj5cclxuICAgICAgPENvbXBvbmVudCB7Li4ucGFnZVByb3BzfSAvPlxyXG4gICAgPC9Qcm9qZWN0UHJvdmlkZXI+XHJcbiAgKTtcclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgTXlBcHA7XHJcbiJdLCJuYW1lcyI6WyJQcm9qZWN0UHJvdmlkZXIiLCJNeUFwcCIsIkNvbXBvbmVudCIsInBhZ2VQcm9wcyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./pages/_app.js\n");

/***/ }),

/***/ "./styles/globals.css":
/*!****************************!*\
  !*** ./styles/globals.css ***!
  \****************************/
/***/ (() => {



/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("react");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-dev-runtime");

/***/ }),

/***/ "uuid":
/*!***********************!*\
  !*** external "uuid" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("uuid");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("./pages/_app.js"));
module.exports = __webpack_exports__;

})();