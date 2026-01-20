(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/features/admin/main-info/ui/MainInfoForm.module.scss [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
});
}),
"[project]/components/features/admin/main-info/ui/MainInfoForm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MainInfoForm",
    ()=>MainInfoForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/shared/ui/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$main$2d$info$2f$ui$2f$MainInfoForm$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/features/admin/main-info/ui/MainInfoForm.module.scss [app-client] (css module)");
"use client";
;
;
;
;
function MainInfoForm(props) {
    const { title, deadlines, price, caseType, onChange } = props;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$main$2d$info$2f$ui$2f$MainInfoForm$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].root),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-1 gap-3 md:grid-cols-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    className: "flex flex-col gap-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-sm text-muted-foreground",
                            children: "Название"
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                            lineNumber: 30,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                            placeholder: "Квартира на Невском",
                            value: title,
                            onChange: (e)=>onChange({
                                    title: e.target.value
                                }),
                            required: true
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    className: "flex flex-col gap-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-sm text-muted-foreground",
                            children: "Сроки"
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                            placeholder: "2 недели",
                            value: deadlines,
                            onChange: (e)=>onChange({
                                    deadlines: e.target.value
                                }),
                            required: true
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    className: "flex flex-col gap-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-sm text-muted-foreground",
                            children: "Цена"
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                            type: "number",
                            inputMode: "numeric",
                            placeholder: "120000",
                            value: price,
                            onChange: (e)=>{
                                const val = e.target.value;
                                onChange({
                                    price: val === "" ? "" : Number(val)
                                });
                            },
                            required: true,
                            min: 0,
                            step: "1"
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    className: "flex flex-col gap-1 md:col-span-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-sm text-muted-foreground",
                            children: "Тип кейса"
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive"),
                            value: caseType,
                            onChange: (e)=>onChange({
                                    caseType: e.target.value
                                }),
                            required: true,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "",
                                    disabled: true,
                                    children: "Выберите тип"
                                }, void 0, false, {
                                    fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "APARTMENT",
                                    children: "квартира"
                                }, void 0, false, {
                                    fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "HOUSE",
                                    children: "частный дом"
                                }, void 0, false, {
                                    fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "COMMERCE",
                                    children: "коммерческий объект"
                                }, void 0, false, {
                                    fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                                    lineNumber: 80,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                            lineNumber: 65,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
                    lineNumber: 63,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
            lineNumber: 28,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/features/admin/main-info/ui/MainInfoForm.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_c = MainInfoForm;
var _c;
__turbopack_context__.k.register(_c, "MainInfoForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/main-info/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$main$2d$info$2f$ui$2f$MainInfoForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/main-info/ui/MainInfoForm.tsx [app-client] (ecmascript)");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/widgets/admin/CreateCaseForm/ui/sections/MainInfoSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MainInfoSection",
    ()=>MainInfoSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$main$2d$info$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/features/admin/main-info/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$main$2d$info$2f$ui$2f$MainInfoForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/main-info/ui/MainInfoForm.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
function MainInfoSectionImpl({ title, deadlines, price, caseType, onChange }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col gap-2"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-lg font-bold"),
                children: "Основная информация"
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/MainInfoSection.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$main$2d$info$2f$ui$2f$MainInfoForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MainInfoForm"], {
                title: title,
                deadlines: deadlines,
                price: price,
                caseType: caseType,
                onChange: onChange
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/MainInfoSection.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/MainInfoSection.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
_c = MainInfoSectionImpl;
const MainInfoSection = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(MainInfoSectionImpl);
_c1 = MainInfoSection;
var _c, _c1;
__turbopack_context__.k.register(_c, "MainInfoSectionImpl");
__turbopack_context__.k.register(_c1, "MainInfoSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.module.scss [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "existingCard": "ExistingImagesPicker-module-scss-module__v17Khq__existingCard",
  "existingGrid": "ExistingImagesPicker-module-scss-module__v17Khq__existingGrid",
});
}),
"[project]/lib/api/image.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "countImages",
    ()=>countImages,
    "getImages",
    ()=>getImages
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
async function getImages({ page = 1, limit = 10, alt = "" }) {
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/api/image?page=${page}&limit=${limit}&alt=${alt}`);
    return data;
}
async function countImages({ alt = "" }) {
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/api/image/count`, {
        params: {
            alt
        }
    });
    return data.count;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/existing-images-picker/hooks/useImages.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useImages",
    ()=>useImages
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/image.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function useImages(alt) {
    _s();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"])();
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [limit, setLimit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(8);
    const { data, isLoading, error } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "images",
            page,
            limit,
            alt
        ],
        queryFn: {
            "useImages.useQuery": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getImages"])({
                    page,
                    limit,
                    alt
                })
        }["useImages.useQuery"],
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    });
    // Общее количество изображений под фильтр alt
    const { data: totalCount = 0, isLoading: isCountLoading, error: countError } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            "images-count",
            alt
        ],
        queryFn: {
            "useImages.useQuery": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["countImages"])({
                    alt
                })
        }["useImages.useQuery"],
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    });
    const lastPage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useImages.useMemo[lastPage]": ()=>Math.max(1, Math.ceil(totalCount / limit))
    }["useImages.useMemo[lastPage]"], [
        totalCount,
        limit
    ]);
    // Сбросить страницу при изменении фильтра
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useImages.useEffect": ()=>{
            setPage(1);
        }
    }["useImages.useEffect"], [
        alt
    ]);
    // Клэмп страницы при изменении lastPage
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useImages.useEffect": ()=>{
            if (page > lastPage) {
                setPage(lastPage);
            }
        }
    }["useImages.useEffect"], [
        lastPage,
        page
    ]);
    // Предзагрузка следующей страницы
    const prefetchNextPage = ()=>{
        if (page < lastPage) {
            queryClient.prefetchQuery({
                queryKey: [
                    "images",
                    page + 1,
                    limit,
                    alt
                ],
                queryFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getImages"])({
                        page: page + 1,
                        limit,
                        alt
                    }),
                staleTime: 5 * 60 * 1000
            });
        }
    };
    // Предзагрузка предыдущей страницы
    const prefetchPrevPage = ()=>{
        if (page > 1) {
            queryClient.prefetchQuery({
                queryKey: [
                    "images",
                    page - 1,
                    limit,
                    alt
                ],
                queryFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getImages"])({
                        page: page - 1,
                        limit,
                        alt
                    }),
                staleTime: 5 * 60 * 1000
            });
        }
    };
    return {
        data,
        isLoading: isLoading || isCountLoading,
        error: error || countError,
        page,
        setPage,
        limit,
        setLimit,
        prefetchNextPage,
        prefetchPrevPage,
        lastPage
    };
}
_s(useImages, "GLhXcmZ5cciTEq/oXCgSyEq3HqQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExistingImagesPicker",
    ()=>ExistingImagesPicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$ui$2f$ExistingImagesPicker$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.module.scss [app-client] (css module)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$hooks$2f$useImages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/existing-images-picker/hooks/useImages.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$use$2f$esm$2f$useDebounce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__useDebounce$3e$__ = __turbopack_context__.i("[project]/node_modules/react-use/esm/useDebounce.js [app-client] (ecmascript) <export default as useDebounce>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function ExistingImagesPicker(props) {
    _s();
    const { selectedIds, previewImageId, onToggle, onSelectPreview, previewGroupName } = props;
    const [alt, setAlt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [debouncedAlt, setDebouncedAlt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(alt);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$use$2f$esm$2f$useDebounce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__useDebounce$3e$__["useDebounce"])({
        "ExistingImagesPicker.useDebounce": ()=>setDebouncedAlt(alt)
    }["ExistingImagesPicker.useDebounce"], 400, [
        alt
    ]);
    const { data, isLoading, error, page, setPage, limit, lastPage, prefetchNextPage, prefetchPrevPage } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$hooks$2f$useImages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useImages"])(debouncedAlt);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExistingImagesPicker.useEffect": ()=>{
            if (data && data.length > 0) {
                prefetchNextPage();
                prefetchPrevPage();
            }
        }
    }["ExistingImagesPicker.useEffect"], [
        page,
        data
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "text",
                placeholder: "Поиск по описанию...",
                value: alt,
                onChange: (e)=>setAlt(e.target.value),
                className: "w-full rounded border px-3 py-2"
            }, void 0, false, {
                fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this),
            isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-sm text-muted-foreground",
                children: "Загрузка изображений…"
            }, void 0, false, {
                fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                lineNumber: 63,
                columnNumber: 9
            }, this) : error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-sm text-muted-foreground",
                children: error.message
            }, void 0, false, {
                fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                lineNumber: 67,
                columnNumber: 9
            }, this) : !data || data.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-sm text-muted-foreground",
                children: "Нет доступных изображений"
            }, void 0, false, {
                fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                lineNumber: 69,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$ui$2f$ExistingImagesPicker$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].existingGrid),
                children: data.map((img)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$ui$2f$ExistingImagesPicker$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].existingCard),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                "aria-label": "Превью",
                                type: "radio",
                                name: previewGroupName,
                                className: "h-4 w-4",
                                checked: previewImageId === img.id,
                                onChange: ()=>onSelectPreview(img.id)
                            }, void 0, false, {
                                fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                                lineNumber: 76,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                className: "h-4 w-4",
                                checked: selectedIds.has(img.id),
                                onChange: ()=>onToggle(img.id)
                            }, void 0, false, {
                                fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                                lineNumber: 84,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: img.url,
                                alt: img.alt,
                                className: "h-16 w-16 rounded object-cover"
                            }, void 0, false, {
                                fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                                lineNumber: 90,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "truncate text-sm",
                                        children: img.alt || "Без описания"
                                    }, void 0, false, {
                                        fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                                        lineNumber: 96,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "truncate text-xs text-muted-foreground",
                                        children: img.id
                                    }, void 0, false, {
                                        fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                                        lineNumber: 99,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                                lineNumber: 95,
                                columnNumber: 15
                            }, this)
                        ]
                    }, img.id, true, {
                        fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                        lineNumber: 75,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                lineNumber: 73,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setPage((p)=>Math.max(1, p - 1)),
                        disabled: page === 1,
                        className: "rounded border px-4 py-2 disabled:opacity-50",
                        children: "Назад"
                    }, void 0, false, {
                        fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm",
                        children: [
                            "Страница ",
                            page,
                            " из ",
                            lastPage
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setPage((p)=>p + 1),
                        disabled: page === lastPage,
                        className: "rounded border px-4 py-2 disabled:opacity-50",
                        children: "Вперёд"
                    }, void 0, false, {
                        fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
_s(ExistingImagesPicker, "tbAq/bId8R25zCaLCZwcxSQRv0Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$use$2f$esm$2f$useDebounce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__useDebounce$3e$__["useDebounce"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$hooks$2f$useImages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useImages"]
    ];
});
_c = ExistingImagesPicker;
var _c;
__turbopack_context__.k.register(_c, "ExistingImagesPicker");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/existing-images-picker/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$ui$2f$ExistingImagesPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx [app-client] (ecmascript)");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/widgets/admin/CreateCaseForm/ui/sections/ExistingImagesSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExistingImagesSection",
    ()=>ExistingImagesSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/features/admin/existing-images-picker/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$ui$2f$ExistingImagesPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/existing-images-picker/ui/ExistingImagesPicker.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
function ExistingImagesSectionImpl({ selectedIds, previewImageId, onToggle, onSelectPreview, previewGroupName }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col gap-2"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-lg font-bold"),
                children: "Существующие изображения"
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/ExistingImagesSection.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$ui$2f$ExistingImagesPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExistingImagesPicker"], {
                selectedIds: selectedIds,
                previewImageId: previewImageId,
                onToggle: onToggle,
                onSelectPreview: onSelectPreview,
                previewGroupName: previewGroupName
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/ExistingImagesSection.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/ExistingImagesSection.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_c = ExistingImagesSectionImpl;
const ExistingImagesSection = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(ExistingImagesSectionImpl);
_c1 = ExistingImagesSection;
var _c, _c1;
__turbopack_context__.k.register(_c, "ExistingImagesSectionImpl");
__turbopack_context__.k.register(_c1, "ExistingImagesSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.module.scss [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "imageRow": "NewImagesEditor-module-scss-module__mTtd_q__imageRow",
});
}),
"[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NewImagesEditor",
    ()=>NewImagesEditor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/shared/ui/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$editor$2f$ui$2f$NewImagesEditor$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.module.scss [app-client] (css module)");
"use client";
;
;
;
;
function NewImagesEditor(props) {
    const { images, previewIndex, previewImageId, onUpdate, onAdd, onRemove, onSelectPreviewIndex, previewGroupName } = props;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-3",
        children: [
            images.map((img, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$editor$2f$ui$2f$NewImagesEditor$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].imageRow),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            "aria-label": "Превью",
                            type: "radio",
                            name: previewGroupName,
                            checked: previewImageId == null && previewIndex === idx,
                            onChange: ()=>onSelectPreviewIndex(idx),
                            className: "h-4 w-4"
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                            placeholder: "URL изображения",
                            value: img.url,
                            onChange: (e)=>onUpdate(idx, "url", e.target.value)
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.tsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                            placeholder: "alt",
                            value: img.alt,
                            onChange: (e)=>onUpdate(idx, "alt", e.target.value)
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.tsx",
                            lineNumber: 53,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            type: "button",
                            variant: "outline",
                            onClick: ()=>onRemove(idx),
                            children: "Удалить"
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this)
                    ]
                }, `img-${idx}`, true, {
                    fileName: "[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    type: "button",
                    variant: "secondary",
                    onClick: onAdd,
                    children: "Добавить изображение"
                }, void 0, false, {
                    fileName: "[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.tsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
_c = NewImagesEditor;
var _c;
__turbopack_context__.k.register(_c, "NewImagesEditor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/new-images-editor/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$editor$2f$ui$2f$NewImagesEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.tsx [app-client] (ecmascript)");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/widgets/admin/CreateCaseForm/ui/sections/NewImagesSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NewImagesSection",
    ()=>NewImagesSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$editor$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/features/admin/new-images-editor/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$editor$2f$ui$2f$NewImagesEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/new-images-editor/ui/NewImagesEditor.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
function NewImagesSectionImpl({ images, previewIndex, previewImageId, onUpdate, onAdd, onRemove, onSelectPreviewIndex, previewGroupName }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col gap-2"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-lg font-bold"),
                children: "Изображения и превью"
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/NewImagesSection.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$editor$2f$ui$2f$NewImagesEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NewImagesEditor"], {
                images: images,
                previewIndex: previewIndex,
                previewImageId: previewImageId,
                onUpdate: onUpdate,
                onAdd: onAdd,
                onRemove: onRemove,
                onSelectPreviewIndex: onSelectPreviewIndex,
                previewGroupName: previewGroupName
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/NewImagesSection.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/NewImagesSection.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
_c = NewImagesSectionImpl;
const NewImagesSection = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(NewImagesSectionImpl);
_c1 = NewImagesSection;
var _c, _c1;
__turbopack_context__.k.register(_c, "NewImagesSectionImpl");
__turbopack_context__.k.register(_c1, "NewImagesSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/api/tag.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getTags",
    ()=>getTags
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
async function getTags() {
    // Use Next.js proxy route to avoid CORS
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/api/tag`);
    return data;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/tags-selector/ui/TagsSelector.module.scss [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "tagGroup": "TagsSelector-module-scss-module__jVOO3G__tagGroup",
  "tagsGrid": "TagsSelector-module-scss-module__jVOO3G__tagsGrid",
});
}),
"[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TagsSelector",
    ()=>TagsSelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$tag$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/tag.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$tags$2d$selector$2f$ui$2f$TagsSelector$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/features/admin/tags-selector/ui/TagsSelector.module.scss [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const TAG_TYPE_LABEL = {
    PRODUCT: "Продукты",
    CONTROL_METHOD: "Методы контроля",
    TYPE_OF_WORK: "Типы работ"
};
function TagsSelector(props) {
    _s();
    const { selectedIds, onToggle } = props;
    const [tags, setTags] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState([]);
    const [loading, setLoading] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(false);
    const [error, setError] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(null);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useEffect({
        "TagsSelector.useEffect": ()=>{
            let mounted = true;
            setLoading(true);
            setError(null);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$tag$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTags"])().then({
                "TagsSelector.useEffect": (data)=>{
                    if (mounted) setTags(data);
                }
            }["TagsSelector.useEffect"]).catch({
                "TagsSelector.useEffect": ()=>{
                    if (mounted) setError("Не удалось загрузить теги");
                }
            }["TagsSelector.useEffect"]).finally({
                "TagsSelector.useEffect": ()=>mounted && setLoading(false)
            }["TagsSelector.useEffect"]);
            return ({
                "TagsSelector.useEffect": ()=>{
                    mounted = false;
                }
            })["TagsSelector.useEffect"];
        }
    }["TagsSelector.useEffect"], []);
    const groupedTags = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useMemo({
        "TagsSelector.useMemo[groupedTags]": ()=>{
            const groups = {
                PRODUCT: [],
                CONTROL_METHOD: [],
                TYPE_OF_WORK: []
            };
            for (const tag of tags){
                groups[tag.type].push(tag);
            }
            return groups;
        }
    }["TagsSelector.useMemo[groupedTags]"], [
        tags
    ]);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-sm text-muted-foreground",
            children: "Загрузка тегов…"
        }, void 0, false, {
            fileName: "[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx",
            lineNumber: 57,
            columnNumber: 12
        }, this);
    }
    if (error) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-sm text-muted-foreground",
            children: error
        }, void 0, false, {
            fileName: "[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx",
            lineNumber: 60,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid gap-4 md:grid-cols-3",
        children: Object.keys(groupedTags).map((group)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$tags$2d$selector$2f$ui$2f$TagsSelector$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tagGroup),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                        className: "text-sm font-medium",
                        children: TAG_TYPE_LABEL[group]
                    }, void 0, false, {
                        fileName: "[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx",
                        lineNumber: 67,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$tags$2d$selector$2f$ui$2f$TagsSelector$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tagsGrid),
                        children: groupedTags[group].map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "inline-flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        checked: selectedIds.has(tag.id),
                                        onChange: ()=>onToggle(tag.id),
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx",
                                        lineNumber: 73,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm",
                                        children: tag.label
                                    }, void 0, false, {
                                        fileName: "[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx",
                                        lineNumber: 79,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, tag.id, true, {
                                fileName: "[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx",
                                lineNumber: 72,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this)
                ]
            }, group, true, {
                fileName: "[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx",
                lineNumber: 66,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx",
        lineNumber: 64,
        columnNumber: 5
    }, this);
}
_s(TagsSelector, "0HJYsd5O5/r7+UkVQX3pPaFhuWQ=");
_c = TagsSelector;
var _c;
__turbopack_context__.k.register(_c, "TagsSelector");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/tags-selector/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$tags$2d$selector$2f$ui$2f$TagsSelector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx [app-client] (ecmascript)");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/widgets/admin/CreateCaseForm/ui/sections/TagsSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TagsSection",
    ()=>TagsSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$tags$2d$selector$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/features/admin/tags-selector/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$tags$2d$selector$2f$ui$2f$TagsSelector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/tags-selector/ui/TagsSelector.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
function TagsSectionImpl({ selectedIds, onToggle }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col gap-2"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-lg font-bold"),
                children: "Теги"
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/TagsSection.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$tags$2d$selector$2f$ui$2f$TagsSelector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TagsSelector"], {
                selectedIds: selectedIds,
                onToggle: onToggle
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/TagsSection.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/TagsSection.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
_c = TagsSectionImpl;
const TagsSection = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(TagsSectionImpl);
_c1 = TagsSection;
var _c, _c1;
__turbopack_context__.k.register(_c, "TagsSectionImpl");
__turbopack_context__.k.register(_c1, "TagsSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.module.scss [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "existingCard": "ExistingImagesMultiPicker-module-scss-module__dCdgSW__existingCard",
  "existingGrid": "ExistingImagesMultiPicker-module-scss-module__dCdgSW__existingGrid",
});
}),
"[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExistingImagesMultiPicker",
    ()=>ExistingImagesMultiPicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$use$2f$esm$2f$useDebounce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__useDebounce$3e$__ = __turbopack_context__.i("[project]/node_modules/react-use/esm/useDebounce.js [app-client] (ecmascript) <export default as useDebounce>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$multi$2d$picker$2f$ui$2f$ExistingImagesMultiPicker$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.module.scss [app-client] (css module)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$hooks$2f$useImages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/existing-images-picker/hooks/useImages.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function ExistingImagesMultiPicker(props) {
    _s();
    const { selectedIds, onToggle } = props;
    const [alt, setAlt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [debouncedAlt, setDebouncedAlt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(alt);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$use$2f$esm$2f$useDebounce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__useDebounce$3e$__["useDebounce"])({
        "ExistingImagesMultiPicker.useDebounce": ()=>setDebouncedAlt(alt)
    }["ExistingImagesMultiPicker.useDebounce"], 400, [
        alt
    ]);
    const { data, isLoading, error, page, setPage, lastPage, prefetchNextPage, prefetchPrevPage } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$hooks$2f$useImages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useImages"])(debouncedAlt);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExistingImagesMultiPicker.useEffect": ()=>{
            if (data && data.length > 0) {
                prefetchNextPage();
                prefetchPrevPage();
            }
        }
    }["ExistingImagesMultiPicker.useEffect"], [
        page,
        data
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "text",
                placeholder: "Поиск по описанию...",
                value: alt,
                onChange: (e)=>setAlt(e.target.value),
                className: "w-full rounded border px-3 py-2"
            }, void 0, false, {
                fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-sm text-muted-foreground",
                children: "Загрузка изображений…"
            }, void 0, false, {
                fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                lineNumber: 49,
                columnNumber: 9
            }, this) : error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-sm text-muted-foreground",
                children: error.message
            }, void 0, false, {
                fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                lineNumber: 51,
                columnNumber: 9
            }, this) : !data || data.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-sm text-muted-foreground",
                children: "Нет доступных изображений"
            }, void 0, false, {
                fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                lineNumber: 53,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$multi$2d$picker$2f$ui$2f$ExistingImagesMultiPicker$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].existingGrid),
                children: data.map((img)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$multi$2d$picker$2f$ui$2f$ExistingImagesMultiPicker$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].existingCard),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                className: "h-4 w-4",
                                checked: selectedIds.has(img.id),
                                onChange: ()=>onToggle(img.id)
                            }, void 0, false, {
                                fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                                lineNumber: 58,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: img.url,
                                alt: img.alt,
                                className: "h-16 w-16 rounded object-cover"
                            }, void 0, false, {
                                fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                                lineNumber: 64,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "truncate text-sm",
                                        children: img.alt || "Без описания"
                                    }, void 0, false, {
                                        fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                                        lineNumber: 70,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "truncate text-xs text-muted-foreground",
                                        children: img.id
                                    }, void 0, false, {
                                        fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                                        lineNumber: 71,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                                lineNumber: 69,
                                columnNumber: 15
                            }, this)
                        ]
                    }, img.id, true, {
                        fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                        lineNumber: 57,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                lineNumber: 55,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setPage((p)=>Math.max(1, p - 1)),
                        disabled: page === 1,
                        className: "rounded border px-4 py-2 disabled:opacity-50",
                        children: "Назад"
                    }, void 0, false, {
                        fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm",
                        children: [
                            "Страница ",
                            page,
                            " из ",
                            lastPage
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setPage((p)=>p + 1),
                        disabled: page === lastPage,
                        className: "rounded border px-4 py-2 disabled:opacity-50",
                        children: "Вперёд"
                    }, void 0, false, {
                        fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(ExistingImagesMultiPicker, "RiSQcaP+kVxyqWASc2McjVehW18=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$use$2f$esm$2f$useDebounce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__useDebounce$3e$__["useDebounce"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$picker$2f$hooks$2f$useImages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useImages"]
    ];
});
_c = ExistingImagesMultiPicker;
var _c;
__turbopack_context__.k.register(_c, "ExistingImagesMultiPicker");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/existing-images-multi-picker/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$multi$2d$picker$2f$ui$2f$ExistingImagesMultiPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx [app-client] (ecmascript)");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.module.scss [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "imageRow": "NewImagesListEditor-module-scss-module__OJ8QIG__imageRow",
});
}),
"[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NewImagesListEditor",
    ()=>NewImagesListEditor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/shared/ui/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$list$2d$editor$2f$ui$2f$NewImagesListEditor$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.module.scss [app-client] (css module)");
"use client";
;
;
;
;
function NewImagesListEditor(props) {
    const { images, onUpdate, onAdd, onRemove } = props;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-3",
        children: [
            images.map((img, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$list$2d$editor$2f$ui$2f$NewImagesListEditor$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].imageRow),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                            placeholder: "URL изображения",
                            value: img.url,
                            onChange: (e)=>onUpdate(idx, "url", e.target.value)
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.tsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                            placeholder: "alt",
                            value: img.alt,
                            onChange: (e)=>onUpdate(idx, "alt", e.target.value)
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.tsx",
                            lineNumber: 32,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            type: "button",
                            variant: "outline",
                            onClick: ()=>onRemove(idx),
                            children: "Удалить"
                        }, void 0, false, {
                            fileName: "[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.tsx",
                            lineNumber: 37,
                            columnNumber: 11
                        }, this)
                    ]
                }, `img-${idx}`, true, {
                    fileName: "[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    type: "button",
                    variant: "secondary",
                    onClick: onAdd,
                    children: "Добавить изображение"
                }, void 0, false, {
                    fileName: "[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.tsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c = NewImagesListEditor;
var _c;
__turbopack_context__.k.register(_c, "NewImagesListEditor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/features/admin/new-images-list-editor/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$list$2d$editor$2f$ui$2f$NewImagesListEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.tsx [app-client] (ecmascript)");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RoomsSection",
    ()=>RoomsSection,
    "roomFormToCreateRoomRequest",
    ()=>roomFormToCreateRoomRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/shared/ui/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/ui/textarea.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$multi$2d$picker$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/features/admin/existing-images-multi-picker/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$multi$2d$picker$2f$ui$2f$ExistingImagesMultiPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/existing-images-multi-picker/ui/ExistingImagesMultiPicker.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$list$2d$editor$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/features/admin/new-images-list-editor/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$list$2d$editor$2f$ui$2f$NewImagesListEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/features/admin/new-images-list-editor/ui/NewImagesListEditor.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function createEmptyRoom() {
    return {
        name: "",
        productName: "",
        description: "",
        selectedImageIds: new Set(),
        newImages: [
            {
                url: "",
                alt: ""
            }
        ]
    };
}
function RoomsSectionImpl({ rooms, onChange }) {
    _s();
    const updateRoom = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "RoomsSectionImpl.useCallback[updateRoom]": (index, patch)=>{
            onChange(rooms.map({
                "RoomsSectionImpl.useCallback[updateRoom]": (r, i)=>i === index ? {
                        ...r,
                        ...patch
                    } : r
            }["RoomsSectionImpl.useCallback[updateRoom]"]));
        }
    }["RoomsSectionImpl.useCallback[updateRoom]"], [
        onChange,
        rooms
    ]);
    const toggleRoomExistingImage = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "RoomsSectionImpl.useCallback[toggleRoomExistingImage]": (roomIndex, imageId)=>{
            const nextRooms = rooms.map({
                "RoomsSectionImpl.useCallback[toggleRoomExistingImage].nextRooms": (r, i)=>{
                    if (i !== roomIndex) return r;
                    const next = new Set(r.selectedImageIds);
                    if (next.has(imageId)) next.delete(imageId);
                    else next.add(imageId);
                    return {
                        ...r,
                        selectedImageIds: next
                    };
                }
            }["RoomsSectionImpl.useCallback[toggleRoomExistingImage].nextRooms"]);
            onChange(nextRooms);
        }
    }["RoomsSectionImpl.useCallback[toggleRoomExistingImage]"], [
        onChange,
        rooms
    ]);
    const updateRoomNewImage = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "RoomsSectionImpl.useCallback[updateRoomNewImage]": (roomIndex, index, key, value)=>{
            onChange(rooms.map({
                "RoomsSectionImpl.useCallback[updateRoomNewImage]": (r, i)=>{
                    if (i !== roomIndex) return r;
                    const nextImages = [
                        ...r.newImages
                    ];
                    nextImages[index] = {
                        ...nextImages[index],
                        [key]: value
                    };
                    return {
                        ...r,
                        newImages: nextImages
                    };
                }
            }["RoomsSectionImpl.useCallback[updateRoomNewImage]"]));
        }
    }["RoomsSectionImpl.useCallback[updateRoomNewImage]"], [
        onChange,
        rooms
    ]);
    const addRoomNewImageRow = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "RoomsSectionImpl.useCallback[addRoomNewImageRow]": (roomIndex)=>{
            onChange(rooms.map({
                "RoomsSectionImpl.useCallback[addRoomNewImageRow]": (r, i)=>i === roomIndex ? {
                        ...r,
                        newImages: [
                            ...r.newImages,
                            {
                                url: "",
                                alt: ""
                            }
                        ]
                    } : r
            }["RoomsSectionImpl.useCallback[addRoomNewImageRow]"]));
        }
    }["RoomsSectionImpl.useCallback[addRoomNewImageRow]"], [
        onChange,
        rooms
    ]);
    const removeRoomNewImageRow = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "RoomsSectionImpl.useCallback[removeRoomNewImageRow]": (roomIndex, index)=>{
            onChange(rooms.map({
                "RoomsSectionImpl.useCallback[removeRoomNewImageRow]": (r, i)=>{
                    if (i !== roomIndex) return r;
                    const nextImages = r.newImages.filter({
                        "RoomsSectionImpl.useCallback[removeRoomNewImageRow].nextImages": (_, imgIdx)=>imgIdx !== index
                    }["RoomsSectionImpl.useCallback[removeRoomNewImageRow].nextImages"]);
                    return {
                        ...r,
                        newImages: nextImages.length === 0 ? [
                            {
                                url: "",
                                alt: ""
                            }
                        ] : nextImages
                    };
                }
            }["RoomsSectionImpl.useCallback[removeRoomNewImageRow]"]));
        }
    }["RoomsSectionImpl.useCallback[removeRoomNewImageRow]"], [
        onChange,
        rooms
    ]);
    const addRoom = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "RoomsSectionImpl.useCallback[addRoom]": ()=>{
            onChange([
                ...rooms,
                createEmptyRoom()
            ]);
        }
    }["RoomsSectionImpl.useCallback[addRoom]"], [
        onChange,
        rooms
    ]);
    const removeRoom = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "RoomsSectionImpl.useCallback[removeRoom]": (index)=>{
            onChange(rooms.filter({
                "RoomsSectionImpl.useCallback[removeRoom]": (_, i)=>i !== index
            }["RoomsSectionImpl.useCallback[removeRoom]"]));
        }
    }["RoomsSectionImpl.useCallback[removeRoom]"], [
        onChange,
        rooms
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col gap-2"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-lg font-bold"),
                        children: "Комнаты"
                    }, void 0, false, {
                        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "secondary",
                        onClick: addRoom,
                        children: "Добавить комнату"
                    }, void 0, false, {
                        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                        lineNumber: 119,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            rooms.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-sm text-muted-foreground",
                children: "Комнаты не добавлены (можно оставить пустым)."
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                lineNumber: 125,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-4",
                children: rooms.map((room, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-md border p-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-3 flex items-center justify-between gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-sm font-medium",
                                        children: [
                                            "Комната ",
                                            idx + 1
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                        lineNumber: 133,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        type: "button",
                                        variant: "outline",
                                        onClick: ()=>removeRoom(idx),
                                        children: "Удалить"
                                    }, void 0, false, {
                                        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                        lineNumber: 134,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                lineNumber: 132,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 gap-3 md:grid-cols-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "flex flex-col gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-sm text-muted-foreground",
                                                children: "Название"
                                            }, void 0, false, {
                                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                                lineNumber: 145,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                placeholder: "Гостиная",
                                                value: room.name,
                                                onChange: (e)=>updateRoom(idx, {
                                                        name: e.target.value
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                                lineNumber: 146,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                        lineNumber: 144,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "flex flex-col gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-sm text-muted-foreground",
                                                children: "Продукт"
                                            }, void 0, false, {
                                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                                lineNumber: 153,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                placeholder: "Портьеры",
                                                value: room.productName,
                                                onChange: (e)=>updateRoom(idx, {
                                                        productName: e.target.value
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                                lineNumber: 154,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                        lineNumber: 152,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "flex flex-col gap-1 md:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-sm text-muted-foreground",
                                                children: "Описание"
                                            }, void 0, false, {
                                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                                lineNumber: 163,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Textarea"], {
                                                placeholder: "Ткань блэкаут",
                                                value: room.description,
                                                onChange: (e)=>updateRoom(idx, {
                                                        description: e.target.value
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                                lineNumber: 164,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                        lineNumber: 162,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                lineNumber: 143,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4 grid grid-cols-1 gap-4 md:grid-cols-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-sm font-medium",
                                                children: "Подключить существующие изображения"
                                            }, void 0, false, {
                                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                                lineNumber: 176,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$existing$2d$images$2d$multi$2d$picker$2f$ui$2f$ExistingImagesMultiPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExistingImagesMultiPicker"], {
                                                selectedIds: room.selectedImageIds,
                                                onToggle: (id)=>toggleRoomExistingImage(idx, id)
                                            }, void 0, false, {
                                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                                lineNumber: 179,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                        lineNumber: 175,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-sm font-medium",
                                                children: "Создать новые изображения"
                                            }, void 0, false, {
                                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                                lineNumber: 186,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$features$2f$admin$2f$new$2d$images$2d$list$2d$editor$2f$ui$2f$NewImagesListEditor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NewImagesListEditor"], {
                                                images: room.newImages,
                                                onUpdate: (imgIdx, key, value)=>updateRoomNewImage(idx, imgIdx, key, value),
                                                onAdd: ()=>addRoomNewImageRow(idx),
                                                onRemove: (imgIdx)=>removeRoomNewImageRow(idx, imgIdx)
                                            }, void 0, false, {
                                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                                lineNumber: 189,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                        lineNumber: 185,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                                lineNumber: 174,
                                columnNumber: 15
                            }, this)
                        ]
                    }, `room-${idx}`, true, {
                        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                        lineNumber: 131,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
                lineNumber: 129,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx",
        lineNumber: 116,
        columnNumber: 5
    }, this);
}
_s(RoomsSectionImpl, "sgmgR50bBQKyxgxLZM6BnAkY35I=");
_c = RoomsSectionImpl;
const RoomsSection = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(RoomsSectionImpl);
_c1 = RoomsSection;
function roomFormToCreateRoomRequest(room) {
    const newImages = room.newImages.filter((img)=>img.url.trim().length > 0);
    return {
        name: room.name,
        productName: room.productName,
        ...room.description.trim() ? {
            description: room.description.trim()
        } : {},
        ...room.selectedImageIds.size > 0 ? {
            imageIds: Array.from(room.selectedImageIds)
        } : {},
        ...newImages.length > 0 ? {
            newImages
        } : {}
    };
}
var _c, _c1;
__turbopack_context__.k.register(_c, "RoomsSectionImpl");
__turbopack_context__.k.register(_c1, "RoomsSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/widgets/admin/CreateCaseForm/ui/sections/FormStatus.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FormStatus",
    ()=>FormStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
function FormStatusImpl({ status }) {
    if (!status.type) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("rounded-md px-3 py-2 text-sm", status.type === "success" ? "bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-200" : "bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-200"),
        children: status.message
    }, void 0, false, {
        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/FormStatus.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_c = FormStatusImpl;
const FormStatus = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(FormStatusImpl);
_c1 = FormStatus;
var _c, _c1;
__turbopack_context__.k.register(_c, "FormStatusImpl");
__turbopack_context__.k.register(_c1, "FormStatus");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/widgets/admin/CreateCaseForm/ui/sections/FormActions.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FormActions",
    ()=>FormActions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/components/shared/ui/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/shared/ui/button.tsx [app-client] (ecmascript)");
"use client";
;
;
;
function FormActionsImpl({ submitting, onReset }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex gap-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                type: "submit",
                disabled: submitting,
                children: submitting ? "Создание…" : "Создать кейс"
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/FormActions.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$shared$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                type: "button",
                variant: "outline",
                onClick: onReset,
                disabled: submitting,
                children: "Очистить"
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/FormActions.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/sections/FormActions.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = FormActionsImpl;
const FormActions = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(FormActionsImpl);
_c1 = FormActions;
var _c, _c1;
__turbopack_context__.k.register(_c, "FormActionsImpl");
__turbopack_context__.k.register(_c1, "FormActions");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/widgets/admin/CreateCaseForm/ui/AdminCreateCaseForm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdminCreateCaseForm",
    ()=>AdminCreateCaseForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$case$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api/case.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$MainInfoSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/widgets/admin/CreateCaseForm/ui/sections/MainInfoSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$ExistingImagesSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/widgets/admin/CreateCaseForm/ui/sections/ExistingImagesSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$NewImagesSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/widgets/admin/CreateCaseForm/ui/sections/NewImagesSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$TagsSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/widgets/admin/CreateCaseForm/ui/sections/TagsSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$RoomsSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/widgets/admin/CreateCaseForm/ui/sections/RoomsSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$FormStatus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/widgets/admin/CreateCaseForm/ui/sections/FormStatus.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$FormActions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/widgets/admin/CreateCaseForm/ui/sections/FormActions.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
function AdminCreateCaseForm() {
    _s();
    const [title, setTitle] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState("");
    const [deadlines, setDeadlines] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState("");
    const [price, setPrice] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState("");
    const [caseType, setCaseType] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState("");
    const [images, setImages] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState([
        {
            url: "",
            alt: ""
        }
    ]);
    const [previewIndex, setPreviewIndex] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(0);
    const [previewImageId, setPreviewImageId] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(null);
    const [selectedExistingImageIds, setSelectedExistingImageIds] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(new Set());
    const [selectedTagIds, setSelectedTagIds] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(new Set());
    const [rooms, setRooms] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState([]);
    const [submitting, setSubmitting] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(false);
    const [status, setStatus] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState({
        type: null,
        message: ""
    });
    const handleMainInfoChange = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "AdminCreateCaseForm.useCallback[handleMainInfoChange]": (values)=>{
            if (values.title !== undefined) setTitle(values.title);
            if (values.deadlines !== undefined) setDeadlines(values.deadlines);
            if (values.price !== undefined) setPrice(values.price);
            if (values.caseType !== undefined) setCaseType(values.caseType);
        }
    }["AdminCreateCaseForm.useCallback[handleMainInfoChange]"], []);
    const updateImage = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "AdminCreateCaseForm.useCallback[updateImage]": (index, key, value)=>{
            setImages({
                "AdminCreateCaseForm.useCallback[updateImage]": (prev)=>{
                    const next = [
                        ...prev
                    ];
                    next[index] = {
                        ...next[index],
                        [key]: value
                    };
                    return next;
                }
            }["AdminCreateCaseForm.useCallback[updateImage]"]);
        }
    }["AdminCreateCaseForm.useCallback[updateImage]"], []);
    const addImageRow = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "AdminCreateCaseForm.useCallback[addImageRow]": ()=>{
            setImages({
                "AdminCreateCaseForm.useCallback[addImageRow]": (prev)=>[
                        ...prev,
                        {
                            url: "",
                            alt: ""
                        }
                    ]
            }["AdminCreateCaseForm.useCallback[addImageRow]"]);
        }
    }["AdminCreateCaseForm.useCallback[addImageRow]"], []);
    const removeImageRow = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "AdminCreateCaseForm.useCallback[removeImageRow]": (index)=>{
            setImages({
                "AdminCreateCaseForm.useCallback[removeImageRow]": (prev)=>{
                    const next = prev.filter({
                        "AdminCreateCaseForm.useCallback[removeImageRow].next": (_, i)=>i !== index
                    }["AdminCreateCaseForm.useCallback[removeImageRow].next"]);
                    if (next.length === 0) {
                        next.push({
                            url: "",
                            alt: ""
                        });
                    }
                    setPreviewIndex({
                        "AdminCreateCaseForm.useCallback[removeImageRow]": (prevIdx)=>{
                            if (index === prevIdx) return 0;
                            if (index < prevIdx) return Math.max(0, prevIdx - 1);
                            return prevIdx;
                        }
                    }["AdminCreateCaseForm.useCallback[removeImageRow]"]);
                    return next;
                }
            }["AdminCreateCaseForm.useCallback[removeImageRow]"]);
        }
    }["AdminCreateCaseForm.useCallback[removeImageRow]"], []);
    const toggleExistingImage = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "AdminCreateCaseForm.useCallback[toggleExistingImage]": (id)=>{
            setSelectedExistingImageIds({
                "AdminCreateCaseForm.useCallback[toggleExistingImage]": (prev)=>{
                    const next = new Set(prev);
                    if (next.has(id)) next.delete(id);
                    else next.add(id);
                    return next;
                }
            }["AdminCreateCaseForm.useCallback[toggleExistingImage]"]);
        }
    }["AdminCreateCaseForm.useCallback[toggleExistingImage]"], []);
    const toggleTag = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "AdminCreateCaseForm.useCallback[toggleTag]": (id)=>{
            setSelectedTagIds({
                "AdminCreateCaseForm.useCallback[toggleTag]": (prev)=>{
                    const next = new Set(prev);
                    if (next.has(id)) next.delete(id);
                    else next.add(id);
                    return next;
                }
            }["AdminCreateCaseForm.useCallback[toggleTag]"]);
        }
    }["AdminCreateCaseForm.useCallback[toggleTag]"], []);
    const resetForm = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "AdminCreateCaseForm.useCallback[resetForm]": ()=>{
            setTitle("");
            setDeadlines("");
            setPrice("");
            setCaseType("");
            setImages([
                {
                    url: "",
                    alt: ""
                }
            ]);
            setPreviewIndex(0);
            setPreviewImageId(null);
            setSelectedTagIds(new Set());
            setSelectedExistingImageIds(new Set());
            setRooms([]);
        }
    }["AdminCreateCaseForm.useCallback[resetForm]"], []);
    const selectPreviewFromExisting = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "AdminCreateCaseForm.useCallback[selectPreviewFromExisting]": (id)=>{
            setPreviewImageId(id);
            setPreviewIndex(0);
        }
    }["AdminCreateCaseForm.useCallback[selectPreviewFromExisting]"], []);
    const selectPreviewFromNew = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "AdminCreateCaseForm.useCallback[selectPreviewFromNew]": (idx)=>{
            setPreviewImageId(null);
            setPreviewIndex(idx);
        }
    }["AdminCreateCaseForm.useCallback[selectPreviewFromNew]"], []);
    async function onSubmit(e) {
        e.preventDefault();
        setStatus({
            type: null,
            message: ""
        });
        const filteredImages = images.filter((img)=>img.url.trim().length > 0);
        const existingCount = selectedExistingImageIds.size;
        if (filteredImages.length === 0 && existingCount === 0) {
            setStatus({
                type: "error",
                message: "Добавьте или выберите хотя бы одно изображение"
            });
            return;
        }
        const priceNumber = typeof price === "number" ? price : parseFloat(price || "0");
        if (!title.trim() || !deadlines.trim() || !caseType.trim() || !priceNumber || priceNumber <= 0) {
            setStatus({
                type: "error",
                message: "Заполните название, тип, сроки и корректную цену"
            });
            return;
        }
        if (previewImageId == null && (previewIndex < 0 || previewIndex >= filteredImages.length)) {
            setStatus({
                type: "error",
                message: "Выберите корректное превью изображение"
            });
            return;
        }
        const normalizedRooms = rooms.filter((r)=>{
            const hasMain = r.name.trim().length > 0 || r.productName.trim().length > 0 || r.description.trim().length > 0;
            const hasExisting = r.selectedImageIds.size > 0;
            const hasNew = r.newImages.some((img)=>img.url.trim().length > 0);
            return hasMain || hasExisting || hasNew;
        });
        for (const room of normalizedRooms){
            if (!room.name.trim() || !room.productName.trim()) {
                setStatus({
                    type: "error",
                    message: "В каждой комнате заполните название и продукт"
                });
                return;
            }
        }
        const payload = {
            title: title.trim(),
            deadlines: deadlines.trim(),
            price: priceNumber,
            type: caseType.trim(),
            imageIds: Array.from(selectedExistingImageIds),
            newImages: filteredImages,
            ...previewImageId != null ? {
                previewImageId
            } : {
                previewFromNewImagesIndex: previewIndex
            },
            tagIds: Array.from(selectedTagIds),
            ...normalizedRooms.length > 0 ? {
                rooms: normalizedRooms.map(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$RoomsSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["roomFormToCreateRoomRequest"])
            } : {}
        };
        try {
            setSubmitting(true);
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2f$case$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCase"])(payload);
            setStatus({
                type: "success",
                message: "Кейс успешно создан"
            });
            resetForm();
        } catch  {
            setStatus({
                type: "error",
                message: "Ошибка при создании кейса. Проверьте данные и попробуйте снова"
            });
        } finally{
            setSubmitting(false);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex flex-col gap-4"),
        onSubmit: onSubmit,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$MainInfoSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MainInfoSection"], {
                title: title,
                deadlines: deadlines,
                price: price,
                caseType: caseType,
                onChange: handleMainInfoChange
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/AdminCreateCaseForm.tsx",
                lineNumber: 237,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$ExistingImagesSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExistingImagesSection"], {
                selectedIds: selectedExistingImageIds,
                previewImageId: previewImageId,
                onToggle: toggleExistingImage,
                onSelectPreview: selectPreviewFromExisting,
                previewGroupName: "preview"
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/AdminCreateCaseForm.tsx",
                lineNumber: 245,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$NewImagesSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NewImagesSection"], {
                images: images,
                previewIndex: previewIndex,
                previewImageId: previewImageId,
                onUpdate: updateImage,
                onAdd: addImageRow,
                onRemove: removeImageRow,
                onSelectPreviewIndex: selectPreviewFromNew,
                previewGroupName: "preview"
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/AdminCreateCaseForm.tsx",
                lineNumber: 253,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$TagsSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TagsSection"], {
                selectedIds: selectedTagIds,
                onToggle: toggleTag
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/AdminCreateCaseForm.tsx",
                lineNumber: 264,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$RoomsSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoomsSection"], {
                rooms: rooms,
                onChange: setRooms
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/AdminCreateCaseForm.tsx",
                lineNumber: 266,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$FormStatus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FormStatus"], {
                status: status
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/AdminCreateCaseForm.tsx",
                lineNumber: 268,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$widgets$2f$admin$2f$CreateCaseForm$2f$ui$2f$sections$2f$FormActions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FormActions"], {
                submitting: submitting,
                onReset: resetForm
            }, void 0, false, {
                fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/AdminCreateCaseForm.tsx",
                lineNumber: 270,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/widgets/admin/CreateCaseForm/ui/AdminCreateCaseForm.tsx",
        lineNumber: 236,
        columnNumber: 5
    }, this);
}
_s(AdminCreateCaseForm, "0dZT8iH6E0RtMwn/pdndzyA0cq4=");
_c = AdminCreateCaseForm;
var _c;
__turbopack_context__.k.register(_c, "AdminCreateCaseForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_2492cf67._.js.map