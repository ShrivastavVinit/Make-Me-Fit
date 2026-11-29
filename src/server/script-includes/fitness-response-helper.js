// Script Include: FitnessResponseHelper
// Provides consistent JSON response envelopes for REST API routes.
// NOTE: Script Include files must NOT import Glide APIs — they are auto-available at runtime.

/* global Class */
/* eslint-disable no-undef */

var FitnessResponseHelper = Class.create();
FitnessResponseHelper.prototype = {
    initialize: function () {
        // Stateless utility
    },

    /**
     * Sends a successful JSON response.
     *
     * @param {object} response   - Scripted REST API response object
     * @param {object} data       - Payload to include in the response body
     * @param {number} [statusCode] - HTTP status code (default 200)
     */
    success: function (response, data, statusCode) {
        response.setContentType('application/json');
        response.setStatus(statusCode || 200);
        response.setBody({
            status: 'success',
            data: data
        });
    },

    /**
     * Sends an error JSON response.
     *
     * @param {object} response   - Scripted REST API response object
     * @param {string} code       - Machine-readable error code (e.g. 'VALIDATION_ERROR')
     * @param {string} message    - Human-readable description
     * @param {number} statusCode - HTTP status code (e.g. 400, 403, 404, 500)
     * @param {object} [fields]   - Optional field-level error map
     */
    error: function (response, code, message, statusCode, fields) {
        response.setContentType('application/json');
        response.setStatus(statusCode || 500);

        var errorObj = {
            code: code,
            message: message
        };

        if (fields) {
            var hasFields = false;
            for (var key in fields) {
                if (fields.hasOwnProperty(key)) {
                    hasFields = true;
                    break;
                }
            }
            if (hasFields) {
                errorObj.fields = fields;
            }
        }

        response.setBody({
            status: 'error',
            error: errorObj
        });
    },

    type: 'FitnessResponseHelper'
};
