'use strict';

/**
 * emcee service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::emcee.emcee');
