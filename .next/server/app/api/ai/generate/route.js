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
exports.id = "app/api/ai/generate/route";
exports.ids = ["app/api/ai/generate/route"];
exports.modules = {

/***/ "(rsc)/./lib/ai.ts":
/*!*******************!*\
  !*** ./lib/ai.ts ***!
  \*******************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   generateContentWithFallback: () => (/* binding */ generateContentWithFallback),\n/* harmony export */   getAI: () => (/* binding */ getAI),\n/* harmony export */   sendMessageWithFallback: () => (/* binding */ sendMessageWithFallback)\n/* harmony export */ });\n/* harmony import */ var _google_genai__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @google/genai */ \"(rsc)/./node_modules/@google/genai/dist/node/index.mjs\");\n\nlet aiClient = null;\nfunction getAI() {\n    if (!aiClient) {\n        const key = process.env.GEMINI_API_KEY;\n        if (!key || key === 'MY_GEMINI_API_KEY') {\n            throw new Error('GEMINI_API_KEY environment variable is not set yet.');\n        }\n        aiClient = new _google_genai__WEBPACK_IMPORTED_MODULE_0__.GoogleGenAI({\n            apiKey: key,\n            httpOptions: {\n                headers: {\n                    'User-Agent': 'aistudio-build'\n                }\n            }\n        });\n    }\n    return aiClient;\n}\nconst MODELS = [\n    \"gemini-3.5-flash\",\n    \"gemini-2.5-flash\",\n    \"gemini-1.5-flash\"\n];\nconst sleep = (ms)=>new Promise((resolve)=>setTimeout(resolve, ms));\nasync function generateContentWithFallback(prompt, config, retries = 2) {\n    let lastError = null;\n    for (const model of MODELS){\n        let attempt = 0;\n        while(attempt <= retries){\n            try {\n                const ai = getAI();\n                console.log(`[Gemini Fallback System] Attempting generateContent with: ${model} (Attempt ${attempt + 1}/${retries + 1})`);\n                const response = await ai.models.generateContent({\n                    model: model,\n                    contents: prompt,\n                    config: config\n                });\n                return response;\n            } catch (error) {\n                lastError = error;\n                console.warn(`[Gemini Fallback System] Warning on ${model} (Attempt ${attempt + 1}):`, error.message || error);\n                const isTransient = error.status === 503 || error.status === 429 || error.message?.includes(\"503\") || error.message?.includes(\"429\");\n                if (isTransient && attempt < retries) {\n                    attempt++;\n                    const waitTime = Math.pow(2, attempt) * 500;\n                    await sleep(waitTime);\n                    continue;\n                }\n                break;\n            }\n        }\n    }\n    throw lastError || new Error(\"All fallback models failed for generateContent.\");\n}\nasync function sendMessageWithFallback(geminiHistory, systemInstruction, message, retries = 2) {\n    let lastError = null;\n    for (const model of MODELS){\n        let attempt = 0;\n        while(attempt <= retries){\n            try {\n                const ai = getAI();\n                console.log(`[Gemini Fallback System] Attempting chat message with: ${model} (Attempt ${attempt + 1}/${retries + 1})`);\n                const chat = ai.chats.create({\n                    model: model,\n                    history: geminiHistory,\n                    config: {\n                        systemInstruction\n                    }\n                });\n                const response = await chat.sendMessage({\n                    message: message\n                });\n                return response;\n            } catch (error) {\n                lastError = error;\n                console.warn(`[Gemini Fallback System] Warning on ${model} (Attempt ${attempt + 1}):`, error.message || error);\n                const isTransient = error.status === 503 || error.status === 429 || error.message?.includes(\"503\") || error.message?.includes(\"429\");\n                if (isTransient && attempt < retries) {\n                    attempt++;\n                    const waitTime = Math.pow(2, attempt) * 500;\n                    await sleep(waitTime);\n                    continue;\n                }\n                break;\n            }\n        }\n    }\n    throw lastError || new Error(\"All fallback models failed for chat.\");\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFDLEVBQUVRLE1BQU1FLE9BQU8sSUFBSUY7Z0JBRXhHLE1BQU1HLGNBQWNILE1BQU1JLE1BQU0sS0FBSyxPQUFPSixNQUFNSSxNQUFNLEtBQUssT0FBT0osTUFBTUUsT0FBTyxFQUFFRyxTQUFTLFVBQVVMLE1BQU1FLE9BQU8sRUFBRUcsU0FBUztnQkFDOUgsSUFBSUYsZUFBZVgsVUFBVUgsU0FBUztvQkFDcENHO29CQUNBLE1BQU1jLFdBQVdDLEtBQUtDLEdBQUcsQ0FBQyxHQUFHaEIsV0FBVztvQkFDeEMsTUFBTVgsTUFBTXlCO29CQUNaO2dCQUNGO2dCQUNBO1lBQ0Y7UUFDRjtJQUNGO0lBRUEsTUFBTWhCLGFBQWEsSUFBSWQsTUFBTTtBQUMvQiIsInNvdXJjZXMiOlsiQzpcXFVzZXJzXFxLSU1QQ1xcRGVza3RvcFxcZ3JlZW5zZWVkLWNhcmRzXFxsaWJcXGFpLnRzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEdvb2dsZUdlbkFJIH0gZnJvbSAnQGdvb2dsZS9nZW5haSc7XG5cbmxldCBhaUNsaWVudDogR29vZ2xlR2VuQUkgfCBudWxsID0gbnVsbDtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldEFJKCk6IEdvb2dsZUdlbkFJIHtcbiAgaWYgKCFhaUNsaWVudCkge1xuICAgIGNvbnN0IGtleSA9IHByb2Nlc3MuZW52LkdFTUlOSV9BUElfS0VZO1xuICAgIGlmICgha2V5IHx8IGtleSA9PT0gJ01ZX0dFTUlOSV9BUElfS0VZJykge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKCdHRU1JTklfQVBJX0tFWSBlbnZpcm9ubWVudCB2YXJpYWJsZSBpcyBub3Qgc2V0IHlldC4nKTtcbiAgICB9XG4gICAgYWlDbGllbnQgPSBuZXcgR29vZ2xlR2VuQUkoe1xuICAgICAgYXBpS2V5OiBrZXksXG4gICAgICBodHRwT3B0aW9uczoge1xuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgJ1VzZXItQWdlbnQnOiAnYWlzdHVkaW8tYnVpbGQnLFxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG4gIH1cbiAgcmV0dXJuIGFpQ2xpZW50O1xufVxuXG5jb25zdCBNT0RFTFMgPSBbXCJnZW1pbmktMy41LWZsYXNoXCIsIFwiZ2VtaW5pLTIuNS1mbGFzaFwiLCBcImdlbWluaS0xLjUtZmxhc2hcIl07XG5cbmNvbnN0IHNsZWVwID0gKG1zOiBudW1iZXIpID0+IG5ldyBQcm9taXNlKHJlc29sdmUgPT4gc2V0VGltZW91dChyZXNvbHZlLCBtcykpO1xuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZ2VuZXJhdGVDb250ZW50V2l0aEZhbGxiYWNrKFxuICBwcm9tcHQ6IHN0cmluZyxcbiAgY29uZmlnOiBhbnksXG4gIHJldHJpZXMgPSAyXG4pIHtcbiAgbGV0IGxhc3RFcnJvcjogYW55ID0gbnVsbDtcblxuICBmb3IgKGNvbnN0IG1vZGVsIG9mIE1PREVMUykge1xuICAgIGxldCBhdHRlbXB0ID0gMDtcbiAgICB3aGlsZSAoYXR0ZW1wdCA8PSByZXRyaWVzKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBhaSA9IGdldEFJKCk7XG4gICAgICAgIGNvbnNvbGUubG9nKGBbR2VtaW5pIEZhbGxiYWNrIFN5c3RlbV0gQXR0ZW1wdGluZyBnZW5lcmF0ZUNvbnRlbnQgd2l0aDogJHttb2RlbH0gKEF0dGVtcHQgJHthdHRlbXB0ICsgMX0vJHtyZXRyaWVzICsgMX0pYCk7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgYWkubW9kZWxzLmdlbmVyYXRlQ29udGVudCh7XG4gICAgICAgICAgbW9kZWw6IG1vZGVsLFxuICAgICAgICAgIGNvbnRlbnRzOiBwcm9tcHQsXG4gICAgICAgICAgY29uZmlnOiBjb25maWdcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiByZXNwb25zZTtcbiAgICAgIH0gY2F0Y2ggKGVycm9yOiBhbnkpIHtcbiAgICAgICAgbGFzdEVycm9yID0gZXJyb3I7XG4gICAgICAgIGNvbnNvbGUud2FybihgW0dlbWluaSBGYWxsYmFjayBTeXN0ZW1dIFdhcm5pbmcgb24gJHttb2RlbH0gKEF0dGVtcHQgJHthdHRlbXB0ICsgMX0pOmAsIGVycm9yLm1lc3NhZ2UgfHwgZXJyb3IpO1xuICAgICAgICBcbiAgICAgICAgY29uc3QgaXNUcmFuc2llbnQgPSBlcnJvci5zdGF0dXMgPT09IDUwMyB8fCBlcnJvci5zdGF0dXMgPT09IDQyOSB8fCBlcnJvci5tZXNzYWdlPy5pbmNsdWRlcyhcIjUwM1wiKSB8fCBlcnJvci5tZXNzYWdlPy5pbmNsdWRlcyhcIjQyOVwiKTtcbiAgICAgICAgaWYgKGlzVHJhbnNpZW50ICYmIGF0dGVtcHQgPCByZXRyaWVzKSB7XG4gICAgICAgICAgYXR0ZW1wdCsrO1xuICAgICAgICAgIGNvbnN0IHdhaXRUaW1lID0gTWF0aC5wb3coMiwgYXR0ZW1wdCkgKiA1MDA7XG4gICAgICAgICAgYXdhaXQgc2xlZXAod2FpdFRpbWUpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgfVxuICBcbiAgdGhyb3cgbGFzdEVycm9yIHx8IG5ldyBFcnJvcihcIkFsbCBmYWxsYmFjayBtb2RlbHMgZmFpbGVkIGZvciBnZW5lcmF0ZUNvbnRlbnQuXCIpO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2VuZE1lc3NhZ2VXaXRoRmFsbGJhY2soXG4gIGdlbWluaUhpc3Rvcnk6IGFueVtdLFxuICBzeXN0ZW1JbnN0cnVjdGlvbjogc3RyaW5nLFxuICBtZXNzYWdlOiBzdHJpbmcsXG4gIHJldHJpZXMgPSAyXG4pIHtcbiAgbGV0IGxhc3RFcnJvcjogYW55ID0gbnVsbDtcblxuICBmb3IgKGNvbnN0IG1vZGVsIG9mIE1PREVMUykge1xuICAgIGxldCBhdHRlbXB0ID0gMDtcbiAgICB3aGlsZSAoYXR0ZW1wdCA8PSByZXRyaWVzKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBhaSA9IGdldEFJKCk7XG4gICAgICAgIGNvbnNvbGUubG9nKGBbR2VtaW5pIEZhbGxiYWNrIFN5c3RlbV0gQXR0ZW1wdGluZyBjaGF0IG1lc3NhZ2Ugd2l0aDogJHttb2RlbH0gKEF0dGVtcHQgJHthdHRlbXB0ICsgMX0vJHtyZXRyaWVzICsgMX0pYCk7XG4gICAgICAgIGNvbnN0IGNoYXQgPSBhaS5jaGF0cy5jcmVhdGUoe1xuICAgICAgICAgIG1vZGVsOiBtb2RlbCxcbiAgICAgICAgICBoaXN0b3J5OiBnZW1pbmlIaXN0b3J5LFxuICAgICAgICAgIGNvbmZpZzoge1xuICAgICAgICAgICAgc3lzdGVtSW5zdHJ1Y3Rpb25cbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICBcbiAgICAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjaGF0LnNlbmRNZXNzYWdlKHtcbiAgICAgICAgICBtZXNzYWdlOiBtZXNzYWdlXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gcmVzcG9uc2U7XG4gICAgICB9IGNhdGNoIChlcnJvcjogYW55KSB7XG4gICAgICAgIGxhc3RFcnJvciA9IGVycm9yO1xuICAgICAgICBjb25zb2xlLndhcm4oYFtHZW1pbmkgRmFsbGJhY2sgU3lzdGVtXSBXYXJuaW5nIG9uICR7bW9kZWx9IChBdHRlbXB0ICR7YXR0ZW1wdCArIDF9KTpgLCBlcnJvci5tZXNzYWdlIHx8IGVycm9yKTtcbiAgICAgICAgXG4gICAgICAgIGNvbnN0IGlzVHJhbnNpZW50ID0gZXJyb3Iuc3RhdHVzID09PSA1MDMgfHwgZXJyb3Iuc3RhdHVzID09PSA0MjkgfHwgZXJyb3IubWVzc2FnZT8uaW5jbHVkZXMoXCI1MDNcIikgfHwgZXJyb3IubWVzc2FnZT8uaW5jbHVkZXMoXCI0MjlcIik7XG4gICAgICAgIGlmIChpc1RyYW5zaWVudCAmJiBhdHRlbXB0IDwgcmV0cmllcykge1xuICAgICAgICAgIGF0dGVtcHQrKztcbiAgICAgICAgICBjb25zdCB3YWl0VGltZSA9IE1hdGgucG93KDIsIGF0dGVtcHQpICogNTAwO1xuICAgICAgICAgIGF3YWl0IHNsZWVwKHdhaXRUaW1lKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgXG4gIHRocm93IGxhc3RFcnJvciB8fCBuZXcgRXJyb3IoXCJBbGwgZmFsbGJhY2sgbW9kZWxzIGZhaWxlZCBmb3IgY2hhdC5cIik7XG59XG4iXSwibmFtZXMiOlsiR29vZ2xlR2VuQUkiLCJhaUNsaWVudCIsImdldEFJIiwia2V5IiwicHJvY2VzcyIsImVudiIsIkdFTUlOSV9BUElfS0VZIiwiRXJyb3IiLCJhcGlLZXkiLCJodHRwT3B0aW9ucyIsImhlYWRlcnMiLCJNT0RFTFMiLCJzbGVlcCIsIm1zIiwiUHJvbWlzZSIsInJlc29sdmUiLCJzZXRUaW1lb3V0IiwiZ2VuZXJhdGVDb250ZW50V2l0aEZhbGxiYWNrIiwicHJvbXB0IiwiY29uZmlnIiwicmV0cmllcyIsImxhc3RFcnJvciIsIm1vZGVsIiwiYXR0ZW1wdCIsImFpIiwiY29uc29sZSIsImxvZyIsInJlc3BvbnNlIiwibW9kZWxzIiwiZ2VuZXJhdGVDb250ZW50IiwiY29udGVudHMiLCJlcnJvciIsIndhcm4iLCJtZXNzYWdlIiwiaXNUcmFuc2llbnQiLCJzdGF0dXMiLCJpbmNsdWRlcyIsIndhaXRUaW1lIiwiTWF0aCIsInBvdyIsInNlbmRNZXNzYWdlV2l0aEZhbGxiYWNrIiwiZ2VtaW5pSGlzdG9yeSIsInN5c3RlbUluc3RydWN0aW9uIiwiY2hhdCIsImNoYXRzIiwiY3JlYXRlIiwiaGlzdG9yeSIsInNlbmRNZXNzYWdlIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./lib/ai.ts\n");

/***/ }),

/***/ "(rsc)/./lib/db.ts":
/*!*******************!*\
  !*** ./lib/db.ts ***!
  \*******************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   getDB: () => (/* binding */ getDB),\n/* harmony export */   saveDB: () => (/* binding */ saveDB)\n/* harmony export */ });\n/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! fs */ \"fs\");\n/* harmony import */ var fs__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(fs__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! path */ \"path\");\n/* harmony import */ var path__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(path__WEBPACK_IMPORTED_MODULE_1__);\n\n\nconst DB_FILE = path__WEBPACK_IMPORTED_MODULE_1___default().join(process.cwd(), 'db.json');\nlet cachedDB = null;\nfunction getDB() {\n    if (cachedDB) return cachedDB;\n    try {\n        if (fs__WEBPACK_IMPORTED_MODULE_0___default().existsSync(DB_FILE)) {\n            const data = fs__WEBPACK_IMPORTED_MODULE_0___default().readFileSync(DB_FILE, 'utf-8');\n            cachedDB = JSON.parse(data);\n        } else {\n            cachedDB = {\n                designs: [],\n                orders: [],\n                customTemplates: [],\n                stats: {\n                    aiGenerations: 0\n                }\n            };\n            saveDB(cachedDB);\n        }\n    } catch (error) {\n        console.error('Failed to load local DB, using in-memory state', error);\n        cachedDB = {\n            designs: [],\n            orders: [],\n            customTemplates: [],\n            stats: {\n                aiGenerations: 0\n            }\n        };\n    }\n    return cachedDB;\n}\nfunction saveDB(data) {\n    try {\n        cachedDB = data;\n        fs__WEBPACK_IMPORTED_MODULE_0___default().writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');\n    } catch (error) {\n        console.error('Failed to save local DB', error);\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvZGIudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7O0FBQW9CO0FBQ0k7QUFHeEIsTUFBTUUsVUFBVUQsZ0RBQVMsQ0FBQ0csUUFBUUMsR0FBRyxJQUFJO0FBV3pDLElBQUlDLFdBQTJCO0FBRXhCLFNBQVNDO0lBQ2QsSUFBSUQsVUFBVSxPQUFPQTtJQUVyQixJQUFJO1FBQ0YsSUFBSU4sb0RBQWEsQ0FBQ0UsVUFBVTtZQUMxQixNQUFNTyxPQUFPVCxzREFBZSxDQUFDRSxTQUFTO1lBQ3RDSSxXQUFXSyxLQUFLQyxLQUFLLENBQUNIO1FBQ3hCLE9BQU87WUFDTEgsV0FBVztnQkFDVE8sU0FBUyxFQUFFO2dCQUNYQyxRQUFRLEVBQUU7Z0JBQ1ZDLGlCQUFpQixFQUFFO2dCQUNuQkMsT0FBTztvQkFBRUMsZUFBZTtnQkFBRTtZQUM1QjtZQUNBQyxPQUFPWjtRQUNUO0lBQ0YsRUFBRSxPQUFPYSxPQUFPO1FBQ2RDLFFBQVFELEtBQUssQ0FBQyxrREFBa0RBO1FBQ2hFYixXQUFXO1lBQ1RPLFNBQVMsRUFBRTtZQUNYQyxRQUFRLEVBQUU7WUFDVkMsaUJBQWlCLEVBQUU7WUFDbkJDLE9BQU87Z0JBQUVDLGVBQWU7WUFBRTtRQUM1QjtJQUNGO0lBQ0EsT0FBT1g7QUFDVDtBQUVPLFNBQVNZLE9BQU9ULElBQWE7SUFDbEMsSUFBSTtRQUNGSCxXQUFXRztRQUNYVCx1REFBZ0IsQ0FBQ0UsU0FBU1MsS0FBS1csU0FBUyxDQUFDYixNQUFNLE1BQU0sSUFBSTtJQUMzRCxFQUFFLE9BQU9VLE9BQU87UUFDZEMsUUFBUUQsS0FBSyxDQUFDLDJCQUEyQkE7SUFDM0M7QUFDRiIsInNvdXJjZXMiOlsiQzpcXFVzZXJzXFxLSU1QQ1xcRGVza3RvcFxcZ3JlZW5zZWVkLWNhcmRzXFxsaWJcXGRiLnRzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBmcyBmcm9tICdmcyc7XG5pbXBvcnQgcGF0aCBmcm9tICdwYXRoJztcbmltcG9ydCB7IENhcmREZXNpZ24sIE9yZGVyLCBDYXJkVGVtcGxhdGUgfSBmcm9tICcuLi9zcmMvdHlwZXMnOyAvLyBU4bqhbSB0aOG7nWkgZ2nhu68gxJHGsOG7nW5nIGThuqtuIHTGsMahbmcgxJHhu5FpLCBzYXUgbsOgeSBkaSBjaHV54buDbiB0eXBlcyByYSBuZ2/DoGlcblxuY29uc3QgREJfRklMRSA9IHBhdGguam9pbihwcm9jZXNzLmN3ZCgpLCAnZGIuanNvbicpO1xuXG5leHBvcnQgaW50ZXJmYWNlIExvY2FsREIge1xuICBkZXNpZ25zOiBDYXJkRGVzaWduW107XG4gIG9yZGVyczogT3JkZXJbXTtcbiAgY3VzdG9tVGVtcGxhdGVzOiBDYXJkVGVtcGxhdGVbXTtcbiAgc3RhdHM6IHtcbiAgICBhaUdlbmVyYXRpb25zOiBudW1iZXI7XG4gIH07XG59XG5cbmxldCBjYWNoZWREQjogTG9jYWxEQiB8IG51bGwgPSBudWxsO1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0REIoKTogTG9jYWxEQiB7XG4gIGlmIChjYWNoZWREQikgcmV0dXJuIGNhY2hlZERCO1xuICBcbiAgdHJ5IHtcbiAgICBpZiAoZnMuZXhpc3RzU3luYyhEQl9GSUxFKSkge1xuICAgICAgY29uc3QgZGF0YSA9IGZzLnJlYWRGaWxlU3luYyhEQl9GSUxFLCAndXRmLTgnKTtcbiAgICAgIGNhY2hlZERCID0gSlNPTi5wYXJzZShkYXRhKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY2FjaGVkREIgPSB7XG4gICAgICAgIGRlc2lnbnM6IFtdLFxuICAgICAgICBvcmRlcnM6IFtdLFxuICAgICAgICBjdXN0b21UZW1wbGF0ZXM6IFtdLFxuICAgICAgICBzdGF0czogeyBhaUdlbmVyYXRpb25zOiAwIH1cbiAgICAgIH07XG4gICAgICBzYXZlREIoY2FjaGVkREIpO1xuICAgIH1cbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zb2xlLmVycm9yKCdGYWlsZWQgdG8gbG9hZCBsb2NhbCBEQiwgdXNpbmcgaW4tbWVtb3J5IHN0YXRlJywgZXJyb3IpO1xuICAgIGNhY2hlZERCID0ge1xuICAgICAgZGVzaWduczogW10sXG4gICAgICBvcmRlcnM6IFtdLFxuICAgICAgY3VzdG9tVGVtcGxhdGVzOiBbXSxcbiAgICAgIHN0YXRzOiB7IGFpR2VuZXJhdGlvbnM6IDAgfVxuICAgIH07XG4gIH1cbiAgcmV0dXJuIGNhY2hlZERCITtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVEQihkYXRhOiBMb2NhbERCKSB7XG4gIHRyeSB7XG4gICAgY2FjaGVkREIgPSBkYXRhO1xuICAgIGZzLndyaXRlRmlsZVN5bmMoREJfRklMRSwgSlNPTi5zdHJpbmdpZnkoZGF0YSwgbnVsbCwgMiksICd1dGYtOCcpO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUuZXJyb3IoJ0ZhaWxlZCB0byBzYXZlIGxvY2FsIERCJywgZXJyb3IpO1xuICB9XG59XG4iXSwibmFtZXMiOlsiZnMiLCJwYXRoIiwiREJfRklMRSIsImpvaW4iLCJwcm9jZXNzIiwiY3dkIiwiY2FjaGVkREIiLCJnZXREQiIsImV4aXN0c1N5bmMiLCJkYXRhIiwicmVhZEZpbGVTeW5jIiwiSlNPTiIsInBhcnNlIiwiZGVzaWducyIsIm9yZGVycyIsImN1c3RvbVRlbXBsYXRlcyIsInN0YXRzIiwiYWlHZW5lcmF0aW9ucyIsInNhdmVEQiIsImVycm9yIiwiY29uc29sZSIsIndyaXRlRmlsZVN5bmMiLCJzdHJpbmdpZnkiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./lib/db.ts\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fai%2Fgenerate%2Froute&page=%2Fapi%2Fai%2Fgenerate%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fai%2Fgenerate%2Froute.ts&appDir=C%3A%5CUsers%5CKIMPC%5CDesktop%5Cgreenseed-cards%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CKIMPC%5CDesktop%5Cgreenseed-cards&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D&isGlobalNotFoundEnabled=!":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fai%2Fgenerate%2Froute&page=%2Fapi%2Fai%2Fgenerate%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fai%2Fgenerate%2Froute.ts&appDir=C%3A%5CUsers%5CKIMPC%5CDesktop%5Cgreenseed-cards%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CKIMPC%5CDesktop%5Cgreenseed-cards&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D&isGlobalNotFoundEnabled=! ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   handler: () => (/* binding */ handler),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   workAsyncStorage: () => (/* binding */ workAsyncStorage),\n/* harmony export */   workUnitAsyncStorage: () => (/* binding */ workUnitAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/route-kind */ \"(rsc)/./node_modules/next/dist/server/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! next/dist/server/request-meta */ \"(rsc)/./node_modules/next/dist/server/request-meta.js\");\n/* harmony import */ var next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var next_dist_server_lib_trace_tracer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! next/dist/server/lib/trace/tracer */ \"(rsc)/./node_modules/next/dist/server/lib/trace/tracer.js\");\n/* harmony import */ var next_dist_server_lib_trace_tracer__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_trace_tracer__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var next_dist_shared_lib_router_utils_app_paths__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! next/dist/shared/lib/router/utils/app-paths */ \"next/dist/shared/lib/router/utils/app-paths\");\n/* harmony import */ var next_dist_shared_lib_router_utils_app_paths__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(next_dist_shared_lib_router_utils_app_paths__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var next_dist_server_base_http_node__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! next/dist/server/base-http/node */ \"(rsc)/./node_modules/next/dist/server/base-http/node.js\");\n/* harmony import */ var next_dist_server_base_http_node__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_base_http_node__WEBPACK_IMPORTED_MODULE_6__);\n/* harmony import */ var next_dist_server_web_spec_extension_adapters_next_request__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! next/dist/server/web/spec-extension/adapters/next-request */ \"(rsc)/./node_modules/next/dist/server/web/spec-extension/adapters/next-request.js\");\n/* harmony import */ var next_dist_server_web_spec_extension_adapters_next_request__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_web_spec_extension_adapters_next_request__WEBPACK_IMPORTED_MODULE_7__);\n/* harmony import */ var next_dist_server_lib_trace_constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! next/dist/server/lib/trace/constants */ \"(rsc)/./node_modules/next/dist/server/lib/trace/constants.js\");\n/* harmony import */ var next_dist_server_lib_trace_constants__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_trace_constants__WEBPACK_IMPORTED_MODULE_8__);\n/* harmony import */ var next_dist_server_instrumentation_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! next/dist/server/instrumentation/utils */ \"(rsc)/./node_modules/next/dist/server/instrumentation/utils.js\");\n/* harmony import */ var next_dist_server_send_response__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! next/dist/server/send-response */ \"(rsc)/./node_modules/next/dist/server/send-response.js\");\n/* harmony import */ var next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! next/dist/server/web/utils */ \"(rsc)/./node_modules/next/dist/server/web/utils.js\");\n/* harmony import */ var next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_11__);\n/* harmony import */ var next_dist_server_lib_cache_control__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! next/dist/server/lib/cache-control */ \"(rsc)/./node_modules/next/dist/server/lib/cache-control.js\");\n/* harmony import */ var next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! next/dist/lib/constants */ \"(rsc)/./node_modules/next/dist/lib/constants.js\");\n/* harmony import */ var next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__);\n/* harmony import */ var next_dist_shared_lib_no_fallback_error_external__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! next/dist/shared/lib/no-fallback-error.external */ \"next/dist/shared/lib/no-fallback-error.external\");\n/* harmony import */ var next_dist_shared_lib_no_fallback_error_external__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(next_dist_shared_lib_no_fallback_error_external__WEBPACK_IMPORTED_MODULE_14__);\n/* harmony import */ var next_dist_server_response_cache__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! next/dist/server/response-cache */ \"(rsc)/./node_modules/next/dist/server/response-cache/index.js\");\n/* harmony import */ var next_dist_server_response_cache__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_response_cache__WEBPACK_IMPORTED_MODULE_15__);\n/* harmony import */ var C_Users_KIMPC_Desktop_greenseed_cards_src_app_api_ai_generate_route_ts__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./src/app/api/ai/generate/route.ts */ \"(rsc)/./src/app/api/ai/generate/route.ts\");\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/ai/generate/route\",\n        pathname: \"/api/ai/generate\",\n        filename: \"route\",\n        bundlePath: \"app/api/ai/generate/route\"\n    },\n    distDir: \".next\" || 0,\n    relativeProjectDir:  false || '',\n    resolvedPagePath: \"C:\\\\Users\\\\KIMPC\\\\Desktop\\\\greenseed-cards\\\\src\\\\app\\\\api\\\\ai\\\\generate\\\\route.ts\",\n    nextConfigOutput,\n    userland: C_Users_KIMPC_Desktop_greenseed_cards_src_app_api_ai_generate_route_ts__WEBPACK_IMPORTED_MODULE_16__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { workAsyncStorage, workUnitAsyncStorage, serverHooks } = routeModule;\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        workAsyncStorage,\n        workUnitAsyncStorage\n    });\n}\n\nasync function handler(req, res, ctx) {\n    var _nextConfig_experimental;\n    let srcPage = \"/api/ai/generate/route\";\n    // turbopack doesn't normalize `/index` in the page name\n    // so we need to to process dynamic routes properly\n    // TODO: fix turbopack providing differing value from webpack\n    if (false) {} else if (srcPage === '/index') {\n        // we always normalize /index specifically\n        srcPage = '/';\n    }\n    const multiZoneDraftMode = false;\n    const prepareResult = await routeModule.prepare(req, res, {\n        srcPage,\n        multiZoneDraftMode\n    });\n    if (!prepareResult) {\n        res.statusCode = 400;\n        res.end('Bad Request');\n        ctx.waitUntil == null ? void 0 : ctx.waitUntil.call(ctx, Promise.resolve());\n        return null;\n    }\n    const { buildId, params, nextConfig, isDraftMode, prerenderManifest, routerServerContext, isOnDemandRevalidate, revalidateOnlyGenerated, resolvedPathname } = prepareResult;\n    const normalizedSrcPage = (0,next_dist_shared_lib_router_utils_app_paths__WEBPACK_IMPORTED_MODULE_5__.normalizeAppPath)(srcPage);\n    let isIsr = Boolean(prerenderManifest.dynamicRoutes[normalizedSrcPage] || prerenderManifest.routes[resolvedPathname]);\n    if (isIsr && !isDraftMode) {\n        const isPrerendered = Boolean(prerenderManifest.routes[resolvedPathname]);\n        const prerenderInfo = prerenderManifest.dynamicRoutes[normalizedSrcPage];\n        if (prerenderInfo) {\n            if (prerenderInfo.fallback === false && !isPrerendered) {\n                throw new next_dist_shared_lib_no_fallback_error_external__WEBPACK_IMPORTED_MODULE_14__.NoFallbackError();\n            }\n        }\n    }\n    let cacheKey = null;\n    if (isIsr && !routeModule.isDev && !isDraftMode) {\n        cacheKey = resolvedPathname;\n        // ensure /index and / is normalized to one key\n        cacheKey = cacheKey === '/index' ? '/' : cacheKey;\n    }\n    const supportsDynamicResponse = // If we're in development, we always support dynamic HTML\n    routeModule.isDev === true || // If this is not SSG or does not have static paths, then it supports\n    // dynamic HTML.\n    !isIsr;\n    // This is a revalidation request if the request is for a static\n    // page and it is not being resumed from a postponed render and\n    // it is not a dynamic RSC request then it is a revalidation\n    // request.\n    const isRevalidate = isIsr && !supportsDynamicResponse;\n    const method = req.method || 'GET';\n    const tracer = (0,next_dist_server_lib_trace_tracer__WEBPACK_IMPORTED_MODULE_4__.getTracer)();\n    const activeSpan = tracer.getActiveScopeSpan();\n    const context = {\n        params,\n        prerenderManifest,\n        renderOpts: {\n            experimental: {\n                cacheComponents: Boolean(nextConfig.experimental.cacheComponents),\n                authInterrupts: Boolean(nextConfig.experimental.authInterrupts)\n            },\n            supportsDynamicResponse,\n            incrementalCache: (0,next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__.getRequestMeta)(req, 'incrementalCache'),\n            cacheLifeProfiles: (_nextConfig_experimental = nextConfig.experimental) == null ? void 0 : _nextConfig_experimental.cacheLife,\n            isRevalidate,\n            waitUntil: ctx.waitUntil,\n            onClose: (cb)=>{\n                res.on('close', cb);\n            },\n            onAfterTaskError: undefined,\n            onInstrumentationRequestError: (error, _request, errorContext)=>routeModule.onRequestError(req, error, errorContext, routerServerContext)\n        },\n        sharedContext: {\n            buildId\n        }\n    };\n    const nodeNextReq = new next_dist_server_base_http_node__WEBPACK_IMPORTED_MODULE_6__.NodeNextRequest(req);\n    const nodeNextRes = new next_dist_server_base_http_node__WEBPACK_IMPORTED_MODULE_6__.NodeNextResponse(res);\n    const nextReq = next_dist_server_web_spec_extension_adapters_next_request__WEBPACK_IMPORTED_MODULE_7__.NextRequestAdapter.fromNodeNextRequest(nodeNextReq, (0,next_dist_server_web_spec_extension_adapters_next_request__WEBPACK_IMPORTED_MODULE_7__.signalFromNodeResponse)(res));\n    try {\n        const invokeRouteModule = async (span)=>{\n            return routeModule.handle(nextReq, context).finally(()=>{\n                if (!span) return;\n                span.setAttributes({\n                    'http.status_code': res.statusCode,\n                    'next.rsc': false\n                });\n                const rootSpanAttributes = tracer.getRootSpanAttributes();\n                // We were unable to get attributes, probably OTEL is not enabled\n                if (!rootSpanAttributes) {\n                    return;\n                }\n                if (rootSpanAttributes.get('next.span_type') !== next_dist_server_lib_trace_constants__WEBPACK_IMPORTED_MODULE_8__.BaseServerSpan.handleRequest) {\n                    console.warn(`Unexpected root span type '${rootSpanAttributes.get('next.span_type')}'. Please report this Next.js issue https://github.com/vercel/next.js`);\n                    return;\n                }\n                const route = rootSpanAttributes.get('next.route');\n                if (route) {\n                    const name = `${method} ${route}`;\n                    span.setAttributes({\n                        'next.route': route,\n                        'http.route': route,\n                        'next.span_name': name\n                    });\n                    span.updateName(name);\n                } else {\n                    span.updateName(`${method} ${req.url}`);\n                }\n            });\n        };\n        const handleResponse = async (currentSpan)=>{\n            var _cacheEntry_value;\n            const responseGenerator = async ({ previousCacheEntry })=>{\n                try {\n                    if (!(0,next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__.getRequestMeta)(req, 'minimalMode') && isOnDemandRevalidate && revalidateOnlyGenerated && !previousCacheEntry) {\n                        res.statusCode = 404;\n                        // on-demand revalidate always sets this header\n                        res.setHeader('x-nextjs-cache', 'REVALIDATED');\n                        res.end('This page could not be found');\n                        return null;\n                    }\n                    const response = await invokeRouteModule(currentSpan);\n                    req.fetchMetrics = context.renderOpts.fetchMetrics;\n                    let pendingWaitUntil = context.renderOpts.pendingWaitUntil;\n                    // Attempt using provided waitUntil if available\n                    // if it's not we fallback to sendResponse's handling\n                    if (pendingWaitUntil) {\n                        if (ctx.waitUntil) {\n                            ctx.waitUntil(pendingWaitUntil);\n                            pendingWaitUntil = undefined;\n                        }\n                    }\n                    const cacheTags = context.renderOpts.collectedTags;\n                    // If the request is for a static response, we can cache it so long\n                    // as it's not edge.\n                    if (isIsr) {\n                        const blob = await response.blob();\n                        // Copy the headers from the response.\n                        const headers = (0,next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_11__.toNodeOutgoingHttpHeaders)(response.headers);\n                        if (cacheTags) {\n                            headers[next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__.NEXT_CACHE_TAGS_HEADER] = cacheTags;\n                        }\n                        if (!headers['content-type'] && blob.type) {\n                            headers['content-type'] = blob.type;\n                        }\n                        const revalidate = typeof context.renderOpts.collectedRevalidate === 'undefined' || context.renderOpts.collectedRevalidate >= next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__.INFINITE_CACHE ? false : context.renderOpts.collectedRevalidate;\n                        const expire = typeof context.renderOpts.collectedExpire === 'undefined' || context.renderOpts.collectedExpire >= next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__.INFINITE_CACHE ? undefined : context.renderOpts.collectedExpire;\n                        // Create the cache entry for the response.\n                        const cacheEntry = {\n                            value: {\n                                kind: next_dist_server_response_cache__WEBPACK_IMPORTED_MODULE_15__.CachedRouteKind.APP_ROUTE,\n                                status: response.status,\n                                body: Buffer.from(await blob.arrayBuffer()),\n                                headers\n                            },\n                            cacheControl: {\n                                revalidate,\n                                expire\n                            }\n                        };\n                        return cacheEntry;\n                    } else {\n                        // send response without caching if not ISR\n                        await (0,next_dist_server_send_response__WEBPACK_IMPORTED_MODULE_10__.sendResponse)(nodeNextReq, nodeNextRes, response, context.renderOpts.pendingWaitUntil);\n                        return null;\n                    }\n                } catch (err) {\n                    // if this is a background revalidate we need to report\n                    // the request error here as it won't be bubbled\n                    if (previousCacheEntry == null ? void 0 : previousCacheEntry.isStale) {\n                        await routeModule.onRequestError(req, err, {\n                            routerKind: 'App Router',\n                            routePath: srcPage,\n                            routeType: 'route',\n                            revalidateReason: (0,next_dist_server_instrumentation_utils__WEBPACK_IMPORTED_MODULE_9__.getRevalidateReason)({\n                                isRevalidate,\n                                isOnDemandRevalidate\n                            })\n                        }, routerServerContext);\n                    }\n                    throw err;\n                }\n            };\n            const cacheEntry = await routeModule.handleResponse({\n                req,\n                nextConfig,\n                cacheKey,\n                routeKind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n                isFallback: false,\n                prerenderManifest,\n                isRoutePPREnabled: false,\n                isOnDemandRevalidate,\n                revalidateOnlyGenerated,\n                responseGenerator,\n                waitUntil: ctx.waitUntil\n            });\n            // we don't create a cacheEntry for ISR\n            if (!isIsr) {\n                return null;\n            }\n            if ((cacheEntry == null ? void 0 : (_cacheEntry_value = cacheEntry.value) == null ? void 0 : _cacheEntry_value.kind) !== next_dist_server_response_cache__WEBPACK_IMPORTED_MODULE_15__.CachedRouteKind.APP_ROUTE) {\n                var _cacheEntry_value1;\n                throw Object.defineProperty(new Error(`Invariant: app-route received invalid cache entry ${cacheEntry == null ? void 0 : (_cacheEntry_value1 = cacheEntry.value) == null ? void 0 : _cacheEntry_value1.kind}`), \"__NEXT_ERROR_CODE\", {\n                    value: \"E701\",\n                    enumerable: false,\n                    configurable: true\n                });\n            }\n            if (!(0,next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__.getRequestMeta)(req, 'minimalMode')) {\n                res.setHeader('x-nextjs-cache', isOnDemandRevalidate ? 'REVALIDATED' : cacheEntry.isMiss ? 'MISS' : cacheEntry.isStale ? 'STALE' : 'HIT');\n            }\n            // Draft mode should never be cached\n            if (isDraftMode) {\n                res.setHeader('Cache-Control', 'private, no-cache, no-store, max-age=0, must-revalidate');\n            }\n            const headers = (0,next_dist_server_web_utils__WEBPACK_IMPORTED_MODULE_11__.fromNodeOutgoingHttpHeaders)(cacheEntry.value.headers);\n            if (!((0,next_dist_server_request_meta__WEBPACK_IMPORTED_MODULE_3__.getRequestMeta)(req, 'minimalMode') && isIsr)) {\n                headers.delete(next_dist_lib_constants__WEBPACK_IMPORTED_MODULE_13__.NEXT_CACHE_TAGS_HEADER);\n            }\n            // If cache control is already set on the response we don't\n            // override it to allow users to customize it via next.config\n            if (cacheEntry.cacheControl && !res.getHeader('Cache-Control') && !headers.get('Cache-Control')) {\n                headers.set('Cache-Control', (0,next_dist_server_lib_cache_control__WEBPACK_IMPORTED_MODULE_12__.getCacheControlHeader)(cacheEntry.cacheControl));\n            }\n            await (0,next_dist_server_send_response__WEBPACK_IMPORTED_MODULE_10__.sendResponse)(nodeNextReq, nodeNextRes, new Response(cacheEntry.value.body, {\n                headers,\n                status: cacheEntry.value.status || 200\n            }));\n            return null;\n        };\n        // TODO: activeSpan code path is for when wrapped by\n        // next-server can be removed when this is no longer used\n        if (activeSpan) {\n            await handleResponse(activeSpan);\n        } else {\n            await tracer.withPropagatedContext(req.headers, ()=>tracer.trace(next_dist_server_lib_trace_constants__WEBPACK_IMPORTED_MODULE_8__.BaseServerSpan.handleRequest, {\n                    spanName: `${method} ${req.url}`,\n                    kind: next_dist_server_lib_trace_tracer__WEBPACK_IMPORTED_MODULE_4__.SpanKind.SERVER,\n                    attributes: {\n                        'http.method': method,\n                        'http.target': req.url\n                    }\n                }, handleResponse));\n        }\n    } catch (err) {\n        if (!(err instanceof next_dist_shared_lib_no_fallback_error_external__WEBPACK_IMPORTED_MODULE_14__.NoFallbackError)) {\n            await routeModule.onRequestError(req, err, {\n                routerKind: 'App Router',\n                routePath: normalizedSrcPage,\n                routeType: 'route',\n                revalidateReason: (0,next_dist_server_instrumentation_utils__WEBPACK_IMPORTED_MODULE_9__.getRevalidateReason)({\n                    isRevalidate,\n                    isOnDemandRevalidate\n                })\n            });\n        }\n        // rethrow so that we can handle serving error page\n        // If this is during static generation, throw the error again.\n        if (isIsr) throw err;\n        // Otherwise, send a 500 response.\n        await (0,next_dist_server_send_response__WEBPACK_IMPORTED_MODULE_10__.sendResponse)(nodeNextReq, nodeNextRes, new Response(null, {\n            status: 500\n        }));\n        return null;\n    }\n}\n\n//# sourceMappingURL=app-route.js.map\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIvaW5kZXguanM/bmFtZT1hcHAlMkZhcGklMkZhaSUyRmdlbmVyYXRlJTJGcm91dGUmcGFnZT0lMkZhcGklMkZhaSUyRmdlbmVyYXRlJTJGcm91dGUmYXBwUGF0aHM9JnBhZ2VQYXRoPXByaXZhdGUtbmV4dC1hcHAtZGlyJTJGYXBpJTJGYWklMkZnZW5lcmF0ZSUyRnJvdXRlLnRzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNLSU1QQyU1Q0Rlc2t0b3AlNUNncmVlbnNlZWQtY2FyZHMlNUNzcmMlNUNhcHAmcGFnZUV4dGVuc2lvbnM9dHN4JnBhZ2VFeHRlbnNpb25zPXRzJnBhZ2VFeHRlbnNpb25zPWpzeCZwYWdlRXh0ZW5zaW9ucz1qcyZyb290RGlyPUMlM0ElNUNVc2VycyU1Q0tJTVBDJTVDRGVza3RvcCU1Q2dyZWVuc2VlZC1jYXJkcyZpc0Rldj10cnVlJnRzY29uZmlnUGF0aD10c2NvbmZpZy5qc29uJmJhc2VQYXRoPSZhc3NldFByZWZpeD0mbmV4dENvbmZpZ091dHB1dD0mcHJlZmVycmVkUmVnaW9uPSZtaWRkbGV3YXJlQ29uZmlnPWUzMCUzRCZpc0dsb2JhbE5vdEZvdW5kRW5hYmxlZD0hIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQStGO0FBQ3ZDO0FBQ3FCO0FBQ2Q7QUFDUztBQUNPO0FBQ0s7QUFDbUM7QUFDakQ7QUFDTztBQUNmO0FBQ3NDO0FBQ3pCO0FBQ007QUFDQztBQUNoQjtBQUM0QztBQUM5RztBQUNBO0FBQ0E7QUFDQSx3QkFBd0IseUdBQW1CO0FBQzNDO0FBQ0EsY0FBYyxrRUFBUztBQUN2QjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTCxhQUFhLE9BQW9DLElBQUksQ0FBRTtBQUN2RCx3QkFBd0IsTUFBdUM7QUFDL0Q7QUFDQTtBQUNBLFlBQVk7QUFDWixDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0EsUUFBUSxzREFBc0Q7QUFDOUQ7QUFDQSxXQUFXLDRFQUFXO0FBQ3RCO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDMEY7QUFDbkY7QUFDUDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsUUFBUSxLQUFxQixFQUFFLEVBRTFCLENBQUM7QUFDTjtBQUNBO0FBQ0E7QUFDQSwrQkFBK0IsS0FBd0M7QUFDdkU7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFlBQVksb0pBQW9KO0FBQ2hLLDhCQUE4Qiw2RkFBZ0I7QUFDOUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsMEJBQTBCLDZGQUFlO0FBQ3pDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CLDRFQUFTO0FBQzVCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQSw4QkFBOEIsNkVBQWM7QUFDNUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGFBQWE7QUFDYjtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsNEJBQTRCLDRFQUFlO0FBQzNDLDRCQUE0Qiw2RUFBZ0I7QUFDNUMsb0JBQW9CLHlHQUFrQixrQ0FBa0MsaUhBQXNCO0FBQzlGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaUJBQWlCO0FBQ2pCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpRUFBaUUsZ0ZBQWM7QUFDL0UsK0RBQStELHlDQUF5QztBQUN4RztBQUNBO0FBQ0E7QUFDQTtBQUNBLG9DQUFvQyxRQUFRLEVBQUUsTUFBTTtBQUNwRDtBQUNBO0FBQ0E7QUFDQTtBQUNBLHFCQUFxQjtBQUNyQjtBQUNBLGtCQUFrQjtBQUNsQix1Q0FBdUMsUUFBUSxFQUFFLFFBQVE7QUFDekQ7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0EsK0NBQStDLG9CQUFvQjtBQUNuRTtBQUNBLHlCQUF5Qiw2RUFBYztBQUN2QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esd0NBQXdDLHNGQUF5QjtBQUNqRTtBQUNBLG9DQUFvQyw0RUFBc0I7QUFDMUQ7QUFDQTtBQUNBO0FBQ0E7QUFDQSxzSkFBc0osb0VBQWM7QUFDcEssMElBQTBJLG9FQUFjO0FBQ3hKO0FBQ0E7QUFDQTtBQUNBLHNDQUFzQyw2RUFBZTtBQUNyRDtBQUNBO0FBQ0E7QUFDQSw2QkFBNkI7QUFDN0I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esc0JBQXNCO0FBQ3RCO0FBQ0EsOEJBQThCLDZFQUFZO0FBQzFDO0FBQ0E7QUFDQSxrQkFBa0I7QUFDbEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSw4Q0FBOEMsMkZBQW1CO0FBQ2pFO0FBQ0E7QUFDQSw2QkFBNkI7QUFDN0IseUJBQXlCO0FBQ3pCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSwyQkFBMkIsa0VBQVM7QUFDcEM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0E7QUFDQSxxSUFBcUksNkVBQWU7QUFDcEo7QUFDQSwyR0FBMkcsaUhBQWlIO0FBQzVOO0FBQ0E7QUFDQTtBQUNBLGlCQUFpQjtBQUNqQjtBQUNBLGlCQUFpQiw2RUFBYztBQUMvQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSw0QkFBNEIsd0ZBQTJCO0FBQ3ZELGtCQUFrQiw2RUFBYztBQUNoQywrQkFBK0IsNEVBQXNCO0FBQ3JEO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsNkNBQTZDLDBGQUFxQjtBQUNsRTtBQUNBLGtCQUFrQiw2RUFBWTtBQUM5QjtBQUNBO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFVBQVU7QUFDViw2RUFBNkUsZ0ZBQWM7QUFDM0YsaUNBQWlDLFFBQVEsRUFBRSxRQUFRO0FBQ25ELDBCQUEwQix1RUFBUTtBQUNsQztBQUNBO0FBQ0E7QUFDQTtBQUNBLGlCQUFpQjtBQUNqQjtBQUNBLE1BQU07QUFDTiw2QkFBNkIsNkZBQWU7QUFDNUM7QUFDQTtBQUNBO0FBQ0E7QUFDQSxrQ0FBa0MsMkZBQW1CO0FBQ3JEO0FBQ0E7QUFDQSxpQkFBaUI7QUFDakIsYUFBYTtBQUNiO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxjQUFjLDZFQUFZO0FBQzFCO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTs7QUFFQSIsInNvdXJjZXMiOlsiIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcFJvdXRlUm91dGVNb2R1bGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9yb3V0ZS1tb2R1bGVzL2FwcC1yb3V0ZS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL3JvdXRlLWtpbmRcIjtcbmltcG9ydCB7IHBhdGNoRmV0Y2ggYXMgX3BhdGNoRmV0Y2ggfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9saWIvcGF0Y2gtZmV0Y2hcIjtcbmltcG9ydCB7IGdldFJlcXVlc3RNZXRhIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvcmVxdWVzdC1tZXRhXCI7XG5pbXBvcnQgeyBnZXRUcmFjZXIsIFNwYW5LaW5kIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvbGliL3RyYWNlL3RyYWNlclwiO1xuaW1wb3J0IHsgbm9ybWFsaXplQXBwUGF0aCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2hhcmVkL2xpYi9yb3V0ZXIvdXRpbHMvYXBwLXBhdGhzXCI7XG5pbXBvcnQgeyBOb2RlTmV4dFJlcXVlc3QsIE5vZGVOZXh0UmVzcG9uc2UgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9iYXNlLWh0dHAvbm9kZVwiO1xuaW1wb3J0IHsgTmV4dFJlcXVlc3RBZGFwdGVyLCBzaWduYWxGcm9tTm9kZVJlc3BvbnNlIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvd2ViL3NwZWMtZXh0ZW5zaW9uL2FkYXB0ZXJzL25leHQtcmVxdWVzdFwiO1xuaW1wb3J0IHsgQmFzZVNlcnZlclNwYW4gfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9saWIvdHJhY2UvY29uc3RhbnRzXCI7XG5pbXBvcnQgeyBnZXRSZXZhbGlkYXRlUmVhc29uIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvaW5zdHJ1bWVudGF0aW9uL3V0aWxzXCI7XG5pbXBvcnQgeyBzZW5kUmVzcG9uc2UgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9zZW5kLXJlc3BvbnNlXCI7XG5pbXBvcnQgeyBmcm9tTm9kZU91dGdvaW5nSHR0cEhlYWRlcnMsIHRvTm9kZU91dGdvaW5nSHR0cEhlYWRlcnMgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci93ZWIvdXRpbHNcIjtcbmltcG9ydCB7IGdldENhY2hlQ29udHJvbEhlYWRlciB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2xpYi9jYWNoZS1jb250cm9sXCI7XG5pbXBvcnQgeyBJTkZJTklURV9DQUNIRSwgTkVYVF9DQUNIRV9UQUdTX0hFQURFUiB9IGZyb20gXCJuZXh0L2Rpc3QvbGliL2NvbnN0YW50c1wiO1xuaW1wb3J0IHsgTm9GYWxsYmFja0Vycm9yIH0gZnJvbSBcIm5leHQvZGlzdC9zaGFyZWQvbGliL25vLWZhbGxiYWNrLWVycm9yLmV4dGVybmFsXCI7XG5pbXBvcnQgeyBDYWNoZWRSb3V0ZUtpbmQgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9yZXNwb25zZS1jYWNoZVwiO1xuaW1wb3J0ICogYXMgdXNlcmxhbmQgZnJvbSBcIkM6XFxcXFVzZXJzXFxcXEtJTVBDXFxcXERlc2t0b3BcXFxcZ3JlZW5zZWVkLWNhcmRzXFxcXHNyY1xcXFxhcHBcXFxcYXBpXFxcXGFpXFxcXGdlbmVyYXRlXFxcXHJvdXRlLnRzXCI7XG4vLyBXZSBpbmplY3QgdGhlIG5leHRDb25maWdPdXRwdXQgaGVyZSBzbyB0aGF0IHdlIGNhbiB1c2UgdGhlbSBpbiB0aGUgcm91dGVcbi8vIG1vZHVsZS5cbmNvbnN0IG5leHRDb25maWdPdXRwdXQgPSBcIlwiXG5jb25zdCByb3V0ZU1vZHVsZSA9IG5ldyBBcHBSb3V0ZVJvdXRlTW9kdWxlKHtcbiAgICBkZWZpbml0aW9uOiB7XG4gICAgICAgIGtpbmQ6IFJvdXRlS2luZC5BUFBfUk9VVEUsXG4gICAgICAgIHBhZ2U6IFwiL2FwaS9haS9nZW5lcmF0ZS9yb3V0ZVwiLFxuICAgICAgICBwYXRobmFtZTogXCIvYXBpL2FpL2dlbmVyYXRlXCIsXG4gICAgICAgIGZpbGVuYW1lOiBcInJvdXRlXCIsXG4gICAgICAgIGJ1bmRsZVBhdGg6IFwiYXBwL2FwaS9haS9nZW5lcmF0ZS9yb3V0ZVwiXG4gICAgfSxcbiAgICBkaXN0RGlyOiBwcm9jZXNzLmVudi5fX05FWFRfUkVMQVRJVkVfRElTVF9ESVIgfHwgJycsXG4gICAgcmVsYXRpdmVQcm9qZWN0RGlyOiBwcm9jZXNzLmVudi5fX05FWFRfUkVMQVRJVkVfUFJPSkVDVF9ESVIgfHwgJycsXG4gICAgcmVzb2x2ZWRQYWdlUGF0aDogXCJDOlxcXFxVc2Vyc1xcXFxLSU1QQ1xcXFxEZXNrdG9wXFxcXGdyZWVuc2VlZC1jYXJkc1xcXFxzcmNcXFxcYXBwXFxcXGFwaVxcXFxhaVxcXFxnZW5lcmF0ZVxcXFxyb3V0ZS50c1wiLFxuICAgIG5leHRDb25maWdPdXRwdXQsXG4gICAgdXNlcmxhbmRcbn0pO1xuLy8gUHVsbCBvdXQgdGhlIGV4cG9ydHMgdGhhdCB3ZSBuZWVkIHRvIGV4cG9zZSBmcm9tIHRoZSBtb2R1bGUuIFRoaXMgc2hvdWxkXG4vLyBiZSBlbGltaW5hdGVkIHdoZW4gd2UndmUgbW92ZWQgdGhlIG90aGVyIHJvdXRlcyB0byB0aGUgbmV3IGZvcm1hdC4gVGhlc2Vcbi8vIGFyZSB1c2VkIHRvIGhvb2sgaW50byB0aGUgcm91dGUuXG5jb25zdCB7IHdvcmtBc3luY1N0b3JhZ2UsIHdvcmtVbml0QXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcyB9ID0gcm91dGVNb2R1bGU7XG5mdW5jdGlvbiBwYXRjaEZldGNoKCkge1xuICAgIHJldHVybiBfcGF0Y2hGZXRjaCh7XG4gICAgICAgIHdvcmtBc3luY1N0b3JhZ2UsXG4gICAgICAgIHdvcmtVbml0QXN5bmNTdG9yYWdlXG4gICAgfSk7XG59XG5leHBvcnQgeyByb3V0ZU1vZHVsZSwgd29ya0FzeW5jU3RvcmFnZSwgd29ya1VuaXRBc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzLCBwYXRjaEZldGNoLCAgfTtcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBoYW5kbGVyKHJlcSwgcmVzLCBjdHgpIHtcbiAgICB2YXIgX25leHRDb25maWdfZXhwZXJpbWVudGFsO1xuICAgIGxldCBzcmNQYWdlID0gXCIvYXBpL2FpL2dlbmVyYXRlL3JvdXRlXCI7XG4gICAgLy8gdHVyYm9wYWNrIGRvZXNuJ3Qgbm9ybWFsaXplIGAvaW5kZXhgIGluIHRoZSBwYWdlIG5hbWVcbiAgICAvLyBzbyB3ZSBuZWVkIHRvIHRvIHByb2Nlc3MgZHluYW1pYyByb3V0ZXMgcHJvcGVybHlcbiAgICAvLyBUT0RPOiBmaXggdHVyYm9wYWNrIHByb3ZpZGluZyBkaWZmZXJpbmcgdmFsdWUgZnJvbSB3ZWJwYWNrXG4gICAgaWYgKHByb2Nlc3MuZW52LlRVUkJPUEFDSykge1xuICAgICAgICBzcmNQYWdlID0gc3JjUGFnZS5yZXBsYWNlKC9cXC9pbmRleCQvLCAnJykgfHwgJy8nO1xuICAgIH0gZWxzZSBpZiAoc3JjUGFnZSA9PT0gJy9pbmRleCcpIHtcbiAgICAgICAgLy8gd2UgYWx3YXlzIG5vcm1hbGl6ZSAvaW5kZXggc3BlY2lmaWNhbGx5XG4gICAgICAgIHNyY1BhZ2UgPSAnLyc7XG4gICAgfVxuICAgIGNvbnN0IG11bHRpWm9uZURyYWZ0TW9kZSA9IHByb2Nlc3MuZW52Ll9fTkVYVF9NVUxUSV9aT05FX0RSQUZUX01PREU7XG4gICAgY29uc3QgcHJlcGFyZVJlc3VsdCA9IGF3YWl0IHJvdXRlTW9kdWxlLnByZXBhcmUocmVxLCByZXMsIHtcbiAgICAgICAgc3JjUGFnZSxcbiAgICAgICAgbXVsdGlab25lRHJhZnRNb2RlXG4gICAgfSk7XG4gICAgaWYgKCFwcmVwYXJlUmVzdWx0KSB7XG4gICAgICAgIHJlcy5zdGF0dXNDb2RlID0gNDAwO1xuICAgICAgICByZXMuZW5kKCdCYWQgUmVxdWVzdCcpO1xuICAgICAgICBjdHgud2FpdFVudGlsID09IG51bGwgPyB2b2lkIDAgOiBjdHgud2FpdFVudGlsLmNhbGwoY3R4LCBQcm9taXNlLnJlc29sdmUoKSk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICBjb25zdCB7IGJ1aWxkSWQsIHBhcmFtcywgbmV4dENvbmZpZywgaXNEcmFmdE1vZGUsIHByZXJlbmRlck1hbmlmZXN0LCByb3V0ZXJTZXJ2ZXJDb250ZXh0LCBpc09uRGVtYW5kUmV2YWxpZGF0ZSwgcmV2YWxpZGF0ZU9ubHlHZW5lcmF0ZWQsIHJlc29sdmVkUGF0aG5hbWUgfSA9IHByZXBhcmVSZXN1bHQ7XG4gICAgY29uc3Qgbm9ybWFsaXplZFNyY1BhZ2UgPSBub3JtYWxpemVBcHBQYXRoKHNyY1BhZ2UpO1xuICAgIGxldCBpc0lzciA9IEJvb2xlYW4ocHJlcmVuZGVyTWFuaWZlc3QuZHluYW1pY1JvdXRlc1tub3JtYWxpemVkU3JjUGFnZV0gfHwgcHJlcmVuZGVyTWFuaWZlc3Qucm91dGVzW3Jlc29sdmVkUGF0aG5hbWVdKTtcbiAgICBpZiAoaXNJc3IgJiYgIWlzRHJhZnRNb2RlKSB7XG4gICAgICAgIGNvbnN0IGlzUHJlcmVuZGVyZWQgPSBCb29sZWFuKHByZXJlbmRlck1hbmlmZXN0LnJvdXRlc1tyZXNvbHZlZFBhdGhuYW1lXSk7XG4gICAgICAgIGNvbnN0IHByZXJlbmRlckluZm8gPSBwcmVyZW5kZXJNYW5pZmVzdC5keW5hbWljUm91dGVzW25vcm1hbGl6ZWRTcmNQYWdlXTtcbiAgICAgICAgaWYgKHByZXJlbmRlckluZm8pIHtcbiAgICAgICAgICAgIGlmIChwcmVyZW5kZXJJbmZvLmZhbGxiYWNrID09PSBmYWxzZSAmJiAhaXNQcmVyZW5kZXJlZCkge1xuICAgICAgICAgICAgICAgIHRocm93IG5ldyBOb0ZhbGxiYWNrRXJyb3IoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICBsZXQgY2FjaGVLZXkgPSBudWxsO1xuICAgIGlmIChpc0lzciAmJiAhcm91dGVNb2R1bGUuaXNEZXYgJiYgIWlzRHJhZnRNb2RlKSB7XG4gICAgICAgIGNhY2hlS2V5ID0gcmVzb2x2ZWRQYXRobmFtZTtcbiAgICAgICAgLy8gZW5zdXJlIC9pbmRleCBhbmQgLyBpcyBub3JtYWxpemVkIHRvIG9uZSBrZXlcbiAgICAgICAgY2FjaGVLZXkgPSBjYWNoZUtleSA9PT0gJy9pbmRleCcgPyAnLycgOiBjYWNoZUtleTtcbiAgICB9XG4gICAgY29uc3Qgc3VwcG9ydHNEeW5hbWljUmVzcG9uc2UgPSAvLyBJZiB3ZSdyZSBpbiBkZXZlbG9wbWVudCwgd2UgYWx3YXlzIHN1cHBvcnQgZHluYW1pYyBIVE1MXG4gICAgcm91dGVNb2R1bGUuaXNEZXYgPT09IHRydWUgfHwgLy8gSWYgdGhpcyBpcyBub3QgU1NHIG9yIGRvZXMgbm90IGhhdmUgc3RhdGljIHBhdGhzLCB0aGVuIGl0IHN1cHBvcnRzXG4gICAgLy8gZHluYW1pYyBIVE1MLlxuICAgICFpc0lzcjtcbiAgICAvLyBUaGlzIGlzIGEgcmV2YWxpZGF0aW9uIHJlcXVlc3QgaWYgdGhlIHJlcXVlc3QgaXMgZm9yIGEgc3RhdGljXG4gICAgLy8gcGFnZSBhbmQgaXQgaXMgbm90IGJlaW5nIHJlc3VtZWQgZnJvbSBhIHBvc3Rwb25lZCByZW5kZXIgYW5kXG4gICAgLy8gaXQgaXMgbm90IGEgZHluYW1pYyBSU0MgcmVxdWVzdCB0aGVuIGl0IGlzIGEgcmV2YWxpZGF0aW9uXG4gICAgLy8gcmVxdWVzdC5cbiAgICBjb25zdCBpc1JldmFsaWRhdGUgPSBpc0lzciAmJiAhc3VwcG9ydHNEeW5hbWljUmVzcG9uc2U7XG4gICAgY29uc3QgbWV0aG9kID0gcmVxLm1ldGhvZCB8fCAnR0VUJztcbiAgICBjb25zdCB0cmFjZXIgPSBnZXRUcmFjZXIoKTtcbiAgICBjb25zdCBhY3RpdmVTcGFuID0gdHJhY2VyLmdldEFjdGl2ZVNjb3BlU3BhbigpO1xuICAgIGNvbnN0IGNvbnRleHQgPSB7XG4gICAgICAgIHBhcmFtcyxcbiAgICAgICAgcHJlcmVuZGVyTWFuaWZlc3QsXG4gICAgICAgIHJlbmRlck9wdHM6IHtcbiAgICAgICAgICAgIGV4cGVyaW1lbnRhbDoge1xuICAgICAgICAgICAgICAgIGNhY2hlQ29tcG9uZW50czogQm9vbGVhbihuZXh0Q29uZmlnLmV4cGVyaW1lbnRhbC5jYWNoZUNvbXBvbmVudHMpLFxuICAgICAgICAgICAgICAgIGF1dGhJbnRlcnJ1cHRzOiBCb29sZWFuKG5leHRDb25maWcuZXhwZXJpbWVudGFsLmF1dGhJbnRlcnJ1cHRzKVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHN1cHBvcnRzRHluYW1pY1Jlc3BvbnNlLFxuICAgICAgICAgICAgaW5jcmVtZW50YWxDYWNoZTogZ2V0UmVxdWVzdE1ldGEocmVxLCAnaW5jcmVtZW50YWxDYWNoZScpLFxuICAgICAgICAgICAgY2FjaGVMaWZlUHJvZmlsZXM6IChfbmV4dENvbmZpZ19leHBlcmltZW50YWwgPSBuZXh0Q29uZmlnLmV4cGVyaW1lbnRhbCkgPT0gbnVsbCA/IHZvaWQgMCA6IF9uZXh0Q29uZmlnX2V4cGVyaW1lbnRhbC5jYWNoZUxpZmUsXG4gICAgICAgICAgICBpc1JldmFsaWRhdGUsXG4gICAgICAgICAgICB3YWl0VW50aWw6IGN0eC53YWl0VW50aWwsXG4gICAgICAgICAgICBvbkNsb3NlOiAoY2IpPT57XG4gICAgICAgICAgICAgICAgcmVzLm9uKCdjbG9zZScsIGNiKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBvbkFmdGVyVGFza0Vycm9yOiB1bmRlZmluZWQsXG4gICAgICAgICAgICBvbkluc3RydW1lbnRhdGlvblJlcXVlc3RFcnJvcjogKGVycm9yLCBfcmVxdWVzdCwgZXJyb3JDb250ZXh0KT0+cm91dGVNb2R1bGUub25SZXF1ZXN0RXJyb3IocmVxLCBlcnJvciwgZXJyb3JDb250ZXh0LCByb3V0ZXJTZXJ2ZXJDb250ZXh0KVxuICAgICAgICB9LFxuICAgICAgICBzaGFyZWRDb250ZXh0OiB7XG4gICAgICAgICAgICBidWlsZElkXG4gICAgICAgIH1cbiAgICB9O1xuICAgIGNvbnN0IG5vZGVOZXh0UmVxID0gbmV3IE5vZGVOZXh0UmVxdWVzdChyZXEpO1xuICAgIGNvbnN0IG5vZGVOZXh0UmVzID0gbmV3IE5vZGVOZXh0UmVzcG9uc2UocmVzKTtcbiAgICBjb25zdCBuZXh0UmVxID0gTmV4dFJlcXVlc3RBZGFwdGVyLmZyb21Ob2RlTmV4dFJlcXVlc3Qobm9kZU5leHRSZXEsIHNpZ25hbEZyb21Ob2RlUmVzcG9uc2UocmVzKSk7XG4gICAgdHJ5IHtcbiAgICAgICAgY29uc3QgaW52b2tlUm91dGVNb2R1bGUgPSBhc3luYyAoc3Bhbik9PntcbiAgICAgICAgICAgIHJldHVybiByb3V0ZU1vZHVsZS5oYW5kbGUobmV4dFJlcSwgY29udGV4dCkuZmluYWxseSgoKT0+e1xuICAgICAgICAgICAgICAgIGlmICghc3BhbikgcmV0dXJuO1xuICAgICAgICAgICAgICAgIHNwYW4uc2V0QXR0cmlidXRlcyh7XG4gICAgICAgICAgICAgICAgICAgICdodHRwLnN0YXR1c19jb2RlJzogcmVzLnN0YXR1c0NvZGUsXG4gICAgICAgICAgICAgICAgICAgICduZXh0LnJzYyc6IGZhbHNlXG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgY29uc3Qgcm9vdFNwYW5BdHRyaWJ1dGVzID0gdHJhY2VyLmdldFJvb3RTcGFuQXR0cmlidXRlcygpO1xuICAgICAgICAgICAgICAgIC8vIFdlIHdlcmUgdW5hYmxlIHRvIGdldCBhdHRyaWJ1dGVzLCBwcm9iYWJseSBPVEVMIGlzIG5vdCBlbmFibGVkXG4gICAgICAgICAgICAgICAgaWYgKCFyb290U3BhbkF0dHJpYnV0ZXMpIHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpZiAocm9vdFNwYW5BdHRyaWJ1dGVzLmdldCgnbmV4dC5zcGFuX3R5cGUnKSAhPT0gQmFzZVNlcnZlclNwYW4uaGFuZGxlUmVxdWVzdCkge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oYFVuZXhwZWN0ZWQgcm9vdCBzcGFuIHR5cGUgJyR7cm9vdFNwYW5BdHRyaWJ1dGVzLmdldCgnbmV4dC5zcGFuX3R5cGUnKX0nLiBQbGVhc2UgcmVwb3J0IHRoaXMgTmV4dC5qcyBpc3N1ZSBodHRwczovL2dpdGh1Yi5jb20vdmVyY2VsL25leHQuanNgKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjb25zdCByb3V0ZSA9IHJvb3RTcGFuQXR0cmlidXRlcy5nZXQoJ25leHQucm91dGUnKTtcbiAgICAgICAgICAgICAgICBpZiAocm91dGUpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgbmFtZSA9IGAke21ldGhvZH0gJHtyb3V0ZX1gO1xuICAgICAgICAgICAgICAgICAgICBzcGFuLnNldEF0dHJpYnV0ZXMoe1xuICAgICAgICAgICAgICAgICAgICAgICAgJ25leHQucm91dGUnOiByb3V0ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICdodHRwLnJvdXRlJzogcm91dGUsXG4gICAgICAgICAgICAgICAgICAgICAgICAnbmV4dC5zcGFuX25hbWUnOiBuYW1lXG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICBzcGFuLnVwZGF0ZU5hbWUobmFtZSk7XG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgc3Bhbi51cGRhdGVOYW1lKGAke21ldGhvZH0gJHtyZXEudXJsfWApO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9O1xuICAgICAgICBjb25zdCBoYW5kbGVSZXNwb25zZSA9IGFzeW5jIChjdXJyZW50U3Bhbik9PntcbiAgICAgICAgICAgIHZhciBfY2FjaGVFbnRyeV92YWx1ZTtcbiAgICAgICAgICAgIGNvbnN0IHJlc3BvbnNlR2VuZXJhdG9yID0gYXN5bmMgKHsgcHJldmlvdXNDYWNoZUVudHJ5IH0pPT57XG4gICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKCFnZXRSZXF1ZXN0TWV0YShyZXEsICdtaW5pbWFsTW9kZScpICYmIGlzT25EZW1hbmRSZXZhbGlkYXRlICYmIHJldmFsaWRhdGVPbmx5R2VuZXJhdGVkICYmICFwcmV2aW91c0NhY2hlRW50cnkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlcy5zdGF0dXNDb2RlID0gNDA0O1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gb24tZGVtYW5kIHJldmFsaWRhdGUgYWx3YXlzIHNldHMgdGhpcyBoZWFkZXJcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlcy5zZXRIZWFkZXIoJ3gtbmV4dGpzLWNhY2hlJywgJ1JFVkFMSURBVEVEJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXMuZW5kKCdUaGlzIHBhZ2UgY291bGQgbm90IGJlIGZvdW5kJyk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGludm9rZVJvdXRlTW9kdWxlKGN1cnJlbnRTcGFuKTtcbiAgICAgICAgICAgICAgICAgICAgcmVxLmZldGNoTWV0cmljcyA9IGNvbnRleHQucmVuZGVyT3B0cy5mZXRjaE1ldHJpY3M7XG4gICAgICAgICAgICAgICAgICAgIGxldCBwZW5kaW5nV2FpdFVudGlsID0gY29udGV4dC5yZW5kZXJPcHRzLnBlbmRpbmdXYWl0VW50aWw7XG4gICAgICAgICAgICAgICAgICAgIC8vIEF0dGVtcHQgdXNpbmcgcHJvdmlkZWQgd2FpdFVudGlsIGlmIGF2YWlsYWJsZVxuICAgICAgICAgICAgICAgICAgICAvLyBpZiBpdCdzIG5vdCB3ZSBmYWxsYmFjayB0byBzZW5kUmVzcG9uc2UncyBoYW5kbGluZ1xuICAgICAgICAgICAgICAgICAgICBpZiAocGVuZGluZ1dhaXRVbnRpbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGN0eC53YWl0VW50aWwpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdHgud2FpdFVudGlsKHBlbmRpbmdXYWl0VW50aWwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBlbmRpbmdXYWl0VW50aWwgPSB1bmRlZmluZWQ7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgY29uc3QgY2FjaGVUYWdzID0gY29udGV4dC5yZW5kZXJPcHRzLmNvbGxlY3RlZFRhZ3M7XG4gICAgICAgICAgICAgICAgICAgIC8vIElmIHRoZSByZXF1ZXN0IGlzIGZvciBhIHN0YXRpYyByZXNwb25zZSwgd2UgY2FuIGNhY2hlIGl0IHNvIGxvbmdcbiAgICAgICAgICAgICAgICAgICAgLy8gYXMgaXQncyBub3QgZWRnZS5cbiAgICAgICAgICAgICAgICAgICAgaWYgKGlzSXNyKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBibG9iID0gYXdhaXQgcmVzcG9uc2UuYmxvYigpO1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gQ29weSB0aGUgaGVhZGVycyBmcm9tIHRoZSByZXNwb25zZS5cbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSB0b05vZGVPdXRnb2luZ0h0dHBIZWFkZXJzKHJlc3BvbnNlLmhlYWRlcnMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGNhY2hlVGFncykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGhlYWRlcnNbTkVYVF9DQUNIRV9UQUdTX0hFQURFUl0gPSBjYWNoZVRhZ3M7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoIWhlYWRlcnNbJ2NvbnRlbnQtdHlwZSddICYmIGJsb2IudHlwZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGhlYWRlcnNbJ2NvbnRlbnQtdHlwZSddID0gYmxvYi50eXBlO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcmV2YWxpZGF0ZSA9IHR5cGVvZiBjb250ZXh0LnJlbmRlck9wdHMuY29sbGVjdGVkUmV2YWxpZGF0ZSA9PT0gJ3VuZGVmaW5lZCcgfHwgY29udGV4dC5yZW5kZXJPcHRzLmNvbGxlY3RlZFJldmFsaWRhdGUgPj0gSU5GSU5JVEVfQ0FDSEUgPyBmYWxzZSA6IGNvbnRleHQucmVuZGVyT3B0cy5jb2xsZWN0ZWRSZXZhbGlkYXRlO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZXhwaXJlID0gdHlwZW9mIGNvbnRleHQucmVuZGVyT3B0cy5jb2xsZWN0ZWRFeHBpcmUgPT09ICd1bmRlZmluZWQnIHx8IGNvbnRleHQucmVuZGVyT3B0cy5jb2xsZWN0ZWRFeHBpcmUgPj0gSU5GSU5JVEVfQ0FDSEUgPyB1bmRlZmluZWQgOiBjb250ZXh0LnJlbmRlck9wdHMuY29sbGVjdGVkRXhwaXJlO1xuICAgICAgICAgICAgICAgICAgICAgICAgLy8gQ3JlYXRlIHRoZSBjYWNoZSBlbnRyeSBmb3IgdGhlIHJlc3BvbnNlLlxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgY2FjaGVFbnRyeSA9IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZToge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBraW5kOiBDYWNoZWRSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0dXM6IHJlc3BvbnNlLnN0YXR1cyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYm9keTogQnVmZmVyLmZyb20oYXdhaXQgYmxvYi5hcnJheUJ1ZmZlcigpKSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaGVhZGVyc1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FjaGVDb250cm9sOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldmFsaWRhdGUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGV4cGlyZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gY2FjaGVFbnRyeTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIHNlbmQgcmVzcG9uc2Ugd2l0aG91dCBjYWNoaW5nIGlmIG5vdCBJU1JcbiAgICAgICAgICAgICAgICAgICAgICAgIGF3YWl0IHNlbmRSZXNwb25zZShub2RlTmV4dFJlcSwgbm9kZU5leHRSZXMsIHJlc3BvbnNlLCBjb250ZXh0LnJlbmRlck9wdHMucGVuZGluZ1dhaXRVbnRpbCk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgICAgICAgICAvLyBpZiB0aGlzIGlzIGEgYmFja2dyb3VuZCByZXZhbGlkYXRlIHdlIG5lZWQgdG8gcmVwb3J0XG4gICAgICAgICAgICAgICAgICAgIC8vIHRoZSByZXF1ZXN0IGVycm9yIGhlcmUgYXMgaXQgd29uJ3QgYmUgYnViYmxlZFxuICAgICAgICAgICAgICAgICAgICBpZiAocHJldmlvdXNDYWNoZUVudHJ5ID09IG51bGwgPyB2b2lkIDAgOiBwcmV2aW91c0NhY2hlRW50cnkuaXNTdGFsZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgYXdhaXQgcm91dGVNb2R1bGUub25SZXF1ZXN0RXJyb3IocmVxLCBlcnIsIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByb3V0ZXJLaW5kOiAnQXBwIFJvdXRlcicsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcm91dGVQYXRoOiBzcmNQYWdlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJvdXRlVHlwZTogJ3JvdXRlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXZhbGlkYXRlUmVhc29uOiBnZXRSZXZhbGlkYXRlUmVhc29uKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNSZXZhbGlkYXRlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc09uRGVtYW5kUmV2YWxpZGF0ZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICB9LCByb3V0ZXJTZXJ2ZXJDb250ZXh0KTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB0aHJvdyBlcnI7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGNvbnN0IGNhY2hlRW50cnkgPSBhd2FpdCByb3V0ZU1vZHVsZS5oYW5kbGVSZXNwb25zZSh7XG4gICAgICAgICAgICAgICAgcmVxLFxuICAgICAgICAgICAgICAgIG5leHRDb25maWcsXG4gICAgICAgICAgICAgICAgY2FjaGVLZXksXG4gICAgICAgICAgICAgICAgcm91dGVLaW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICAgICAgICAgIGlzRmFsbGJhY2s6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHByZXJlbmRlck1hbmlmZXN0LFxuICAgICAgICAgICAgICAgIGlzUm91dGVQUFJFbmFibGVkOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBpc09uRGVtYW5kUmV2YWxpZGF0ZSxcbiAgICAgICAgICAgICAgICByZXZhbGlkYXRlT25seUdlbmVyYXRlZCxcbiAgICAgICAgICAgICAgICByZXNwb25zZUdlbmVyYXRvcixcbiAgICAgICAgICAgICAgICB3YWl0VW50aWw6IGN0eC53YWl0VW50aWxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgLy8gd2UgZG9uJ3QgY3JlYXRlIGEgY2FjaGVFbnRyeSBmb3IgSVNSXG4gICAgICAgICAgICBpZiAoIWlzSXNyKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoKGNhY2hlRW50cnkgPT0gbnVsbCA/IHZvaWQgMCA6IChfY2FjaGVFbnRyeV92YWx1ZSA9IGNhY2hlRW50cnkudmFsdWUpID09IG51bGwgPyB2b2lkIDAgOiBfY2FjaGVFbnRyeV92YWx1ZS5raW5kKSAhPT0gQ2FjaGVkUm91dGVLaW5kLkFQUF9ST1VURSkge1xuICAgICAgICAgICAgICAgIHZhciBfY2FjaGVFbnRyeV92YWx1ZTE7XG4gICAgICAgICAgICAgICAgdGhyb3cgT2JqZWN0LmRlZmluZVByb3BlcnR5KG5ldyBFcnJvcihgSW52YXJpYW50OiBhcHAtcm91dGUgcmVjZWl2ZWQgaW52YWxpZCBjYWNoZSBlbnRyeSAke2NhY2hlRW50cnkgPT0gbnVsbCA/IHZvaWQgMCA6IChfY2FjaGVFbnRyeV92YWx1ZTEgPSBjYWNoZUVudHJ5LnZhbHVlKSA9PSBudWxsID8gdm9pZCAwIDogX2NhY2hlRW50cnlfdmFsdWUxLmtpbmR9YCksIFwiX19ORVhUX0VSUk9SX0NPREVcIiwge1xuICAgICAgICAgICAgICAgICAgICB2YWx1ZTogXCJFNzAxXCIsXG4gICAgICAgICAgICAgICAgICAgIGVudW1lcmFibGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICBjb25maWd1cmFibGU6IHRydWVcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmICghZ2V0UmVxdWVzdE1ldGEocmVxLCAnbWluaW1hbE1vZGUnKSkge1xuICAgICAgICAgICAgICAgIHJlcy5zZXRIZWFkZXIoJ3gtbmV4dGpzLWNhY2hlJywgaXNPbkRlbWFuZFJldmFsaWRhdGUgPyAnUkVWQUxJREFURUQnIDogY2FjaGVFbnRyeS5pc01pc3MgPyAnTUlTUycgOiBjYWNoZUVudHJ5LmlzU3RhbGUgPyAnU1RBTEUnIDogJ0hJVCcpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy8gRHJhZnQgbW9kZSBzaG91bGQgbmV2ZXIgYmUgY2FjaGVkXG4gICAgICAgICAgICBpZiAoaXNEcmFmdE1vZGUpIHtcbiAgICAgICAgICAgICAgICByZXMuc2V0SGVhZGVyKCdDYWNoZS1Db250cm9sJywgJ3ByaXZhdGUsIG5vLWNhY2hlLCBuby1zdG9yZSwgbWF4LWFnZT0wLCBtdXN0LXJldmFsaWRhdGUnKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IGhlYWRlcnMgPSBmcm9tTm9kZU91dGdvaW5nSHR0cEhlYWRlcnMoY2FjaGVFbnRyeS52YWx1ZS5oZWFkZXJzKTtcbiAgICAgICAgICAgIGlmICghKGdldFJlcXVlc3RNZXRhKHJlcSwgJ21pbmltYWxNb2RlJykgJiYgaXNJc3IpKSB7XG4gICAgICAgICAgICAgICAgaGVhZGVycy5kZWxldGUoTkVYVF9DQUNIRV9UQUdTX0hFQURFUik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBJZiBjYWNoZSBjb250cm9sIGlzIGFscmVhZHkgc2V0IG9uIHRoZSByZXNwb25zZSB3ZSBkb24ndFxuICAgICAgICAgICAgLy8gb3ZlcnJpZGUgaXQgdG8gYWxsb3cgdXNlcnMgdG8gY3VzdG9taXplIGl0IHZpYSBuZXh0LmNvbmZpZ1xuICAgICAgICAgICAgaWYgKGNhY2hlRW50cnkuY2FjaGVDb250cm9sICYmICFyZXMuZ2V0SGVhZGVyKCdDYWNoZS1Db250cm9sJykgJiYgIWhlYWRlcnMuZ2V0KCdDYWNoZS1Db250cm9sJykpIHtcbiAgICAgICAgICAgICAgICBoZWFkZXJzLnNldCgnQ2FjaGUtQ29udHJvbCcsIGdldENhY2hlQ29udHJvbEhlYWRlcihjYWNoZUVudHJ5LmNhY2hlQ29udHJvbCkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgYXdhaXQgc2VuZFJlc3BvbnNlKG5vZGVOZXh0UmVxLCBub2RlTmV4dFJlcywgbmV3IFJlc3BvbnNlKGNhY2hlRW50cnkudmFsdWUuYm9keSwge1xuICAgICAgICAgICAgICAgIGhlYWRlcnMsXG4gICAgICAgICAgICAgICAgc3RhdHVzOiBjYWNoZUVudHJ5LnZhbHVlLnN0YXR1cyB8fCAyMDBcbiAgICAgICAgICAgIH0pKTtcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICB9O1xuICAgICAgICAvLyBUT0RPOiBhY3RpdmVTcGFuIGNvZGUgcGF0aCBpcyBmb3Igd2hlbiB3cmFwcGVkIGJ5XG4gICAgICAgIC8vIG5leHQtc2VydmVyIGNhbiBiZSByZW1vdmVkIHdoZW4gdGhpcyBpcyBubyBsb25nZXIgdXNlZFxuICAgICAgICBpZiAoYWN0aXZlU3Bhbikge1xuICAgICAgICAgICAgYXdhaXQgaGFuZGxlUmVzcG9uc2UoYWN0aXZlU3Bhbik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBhd2FpdCB0cmFjZXIud2l0aFByb3BhZ2F0ZWRDb250ZXh0KHJlcS5oZWFkZXJzLCAoKT0+dHJhY2VyLnRyYWNlKEJhc2VTZXJ2ZXJTcGFuLmhhbmRsZVJlcXVlc3QsIHtcbiAgICAgICAgICAgICAgICAgICAgc3Bhbk5hbWU6IGAke21ldGhvZH0gJHtyZXEudXJsfWAsXG4gICAgICAgICAgICAgICAgICAgIGtpbmQ6IFNwYW5LaW5kLlNFUlZFUixcbiAgICAgICAgICAgICAgICAgICAgYXR0cmlidXRlczoge1xuICAgICAgICAgICAgICAgICAgICAgICAgJ2h0dHAubWV0aG9kJzogbWV0aG9kLFxuICAgICAgICAgICAgICAgICAgICAgICAgJ2h0dHAudGFyZ2V0JzogcmVxLnVybFxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSwgaGFuZGxlUmVzcG9uc2UpKTtcbiAgICAgICAgfVxuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBpZiAoIShlcnIgaW5zdGFuY2VvZiBOb0ZhbGxiYWNrRXJyb3IpKSB7XG4gICAgICAgICAgICBhd2FpdCByb3V0ZU1vZHVsZS5vblJlcXVlc3RFcnJvcihyZXEsIGVyciwge1xuICAgICAgICAgICAgICAgIHJvdXRlcktpbmQ6ICdBcHAgUm91dGVyJyxcbiAgICAgICAgICAgICAgICByb3V0ZVBhdGg6IG5vcm1hbGl6ZWRTcmNQYWdlLFxuICAgICAgICAgICAgICAgIHJvdXRlVHlwZTogJ3JvdXRlJyxcbiAgICAgICAgICAgICAgICByZXZhbGlkYXRlUmVhc29uOiBnZXRSZXZhbGlkYXRlUmVhc29uKHtcbiAgICAgICAgICAgICAgICAgICAgaXNSZXZhbGlkYXRlLFxuICAgICAgICAgICAgICAgICAgICBpc09uRGVtYW5kUmV2YWxpZGF0ZVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICAvLyByZXRocm93IHNvIHRoYXQgd2UgY2FuIGhhbmRsZSBzZXJ2aW5nIGVycm9yIHBhZ2VcbiAgICAgICAgLy8gSWYgdGhpcyBpcyBkdXJpbmcgc3RhdGljIGdlbmVyYXRpb24sIHRocm93IHRoZSBlcnJvciBhZ2Fpbi5cbiAgICAgICAgaWYgKGlzSXNyKSB0aHJvdyBlcnI7XG4gICAgICAgIC8vIE90aGVyd2lzZSwgc2VuZCBhIDUwMCByZXNwb25zZS5cbiAgICAgICAgYXdhaXQgc2VuZFJlc3BvbnNlKG5vZGVOZXh0UmVxLCBub2RlTmV4dFJlcywgbmV3IFJlc3BvbnNlKG51bGwsIHtcbiAgICAgICAgICAgIHN0YXR1czogNTAwXG4gICAgICAgIH0pKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxufVxuXG4vLyMgc291cmNlTWFwcGluZ1VSTD1hcHAtcm91dGUuanMubWFwXG4iXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fai%2Fgenerate%2Froute&page=%2Fapi%2Fai%2Fgenerate%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fai%2Fgenerate%2Froute.ts&appDir=C%3A%5CUsers%5CKIMPC%5CDesktop%5Cgreenseed-cards%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CKIMPC%5CDesktop%5Cgreenseed-cards&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D&isGlobalNotFoundEnabled=!\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(rsc)/./src/app/api/ai/generate/route.ts":
/*!******************************************!*\
  !*** ./src/app/api/ai/generate/route.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var _google_genai__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @google/genai */ \"(rsc)/./node_modules/@google/genai/dist/node/index.mjs\");\n/* harmony import */ var _lib_ai__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../lib/ai */ \"(rsc)/./lib/ai.ts\");\n/* harmony import */ var _lib_db__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../lib/db */ \"(rsc)/./lib/db.ts\");\n\n\n\n\nasync function POST(request) {\n    try {\n        const { occasion, style, textContent, colorPalette, paperFormat } = await request.json();\n        if (!occasion || !style) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n                error: \"Missing required generation parameters (occasion, style).\"\n            }, {\n                status: 400\n            });\n        }\n        const paletteStr = colorPalette && colorPalette.length > 0 ? `Use this preferred color palette: ${colorPalette.join(\", \")}.` : \"Choose an elegant eco-friendly color scheme matching the occasion.\";\n        const systemInstruction = `You are a professional Graphic Designer specialized in green ecology-friendly cards, wedding stationery, and eco-storytelling paper cards.\nYou generate valid, fully responsive visual structures of plantable seed-paper cards based on user guidelines.\n\nCRITICAL RULES:\n1. Provide elegant text size, coordinates, and color properties so that they look highly aesthetic.\n2. Coordinates (x, y) and dimensions (width, height) must be relative to a standard canvas of size 100 x 100. For example: a centered card heading might be x: 10, y: 15, width: 80, height: 10.\n3. Every layer must have a unique 'id' and 'type' ('text' | 'shape' | 'image').\n4. The main card background should use an elegant warm organic color like Ivory Cream (#FAF7F0), Soft Linen, Kraft Brown, etc.\n5. Shapes can have simple SVG names like 'leaf', 'sprout', 'flower', 'heart', 'branch' or direct SVG path code. Keep shapes minimal.\n6. Provide fully structured, high-contrast, beautiful layered card metadata.`;\n        const userPrompt = `Generate a gorgeous plantable seed paper card design for:\n- Occasion: ${occasion}\n- Style: ${style}\n- Specific Text Content: \"${textContent || ''}\"\n- Format size: ${paperFormat || 'A6'}\n- Palette constraints: ${paletteStr}\n\nDesign beautiful, balanced layers of title text, subtitle descriptions, and organic botanical shapes/stickers.\nReturn the layout structured as a JSON document matching the requested JSON schema.`;\n        const response = await (0,_lib_ai__WEBPACK_IMPORTED_MODULE_2__.generateContentWithFallback)(userPrompt, {\n            systemInstruction,\n            responseMimeType: \"application/json\",\n            responseSchema: {\n                type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.OBJECT,\n                properties: {\n                    name: {\n                        type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.STRING,\n                        description: \"A beautifully descriptive name for the generated card design\"\n                    },\n                    backgroundColor: {\n                        type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.STRING,\n                        description: \"Primary card canvas background color (hex, e.g. #FAF7F0)\"\n                    },\n                    layers: {\n                        type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.ARRAY,\n                        description: \"Array of layers (texts, decorative icons, images) forming the card\",\n                        items: {\n                            type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.OBJECT,\n                            properties: {\n                                id: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.STRING\n                                },\n                                type: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.STRING,\n                                    description: \"Must be 'text' or 'shape' or 'image'\"\n                                },\n                                content: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.STRING,\n                                    description: \"Text content for texts, or decoration identifier like 'leaf'|'sprout'|'flower'|'heart' for shapes\"\n                                },\n                                x: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.INTEGER,\n                                    description: \"Relative X position from 0 to 100\"\n                                },\n                                y: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.INTEGER,\n                                    description: \"Relative Y position from 0 to 100\"\n                                },\n                                width: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.INTEGER,\n                                    description: \"Width percentage relative to canvas\"\n                                },\n                                height: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.INTEGER,\n                                    description: \"Height percentage relative to canvas\"\n                                },\n                                color: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.STRING,\n                                    description: \"Preferred hex color code (e.g. #2F6844)\"\n                                },\n                                fontSize: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.INTEGER,\n                                    description: \"Ideal visual font size in pixels (e.g., 12 to 36)\"\n                                },\n                                fontFamily: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.STRING,\n                                    description: \"A beautiful typography choice: 'Fraunces', 'Playfair Display', 'Inter', or 'JetBrains Mono'\"\n                                },\n                                fontWeight: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.STRING,\n                                    description: \"Font weight: 'normal' or 'bold'\"\n                                },\n                                align: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.STRING,\n                                    description: \"Text alignment: 'left', 'center', or 'right'\"\n                                },\n                                zIndex: {\n                                    type: _google_genai__WEBPACK_IMPORTED_MODULE_1__.Type.INTEGER,\n                                    description: \"Rendering order of the layer (1 to 10)\"\n                                }\n                            },\n                            required: [\n                                \"id\",\n                                \"type\",\n                                \"content\",\n                                \"x\",\n                                \"y\",\n                                \"width\",\n                                \"height\",\n                                \"zIndex\"\n                            ]\n                        }\n                    }\n                },\n                required: [\n                    \"name\",\n                    \"backgroundColor\",\n                    \"layers\"\n                ]\n            }\n        });\n        const outputText = response.text;\n        if (!outputText) {\n            throw new Error(\"No response content generated by Gemini.\");\n        }\n        const result = JSON.parse(outputText.trim());\n        // Update stats\n        const db = (0,_lib_db__WEBPACK_IMPORTED_MODULE_3__.getDB)();\n        db.stats.aiGenerations = (db.stats.aiGenerations || 0) + 1;\n        (0,_lib_db__WEBPACK_IMPORTED_MODULE_3__.saveDB)(db);\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json(result);\n    } catch (error) {\n        console.error(\"Gemini Generation Error:\", error);\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: error.message || \"Failed to generate design with AI.\"\n        }, {\n            status: 500\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9zcmMvYXBwL2FwaS9haS9nZW5lcmF0ZS9yb3V0ZS50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7OztBQUEyQztBQUNOO0FBQytCO0FBQ2Q7QUFFL0MsZUFBZUssS0FBS0MsT0FBZ0I7SUFDekMsSUFBSTtRQUNGLE1BQU0sRUFBRUMsUUFBUSxFQUFFQyxLQUFLLEVBQUVDLFdBQVcsRUFBRUMsWUFBWSxFQUFFQyxXQUFXLEVBQUUsR0FBRyxNQUFNTCxRQUFRTSxJQUFJO1FBRXRGLElBQUksQ0FBQ0wsWUFBWSxDQUFDQyxPQUFPO1lBQ3ZCLE9BQU9SLHFEQUFZQSxDQUFDWSxJQUFJLENBQUM7Z0JBQUVDLE9BQU87WUFBNEQsR0FBRztnQkFBRUMsUUFBUTtZQUFJO1FBQ2pIO1FBRUEsTUFBTUMsYUFBYUwsZ0JBQWdCQSxhQUFhTSxNQUFNLEdBQUcsSUFDckQsQ0FBQyxrQ0FBa0MsRUFBRU4sYUFBYU8sSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDLEdBQy9EO1FBRUosTUFBTUMsb0JBQW9CLENBQUM7Ozs7Ozs7Ozs0RUFTNkMsQ0FBQztRQUV6RSxNQUFNQyxhQUFhLENBQUM7WUFDWixFQUFFWixTQUFTO1NBQ2QsRUFBRUMsTUFBTTswQkFDUyxFQUFFQyxlQUFlLEdBQUc7ZUFDL0IsRUFBRUUsZUFBZSxLQUFLO3VCQUNkLEVBQUVJLFdBQVc7OzttRkFHK0MsQ0FBQztRQUVoRixNQUFNSyxXQUFXLE1BQU1sQixvRUFBMkJBLENBQ2hEaUIsWUFDQTtZQUNFRDtZQUNBRyxrQkFBa0I7WUFDbEJDLGdCQUFnQjtnQkFDZEMsTUFBTXRCLCtDQUFJQSxDQUFDdUIsTUFBTTtnQkFDakJDLFlBQVk7b0JBQ1ZDLE1BQU07d0JBQUVILE1BQU10QiwrQ0FBSUEsQ0FBQzBCLE1BQU07d0JBQUVDLGFBQWE7b0JBQStEO29CQUN2R0MsaUJBQWlCO3dCQUFFTixNQUFNdEIsK0NBQUlBLENBQUMwQixNQUFNO3dCQUFFQyxhQUFhO29CQUEyRDtvQkFDOUdFLFFBQVE7d0JBQ05QLE1BQU10QiwrQ0FBSUEsQ0FBQzhCLEtBQUs7d0JBQ2hCSCxhQUFhO3dCQUNiSSxPQUFPOzRCQUNMVCxNQUFNdEIsK0NBQUlBLENBQUN1QixNQUFNOzRCQUNqQkMsWUFBWTtnQ0FDVlEsSUFBSTtvQ0FBRVYsTUFBTXRCLCtDQUFJQSxDQUFDMEIsTUFBTTtnQ0FBQztnQ0FDeEJKLE1BQU07b0NBQUVBLE1BQU10QiwrQ0FBSUEsQ0FBQzBCLE1BQU07b0NBQUVDLGFBQWE7Z0NBQXVDO2dDQUMvRU0sU0FBUztvQ0FBRVgsTUFBTXRCLCtDQUFJQSxDQUFDMEIsTUFBTTtvQ0FBRUMsYUFBYTtnQ0FBb0c7Z0NBQy9JTyxHQUFHO29DQUFFWixNQUFNdEIsK0NBQUlBLENBQUNtQyxPQUFPO29DQUFFUixhQUFhO2dDQUFvQztnQ0FDMUVTLEdBQUc7b0NBQUVkLE1BQU10QiwrQ0FBSUEsQ0FBQ21DLE9BQU87b0NBQUVSLGFBQWE7Z0NBQW9DO2dDQUMxRVUsT0FBTztvQ0FBRWYsTUFBTXRCLCtDQUFJQSxDQUFDbUMsT0FBTztvQ0FBRVIsYUFBYTtnQ0FBc0M7Z0NBQ2hGVyxRQUFRO29DQUFFaEIsTUFBTXRCLCtDQUFJQSxDQUFDbUMsT0FBTztvQ0FBRVIsYUFBYTtnQ0FBdUM7Z0NBQ2xGWSxPQUFPO29DQUFFakIsTUFBTXRCLCtDQUFJQSxDQUFDMEIsTUFBTTtvQ0FBRUMsYUFBYTtnQ0FBMEM7Z0NBQ25GYSxVQUFVO29DQUFFbEIsTUFBTXRCLCtDQUFJQSxDQUFDbUMsT0FBTztvQ0FBRVIsYUFBYTtnQ0FBb0Q7Z0NBQ2pHYyxZQUFZO29DQUFFbkIsTUFBTXRCLCtDQUFJQSxDQUFDMEIsTUFBTTtvQ0FBRUMsYUFBYTtnQ0FBOEY7Z0NBQzVJZSxZQUFZO29DQUFFcEIsTUFBTXRCLCtDQUFJQSxDQUFDMEIsTUFBTTtvQ0FBRUMsYUFBYTtnQ0FBa0M7Z0NBQ2hGZ0IsT0FBTztvQ0FBRXJCLE1BQU10QiwrQ0FBSUEsQ0FBQzBCLE1BQU07b0NBQUVDLGFBQWE7Z0NBQStDO2dDQUN4RmlCLFFBQVE7b0NBQUV0QixNQUFNdEIsK0NBQUlBLENBQUNtQyxPQUFPO29DQUFFUixhQUFhO2dDQUF5Qzs0QkFDdEY7NEJBQ0FrQixVQUFVO2dDQUFDO2dDQUFNO2dDQUFRO2dDQUFXO2dDQUFLO2dDQUFLO2dDQUFTO2dDQUFVOzZCQUFTO3dCQUM1RTtvQkFDRjtnQkFDRjtnQkFDQUEsVUFBVTtvQkFBQztvQkFBUTtvQkFBbUI7aUJBQVM7WUFDakQ7UUFDRjtRQUdGLE1BQU1DLGFBQWEzQixTQUFTNEIsSUFBSTtRQUNoQyxJQUFJLENBQUNELFlBQVk7WUFDZixNQUFNLElBQUlFLE1BQU07UUFDbEI7UUFFQSxNQUFNQyxTQUFTQyxLQUFLQyxLQUFLLENBQUNMLFdBQVdNLElBQUk7UUFFekMsZUFBZTtRQUNmLE1BQU1DLEtBQUtuRCw4Q0FBS0E7UUFDaEJtRCxHQUFHQyxLQUFLLENBQUNDLGFBQWEsR0FBRyxDQUFDRixHQUFHQyxLQUFLLENBQUNDLGFBQWEsSUFBSSxLQUFLO1FBQ3pEcEQsK0NBQU1BLENBQUNrRDtRQUVQLE9BQU90RCxxREFBWUEsQ0FBQ1ksSUFBSSxDQUFDc0M7SUFDM0IsRUFBRSxPQUFPckMsT0FBWTtRQUNuQjRDLFFBQVE1QyxLQUFLLENBQUMsNEJBQTRCQTtRQUMxQyxPQUFPYixxREFBWUEsQ0FBQ1ksSUFBSSxDQUFDO1lBQUVDLE9BQU9BLE1BQU02QyxPQUFPLElBQUk7UUFBcUMsR0FBRztZQUFFNUMsUUFBUTtRQUFJO0lBQzNHO0FBQ0YiLCJzb3VyY2VzIjpbIkM6XFxVc2Vyc1xcS0lNUENcXERlc2t0b3BcXGdyZWVuc2VlZC1jYXJkc1xcc3JjXFxhcHBcXGFwaVxcYWlcXGdlbmVyYXRlXFxyb3V0ZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBOZXh0UmVzcG9uc2UgfSBmcm9tICduZXh0L3NlcnZlcic7XG5pbXBvcnQgeyBUeXBlIH0gZnJvbSAnQGdvb2dsZS9nZW5haSc7XG5pbXBvcnQgeyBnZW5lcmF0ZUNvbnRlbnRXaXRoRmFsbGJhY2sgfSBmcm9tICcuLi8uLi8uLi8uLi8uLi9saWIvYWknO1xuaW1wb3J0IHsgZ2V0REIsIHNhdmVEQiB9IGZyb20gJy4uLy4uLy4uLy4uLy4uL2xpYi9kYic7XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBQT1NUKHJlcXVlc3Q6IFJlcXVlc3QpIHtcbiAgdHJ5IHtcbiAgICBjb25zdCB7IG9jY2FzaW9uLCBzdHlsZSwgdGV4dENvbnRlbnQsIGNvbG9yUGFsZXR0ZSwgcGFwZXJGb3JtYXQgfSA9IGF3YWl0IHJlcXVlc3QuanNvbigpO1xuXG4gICAgaWYgKCFvY2Nhc2lvbiB8fCAhc3R5bGUpIHtcbiAgICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IGVycm9yOiBcIk1pc3NpbmcgcmVxdWlyZWQgZ2VuZXJhdGlvbiBwYXJhbWV0ZXJzIChvY2Nhc2lvbiwgc3R5bGUpLlwiIH0sIHsgc3RhdHVzOiA0MDAgfSk7XG4gICAgfVxuICAgIFxuICAgIGNvbnN0IHBhbGV0dGVTdHIgPSBjb2xvclBhbGV0dGUgJiYgY29sb3JQYWxldHRlLmxlbmd0aCA+IDAgXG4gICAgICA/IGBVc2UgdGhpcyBwcmVmZXJyZWQgY29sb3IgcGFsZXR0ZTogJHtjb2xvclBhbGV0dGUuam9pbihcIiwgXCIpfS5gIFxuICAgICAgOiBcIkNob29zZSBhbiBlbGVnYW50IGVjby1mcmllbmRseSBjb2xvciBzY2hlbWUgbWF0Y2hpbmcgdGhlIG9jY2FzaW9uLlwiO1xuXG4gICAgY29uc3Qgc3lzdGVtSW5zdHJ1Y3Rpb24gPSBgWW91IGFyZSBhIHByb2Zlc3Npb25hbCBHcmFwaGljIERlc2lnbmVyIHNwZWNpYWxpemVkIGluIGdyZWVuIGVjb2xvZ3ktZnJpZW5kbHkgY2FyZHMsIHdlZGRpbmcgc3RhdGlvbmVyeSwgYW5kIGVjby1zdG9yeXRlbGxpbmcgcGFwZXIgY2FyZHMuXG5Zb3UgZ2VuZXJhdGUgdmFsaWQsIGZ1bGx5IHJlc3BvbnNpdmUgdmlzdWFsIHN0cnVjdHVyZXMgb2YgcGxhbnRhYmxlIHNlZWQtcGFwZXIgY2FyZHMgYmFzZWQgb24gdXNlciBndWlkZWxpbmVzLlxuXG5DUklUSUNBTCBSVUxFUzpcbjEuIFByb3ZpZGUgZWxlZ2FudCB0ZXh0IHNpemUsIGNvb3JkaW5hdGVzLCBhbmQgY29sb3IgcHJvcGVydGllcyBzbyB0aGF0IHRoZXkgbG9vayBoaWdobHkgYWVzdGhldGljLlxuMi4gQ29vcmRpbmF0ZXMgKHgsIHkpIGFuZCBkaW1lbnNpb25zICh3aWR0aCwgaGVpZ2h0KSBtdXN0IGJlIHJlbGF0aXZlIHRvIGEgc3RhbmRhcmQgY2FudmFzIG9mIHNpemUgMTAwIHggMTAwLiBGb3IgZXhhbXBsZTogYSBjZW50ZXJlZCBjYXJkIGhlYWRpbmcgbWlnaHQgYmUgeDogMTAsIHk6IDE1LCB3aWR0aDogODAsIGhlaWdodDogMTAuXG4zLiBFdmVyeSBsYXllciBtdXN0IGhhdmUgYSB1bmlxdWUgJ2lkJyBhbmQgJ3R5cGUnICgndGV4dCcgfCAnc2hhcGUnIHwgJ2ltYWdlJykuXG40LiBUaGUgbWFpbiBjYXJkIGJhY2tncm91bmQgc2hvdWxkIHVzZSBhbiBlbGVnYW50IHdhcm0gb3JnYW5pYyBjb2xvciBsaWtlIEl2b3J5IENyZWFtICgjRkFGN0YwKSwgU29mdCBMaW5lbiwgS3JhZnQgQnJvd24sIGV0Yy5cbjUuIFNoYXBlcyBjYW4gaGF2ZSBzaW1wbGUgU1ZHIG5hbWVzIGxpa2UgJ2xlYWYnLCAnc3Byb3V0JywgJ2Zsb3dlcicsICdoZWFydCcsICdicmFuY2gnIG9yIGRpcmVjdCBTVkcgcGF0aCBjb2RlLiBLZWVwIHNoYXBlcyBtaW5pbWFsLlxuNi4gUHJvdmlkZSBmdWxseSBzdHJ1Y3R1cmVkLCBoaWdoLWNvbnRyYXN0LCBiZWF1dGlmdWwgbGF5ZXJlZCBjYXJkIG1ldGFkYXRhLmA7XG5cbiAgICBjb25zdCB1c2VyUHJvbXB0ID0gYEdlbmVyYXRlIGEgZ29yZ2VvdXMgcGxhbnRhYmxlIHNlZWQgcGFwZXIgY2FyZCBkZXNpZ24gZm9yOlxuLSBPY2Nhc2lvbjogJHtvY2Nhc2lvbn1cbi0gU3R5bGU6ICR7c3R5bGV9XG4tIFNwZWNpZmljIFRleHQgQ29udGVudDogXCIke3RleHRDb250ZW50IHx8ICcnfVwiXG4tIEZvcm1hdCBzaXplOiAke3BhcGVyRm9ybWF0IHx8ICdBNid9XG4tIFBhbGV0dGUgY29uc3RyYWludHM6ICR7cGFsZXR0ZVN0cn1cblxuRGVzaWduIGJlYXV0aWZ1bCwgYmFsYW5jZWQgbGF5ZXJzIG9mIHRpdGxlIHRleHQsIHN1YnRpdGxlIGRlc2NyaXB0aW9ucywgYW5kIG9yZ2FuaWMgYm90YW5pY2FsIHNoYXBlcy9zdGlja2Vycy5cblJldHVybiB0aGUgbGF5b3V0IHN0cnVjdHVyZWQgYXMgYSBKU09OIGRvY3VtZW50IG1hdGNoaW5nIHRoZSByZXF1ZXN0ZWQgSlNPTiBzY2hlbWEuYDtcblxuICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZ2VuZXJhdGVDb250ZW50V2l0aEZhbGxiYWNrKFxuICAgICAgdXNlclByb21wdCxcbiAgICAgIHtcbiAgICAgICAgc3lzdGVtSW5zdHJ1Y3Rpb24sXG4gICAgICAgIHJlc3BvbnNlTWltZVR5cGU6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICByZXNwb25zZVNjaGVtYToge1xuICAgICAgICAgIHR5cGU6IFR5cGUuT0JKRUNULFxuICAgICAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgICAgIG5hbWU6IHsgdHlwZTogVHlwZS5TVFJJTkcsIGRlc2NyaXB0aW9uOiBcIkEgYmVhdXRpZnVsbHkgZGVzY3JpcHRpdmUgbmFtZSBmb3IgdGhlIGdlbmVyYXRlZCBjYXJkIGRlc2lnblwiIH0sXG4gICAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IHsgdHlwZTogVHlwZS5TVFJJTkcsIGRlc2NyaXB0aW9uOiBcIlByaW1hcnkgY2FyZCBjYW52YXMgYmFja2dyb3VuZCBjb2xvciAoaGV4LCBlLmcuICNGQUY3RjApXCIgfSxcbiAgICAgICAgICAgIGxheWVyczoge1xuICAgICAgICAgICAgICB0eXBlOiBUeXBlLkFSUkFZLFxuICAgICAgICAgICAgICBkZXNjcmlwdGlvbjogXCJBcnJheSBvZiBsYXllcnMgKHRleHRzLCBkZWNvcmF0aXZlIGljb25zLCBpbWFnZXMpIGZvcm1pbmcgdGhlIGNhcmRcIixcbiAgICAgICAgICAgICAgaXRlbXM6IHtcbiAgICAgICAgICAgICAgICB0eXBlOiBUeXBlLk9CSkVDVCxcbiAgICAgICAgICAgICAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgICAgICAgICAgICBpZDogeyB0eXBlOiBUeXBlLlNUUklORyB9LFxuICAgICAgICAgICAgICAgICAgdHlwZTogeyB0eXBlOiBUeXBlLlNUUklORywgZGVzY3JpcHRpb246IFwiTXVzdCBiZSAndGV4dCcgb3IgJ3NoYXBlJyBvciAnaW1hZ2UnXCIgfSxcbiAgICAgICAgICAgICAgICAgIGNvbnRlbnQ6IHsgdHlwZTogVHlwZS5TVFJJTkcsIGRlc2NyaXB0aW9uOiBcIlRleHQgY29udGVudCBmb3IgdGV4dHMsIG9yIGRlY29yYXRpb24gaWRlbnRpZmllciBsaWtlICdsZWFmJ3wnc3Byb3V0J3wnZmxvd2VyJ3wnaGVhcnQnIGZvciBzaGFwZXNcIiB9LFxuICAgICAgICAgICAgICAgICAgeDogeyB0eXBlOiBUeXBlLklOVEVHRVIsIGRlc2NyaXB0aW9uOiBcIlJlbGF0aXZlIFggcG9zaXRpb24gZnJvbSAwIHRvIDEwMFwiIH0sXG4gICAgICAgICAgICAgICAgICB5OiB7IHR5cGU6IFR5cGUuSU5URUdFUiwgZGVzY3JpcHRpb246IFwiUmVsYXRpdmUgWSBwb3NpdGlvbiBmcm9tIDAgdG8gMTAwXCIgfSxcbiAgICAgICAgICAgICAgICAgIHdpZHRoOiB7IHR5cGU6IFR5cGUuSU5URUdFUiwgZGVzY3JpcHRpb246IFwiV2lkdGggcGVyY2VudGFnZSByZWxhdGl2ZSB0byBjYW52YXNcIiB9LFxuICAgICAgICAgICAgICAgICAgaGVpZ2h0OiB7IHR5cGU6IFR5cGUuSU5URUdFUiwgZGVzY3JpcHRpb246IFwiSGVpZ2h0IHBlcmNlbnRhZ2UgcmVsYXRpdmUgdG8gY2FudmFzXCIgfSxcbiAgICAgICAgICAgICAgICAgIGNvbG9yOiB7IHR5cGU6IFR5cGUuU1RSSU5HLCBkZXNjcmlwdGlvbjogXCJQcmVmZXJyZWQgaGV4IGNvbG9yIGNvZGUgKGUuZy4gIzJGNjg0NClcIiB9LFxuICAgICAgICAgICAgICAgICAgZm9udFNpemU6IHsgdHlwZTogVHlwZS5JTlRFR0VSLCBkZXNjcmlwdGlvbjogXCJJZGVhbCB2aXN1YWwgZm9udCBzaXplIGluIHBpeGVscyAoZS5nLiwgMTIgdG8gMzYpXCIgfSxcbiAgICAgICAgICAgICAgICAgIGZvbnRGYW1pbHk6IHsgdHlwZTogVHlwZS5TVFJJTkcsIGRlc2NyaXB0aW9uOiBcIkEgYmVhdXRpZnVsIHR5cG9ncmFwaHkgY2hvaWNlOiAnRnJhdW5jZXMnLCAnUGxheWZhaXIgRGlzcGxheScsICdJbnRlcicsIG9yICdKZXRCcmFpbnMgTW9ubydcIiB9LFxuICAgICAgICAgICAgICAgICAgZm9udFdlaWdodDogeyB0eXBlOiBUeXBlLlNUUklORywgZGVzY3JpcHRpb246IFwiRm9udCB3ZWlnaHQ6ICdub3JtYWwnIG9yICdib2xkJ1wiIH0sXG4gICAgICAgICAgICAgICAgICBhbGlnbjogeyB0eXBlOiBUeXBlLlNUUklORywgZGVzY3JpcHRpb246IFwiVGV4dCBhbGlnbm1lbnQ6ICdsZWZ0JywgJ2NlbnRlcicsIG9yICdyaWdodCdcIiB9LFxuICAgICAgICAgICAgICAgICAgekluZGV4OiB7IHR5cGU6IFR5cGUuSU5URUdFUiwgZGVzY3JpcHRpb246IFwiUmVuZGVyaW5nIG9yZGVyIG9mIHRoZSBsYXllciAoMSB0byAxMClcIiB9XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICByZXF1aXJlZDogW1wiaWRcIiwgXCJ0eXBlXCIsIFwiY29udGVudFwiLCBcInhcIiwgXCJ5XCIsIFwid2lkdGhcIiwgXCJoZWlnaHRcIiwgXCJ6SW5kZXhcIl1cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgcmVxdWlyZWQ6IFtcIm5hbWVcIiwgXCJiYWNrZ3JvdW5kQ29sb3JcIiwgXCJsYXllcnNcIl1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICk7XG5cbiAgICBjb25zdCBvdXRwdXRUZXh0ID0gcmVzcG9uc2UudGV4dDtcbiAgICBpZiAoIW91dHB1dFRleHQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihcIk5vIHJlc3BvbnNlIGNvbnRlbnQgZ2VuZXJhdGVkIGJ5IEdlbWluaS5cIik7XG4gICAgfVxuXG4gICAgY29uc3QgcmVzdWx0ID0gSlNPTi5wYXJzZShvdXRwdXRUZXh0LnRyaW0oKSk7XG4gICAgXG4gICAgLy8gVXBkYXRlIHN0YXRzXG4gICAgY29uc3QgZGIgPSBnZXREQigpO1xuICAgIGRiLnN0YXRzLmFpR2VuZXJhdGlvbnMgPSAoZGIuc3RhdHMuYWlHZW5lcmF0aW9ucyB8fCAwKSArIDE7XG4gICAgc2F2ZURCKGRiKTtcblxuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbihyZXN1bHQpO1xuICB9IGNhdGNoIChlcnJvcjogYW55KSB7XG4gICAgY29uc29sZS5lcnJvcihcIkdlbWluaSBHZW5lcmF0aW9uIEVycm9yOlwiLCBlcnJvcik7XG4gICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgZXJyb3I6IGVycm9yLm1lc3NhZ2UgfHwgXCJGYWlsZWQgdG8gZ2VuZXJhdGUgZGVzaWduIHdpdGggQUkuXCIgfSwgeyBzdGF0dXM6IDUwMCB9KTtcbiAgfVxufVxuIl0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsIlR5cGUiLCJnZW5lcmF0ZUNvbnRlbnRXaXRoRmFsbGJhY2siLCJnZXREQiIsInNhdmVEQiIsIlBPU1QiLCJyZXF1ZXN0Iiwib2NjYXNpb24iLCJzdHlsZSIsInRleHRDb250ZW50IiwiY29sb3JQYWxldHRlIiwicGFwZXJGb3JtYXQiLCJqc29uIiwiZXJyb3IiLCJzdGF0dXMiLCJwYWxldHRlU3RyIiwibGVuZ3RoIiwiam9pbiIsInN5c3RlbUluc3RydWN0aW9uIiwidXNlclByb21wdCIsInJlc3BvbnNlIiwicmVzcG9uc2VNaW1lVHlwZSIsInJlc3BvbnNlU2NoZW1hIiwidHlwZSIsIk9CSkVDVCIsInByb3BlcnRpZXMiLCJuYW1lIiwiU1RSSU5HIiwiZGVzY3JpcHRpb24iLCJiYWNrZ3JvdW5kQ29sb3IiLCJsYXllcnMiLCJBUlJBWSIsIml0ZW1zIiwiaWQiLCJjb250ZW50IiwieCIsIklOVEVHRVIiLCJ5Iiwid2lkdGgiLCJoZWlnaHQiLCJjb2xvciIsImZvbnRTaXplIiwiZm9udEZhbWlseSIsImZvbnRXZWlnaHQiLCJhbGlnbiIsInpJbmRleCIsInJlcXVpcmVkIiwib3V0cHV0VGV4dCIsInRleHQiLCJFcnJvciIsInJlc3VsdCIsIkpTT04iLCJwYXJzZSIsInRyaW0iLCJkYiIsInN0YXRzIiwiYWlHZW5lcmF0aW9ucyIsImNvbnNvbGUiLCJtZXNzYWdlIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./src/app/api/ai/generate/route.ts\n");

/***/ }),

/***/ "(ssr)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "../app-render/action-async-storage.external":
/*!*******************************************************************************!*\
  !*** external "next/dist/server/app-render/action-async-storage.external.js" ***!
  \*******************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/action-async-storage.external.js");

/***/ }),

/***/ "../app-render/after-task-async-storage.external":
/*!***********************************************************************************!*\
  !*** external "next/dist/server/app-render/after-task-async-storage.external.js" ***!
  \***********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/after-task-async-storage.external.js");

/***/ }),

/***/ "./work-async-storage.external":
/*!*****************************************************************************!*\
  !*** external "next/dist/server/app-render/work-async-storage.external.js" ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-async-storage.external.js");

/***/ }),

/***/ "./work-unit-async-storage.external":
/*!**********************************************************************************!*\
  !*** external "next/dist/server/app-render/work-unit-async-storage.external.js" ***!
  \**********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-unit-async-storage.external.js");

/***/ }),

/***/ "?32c4":
/*!****************************!*\
  !*** bufferutil (ignored) ***!
  \****************************/
/***/ (() => {

/* (ignored) */

/***/ }),

/***/ "?66e9":
/*!********************************!*\
  !*** utf-8-validate (ignored) ***!
  \********************************/
/***/ (() => {

/* (ignored) */

/***/ }),

/***/ "assert":
/*!*************************!*\
  !*** external "assert" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("assert");

/***/ }),

/***/ "buffer":
/*!*************************!*\
  !*** external "buffer" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("buffer");

/***/ }),

/***/ "child_process":
/*!********************************!*\
  !*** external "child_process" ***!
  \********************************/
/***/ ((module) => {

"use strict";
module.exports = require("child_process");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("crypto");

/***/ }),

/***/ "events":
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("events");

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("fs");

/***/ }),

/***/ "fs/promises":
/*!******************************!*\
  !*** external "fs/promises" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("fs/promises");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("http");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("https");

/***/ }),

/***/ "net":
/*!**********************!*\
  !*** external "net" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("net");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "next/dist/shared/lib/no-fallback-error.external":
/*!******************************************************************!*\
  !*** external "next/dist/shared/lib/no-fallback-error.external" ***!
  \******************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/no-fallback-error.external");

/***/ }),

/***/ "next/dist/shared/lib/router/utils/app-paths":
/*!**************************************************************!*\
  !*** external "next/dist/shared/lib/router/utils/app-paths" ***!
  \**************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/shared/lib/router/utils/app-paths");

/***/ }),

/***/ "node:buffer":
/*!******************************!*\
  !*** external "node:buffer" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:buffer");

/***/ }),

/***/ "node:fs":
/*!**************************!*\
  !*** external "node:fs" ***!
  \**************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:fs");

/***/ }),

/***/ "node:http":
/*!****************************!*\
  !*** external "node:http" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:http");

/***/ }),

/***/ "node:https":
/*!*****************************!*\
  !*** external "node:https" ***!
  \*****************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:https");

/***/ }),

/***/ "node:net":
/*!***************************!*\
  !*** external "node:net" ***!
  \***************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:net");

/***/ }),

/***/ "node:path":
/*!****************************!*\
  !*** external "node:path" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:path");

/***/ }),

/***/ "node:process":
/*!*******************************!*\
  !*** external "node:process" ***!
  \*******************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:process");

/***/ }),

/***/ "node:stream":
/*!******************************!*\
  !*** external "node:stream" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:stream");

/***/ }),

/***/ "node:stream/promises":
/*!***************************************!*\
  !*** external "node:stream/promises" ***!
  \***************************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:stream/promises");

/***/ }),

/***/ "node:stream/web":
/*!**********************************!*\
  !*** external "node:stream/web" ***!
  \**********************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:stream/web");

/***/ }),

/***/ "node:url":
/*!***************************!*\
  !*** external "node:url" ***!
  \***************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:url");

/***/ }),

/***/ "node:util":
/*!****************************!*\
  !*** external "node:util" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:util");

/***/ }),

/***/ "node:zlib":
/*!****************************!*\
  !*** external "node:zlib" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:zlib");

/***/ }),

/***/ "os":
/*!*********************!*\
  !*** external "os" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("os");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("path");

/***/ }),

/***/ "process":
/*!**************************!*\
  !*** external "process" ***!
  \**************************/
/***/ ((module) => {

"use strict";
module.exports = require("process");

/***/ }),

/***/ "querystring":
/*!******************************!*\
  !*** external "querystring" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("querystring");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("stream");

/***/ }),

/***/ "tls":
/*!**********************!*\
  !*** external "tls" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("tls");

/***/ }),

/***/ "tty":
/*!**********************!*\
  !*** external "tty" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("tty");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("url");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("util");

/***/ }),

/***/ "worker_threads":
/*!*********************************!*\
  !*** external "worker_threads" ***!
  \*********************************/
/***/ ((module) => {

"use strict";
module.exports = require("worker_threads");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("zlib");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/google-auth-library","vendor-chunks/ws","vendor-chunks/gaxios","vendor-chunks/jws","vendor-chunks/retry","vendor-chunks/json-bigint","vendor-chunks/google-logging-utils","vendor-chunks/gcp-metadata","vendor-chunks/ecdsa-sig-formatter","vendor-chunks/@google","vendor-chunks/safe-buffer","vendor-chunks/p-retry","vendor-chunks/jwa","vendor-chunks/extend","vendor-chunks/buffer-equal-constant-time","vendor-chunks/bignumber.js","vendor-chunks/base64-js"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fai%2Fgenerate%2Froute&page=%2Fapi%2Fai%2Fgenerate%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fai%2Fgenerate%2Froute.ts&appDir=C%3A%5CUsers%5CKIMPC%5CDesktop%5Cgreenseed-cards%5Csrc%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5CKIMPC%5CDesktop%5Cgreenseed-cards&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D&isGlobalNotFoundEnabled=!")));
module.exports = __webpack_exports__;

})();