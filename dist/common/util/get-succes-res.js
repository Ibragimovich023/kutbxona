"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSuccessRes = getSuccessRes;
function getSuccessRes(data, statusCode = 200, message = 'success') {
    return {
        statusCode,
        message,
        data,
    };
}
//# sourceMappingURL=get-succes-res.js.map