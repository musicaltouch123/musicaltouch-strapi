'use strict';

/**
 * circus-act service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::circus-act.circus-act');
