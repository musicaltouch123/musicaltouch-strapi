'use strict';

/**
 * instrumentalist service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::instrumentalist.instrumentalist');
