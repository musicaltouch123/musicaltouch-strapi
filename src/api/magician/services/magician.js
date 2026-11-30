'use strict';

/**
 * magician service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::magician.magician');
