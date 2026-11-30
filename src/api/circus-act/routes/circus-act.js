'use strict';

/**
 * circus-act router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::circus-act.circus-act');
